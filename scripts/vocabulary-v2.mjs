import { loadVocabV2Units } from '../content/learn/vocabulary-v2/index.mjs';

const VALID_POS = new Set([
  'noun', 'verb-1', 'verb-2', 'verb-3',
  'i-adj', 'na-adj', 'adverb', 'pronoun',
  'counter', 'conjunction', 'particle', 'expression',
]);
const VALID_TRANSITIVITY = new Set(['intransitive', 'transitive', 'both']);
const VALID_REGISTER = new Set(['polite', 'neutral', 'casual', 'formal']);
const TRICKY_NA_ADJ = new Set(['きれい', '嫌い', '有名', '静か', '元気', '好き', '上手', '下手', '便利']);
const BOILERPLATE_PATTERNS = [
  /jangan menerjemahkan susunan bahasa Jepang secara kata per kata/iu,
  /bila termasuk な-adjektiva/iu,
  /^Perhatikan pemakaian 「/u,
  /^Notice the usage 「/u,
  /Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain/iu,
];

const stripAnnotations = (text) => String(text || '').replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1');
const normalizeJa = (text) => stripAnnotations(text).replace(/[\s　、。！？,.!?「」『』（）()・〜~]+/gu, '');

function requireText(value, label) {
  if (typeof value !== 'string' || !value.trim() || /\uFFFD|\?\?|TODO|PLACEHOLDER|<[^>]+>/iu.test(value)) {
    throw Error(`Vocabulary v2 invalid text (${label})`);
  }
}

export function validateLexiconAnnotation(text, label) {
  requireText(text, label);
  const plain = text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu, '');
  if (/[\[\]<>]/u.test(plain)) {
    throw Error(`Vocabulary v2 malformed kanji[kana] annotation (${label}): ${text}`);
  }
}

function resolveKanjiLinks(term, explicitLinks, kanjiMap, locale) {
  const seen = new Set();
  const links = [];
  if (Array.isArray(explicitLinks)) {
    for (const link of explicitLinks) {
      if (!link?.character || seen.has(link.character)) continue;
      seen.add(link.character);
      const found = kanjiMap.get(link.character);
      links.push({
        character: link.character,
        ...(link.kanjiId ? { kanjiId: link.kanjiId } : found?.id ? { kanjiId: found.id } : {}),
        meaning: link.meaning || (locale === 'en' ? found?.meaningEn : found?.meaning) || found?.meaningEn || '',
      });
    }
  }
  for (const ch of [...term]) {
    if (!/\p{Script=Han}/u.test(ch) || seen.has(ch)) continue;
    const found = kanjiMap.get(ch);
    if (!found) continue;
    seen.add(ch);
    links.push({
      character: ch,
      kanjiId: found.id,
      meaning: (locale === 'en' ? found.meaningEn : found.meaning) || found.meaningEn || '',
    });
  }
  return links.filter(l => l.meaning);
}

function normalizeQuestion(entryId, q, index) {
  const id = `${entryId}-Q${index + 1}`;
  validateLexiconAnnotation(q.prompt, `${id} prompt`);
  if (typeof q.stem !== 'string') throw Error(`${id} stem must be a string`);
  if (q.stem) validateLexiconAnnotation(q.stem, `${id} stem`);
  const kind = q.kind ?? 'mcq';
  if (kind === 'production') {
    if (!q.productionKey || !Array.isArray(q.productionKey.template) || !Array.isArray(q.productionKey.accepted)) {
      throw Error(`${id} production question missing productionKey`);
    }
    requireText(q.explanation, `${id} explanation`);
    return {
      id,
      kind: 'production',
      prompt: q.prompt,
      stem: q.stem,
      ...(q.targetText ? { targetText: q.targetText } : {}),
      ...(q.skill ? { skill: q.skill } : { skill: 'form' }),
      ...(q.hideFurigana ? { hideFurigana: true } : {}),
      options: [],
      correctOptionId: '',
      productionKey: q.productionKey,
      explanation: q.explanation,
      optionFeedback: {},
    };
  }
  if (!Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options).size !== 4) {
    throw Error(`${id} requires 4 unique options`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    throw Error(`${id} invalid answer index`);
  }
  if (!Array.isArray(q.feedback) || q.feedback.length !== 4 || new Set(q.feedback).size !== 4) {
    throw Error(`${id} requires 4 unique feedback items`);
  }
  q.options.forEach((opt, i) => validateLexiconAnnotation(opt, `${id} option[${i}]`));
  q.feedback.forEach((fb, i) => validateLexiconAnnotation(fb, `${id} feedback[${i}]`));
  return {
    id,
    prompt: q.prompt,
    stem: q.stem,
    ...(q.targetText ? { targetText: q.targetText } : {}),
    skill: q.skill ?? (index === 0 ? 'meaning' : 'application'),
    ...(q.hideFurigana ? { hideFurigana: true } : {}),
    options: q.options.map((text, n) => ({ id: 'abcd'[n], text })),
    correctOptionId: 'abcd'[q.answer],
    explanation: q.feedback[q.answer],
    optionFeedback: Object.fromEntries(q.feedback.map((text, n) => ['abcd'[n], text])),
  };
}

