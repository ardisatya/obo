const pair = (id, en) => [id, en];
const plain = text => text.replace(/\[[^\]]+\]/gu, '');
const stopWords = new Set(['the', 'and', 'for', 'with', 'from', 'into', 'that', 'one', 'something', 'someone']);
const glossWords = gloss => new Set(gloss.toLowerCase().match(/[a-z]+/gu)?.filter(word => word.length >= 3 && !stopWords.has(word)) ?? []);

function question(prompt, stem, choices, rotation, hideFurigana = false) {
  const offset = rotation % choices.length;
  const split = choices.length - offset;
  return {
    prompt, stem, answer: offset,
    choices: choices.slice(split).concat(choices.slice(0, split)),
    ...(hideFurigana ? {hideFurigana: true} : {}),
  };
}

function vocabularyAlternatives(target, unit, rotation) {
  const words = glossWords(target.source.meaningEn);
  const seen = [new Set([target.meaning[0]]), new Set([target.meaning[1]])];
  const choicePool = unit.filter(row => row !== target && ![...glossWords(row.source.meaningEn)].some(word => words.has(word)));
  const ordered = [
    ...choicePool.filter(row => row.source.form === target.source.form),
    ...choicePool.filter(row => row.source.form !== target.source.form),
  ];
  const offset = rotation % 7;
  const preferred = ordered.slice(0, 9);
  const options = [];
  for (const option of [...preferred.slice(offset), ...preferred.slice(0, offset), ...ordered.slice(9)]) {
    if (option.meaning.some((gloss, index) => seen[index].has(gloss))) continue;
    options.push(option);
    option.meaning.forEach((gloss, index) => seen[index].add(gloss));
    if (options.length === 3) return options;
  }
  throw Error('N4 vocabulary needs three distinct alternatives: ' + target.source.id);
}

export function authorVocabulary(inventory, rows) {
  const byTerm = new Map(inventory.map(item => [item.term, item]));
  const entries = rows.map(([term, meaningId, before, target, after, id, en, phrase]) => {
    const source = byTerm.get(term);
    if (!source || plain(target) !== term) throw Error('N4 vocabulary example and source disagree: ' + term);
    return {source, meaning: pair(meaningId, source.meaningEn), before, target, after, translation: pair(id, en), phrase};
  });
  return entries.map(entry => {
    const {source, meaning, before, target, after, translation, phrase} = entry;
    const order = Number(source.id.slice(1));
    const [id, en] = meaning;
    const explanation = pair(
      `Ungkapan 「${phrase}」 memakai ${target} dengan makna “${id}”.`,
      `In 「${phrase}」, ${target} means “${en}”.`,
    );
    const examples = [{ja: before + target + after, translation}];
    const choices = (useMeaning) => [
      [useMeaning ? meaning : target, ...explanation],
      ...vocabularyAlternatives(entry, entries, order + (useMeaning ? 0 : 3)).map(option => [
        useMeaning ? option.meaning : option.target,
        `${option.target} berarti “${option.meaning[0]}”. Pada konteks ini, ${target} berarti “${id}”.`,
        `${option.target} means “${option.meaning[1]}”. Here ${target} means “${en}”.`,
      ]),
    ];
    return {
      id: source.id, meaning, examples,
      usage: pair(`Perhatikan pemakaian 「${phrase}」. ${target} di sini berarti “${id}”.`, `Notice the usage 「${phrase}」. Here ${target} means “${en}”.`),
      questions: [
        question(pair(`Apa arti ${target} dalam ungkapan ini?`, `What does ${target} mean in this expression?`), phrase, choices(true), order),
        question(pair(`Lengkapi kalimat yang berarti “${translation[0]}”`, `Complete the sentence meaning “${translation[1]}”`), before + '（　）' + after, choices(false), order + 1),
      ],
    };
  });
}

export function authorKanji(inventory, rows) {
  const byKanji = new Map(inventory.map(item => [item.character, item]));
  return rows.map(([character, meaningId, first, second], index) => {
    const source = byKanji.get(character);
    if (!source || first[0] !== source.example || first[1] !== source.reading) throw Error('N4 kanji example and source disagree: ' + character);
    const [word, reading, , , , annotated, wordGlossId, wordGlossEn] = first;
    const [other, otherReading, , , , otherAnnotated] = second;
    if (word === other || [first, second].some(example => plain(example[5]) !== example[0] || !plain(example[2]).includes(example[0]))) {
      throw Error('N4 kanji needs two distinct words in context: ' + character);
    }
    const meaning = pair(meaningId, source.meaningEn);
    const examples = [first, second].map(([word, reading, ja, id, en]) => ({word, reading, ja, translation: pair(id, en)}));
    const neighbors = rows.filter(row => row[0] !== character);
    const distinct = (candidates, key, match, count) => {
      const selected = [];
      const seen = new Set([match]);
      for (const candidate of candidates) {
        const value = key(candidate);
        if (seen.has(value)) continue;
        selected.push(candidate);
        seen.add(value);
        if (selected.length === count) break;
      }
      return selected;
    };
    const sequence = neighbors.slice(index % neighbors.length).concat(neighbors.slice(0, index % neighbors.length));
    const meaningPool = new Set(glossWords(wordGlossEn));
    const candidates = sequence.map(row => row[2]).filter(example => example[7] !== wordGlossEn && ![...glossWords(example[7])].some(word => meaningPool.has(word)));
    const meaningChoices = [[pair(wordGlossId, wordGlossEn),
      `Dalam kalimat ini, ${annotated} berarti “${wordGlossId}”.`,
      `In this sentence, ${annotated} means “${wordGlossEn}”.`,
    ], ...distinct(candidates, example => example[6], wordGlossId, 3).map(example => [
      pair(example[6], example[7]), `“${example[6]}” cocok untuk ${example[5]}. Kalimat ini memakai ${annotated}.`,
      `“${example[7]}” matches ${example[5]}. The sentence uses ${annotated}.`,
    ])];
    const readingChoices = [[otherReading, `${otherAnnotated} dibaca ${otherReading}.`, `${otherAnnotated} is read ${otherReading}.`],
      ...distinct([first, ...sequence.map(row => row[3])], example => example[1], otherReading, 3).map(example => [
        example[1], `${example[1]} adalah bacaan ${example[5]}. Untuk ${other}, gunakan ${otherReading}.`,
        `${example[1]} reads ${example[5]}. For ${other}, use ${otherReading}.`,
      ])];
    return {
      id: source.id, meaning, examples,
      usage: pair(
        `Perhatikan bacaan dalam dua kata yang memuat ${character}. Bacaan ${word} adalah ${reading}, dan bacaan ${other} adalah ${otherReading}.`,
        `Compare the readings in two words containing ${character}. Read ${word} as ${reading} and ${other} as ${otherReading}.`,
      ),
      questions: [
        question(pair(`Apa arti ${annotated} dalam kalimat ini?`, `What does ${annotated} mean in this sentence?`), first[2], meaningChoices, index),
        question(pair(`Pilih bacaan kata ${other} dalam kalimat.`, `Choose the reading of ${other} in the sentence.`), second[2], readingChoices, index + 1, true),
      ],
    };
  });
}
