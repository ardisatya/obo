/**
 * Shared validation and cumulative review builders for JLPT Learn course compilers.
 */

const OPTION_IDS = ['a', 'b', 'c', 'd'];

export function validateAnnotated(text, label = 'annotated') {
  if (typeof text !== 'string') {
    throw new Error(`${label}: expected annotated string`);
  }
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '[') {
      depth++;
      if (depth > 1) throw new Error(`${label}: nested furigana bracket in "${text}"`);
    } else if (ch === ']') {
      depth--;
      if (depth < 0) throw new Error(`${label}: unmatched closing bracket in "${text}"`);
    }
  }
  if (depth !== 0) {
    throw new Error(`${label}: unclosed furigana bracket in "${text}"`);
  }
}

export function validateTeaching(teaching, label = 'teaching') {
  if (!teaching || typeof teaching !== 'object') {
    throw new Error(`${label}: teaching payload must be an object`);
  }
  if (!teaching.meaning || typeof teaching.meaning !== 'string') {
    throw new Error(`${label}: missing teaching.meaning`);
  }
  if (!teaching.formation || !Array.isArray(teaching.formation.rows) || teaching.formation.rows.length === 0) {
    throw new Error(`${label}: teaching.formation.rows must be a non-empty array`);
  }
  if (!Array.isArray(teaching.examples) || teaching.examples.length === 0) {
    throw new Error(`${label}: teaching.examples must be a non-empty array`);
  }
  if (!Array.isArray(teaching.summary) || teaching.summary.length === 0) {
    throw new Error(`${label}: teaching.summary must be a non-empty array`);
  }
}

export function validatePracticeQuestion(question, label = 'question') {
  if (!question || typeof question !== 'object') {
    throw new Error(`${label}: question must be an object`);
  }
  if (!question.id || !question.prompt || !question.explanation) {
    throw new Error(`${label}: missing required id/prompt/explanation`);
  }
  const kind = question.kind ?? 'mcq';
  if (kind === 'production') {
    if (!Array.isArray(question.options) || question.options.length !== 0 || question.correctOptionId !== '') {
      throw new Error(`${label}: production question must have empty options and empty correctOptionId`);
    }
    if (!question.productionKey || !Array.isArray(question.productionKey.accepted) || question.productionKey.accepted.length === 0) {
      throw new Error(`${label}: production question requires productionKey.accepted`);
    }
    return;
  }

  if (!Array.isArray(question.options) || question.options.length !== 4) {
    throw new Error(`${label}: choice question must have 4 options`);
  }
  const ids = new Set(question.options.map((o) => o.id));
  if (ids.size !== 4 || !OPTION_IDS.every((id) => ids.has(id))) {
    throw new Error(`${label}: choice question options must use unique ids a,b,c,d`);
  }
  if (!OPTION_IDS.includes(question.correctOptionId)) {
    throw new Error(`${label}: invalid correctOptionId "${question.correctOptionId}"`);
  }

  if (kind === 'star-order') {
    if (
      !question.starOrder ||
      !Array.isArray(question.correctOrder) ||
      question.correctOrder.length !== 4 ||
      question.correctOrder[question.starOrder.starSlot] !== question.correctOptionId
    ) {
      throw new Error(`${label}: star-order question has mismatched starOrder/correctOrder/correctOptionId`);
    }
  }

  if (question.optionFeedback && typeof question.optionFeedback === 'object') {
    const seen = new Set();
    for (const id of OPTION_IDS) {
      const fb = String(question.optionFeedback[id] ?? '').trim();
      if (!fb) continue;
      if (seen.has(fb)) {
        throw new Error(`${label}: duplicate optionFeedback detected across options`);
      }
      seen.add(fb);
    }
  }
}

export function buildCumulativeReviews(units, objectives, options = {}) {
  const milestones = options.milestones ?? [5, 10, 15, 20];
  const reviewQuestionCount = options.reviewQuestionCount ?? 20;
  const titleFor =
    options.titleFor ??
    ((index, count) => `Review ${index + 1} · Unit 01–${String(count).padStart(2, '0')}`);

  const objectivesByUnit = new Map();
  for (const obj of objectives) {
    if (!objectivesByUnit.has(obj.unitId)) objectivesByUnit.set(obj.unitId, []);
    objectivesByUnit.get(obj.unitId).push(obj);
  }

  const reviews = [];
  for (let i = 0; i < milestones.length; i++) {
    const milestone = milestones[i];
    const coveredUnits = units.slice(0, milestone);
    if (coveredUnits.length < milestone) continue;
    const unitIds = coveredUnits.map((u) => u.id);

    // Collect MCQ / star-order / cloze questions across covered units (skipping production for fast review flow)
    const poolByUnit = unitIds.map((uId) => {
      const objs = objectivesByUnit.get(uId) ?? [];
      return objs.flatMap((o) =>
        o.questions
          .filter((q) => (q.kind ?? 'mcq') !== 'production')
          .map((q) => q.id)
      );
    });

    const picked = [];
    const seen = new Set();
    let round = 0;
    while (picked.length < reviewQuestionCount) {
      let added = false;
      for (const unitPool of poolByUnit) {
        if (picked.length >= reviewQuestionCount) break;
        const candidate = unitPool[round];
        if (candidate && !seen.has(candidate)) {
          seen.add(candidate);
          picked.push(candidate);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }

    reviews.push({
      id: `R${String(i + 1).padStart(2, '0')}`,
      title: titleFor(i, milestone),
      unitIds,
      questionIds: picked,
    });
  }

  return reviews;
}
