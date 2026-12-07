// Single-source bilingual authoring compiler for Vocabulary v2 (Waves 1–8).
// Authors write one unit module per unit (content/learn/vocabulary-v2/{n5|n4}/uXX.mjs)
// with shared Japanese text & linguistic metadata plus [id, en] localized pairs.
// Deterministic fields (pitch, verb conjugations, transitivity pair links) auto-fill when omitted.

import { annotateTerm, conjugateAnnotatedVerb } from './shared-linguistics.mjs';
import { TRANSITIVITY_PAIRS } from './sensei-notes.mjs';
import { lookupPitch } from './pitch-accent.mjs';

const VERB_POS = new Set(['verb-1', 'verb-2', 'verb-3']);

function pickLocale(value, locale, label) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && value.length === 2 && typeof value[0] === 'string' && typeof value[1] === 'string') {
    return locale === 'en' ? value[1] : value[0];
  }
  throw Error(`Expected string or [id, en] pair for ${label}`);
}

/** Ergonomic helper for authoring bilingual MCQ or production questions inside a single-source unit file. */
export function bilingualQ(prompt, stem, options, answer, feedback, extra = {}) {
  return { prompt, stem, options, answer, feedback, ...extra };
}

/**
 * Compile a single-source bilingual unit array into localized VocabV2Entry[] for 'id' or 'en'.
 *
 * Expected entry shape:
 * {
 *   id: 'V041',
 *   meaning: ['id', 'en'],
 *   usage: ['id', 'en'],
 *   guide: {
 *     pos: 'noun' | 'verb-1' | ...,
 *     posLabel?: ['id', 'en'],
 *     register?: 'polite' | 'neutral' | 'casual' | 'formal',
 *     transitivity?: 'intransitive' | 'transitive' | 'both',
 *     pitch?: { pattern, downstep, label },       // optional: auto-filled from pitch-accent.json
 *     conjugations?: { masu, te, nai, plainPast? }, // optional: auto-filled for verbs
 *     pair?: { itemId?, term, reading, role, note?: ['id', 'en'] }, // optional: auto-filled from TRANSITIVITY_PAIRS
 *     collocations: [{ ja, translation: ['id', 'en'] }, ...],
 *     trap?: { wrong?, right?, note: ['id', 'en'] },
 *     nuance?: [{ compareTerm, compareReading?, diff: ['id', 'en'] }, ...],
 *     kanjiLinks?: [{ character, kanjiId?, meaning: ['id', 'en'] }, ...],
 *   },
 *   examples: [{ context: ['id', 'en'], ja, translation: ['id', 'en'] }, ...],
 *   questions: [bilingualQ(...), bilingualQ(...)],
 * }
 */
