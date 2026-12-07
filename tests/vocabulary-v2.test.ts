import { afterEach, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { Store } from '../electron/store';
import { StudyStore } from '../electron/study-store';
import { LexiconStore } from '../electron/lexicon-store';
import { ListeningAudioResolver } from '../electron/listening-audio';
import { splitMorae, computePitchMorae } from '../src/PitchReading';
import { compileLexicon } from '../scripts/lexicon-content.mjs';
import { attachVocabularyV2, validateVocabV2Entry } from '../scripts/vocabulary-v2.mjs';
import { checkVocabularyV2 } from '../scripts/check-vocabulary-v2.mjs';
import authoredU01 from '../content/learn/lexicon/u01.mjs';

const opened: Store[] = [];
afterEach(() => opened.splice(0).forEach(s => s.db.close()));

it('passes checkVocabularyV2 with 100% ID/EN parity across all 40 N5+N4 units (1,500 words)', async () => {
  const result = await checkVocabularyV2();
  expect(result.totalItems).toBe(1500);
  expect(result.summary).toEqual([
    'N5: 20 unit (20 authored, 0 builder · 800/800 pitch 100%)',
    'N4: 20 unit (20 authored, 0 builder · 700/700 pitch 100%)',
  ]);
});

it('builds accurate Japanese verb conjugations including Godan exceptions and honorific keigo verbs', async () => {
  const { buildN4UnitV2 } = await import('../content/learn/vocabulary-v2/n4-builder.mjs');
  const u02 = await buildN4UnitV2('U02', 'id');
  const moushikomu = u02.find((x: any) => x.id === 'V053');
  expect(moushikomu?.guide.pos).toBe('verb-1');
  expect(moushikomu?.guide.conjugations).toEqual({
    masu: '申[もう]し込[こ]みます',
    te: '申[もう]し込[こ]んで',
    nai: '申[もう]し込[こ]まない',
  });
  const u19 = await buildN4UnitV2('U19', 'id');
  const irassharu = u19.find((x: any) => x.id === 'V657');
  expect(irassharu?.guide.conjugations?.masu).toBe('いらっしゃいます');
  const haiken = u19.find((x: any) => x.id === 'V650');
  expect(haiken?.guide.pos).toBe('noun');
  expect(haiken?.guide.conjugations).toBeUndefined();
});

it('attaches Vocabulary v2 guides, resolves kanjiLinks, and rejects templates or recycled Q2 stems', async () => {
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const base = compileLexicon(inventory, authoredU01);
  const { resource, attached } = await attachVocabularyV2(base, inventory, 'n5', 'id');
  expect(attached).toBe(40);

  const v005 = resource.items.find((x: any) => x.id === 'V005');
  expect(v005.guide.pos).toBe('noun');
  expect(v005.guide.pitch.pattern).toBe('にほんじ↓ん');
  expect(v005.examples).toHaveLength(2);
  expect(v005.guide.kanjiLinks.map((k: any) => k.character)).toEqual(['日', '本', '人']);
  expect(v005.guide.kanjiLinks[0].kanjiId).toBe('K001');

  const watashiPitch = { pattern: 'わたし', downstep: 0, label: 'Heiban [0]' };

  // Reject boilerplate usage
  expect(() =>
    validateVocabV2Entry(
      {
        id: 'V001',
        usage: 'Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.',
        guide: { pos: 'pronoun', pitch: watashiPitch },
        examples: [
          { ja: '私[わたし]は学生[がくせい]です。', translation: 'A' },
          { ja: '私[わたし]の名前[なまえ]はリナです。', translation: 'B' },
        ],
      },
      { term: '私', reading: 'わたし' },
      'id',
      'U01'
    )
  ).toThrow(/boilerplate/i);

  // Reject Q2 verbatim example recycling
  expect(() =>
    validateVocabV2Entry(
      {
        id: 'V001',
        usage: 'Kata ganti diri.',
        guide: { pos: 'pronoun', pitch: watashiPitch },
        examples: [
          { ja: '私[わたし]はリナです。', translation: 'Saya Rina.' },
          { ja: 'これは私[わたし]の本[ほん]です。', translation: 'Ini buku saya.' },
        ],
        questions: [
          { prompt: 'P1', stem: '私[わたし]', options: ['a', 'b', 'c', 'd'], answer: 0, feedback: ['1', '2', '3', '4'] },
          { prompt: 'P2', stem: '（　）はリナです。', options: ['私[わたし]', 'あなた', '誰[だれ]', '何[なん]'], answer: 0, feedback: ['1', '2', '3', '4'] },
        ],
      },
      { term: '私', reading: 'わたし' },
      'id',
      'U01'
    )
  ).toThrow(/recycles/i);
});

it('tracks mastered vs needsReview, inFlashcards status, and cross-unit search in LexiconStore', async () => {
  const base = new Store(':memory:');
  opened.push(base);
  const study = new StudyStore(base.db);
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const compiled = compileLexicon(inventory, authoredU01);
  const { resource } = await attachVocabularyV2(compiled, inventory, 'n5', 'id');
  const lexicon = new LexiconStore(base.db, inventory, resource);

  // Search works across units (matching term, reading, and meaning)
  const hits = lexicon.search('vocabulary', 'にほんじん');
  expect(hits[0]).toMatchObject({ id: 'V005', unitId: 'U01', batchId: 'U01-B01', pos: 'noun' });

  // Flashcard status flips to true once imported to StudyStore
  expect(lexicon.item('vocabulary', 'V001').inFlashcards).toBe(false);
  await study.saveCourseCards({ cards: lexicon.courseCards('vocabulary', ['V001']) });
  expect(lexicon.item('vocabulary', 'V001').inFlashcards).toBe(true);

  // Answering all questions for V001 correctly -> completed + mastered; V002 wrong -> completed + needsReview
  const session = lexicon.start('vocabulary', 'U01-B01');
  lexicon.markRead('vocabulary', session.itemIds);
  const v1Key = resource.items.find((x: any) => x.id === 'V001')!;
  const v2Key = resource.items.find((x: any) => x.id === 'V002')!;

  for (const q of session.questions.filter(x => x.id.startsWith('V001-'))) {
    const keyQ = v1Key.questions.find((k: any) => k.id === q.id)!;
    const correctText = keyQ.options.find((o: any) => o.id === keyQ.correctOptionId)!.text;
    const optId = q.options.find(o => o.text === correctText)!.id;
    lexicon.answer({ sessionId: session.id, questionId: q.id, optionId: optId, submissionId: randomUUID() });
  }
  for (const q of session.questions.filter(x => x.id.startsWith('V002-'))) {
    const keyQ = v2Key.questions.find((k: any) => k.id === q.id)!;
    const correctText = keyQ.options.find((o: any) => o.id === keyQ.correctOptionId)!.text;
    const wrongOptId = q.options.find(o => o.text !== correctText)!.id;
    lexicon.answer({ sessionId: session.id, questionId: q.id, optionId: wrongOptId, submissionId: randomUUID() });
  }

  const unit = lexicon.unit('vocabulary', 'U01');
  expect(unit.progress.V001).toMatchObject({ completed: true, mastered: true, needsReview: false, best: 100 });
  expect(unit.progress.V002).toMatchObject({ completed: true, mastered: false, needsReview: true, best: 0 });

  const catalog = lexicon.catalog('vocabulary');
  expect(catalog).toMatchObject({ completed: 2, mastered: 1, needsReview: 1 });
});

it('interleaved-shuffles vocabulary batch questions so same-word items are never adjacent or in headword order', async () => {
  const base = new Store(':memory:');
  opened.push(base);
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const compiled = compileLexicon(inventory, authoredU01);
  const { resource } = await attachVocabularyV2(compiled, inventory, 'n5', 'id');
  const lexicon = new LexiconStore(base.db, inventory, resource);

  const session = lexicon.start('vocabulary', 'U01-B01');
  expect(session.questions).toHaveLength(10);
  const owners = session.questions.map(q => q.id.split('-Q')[0]);
  // Never places two questions from the same headword back-to-back
  for (let i = 1; i < owners.length; i++) {
    expect(owners[i]).not.toBe(owners[i - 1]);
  }
  // Snapshot order stays immutable on resume
  expect(lexicon.start('vocabulary', 'U01-B01').questions.map(q => q.id)).toEqual(session.questions.map(q => q.id));
});

it('supports Unit Mini-Review with typed kanji reading production and Weak-Word drills on schema v11', async () => {
  const base = new Store(':memory:');
  opened.push(base);
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const compiled = compileLexicon(inventory, authoredU01);
  const { resource } = await attachVocabularyV2(compiled, inventory, 'n5', 'id');
  const lexicon = new LexiconStore(base.db, inventory, resource);

  // Unit Mini-Review builds 15 mixed questions including typed reading production
  const vr = lexicon.start('vocabulary', 'U01-VR');
  expect(vr.questions).toHaveLength(15);
  const prodQs = vr.questions.filter(q => q.kind === 'production');
  expect(prodQs.length).toBeGreaterThanOrEqual(3);
  expect(prodQs.every(q => q.hideFurigana === true)).toBe(true);

  // Answer a typed reading production question correctly and verify response persistence
  const prodQ = prodQs[0];
  const targetItem = resource.items.find((x: any) => x.term === prodQ.stem)!;
  const afterProd = lexicon.answer({
    sessionId: vr.id,
    questionId: prodQ.id,
    inputs: [targetItem.reading],
    submissionId: randomUUID(),
  });
  expect(afterProd.answers[0]).toMatchObject({ questionId: prodQ.id, correct: true, submittedInputs: [targetItem.reading] });

  // Weak-word drill rejects when no weak words exist yet
  expect(() => lexicon.start('vocabulary', 'U01-WEAK')).toThrow(/tidak ada kata/i);

  // Create 1 weak word (V002 wrong in batch 1)
  const batch = lexicon.start('vocabulary', 'U01-B01');
  lexicon.markRead('vocabulary', ['V002']);
  const v2Key = resource.items.find((x: any) => x.id === 'V002')!;
  for (const q of batch.questions.filter(x => x.id.startsWith('V002-'))) {
    const keyQ = v2Key.questions.find((k: any) => k.id === q.id)!;
    const correctText = keyQ.options.find((o: any) => o.id === keyQ.correctOptionId)!.text;
    const wrongOptId = q.options.find(o => o.text !== correctText)!.id;
    lexicon.answer({ sessionId: batch.id, questionId: q.id, optionId: wrongOptId, submissionId: randomUUID() });
  }
  expect(lexicon.unit('vocabulary', 'U01').weakItemIds).toEqual(['V002']);
  const weak = lexicon.start('vocabulary', 'U01-WEAK');
  expect(weak.itemIds).toEqual(['V002']);
  expect(weak.questions.length).toBe(2);
});

it('resolves vocabulary audio namespace offline fallback cleanly when TTS is off', async () => {
  const resolver = new ListeningAudioResolver({
    resourcePath: 'resources',
    dataPath: '.local/test-audio-cache',
    voiceConfig: async () => ({ ttsProvider: 'off' } as any),
    language: () => 'id',
  });
  const result = await resolver.resolve({
    courseId: 'jlpt-n5',
    setId: 'V001',
    turnId: 'term',
    role: 'narrator',
    text: '私[わたし]',
    namespace: 'vocabulary',
  });
  expect(result).toMatchObject({ available: false, plainText: '私', role: 'narrator' });
});

it('splits Japanese morae accurately (including yoon) and computes Tokyo pitch contour', () => {
  expect(splitMorae('りゅうがくせい')).toEqual(['りゅ', 'う', 'が', 'く', 'せ', 'い']);
  expect(splitMorae('にほんじん')).toEqual(['に', 'ほ', 'ん', 'じ', 'ん']);

  // Heiban (0): L-H-H, no drop, not Odaka
  const watashi = computePitchMorae('わたし', { pattern: 'わたし', downstep: 0 });
  expect(watashi.odaka).toBe(false);
  expect(watashi.morae.map(m => [m.text, m.high, m.drop])).toEqual([
    ['わ', false, false],
    ['た', true, false],
    ['し', true, false],
  ]);

  // Nakadaka (4): に(L) ほ(H) ん(H) じ(H↓) ん(L)
  const nihonjin = computePitchMorae('にほんじん', { pattern: 'にほんじ↓ん', downstep: 4 });
  expect(nihonjin.odaka).toBe(false);
  expect(nihonjin.morae.map(m => [m.text, m.high, m.drop])).toEqual([
    ['に', false, false],
    ['ほ', true, false],
    ['ん', true, false],
    ['じ', true, true],
    ['ん', false, false],
  ]);

  // Odaka (2): か(L) み(H↓) + particle dot
  const kami = computePitchMorae('かみ', { pattern: 'かみ↓', downstep: 2 });
  expect(kami.odaka).toBe(true);
  expect(kami.morae.map(m => [m.text, m.high, m.drop])).toEqual([
    ['か', false, false],
    ['み', true, true],
  ]);
});
