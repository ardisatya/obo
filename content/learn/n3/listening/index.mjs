import { MONDAI_1_2_SETS } from './mondai1-2.mjs';
import { MONDAI_3_5_SETS } from './mondai3-5.mjs';

const VERSION = '2.0.0';

export const ALL_N3_LISTENING_SPECS = [...MONDAI_1_2_SETS, ...MONDAI_3_5_SETS];

const MIN_MONDAI_CHARS = {
  task: 220,
  point: 210,
  gist: 300,
};

function findUnannotatedKanji(text) {
  if (!text || typeof text !== 'string') return [];
  const stripped = text.replace(/[\u4e00-\u9faf\u3400-\u4dbf\u3005ヶヵ々]+\[[^\[\]]+\]/g, '');
  const matches = stripped.match(/[\u4e00-\u9faf\u3400-\u4dbf\u3005]/g);
  return matches ?? [];
}

function assertAnnotated(text, context, errors) {
  const missing = findUnannotatedKanji(text);
  if (missing.length > 0) {
    errors.push(`Unannotated kanji [${[...new Set(missing)].join('')}] in ${context}: "${text.slice(0, 80)}"`);
  }
}

function countPureJpChars(text) {
  if (!text || typeof text !== 'string') return 0;
  return text.replace(/\[[^\[\]]*\]/g, '').replace(/\s+/g, '').length;
}

function unitRangeLabel(range, lang) {
  const fromNum = range.from.replace(/^U/, '');
  const toNum = range.to.replace(/^U/, '');
  return lang === 'en' ? `Units ${fromNum}–${toNum}` : `Unit ${fromNum}–${toNum}`;
}

