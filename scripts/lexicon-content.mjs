import { createHash } from 'node:crypto';

const OPTION_IDS = ['a', 'b', 'c', 'd'];

function buildQuestions(itemId, rawQuestions = []) {
  return rawQuestions.map((q, idx) => {
    const options = (q.options ?? []).map((text, oIdx) => ({
      id: OPTION_IDS[oIdx] ?? String(oIdx),
      text,
    }));
    const correctOptionId = OPTION_IDS[q.answer ?? 0] ?? 'a';
    const optionFeedback = {};
    (q.feedback ?? []).forEach((fb, oIdx) => {
      optionFeedback[OPTION_IDS[oIdx] ?? String(oIdx)] = fb;
    });
    return {
      id: `${itemId}-Q${idx + 1}`,
      prompt: q.prompt,
      stem: q.stem ?? '',
      options,
      correctOptionId,
      explanation: optionFeedback[correctOptionId] ?? '',
      optionFeedback,
    };
  });
}

export function compileLexicon(inventory, authored) {
  const readyUnits = new Set(authored?.readyUnits ?? []);
  const vocabById = new Map((authored?.vocabulary ?? []).map((v) => [v.id, v]));
  const kanjiById = new Map((authored?.kanji ?? []).map((k) => [k.id, k]));

  const items = [];
  for (const word of inventory.vocabulary ?? []) {
    const entry = vocabById.get(word.id);
    if (!entry) continue;
    items.push({
      id: word.id,
      track: 'vocabulary',
      unitId: word.unitId,
      term: word.term,
      reading: word.reading,
      meaning: entry.meaning,
      usage: entry.usage,
      examples: entry.examples ?? [],
      questions: buildQuestions(word.id, entry.questions),
    });
  }

  for (const kanji of inventory.kanji ?? []) {
    const entry = kanjiById.get(kanji.id);
    if (!entry) continue;
    items.push({
      id: kanji.id,
      track: 'kanji',
      unitId: kanji.unitId,
      term: kanji.character,
      reading: kanji.reading,
      meaning: entry.meaning,
      usage: entry.usage,
      on: kanji.on,
      kun: kanji.kun,
      example: kanji.example,
      examples: entry.examples ?? [],
      questions: buildQuestions(kanji.id, entry.questions),
    });
  }

  const contentSha256 = createHash('sha256').update(JSON.stringify(items)).digest('hex');
  return {
    courseId: inventory.courseId ?? 'jlpt-n5',
    version: '1.0.0',
    readyUnits: [...readyUnits],
    editorial: {
      method: 'authored',
      nativeHumanReviewed: false,
      contentSha256,
    },
    items,
  };
}
