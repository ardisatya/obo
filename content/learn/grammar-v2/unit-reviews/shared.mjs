// Shared localizer for bilingual [Indonesian, English] unit mini-review modules.
const optionIds = ['a', 'b', 'c', 'd'];

export function localizeUnitReview(review, languageIndex) {
  const pick = value => (Array.isArray(value) ? value[languageIndex] : value);
  return {
    id: review.id,
    unitId: review.unitId,
    title: pick(review.title),
    questions: review.questions.map(question => {
      const kind = question.kind ?? 'mcq';
      if (kind === 'production') {
        const prod = question.production;
        return {
          id: question.id,
          objectiveId: question.objectiveId,
          kind,
          skill: question.skill,
          prompt: pick(question.prompt),
          stem: question.stem ?? '',
          options: [],
          correctOptionId: '',
          explanation: pick(question.explanation),
          productionKey: {
            mode: prod.mode,
            ...(prod.dialogue ? { dialogue: prod.dialogue } : {}),
            template: prod.template,
            cues: prod.cues.map(cue => pick(cue)),
            ...(prod.hint ? { hint: pick(prod.hint) } : {}),
            accepted: prod.accepted,
            sample: prod.sample,
            ...(prod.traps ? { traps: prod.traps.map(trap => ({ patterns: trap.patterns, feedback: pick(trap.feedback) })) } : {}),
          },
        };
      }
      const options = question.options.map((text, index) => ({ id: optionIds[index], text: pick(text) }));
      const feedback = question.feedback.map(item => pick(item));
      const correctOrder =
        kind === 'star-order' && Array.isArray(question.correctOrder)
          ? question.correctOrder.map(item => (typeof item === 'number' ? optionIds[item] : item))
          : undefined;
      return {
        id: question.id,
        objectiveId: question.objectiveId,
        ...(kind !== 'mcq' ? { kind } : {}),
        skill: question.skill,
        prompt: pick(question.prompt),
        stem: question.stem ?? '',
        ...(question.targetText ? { targetText: question.targetText } : {}),
        ...(question.starOrder ? { starOrder: question.starOrder } : {}),
        ...(correctOrder ? { correctOrder } : {}),
        ...(question.cloze ? {
          cloze: {
            blank: question.cloze.blank,
            passage: {
              id: question.cloze.passage.id,
              ...(question.cloze.passage.title ? { title: pick(question.cloze.passage.title) } : {}),
              segments: question.cloze.passage.segments,
            },
          },
        } : {}),
        options,
        correctOptionId: optionIds[question.answer],
        explanation: feedback[question.answer],
        optionFeedback: Object.fromEntries(feedback.map((text, index) => [optionIds[index], text])),
      };
    }),
  };
}
