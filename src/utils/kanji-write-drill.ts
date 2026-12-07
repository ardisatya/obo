import strokesData from '../data/kanji-strokes.json';
import type { LexiconItem } from '../lexicon-shared';
import type { WritingGuidance } from './kanji-stroke-eval';

const strokeCharacters = (strokesData as { characters: Record<string, string[]> }).characters;

export const KANJI_BLANK_TOKEN = '[[KANJI_BLANK]]';

export type KanjiWritePrompt = {
  itemId: string;
  unitId: string;
  character: string;
  meaning: string;
  on?: string;
  kun?: string;
  strokeCount: number;
  contextWord: string;
  contextReading: string;
  maskedWord: string;
  maskedSentence: string;
  fullSentence: string;
  translation: string;
  available: boolean;
};

export type KanjiWriteOutcomeStatus = 'clean' | 'hesitant' | 'skipped';

export type KanjiWriteAttempt = {
  itemId: string;
  character: string;
  meaning: string;
  status: KanjiWriteOutcomeStatus;
  hintsUsed: number;
  wrongStrokes: number;
  guidance: WritingGuidance;
  available: boolean;
};

export type KanjiWriteDrillSummary = {
  total: number;
  cleanCount: number;
  hesitantCount: number;
  skippedCount: number;
  fluencyPercent: number;
  needsPracticeIds: string[];
  importableMissedIds: string[];
};

/** Strip bracketed inline furigana like 日本[にほん] -> 日本 so blanks never leak the answer or break display. */
export function stripBracketFurigana(text: string): string {
  return text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1');
}

/** Mask every occurrence of `character` in a sentence or word using a sentinel token. */
export function maskKanjiInText(text: string, character: string, placeholder = KANJI_BLANK_TOKEN): string {
  const clean = stripBracketFurigana(text).trim();
  if (!clean || !character) return clean;
  return clean.split(character).join(placeholder);
}

/** Deterministic PRNG (Mulberry32) used when a seed is supplied in tests. */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildKanjiWritePrompts(
  items: LexiconItem[],
  options: { shuffle?: boolean; seed?: number } = {},
): KanjiWritePrompt[] {
  const prompts: KanjiWritePrompt[] = [];

  for (const item of items) {
    const strokes = strokeCharacters[item.term];
    if (!strokes?.length) continue;

    const primaryExample =
      item.examples.find(e => e.ja && stripBracketFurigana(e.ja).includes(item.term)) ??
      item.examples.find(e => e.word && e.word.includes(item.term)) ??
      item.examples[0];

    const contextWord = stripBracketFurigana(primaryExample?.word || item.term).trim();
    const contextReading = (primaryExample?.reading || '').trim();
    const fullSentence = stripBracketFurigana(primaryExample?.ja || contextWord).trim();
    const translation = (primaryExample?.translation || '').trim();

    const maskedWord = maskKanjiInText(contextWord, item.term, '＿');
    const maskedSentence = fullSentence.includes(item.term)
      ? maskKanjiInText(fullSentence, item.term, KANJI_BLANK_TOKEN)
      : KANJI_BLANK_TOKEN;

    prompts.push({
      itemId: item.id,
      unitId: item.unitId,
      character: item.term,
      meaning: item.meaning,
      on: item.on,
      kun: item.kun,
      strokeCount: strokes.length,
      contextWord,
      contextReading,
      maskedWord,
      maskedSentence,
      fullSentence,
      translation,
      available: item.available,
    });
  }

  if (options.shuffle !== false && prompts.length > 1) {
    const rand = options.seed !== undefined ? seededRandom(options.seed) : Math.random;
    for (let i = prompts.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [prompts[i], prompts[j]] = [prompts[j], prompts[i]];
    }
  }

  return prompts;
}

export function classifyWriteAttempt(input: {
  hintsUsed: number;
  wrongStrokes: number;
  guidance: WritingGuidance;
  skipped?: boolean;
}): KanjiWriteOutcomeStatus {
  if (input.skipped) return 'skipped';
  // Clean recall: 0 hints, at most 1 stray stroke, and not relying on full trace
  if (input.hintsUsed === 0 && input.wrongStrokes <= 1 && input.guidance !== 'trace') {
    return 'clean';
  }
  return 'hesitant';
}

export function summarizeWriteDrill(attempts: KanjiWriteAttempt[]): KanjiWriteDrillSummary {
  const total = attempts.length;
  let cleanCount = 0;
  let hesitantCount = 0;
  let skippedCount = 0;
  const needsPracticeIds: string[] = [];
  const importableMissedIds: string[] = [];

  for (const a of attempts) {
    if (a.status === 'clean') {
      cleanCount++;
    } else if (a.status === 'hesitant') {
      hesitantCount++;
      needsPracticeIds.push(a.itemId);
      if (a.available) importableMissedIds.push(a.itemId);
    } else {
      skippedCount++;
      needsPracticeIds.push(a.itemId);
      if (a.available) importableMissedIds.push(a.itemId);
    }
  }

  const fluencyPercent = total > 0 ? Math.round((cleanCount / total) * 100) : 0;
  return {
    total,
    cleanCount,
    hesitantCount,
    skippedCount,
    fluencyPercent,
    needsPracticeIds,
    importableMissedIds,
  };
}