export function compileBilingualUnit(rawEntries, { unitId, locale, inventoryItems = [] }) {
  const byId = new Map(inventoryItems.map(item => [item.id, item]));
  const byTerm = new Map(inventoryItems.map(item => [item.term, item]));

  return rawEntries.map(entry => {
    const tag = `${unitId}/${entry.id}`;
    const orig = byId.get(entry.id);
    const term = orig?.term ?? '';
    const reading = orig?.reading ?? '';
    const rawGuide = entry.guide ?? {};
    const pos = rawGuide.pos;
    const isVerb = VERB_POS.has(pos);

    // 1. Pitch accent: explicit override > verified 100% dataset
    const pitch = rawGuide.pitch ?? (term ? lookupPitch(term, reading) : undefined);

    // 2. Verb conjugations: explicit override > deterministic morphology
    let conjugations = rawGuide.conjugations;
    if (!conjugations && isVerb && term) {
      conjugations = conjugateAnnotatedVerb(annotateTerm(term, reading), pos);
    }

    // 3. Transitivity & pair: explicit override > TRANSITIVITY_PAIRS registry with auto in-unit itemId
    const regPair = term ? TRANSITIVITY_PAIRS[term] : undefined;
    const transitivity = rawGuide.transitivity ?? regPair?.transitivity;
    let pair;
    if (rawGuide.pair) {
      const targetInUnit = byTerm.get(rawGuide.pair.term);
      pair = {
        ...(rawGuide.pair.itemId ? { itemId: rawGuide.pair.itemId } : targetInUnit ? { itemId: targetInUnit.id } : {}),
        term: rawGuide.pair.term,
        reading: rawGuide.pair.reading,
        role: rawGuide.pair.role,
        ...(rawGuide.pair.note ? { note: pickLocale(rawGuide.pair.note, locale, `${tag}.guide.pair.note`) } : {}),
      };
    } else if (regPair) {
      const targetInUnit = byTerm.get(regPair.pairTerm);
      pair = {
        ...(targetInUnit ? { itemId: targetInUnit.id } : {}),
        term: regPair.pairTerm,
        reading: regPair.pairReading,
        role: regPair.pairRole,
        note: locale === 'en' ? regPair.enNote : regPair.idNote,
      };
    }

    const collocations = rawGuide.collocations?.map((col, idx) => ({
      ja: col.ja,
      translation: pickLocale(col.translation, locale, `${tag}.guide.collocations[${idx}].translation`),
    }));

    const trap = rawGuide.trap
      ? {
          ...(rawGuide.trap.wrong ? { wrong: pickLocale(rawGuide.trap.wrong, locale, `${tag}.guide.trap.wrong`) } : {}),
          ...(rawGuide.trap.right ? { right: pickLocale(rawGuide.trap.right, locale, `${tag}.guide.trap.right`) } : {}),
          note: pickLocale(rawGuide.trap.note, locale, `${tag}.guide.trap.note`),
        }
      : undefined;

    const nuance = rawGuide.nuance?.map((n, idx) => ({
      compareTerm: n.compareTerm,
      ...(n.compareReading ? { compareReading: n.compareReading } : {}),
      diff: pickLocale(n.diff, locale, `${tag}.guide.nuance[${idx}].diff`),
    }));

    const kanjiLinks = rawGuide.kanjiLinks?.map((k, idx) => ({
      character: k.character,
      ...(k.kanjiId ? { kanjiId: k.kanjiId } : {}),
      meaning: pickLocale(k.meaning, locale, `${tag}.guide.kanjiLinks[${idx}].meaning`),
    }));

    const guide = {
      pos,
      ...(rawGuide.posLabel ? { posLabel: pickLocale(rawGuide.posLabel, locale, `${tag}.guide.posLabel`) } : {}),
      ...(transitivity ? { transitivity } : {}),
      ...(rawGuide.register ? { register: rawGuide.register } : {}),
      ...(pitch ? { pitch } : {}),
      ...(conjugations ? { conjugations } : {}),
      ...(pair ? { pair } : {}),
      ...(collocations?.length ? { collocations } : {}),
      ...(trap ? { trap } : {}),
      ...(nuance?.length ? { nuance } : {}),
      ...(kanjiLinks?.length ? { kanjiLinks } : {}),
    };

    const examples = (entry.examples ?? []).map((ex, idx) => ({
      ...(ex.context ? { context: pickLocale(ex.context, locale, `${tag}.examples[${idx}].context`) } : {}),
      ja: ex.ja,
      translation: pickLocale(ex.translation, locale, `${tag}.examples[${idx}].translation`),
    }));

    const questions = entry.questions?.map((q, idx) => {
      const qTag = `${tag}.questions[${idx}]`;
      if (q.kind === 'production') {
        return {
          ...q,
          prompt: pickLocale(q.prompt, locale, `${qTag}.prompt`),
          explanation: pickLocale(q.explanation, locale, `${qTag}.explanation`),
          productionKey: {
            ...q.productionKey,
            ...(q.productionKey?.hint ? { hint: pickLocale(q.productionKey.hint, locale, `${qTag}.hint`) } : {}),
            ...(q.productionKey?.cues
              ? { cues: q.productionKey.cues.map((c, ci) => pickLocale(c, locale, `${qTag}.cues[${ci}]`)) }
              : {}),
          },
        };
      }
      return {
        prompt: pickLocale(q.prompt, locale, `${qTag}.prompt`),
        stem: q.stem,
        options: q.options.map((opt, oi) => pickLocale(opt, locale, `${qTag}.options[${oi}]`)),
        answer: q.answer,
        feedback: q.feedback.map((fb, fi) => pickLocale(fb, locale, `${qTag}.feedback[${fi}]`)),
        ...(q.hideFurigana ? { hideFurigana: true } : {}),
        ...(q.skill ? { skill: q.skill } : {}),
        ...(q.targetText ? { targetText: q.targetText } : {}),
      };
    });

    return {
      id: entry.id,
      meaning: pickLocale(entry.meaning, locale, `${tag}.meaning`),
      usage: pickLocale(entry.usage, locale, `${tag}.usage`),
      guide,
      examples,
      ...(questions ? { questions } : {}),
    };
  });
}
