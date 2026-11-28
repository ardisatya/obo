const optionIds = ['a', 'b', 'c', 'd'];
const skills = ['form', 'meaning', 'application', 'nuance'];

export function authorGrammar(identity, data) {
  const {title, formation, rule, situation, forms, examples, usage, nuance, contrast, takeaway, correction, writing, choices, exercises, abilityPlans, wordChange} = data;
  const formationRows = forms.map(([base, formed, id, en]) => [base, formed, [id, en]]);
  const exampleRows = examples.map(([ja, id, en, contextId, contextEn, noteId, noteEn]) => [
    ja, [contextId, contextEn], [id, en], [noteId, noteEn],
  ]);
  const contrastRows = contrast.map(([ja, id, en, noteId, noteEn]) => [ja, [id, en], [noteId, noteEn]]);
  const [wrong, right, correctionId, correctionEn] = correction;
  const [promptId, promptEn, sample, sampleId, sampleEn, checkId, checkEn] = writing;
  const pool = Object.fromEntries([
    ...formationRows.map(([, ja, note], index) => ['f' + index, [ja, note]]),
    ...exampleRows.map(([ja,,, note], index) => ['e' + index, [ja, note]]),
    ...contrastRows.map(([ja,, note], index) => ['c' + index, [ja, note]]),
    ['wrong', [wrong, [correctionId, correctionEn]]],
    ['right', [right, rule]],
    ['sample', [sample, [checkId, checkEn]]],
    ...choices.map(([ja, id, en], index) => [String(index), [ja, [id, en]]]),
  ]);
  return {
    ...identity,
    ...(abilityPlans ? {abilityPlans} : {}),
    ...(wordChange ? {wordChange: {
      headings: {
        meaning: title,
        formation: ['Dari bentuk awal ke ungkapan','From the starting form to the expression'],
        examples: ['Perhatikan konteksnya','Notice the context'],
        usage: ['Dua situasi pemakaian','Two situations where it fits'],
        practice: ['Pilih ungkapan yang cocok','Choose the expression that fits'],
        summary: ['Ingat bentuk dan petunjuknya','Remember the form and its clues'],
      },
      contextNote: wordChange.contextNote,
      highlights: wordChange.highlights,
      forms: wordChange.forms,
      usageLabels: wordChange.usageLabels,
      comparisonLabels: wordChange.comparisonLabels,
      checklist: [
        {label: ['Konteks','Context'], note: usage},
        {label: ['Bentuk','Form'], note: formationRows[1][2]},
        {label: ['Makna','Meaning'], note: nuance},
      ],
      summaryForm: 0,
      meaning: {ja: exampleRows[0][0], translation: exampleRows[0][2]},
      withObject: {ja: exampleRows[0][0], translation: exampleRows[0][2]},
      withoutObject: {ja: exampleRows[2][0], translation: exampleRows[2][2]},
    }} : {}),
    title, formation, explanation: rule, pitfalls: [nuance, [correctionId, correctionEn]],
    teaching: {
      goal: title, situation, meaning: rule,
      formation: {steps: [formationRows[0]], rows: formationRows, note: formationRows[1][2]},
      examples: exampleRows,
      usage: {when: usage, nuance},
      contrast: {title: takeaway, left: contrastRows[0], right: contrastRows[1], takeaway: nuance},
      mistakes: [[wrong, right, [correctionId, correctionEn]]],
      summary: [rule, formationRows[1][2], nuance],
      production: {prompt: [promptId, promptEn], sample, translation: [sampleId, sampleEn], note: [checkId, checkEn]},
    },
    questions: exercises.map(([id, en, stem, ...keys], index) => {
      const rotation = (Number(identity.id.slice(1)) + index) % optionIds.length;
      const order = keys.slice(optionIds.length - rotation).concat(keys.slice(0, optionIds.length - rotation));
      return {
        number: index + 1, skill: skills[index], prompt: [id, en], stem,
        choices: order.map(key => {
          if (!pool[key]) throw Error('Unrecognized N4 choice ' + identity.id + ' ' + key);
          return pool[key];
        }),
        correctOptionId: optionIds[rotation],
      };
    }),
  };
}
