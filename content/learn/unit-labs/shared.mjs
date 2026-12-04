// Shared bilingual builder for Shunkan Sakubun & Mini Writing Scenario unit batches.
// Keeps Japanese text, kanji[kana] readings, objectiveIds, and structural metadata unified across ID & EN.

export function buildUnitLabs(entries) {
  const shunkan = { id: {}, en: {} };
  const scenarios = { id: {}, en: {} };
  for (const entry of entries) {
    const { unitId, shunkan: s, scenario: sc } = entry;
    for (const lang of ['id', 'en']) {
      shunkan[lang][unitId] = {
        unitId,
        title: s.title[lang],
        subtitle: s.subtitle[lang],
        cards: s.cards.map(c => ({
          id: c.id,
          objectiveId: c.objectiveId,
          pattern: c.pattern,
          context: c.context[lang],
          prompt: c.prompt[lang],
          wordHints: c.wordHints,
          answerJa: c.answerJa,
          ...(c.alternatives?.length ? { alternatives: c.alternatives } : {}),
        })),
      };
      scenarios[lang][unitId] = {
        unitId,
        title: sc.title[lang],
        format: sc.format,
        partner: sc.partner[lang],
        register: sc.register[lang],
        incoming: {
          speaker: sc.incoming.speaker,
          ja: sc.incoming.ja,
          translation: sc.incoming.translation[lang],
        },
        missions: sc.missions.map(m => m[lang]),
        ...(sc.starterFrame ? { starterFrame: sc.starterFrame } : {}),
        modelReply: {
          ja: sc.modelReply.ja,
          translation: sc.modelReply.translation[lang],
          patternsUsed: sc.modelReply.patternsUsed,
        },
        rubric: sc.rubric.map(r => r[lang]),
      };
    }
  }
  return { shunkan, scenarios };
}

export function mergeUnitLabs(...batches) {
  const shunkan = { id: {}, en: {} };
  const scenarios = { id: {}, en: {} };
  for (const batch of batches) {
    for (const lang of ['id', 'en']) {
      Object.assign(shunkan[lang], batch.shunkan[lang]);
      Object.assign(scenarios[lang], batch.scenarios[lang]);
    }
  }
  return { shunkan, scenarios };
}
