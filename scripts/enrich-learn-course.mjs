import { N5_STAR_ORDER_TRANSLATIONS } from '../content/learn/star-order-translations-n5.mjs';
import { N4_STAR_ORDER_TRANSLATIONS } from '../content/learn/star-order-translations-n4.mjs';
import { UNIT_SHUNKAN_DECKS, UNIT_MINI_SCENARIOS } from '../content/learn/unit-labs/index.mjs';

function normalizePatternKey(raw) {
  return String(raw || '')
    .replace(/\[[^\]]+\]/gu, '')
    .replace(/[〜～~\s　・／/()（）「」・+＋]/gu, '')
    .replace(/^[VNＡ-ＺA-Za-z]+(?=[ぁ-ゖァ-ヺ\p{Script=Han}])/gu, '')
    .toLowerCase()
    .trim();
}

export function resolveRelatedObjectiveIds(course) {
  const entries = course.objectives.map(o => ({
    id: o.id,
    raw: normalizePatternKey(o.pattern),
    parts: String(o.pattern || '')
      .split(/[/／・]|(?:\s+or\s+)/iu)
      .map(normalizePatternKey)
      .filter(s => s.length >= 2),
  }));
  return {
    ...course,
    objectives: course.objectives.map(o => {
      const related = o.teaching?.guide?.cheatSheet?.related;
      if (!Array.isArray(related) || !related.length) return o;
      const nextRelated = related.map(item => {
        if (item.objectiveId) return item;
        const key = normalizePatternKey(item.ja);
        if (key.length < 2) return item;
        const exact = entries.find(e => e.id !== o.id && (e.raw === key || e.parts.includes(key)));
        if (exact) return { ...item, objectiveId: exact.id };
        const partial = entries.filter(e => e.id !== o.id && e.raw.length >= 2 && (e.raw.includes(key) || key.includes(e.raw)));
        if (partial.length === 1) return { ...item, objectiveId: partial[0].id };
        return item;
      });
      return {
        ...o,
        teaching: {
          ...o.teaching,
          guide: {
            ...o.teaching.guide,
            cheatSheet: {
              ...o.teaching.guide.cheatSheet,
              related: nextRelated,
            },
          },
        },
      };
    }),
  };
}

export function attachStarOrderTranslations(course, level, language) {
  const table = level === 'n4' ? N4_STAR_ORDER_TRANSLATIONS : N5_STAR_ORDER_TRANSLATIONS;
  const mapQuestion = q => {
    if (q.kind !== 'star-order' || !q.starOrder) return q;
    const translation = table[q.id]?.[language];
    return translation ? { ...q, starOrder: { ...q.starOrder, translation } } : q;
  };
  return {
    ...course,
    objectives: course.objectives.map(o => ({ ...o, questions: o.questions.map(mapQuestion) })),
    ...(course.unitReviews ? { unitReviews: course.unitReviews.map(r => ({ ...r, questions: r.questions.map(mapQuestion) })) } : {}),
  };
}

export function enrichCoursePayload(course, level, language) {
  const enriched = resolveRelatedObjectiveIds(attachStarOrderTranslations(course, level, language));
  const shunkan = UNIT_SHUNKAN_DECKS[level]?.[language];
  const scenarios = UNIT_MINI_SCENARIOS[level]?.[language];
  return {
    ...enriched,
    ...(shunkan && Object.keys(shunkan).length ? { shunkan } : {}),
    ...(scenarios && Object.keys(scenarios).length ? { scenarios } : {}),
  };
}

export function unitLabsCounts() {
  return {
    n5: Object.keys(UNIT_SHUNKAN_DECKS.n5?.id || {}).length,
    n4: Object.keys(UNIT_SHUNKAN_DECKS.n4?.id || {}).length,
  };
}