export function validateVocabV2Entry(entry, baseItem, locale, unitId) {
  const tag = `${locale}/${unitId}/${entry?.id ?? 'unknown'}`;
  requireText(entry?.id, `${tag} id`);
  if (entry.meaning !== undefined) requireText(entry.meaning, `${tag} meaning`);
  if (entry.usage !== undefined) {
    validateLexiconAnnotation(entry.usage, `${tag} usage`);
    for (const pattern of BOILERPLATE_PATTERNS) {
      if (pattern.test(entry.usage)) {
        throw Error(`${tag} usage contains banned boilerplate template text`);
      }
    }
  }
  const guide = entry.guide;
  if (!guide || !VALID_POS.has(guide.pos)) {
    throw Error(`${tag} guide.pos is required and must be valid`);
  }
  if (guide.transitivity && !VALID_TRANSITIVITY.has(guide.transitivity)) {
    throw Error(`${tag} invalid guide.transitivity`);
  }
  if (guide.register && !VALID_REGISTER.has(guide.register)) {
    throw Error(`${tag} invalid guide.register`);
  }
  if (['verb-1', 'verb-2', 'verb-3'].includes(guide.pos)) {
    if (!guide.conjugations?.masu || !guide.conjugations?.te || !guide.conjugations?.nai) {
      throw Error(`${tag} verb requires guide.conjugations (masu, te, nai)`);
    }
    validateLexiconAnnotation(guide.conjugations.masu, `${tag} masu`);
    validateLexiconAnnotation(guide.conjugations.te, `${tag} te`);
    validateLexiconAnnotation(guide.conjugations.nai, `${tag} nai`);
    if (guide.conjugations.plainPast) validateLexiconAnnotation(guide.conjugations.plainPast, `${tag} plainPast`);
  }
  if (baseItem && TRICKY_NA_ADJ.has(baseItem.term) && !guide.trap?.note) {
    throw Error(`${tag} tricky na-adjective (${baseItem.term}) requires guide.trap`);
  }
  if (guide.pair) {
    requireText(guide.pair.term, `${tag} pair.term`);
    requireText(guide.pair.reading, `${tag} pair.reading`);
    if (guide.pair.note) validateLexiconAnnotation(guide.pair.note, `${tag} pair.note`);
  }
  if (guide.pitch) {
    requireText(guide.pitch.pattern, `${tag} pitch.pattern`);
  }
  if (guide.collocations) {
    if (!Array.isArray(guide.collocations) || !guide.collocations.length) {
      throw Error(`${tag} guide.collocations must be non-empty when present`);
    }
    guide.collocations.forEach((col, i) => {
      validateLexiconAnnotation(col.ja, `${tag} collocation[${i}].ja`);
      requireText(col.translation, `${tag} collocation[${i}].translation`);
    });
  }
  if (guide.trap) {
    if (guide.trap.wrong) validateLexiconAnnotation(guide.trap.wrong, `${tag} trap.wrong`);
    if (guide.trap.right) validateLexiconAnnotation(guide.trap.right, `${tag} trap.right`);
    validateLexiconAnnotation(guide.trap.note, `${tag} trap.note`);
  }
  if (guide.nuance) {
    guide.nuance.forEach((n, i) => {
      validateLexiconAnnotation(n.compareTerm, `${tag} nuance[${i}].compareTerm`);
      validateLexiconAnnotation(n.diff, `${tag} nuance[${i}].diff`);
    });
  }

  if (!Array.isArray(entry.examples) || entry.examples.length < 2 || entry.examples.length > 3) {
    throw Error(`${tag} requires 2 to 3 examples`);
  }
  const normalizedExamples = new Set();
  entry.examples.forEach((ex, i) => {
    validateLexiconAnnotation(ex.ja, `${tag} example[${i}].ja`);
    requireText(ex.translation, `${tag} example[${i}].translation`);
    if (ex.context) requireText(ex.context, `${tag} example[${i}].context`);
    normalizedExamples.add(normalizeJa(ex.ja));
  });
  if (normalizedExamples.size !== entry.examples.length) {
    throw Error(`${tag} examples must be distinct`);
  }

  if (entry.questions) {
    if (!Array.isArray(entry.questions) || entry.questions.length < 2) {
      throw Error(`${tag} requires at least 2 questions when authored`);
    }
    for (let i = 0; i < entry.questions.length; i++) {
      const q = entry.questions[i];
      const normalized = normalizeQuestion(entry.id, q, i);
      // Reject verbatim recycling of lesson example sentences in fill-in-the-blank stems.
      if (normalized.stem && normalized.stem.includes('（　）') && normalized.kind !== 'production') {
        const answerText = normalized.options.find(o => o.id === normalized.correctOptionId)?.text ?? '';
        const reconstructed = normalizeJa(normalized.stem.replace('（　）', answerText));
        if (normalizedExamples.has(reconstructed)) {
          throw Error(`${tag} Q${i + 1} recycles a lesson example verbatim (${normalized.stem})`);
        }
      }
    }
  }
}

