import assert from 'node:assert/strict';
import test from 'node:test';
import type { LexiconItem } from '../lexicon-shared';
import {
  KANJI_BLANK_TOKEN,
  buildKanjiWritePrompts,
  classifyWriteAttempt,
  maskKanjiInText,
  stripBracketFurigana,
  summarizeWriteDrill,
} from './kanji-write-drill';

const sampleItems: LexiconItem[] = [
  {
    id: 'K001',
    track: 'kanji',
    unitId: 'U01',
    term: '日',
    reading: '',
    meaning: 'hari; matahari',
    sourceMeaningEn: 'day; sun',
    usage: '',
    on: 'ニチ・ジツ',
    kun: 'ひ・か',
    examples: [
      {
        word: '日本',
        reading: 'にほん',
        ja: '日本[にほん]から来[き]ました。',
        translation: 'Saya berasal dari Jepang.',
      },
    ],
    available: true,
    questionCount: 2,
  },
  {
    id: 'K002',
    track: 'kanji',
    unitId: 'U01',
    term: '本',
    reading: '',
    meaning: 'buku; asal',
    sourceMeaningEn: 'book; origin',
    usage: '',
    on: 'ホン',
    kun: 'もと',
    examples: [
      {
        word: '日本',
        reading: 'にほん',
        ja: '日本[にほん]語[ご]の本[ほん]です。',
        translation: 'Ini buku bahasa Jepang.',
      },
    ],
    available: true,
    questionCount: 2,
  },
  {
    id: 'K003',
    track: 'kanji',
    unitId: 'U01',
    term: '人',
    reading: '',
    meaning: 'orang',
    sourceMeaningEn: 'person',
    usage: '',
    on: 'ジン・ニン',
    kun: 'ひと',
    examples: [
      {
        word: 'あの人',
        reading: 'あのひと',
        ja: 'あの人[ひと]は先生[せんせい]です。',
        translation: 'Orang itu adalah guru.',
      },
    ],
    available: false,
    questionCount: 0,
  },
];

test('strips bracketed furigana and masks target kanji cleanly without leaking answers', () => {
  assert.equal(stripBracketFurigana('日本[にほん]から来[き]ました。'), '日本から来ました。');
  assert.equal(
    maskKanjiInText('日本[にほん]から来[き]ました。', '日'),
    `${KANJI_BLANK_TOKEN}本から来ました。`,
  );
  assert.equal(maskKanjiInText('日本', '本', '＿'), '日＿');
});

test('builds deterministic shuffled Write-from-Context prompts for all writable kanji', () => {
  const prompts = buildKanjiWritePrompts(sampleItems, { shuffle: true, seed: 42 });
  assert.equal(prompts.length, 3);
  const sun = prompts.find(p => p.character === '日')!;
  assert.equal(sun.strokeCount, 4);
  assert.equal(sun.maskedWord, '＿本');
  assert.equal(sun.maskedSentence, `${KANJI_BLANK_TOKEN}本から来ました。`);
  assert.equal(sun.fullSentence, '日本から来ました。');
  assert.equal(sun.contextReading, 'にほん');
  assert.equal(sun.maskedSentence.includes('日'), false);
});

test('classifies write attempts accurately across recall, ghost, trace, hints, and skips', () => {
  assert.equal(classifyWriteAttempt({ hintsUsed: 0, wrongStrokes: 0, guidance: 'recall' }), 'clean');
  assert.equal(classifyWriteAttempt({ hintsUsed: 0, wrongStrokes: 1, guidance: 'ghost' }), 'clean');
  assert.equal(classifyWriteAttempt({ hintsUsed: 1, wrongStrokes: 0, guidance: 'recall' }), 'hesitant');
  assert.equal(classifyWriteAttempt({ hintsUsed: 0, wrongStrokes: 2, guidance: 'recall' }), 'hesitant');
  assert.equal(classifyWriteAttempt({ hintsUsed: 0, wrongStrokes: 0, guidance: 'trace' }), 'hesitant');
  assert.equal(classifyWriteAttempt({ hintsUsed: 0, wrongStrokes: 0, guidance: 'recall', skipped: true }), 'skipped');
});

test('summarizes write drill fluency and collects retry + importable missed IDs', () => {
  const summary = summarizeWriteDrill([
    { itemId: 'K001', character: '日', meaning: 'hari', status: 'clean', hintsUsed: 0, wrongStrokes: 0, guidance: 'recall', available: true },
    { itemId: 'K002', character: '本', meaning: 'buku', status: 'hesitant', hintsUsed: 1, wrongStrokes: 2, guidance: 'ghost', available: true },
    { itemId: 'K003', character: '人', meaning: 'orang', status: 'skipped', hintsUsed: 0, wrongStrokes: 0, guidance: 'recall', available: false },
  ]);
  assert.equal(summary.total, 3);
  assert.equal(summary.cleanCount, 1);
  assert.equal(summary.hesitantCount, 1);
  assert.equal(summary.skippedCount, 1);
  assert.equal(summary.fluencyPercent, 33);
  assert.deepEqual(summary.needsPracticeIds, ['K002', 'K003']);
  // K003 is reference-only (available: false), so only K002 is importable to Flashcards
  assert.deepEqual(summary.importableMissedIds, ['K002']);
});
