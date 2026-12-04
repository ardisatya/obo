import type { LearnLanguage, LearnQuestionKey, ProductionDiff, ProductionPublic } from '../src/learn-shared';
import { computeProductionDiff } from '../src/practice/production-diff';

const ANNOTATION_RE = /([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu;
const STRIP_PUNCT_RE = /[\s　、。！？,.!?「」『』（）()・〜~]+/gu;
const ESCAPE_RE = /[.*+?^${}()|[\]\\]/g;

const escapeRegex = (text: string) => text.replace(ESCAPE_RE, '\\$&');

/** Normalize learner Japanese input for fair offline grading (ignores spaces and edge punctuation). */
export function normalizeJapaneseInput(text: string): string {
  return text.normalize('NFKC').replace(STRIP_PUNCT_RE, '');
}

/**
 * Compile an annotated Japanese string like "駅[えき]から近[ちか]いので" into a strict anchored regex
 * that accepts full kanji ("駅から近いので"), full kana ("えきからちかいので"), or any mixed form ("駅からちかいので").
 */
export function compileAnnotatedMatcher(annotatedPattern: string): RegExp {
  let pattern = '^';
  let cursor = 0;
  for (const match of annotatedPattern.matchAll(ANNOTATION_RE)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      const literal = normalizeJapaneseInput(annotatedPattern.slice(cursor, start));
      if (literal) pattern += escapeRegex(literal);
    }
    const kanji = normalizeJapaneseInput(match[1]);
    const reading = normalizeJapaneseInput(match[2]);
    if (kanji && reading && kanji !== reading) {
      pattern += `(?:${escapeRegex(kanji)}|${escapeRegex(reading)})`;
    } else if (kanji || reading) {
      pattern += escapeRegex(kanji || reading);
    }
    cursor = start + match[0].length;
  }
  if (cursor < annotatedPattern.length) {
    const tail = normalizeJapaneseInput(annotatedPattern.slice(cursor));
    if (tail) pattern += escapeRegex(tail);
  }
  pattern += '$';
  return new RegExp(pattern, 'u');
}

export function matchesAnnotatedPattern(annotatedPattern: string, userInput: string): boolean {
  const normalized = normalizeJapaneseInput(userInput);
  if (!normalized) return false;
  return compileAnnotatedMatcher(annotatedPattern).test(normalized);
}

/** Strip grading secrets from a ProductionKey before sending to the renderer. */
export function publicProduction(key: LearnQuestionKey): ProductionPublic | undefined {
  const source = key.productionKey ?? key.production;
  if (!source) return undefined;
  return {
    mode: source.mode,
    ...(source.dialogue ? { dialogue: source.dialogue.map(turn => ({ speaker: turn.speaker, text: turn.text })) } : {}),
    template: source.template.map(part => ({ before: part.before, after: part.after })),
    cues: source.cues.slice(),
    ...(source.hint ? { hint: source.hint } : {}),
  };
}

export function gradeStarOrder(
  key: LearnQuestionKey,
  orderedOptionIds: string[],
  language: LearnLanguage
): { correct: boolean; starOptionId: string; explanation: string } {
  const starSlot = key.starOrder?.starSlot;
  const correctOrder = key.correctOrder;
  if (starSlot === undefined || !correctOrder || correctOrder.length !== 4) {
    throw new Error('Soal susun kalimat tidak valid.');
  }
  if (
    orderedOptionIds.length !== 4 ||
    new Set(orderedOptionIds).size !== 4 ||
    !orderedOptionIds.every(id => key.options.some(opt => opt.id === id))
  ) {
    throw new Error('Susunan pilihan tidak valid.');
  }
  const starOptionId = orderedOptionIds[starSlot];
  const exactOrder = correctOrder.every((id, index) => orderedOptionIds[index] === id);
  const starCorrect = starOptionId === key.correctOptionId;
  const correct = exactOrder && starCorrect;

  let explanation: string;
  if (correct) {
    explanation = key.optionFeedback?.[key.correctOptionId] ?? key.explanation;
  } else if (starCorrect) {
    const prefix =
      language === 'en'
        ? 'Your ★ choice is right, but the order of the other pieces is swapped.'
        : 'Pilihan di posisi ★ sudah tepat, tetapi urutan bagian lainnya masih tertukar.';
    explanation = `${prefix} ${key.explanation}`;
  } else {
    explanation = key.optionFeedback?.[starOptionId] ?? key.explanation;
  }

  return { correct, starOptionId, explanation };
}

export function gradeProduction(
  key: LearnQuestionKey,
  inputs: string[]
): { correct: boolean; explanation: string; sampleAnswer: string; diffs?: ProductionDiff[] } {
  const prod = key.productionKey;
  if (!prod) throw new Error('Soal produksi tidak valid.');
  if (!Array.isArray(inputs) || inputs.length !== prod.template.length) {
    throw new Error('Jumlah isian tidak sesuai.');
  }
  const normalized = inputs.map(value => normalizeJapaneseInput(value));
  if (normalized.some(value => !value)) {
    throw new Error('Isi semua kotak jawaban terlebih dahulu.');
  }

  const matched = prod.accepted.some(
    tuple => tuple.length === inputs.length && tuple.every((pattern, idx) => matchesAnnotatedPattern(pattern, inputs[idx]))
  );
  if (matched) {
    return { correct: true, explanation: key.explanation, sampleAnswer: prod.sample };
  }

  const diffs = inputs
    .map((input, idx) => {
      const candidates = prod.accepted.map(tuple => tuple[idx]).filter((p): p is string => Boolean(p));
      return computeProductionDiff(input, candidates);
    })
    .filter((d): d is ProductionDiff => Boolean(d));

  // Check rule-based diagnostic traps (match against individual blanks or combined answer)
  const joined = inputs.join('');
  for (const trap of prod.traps ?? []) {
    const hit = trap.patterns.some(
      pattern => inputs.some(value => matchesAnnotatedPattern(pattern, value)) || matchesAnnotatedPattern(pattern, joined)
    );
    if (hit) {
      return { correct: false, explanation: trap.feedback, sampleAnswer: prod.sample, ...(diffs.length ? { diffs } : {}) };
    }
  }

  return { correct: false, explanation: key.explanation, sampleAnswer: prod.sample, ...(diffs.length ? { diffs } : {}) };
}