export async function attachVocabularyV2(lexiconResource, inventory, level, locale) {
  const units = await loadVocabV2Units(level, locale);
  if (!units.length) return { resource: lexiconResource, attached: 0, units: 0 };

  // Build kanji lookup map combining inventory kanji and localized meanings from lexiconResource
  const kanjiMeaningById = new Map(
    lexiconResource.items.filter(item => item.track === 'kanji').map(item => [item.id, item.meaning])
  );
  const kanjiMap = new Map(
    (inventory.kanji ?? []).map(k => [
      k.character,
      { id: k.id, meaning: kanjiMeaningById.get(k.id) ?? k.meaningEn, meaningEn: k.meaningEn },
    ])
  );

  const readySet = new Set(lexiconResource.readyUnits ?? []);
  const byId = new Map();
  for (const unit of units) {
    if (!readySet.has(unit.unitId)) continue;
    for (const entry of unit.entries) {
      if (byId.has(entry.id)) throw Error(`Duplicate Vocabulary v2 entry: ${level}/${locale}/${entry.id}`);
      byId.set(entry.id, { unitId: unit.unitId, entry });
    }
  }

  let attached = 0;
  const items = lexiconResource.items.map(item => {
    if (item.track !== 'vocabulary') return item;
    const match = byId.get(item.id);
    if (!match) return item;
    const { unitId, entry } = match;
    if (unitId !== item.unitId) {
      throw Error(`Vocabulary v2 unit mismatch for ${item.id}: expected ${item.unitId}, got ${unitId}`);
    }
    validateVocabV2Entry(entry, item, locale, unitId);
    const kanjiLinks = resolveKanjiLinks(item.term, entry.guide.kanjiLinks, kanjiMap, locale);
    const guide = {
      ...entry.guide,
      ...(kanjiLinks.length ? { kanjiLinks } : {}),
    };
    const questions = entry.questions
      ? entry.questions.map((q, i) => normalizeQuestion(item.id, q, i))
      : item.questions;
    attached++;
    return {
      ...item,
      ...(entry.meaning ? { meaning: entry.meaning } : {}),
      ...(entry.usage ? { usage: entry.usage } : {}),
      examples: entry.examples,
      guide,
      questions,
    };
  });

  if (attached !== byId.size) {
    const known = new Set(lexiconResource.items.filter(i => i.track === 'vocabulary').map(i => i.id));
    const unknown = [...byId.keys()].filter(id => !known.has(id));
    throw Error(`Vocabulary v2 unknown item IDs in ${level}/${locale}: ${unknown.join(', ')}`);
  }

  return { resource: { ...lexiconResource, items }, attached, units: units.length };
}