export function compileN3Listening(lang = 'id', validObjectiveIds = null) {
  if (lang !== 'id' && lang !== 'en') {
    throw new Error(`Unsupported locale: ${lang}`);
  }
  const seenIds = new Set();
  const validationErrors = [];
  const counts4 = { a: 0, b: 0, c: 0, d: 0 };
  const counts3 = { a: 0, b: 0, c: 0 };
  let total4 = 0;
  let total3 = 0;

  const sets = ALL_N3_LISTENING_SPECS.map((spec) => {
    if (seenIds.has(spec.id)) throw new Error(`Duplicate listening set id: ${spec.id}`);
    seenIds.add(spec.id);

    if ((spec.glossary?.length ?? 0) < 5) {
      validationErrors.push(`${spec.id} glossary count ${spec.glossary?.length ?? 0} < 5`);
    }

    for (const link of spec.grammarLinks) {
      if (validObjectiveIds && !validObjectiveIds.has(link.objectiveId)) {
        throw new Error(`Invalid N3 grammar objectiveId ${link.objectiveId} in ${spec.id}`);
      }
    }

    const questions = spec.questions.map((q) => {
      assertAnnotated(q.prompt, `${q.id}.prompt`, validationErrors);

      if (q.situation) {
        for (const key of ['place', 'speakerRole', 'listenerRole', 'description']) {
          if (q.situation[key]) {
            assertAnnotated(q.situation[key], `${q.id}.situation.${key}`, validationErrors);
          }
        }
        if (q.mondai === 'utterance' && !q.situation.illustration) {
          validationErrors.push(`Missing situation.illustration in Mondai 4 question ${q.id}`);
        }
      } else if (q.mondai === 'utterance') {
        validationErrors.push(`Missing situation card in Mondai 4 question ${q.id}`);
      }

      const turnIds = new Set(q.turns.map((t) => t.id));
      let spokenChars = 0;
      for (const turn of q.turns) {
        assertAnnotated(turn.text, `${q.id}.turn.${turn.id}`, validationErrors);
        if (turn.section === 'dialogue' || turn.section === 'intro' || turn.section === 'question') {
          spokenChars += countPureJpChars(turn.text);
        }
      }

      const minChars = MIN_MONDAI_CHARS[q.mondai];
      if (minChars != null && spokenChars < minChars) {
        validationErrors.push(`${q.id} (${q.mondai}) spoken turns too short: ${spokenChars} chars < ${minChars}`);
      }

      for (const evId of q.evidenceTurnIds ?? []) {
        if (!turnIds.has(evId)) {
          throw new Error(`Unknown evidenceTurnId "${evId}" in ${q.id}`);
        }
      }
      const optionIds = new Set(q.options.map((o) => o.id));
      if (!optionIds.has(q.correctOptionId)) {
        throw new Error(`Invalid correctOptionId "${q.correctOptionId}" in ${q.id}`);
      }

      if (q.options.length === 4) {
        counts4[q.correctOptionId] = (counts4[q.correctOptionId] ?? 0) + 1;
        total4 += 1;
      } else if (q.options.length === 3) {
        counts3[q.correctOptionId] = (counts3[q.correctOptionId] ?? 0) + 1;
        total3 += 1;
      }

      const optionFeedback = {};
      for (const opt of q.options) {
        assertAnnotated(opt.text, `${q.id}.option.${opt.id}`, validationErrors);
        if (q.mondai === 'task' && !opt.visualId) {
          validationErrors.push(`Missing visualId on Mondai 1 option ${q.id}/${opt.id}`);
        }
        if (opt.audioTurnId && !turnIds.has(opt.audioTurnId)) {
          throw new Error(`Unknown audioTurnId "${opt.audioTurnId}" in ${q.id}/${opt.id}`);
        }
        const fb = q.optionFeedback?.[opt.id]?.[lang];
        if (!fb) throw new Error(`Missing optionFeedback for ${q.id}/${opt.id}/${lang}`);
        optionFeedback[opt.id] = fb;
      }

      return {
        id: q.id,
        mondai: q.mondai,
        prompt: q.prompt,
        ...(q.promptTranslation ? { promptTranslation: q.promptTranslation[lang] } : {}),
        ...(q.situation
          ? {
              situation: {
                place: q.situation.place,
                speakerRole: q.situation.speakerRole,
                listenerRole: q.situation.listenerRole,
                description: q.situation.description,
                ...(q.situation.descriptionTranslation
                  ? { descriptionTranslation: q.situation.descriptionTranslation[lang] }
                  : {}),
                ...(q.situation.illustration ? { illustration: q.situation.illustration } : {}),
              },
            }
          : {}),
        turns: q.turns.map((turn) => ({
          id: turn.id,
          role: turn.role,
          section: turn.section,
          ...(turn.choiceOptionId ? { choiceOptionId: turn.choiceOptionId } : {}),
          text: turn.text,
          ...(turn.translation ? { translation: turn.translation[lang] } : {}),
          ...(turn.pauseAfterMs != null ? { pauseAfterMs: turn.pauseAfterMs } : {}),
        })),
        options: q.options,
        audioOnlyOptions: Boolean(q.audioOnlyOptions),
        correctOptionId: q.correctOptionId,
        evidenceTurnIds: q.evidenceTurnIds,
        explanation: q.explanation[lang],
        optionFeedback,
      };
    });

    return {
      id: spec.id,
      courseId: 'jlpt-n3',
      mondai: spec.mondai,
      difficulty: spec.difficulty,
      ...(spec.audioSpeed != null ? { audioSpeed: spec.audioSpeed } : {}),
      unitRange: {
        from: spec.unitRange.from,
        to: spec.unitRange.to,
        label: unitRangeLabel(spec.unitRange, lang),
      },
      title: spec.title[lang],
      subtitle: spec.subtitle[lang],
      estimatedMinutes: spec.estimatedMinutes,
      glossary: spec.glossary.map((g) => ({
        term: g.term,
        reading: g.reading,
        meaning: g.meaning[lang],
      })),
      grammarLinks: spec.grammarLinks.map((g) => ({
        objectiveId: g.objectiveId,
        pattern: g.pattern,
        note: g.note[lang],
      })),
      questions,
    };
  });

  if (total4 > 0) {
    for (const key of ['a', 'b', 'c', 'd']) {
      const share = counts4[key] / total4;
      if (share < 0.15 || share > 0.35) {
        validationErrors.push(
          `Listening 4-opt answer distribution skewed for "${key}": ${counts4[key]}/${total4} (${Math.round(share * 100)}%)`,
        );
      }
    }
  }
  if (total3 > 0) {
    for (const key of ['a', 'b', 'c']) {
      const share = counts3[key] / total3;
      if (share < 0.2 || share > 0.45) {
        validationErrors.push(
          `Listening 3-opt answer distribution skewed for "${key}": ${counts3[key]}/${total3} (${Math.round(share * 100)}%)`,
        );
      }
    }
  }

  if (validationErrors.length > 0) {
    throw new Error(`N3 Listening validation failed (${validationErrors.length} issues):\n- ${validationErrors.join('\n- ')}`);
  }

  return {
    version: VERSION,
    courseId: 'jlpt-n3',
    language: lang,
    sets,
  };
}

