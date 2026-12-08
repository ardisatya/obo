import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { createLearnResources } from '../electron/learn-service';
import { LearnStore } from '../electron/learn-store';
import { LexiconStore } from '../electron/lexicon-store';
import { migrateDatabase } from '../electron/migrations';
import type { LearnObjective } from '../src/learn-shared';
import { buildN3 } from '../scripts/build-n3.mjs';

test('buildN3 compiles full 20-unit JLPT N3 (140 objectives, 1200 vocab, 350 kanji, 4 cumulative reviews) with Grammar v3 parity', async () => {
  const stats = await buildN3('.obo-preview');
  assert.equal(stats.units, 20);
  assert.equal(stats.objectives, 140);
  assert.equal(stats.vocabCount, 1200);
  assert.equal(stats.kanjiCount, 350);
  assert.equal(stats.reviews, 4);
  assert.equal(stats.attachedId, 140);
  assert.equal(stats.attachedEn, 140);
  assert.equal(stats.contentSha256.length, 64);

  const resources = createLearnResources(path.resolve('.obo-preview'));
  const available = resources.courses();
  assert.ok(available.includes('jlpt-n3'), `Expected jlpt-n3 in available courses: ${available.join(', ')}`);

  const idCourse = resources.course('jlpt-n3', 'id');
  const enCourse = resources.course('jlpt-n3', 'en');
  if (!idCourse || !enCourse) {
    assert.fail('Expected both ID and EN jlpt-n3 courses to load');
  }
  assert.equal(idCourse.editorial.contentSha256, enCourse.editorial.contentSha256);

  assert.equal(idCourse.units.length, 20);
  assert.equal(enCourse.units.length, 20);
  assert.equal(idCourse.objectives.length, 140);
  assert.equal(enCourse.objectives.length, 140);
  assert.equal(idCourse.vocabulary.length, 1200);
  assert.equal(enCourse.vocabulary.length, 1200);
  assert.equal(idCourse.kanji.length, 350);
  assert.equal(enCourse.kanji.length, 350);
  assert.equal(idCourse.reviews.length, 4);
  assert.equal(enCourse.reviews.length, 4);

  for (const review of idCourse.reviews) {
    assert.equal(review.questionIds.length, 20);
  }
  assert.deepEqual(
    idCourse.reviews.map((r) => [r.id, r.unitIds.length]),
    [
      ['R01', 5],
      ['R02', 10],
      ['R03', 15],
      ['R04', 20],
    ]
  );

  // Every unit has 7 grammar objectives, 60 vocab, and Grammar v3 guides without leaked internal grammar codes
  for (const unit of idCourse.units) {
    assert.equal(unit.objectiveIds.length, 7, `${unit.id} should have 7 grammar objectives`);
    assert.equal(unit.vocabularyIds.length, 60, `${unit.id} should have 60 vocabulary items`);
  }

  for (let i = 0; i < idCourse.objectives.length; i++) {
    const idEntry: LearnObjective = idCourse.objectives[i];
    const enEntry: LearnObjective = enCourse.objectives[i];
    assert.equal(idEntry.id, enEntry.id);
    const idGuide = idEntry.teaching.guide;
    const enGuide = enEntry.teaching.guide;
    if (!idGuide || !enGuide) {
      assert.fail(`Missing Grammar v3 guide on ${idEntry.id}`);
    }
    assert.ok(idGuide.meaning.paraphrase?.ja, `Missing いいかえ on ${idEntry.id}`);
    assert.ok(enGuide.meaning.paraphrase?.ja, `Missing EN いいかえ on ${enEntry.id}`);
    const idBody = JSON.stringify({ ...idGuide, id: '' });
    const enBody = JSON.stringify({ ...enGuide, id: '' });
    assert.equal(/\bG[01]\d{2}\b/.test(idBody), false, `Leaked internal code in ID guide ${idEntry.id}`);
    assert.equal(/\bG[01]\d{2}\b/.test(enBody), false, `Leaked internal code in EN guide ${enEntry.id}`);
  }

  // Spot check bespoke G001 + mid/final authored units
  const g001Id = idCourse.objectives.find((o) => o.id === 'G001');
  assert.equal(g001Id?.pattern, '〜たびに');
  assert.equal(g001Id?.questions.length, 6);

  const g106Id = idCourse.objectives.find((o) => o.id === 'G106');
  assert.equal(g106Id?.unitId, 'U16');
  assert.equal(g106Id?.questions.length, 4);

  const g140Id = idCourse.objectives.find((o) => o.id === 'G140');
  assert.equal(g140Id?.unitId, 'U20');
  assert.equal(g140Id?.questions.length, 4);
});

test('LearnStore grades JLPT N3 lessons across units (G001, G059, G106, G140) and cumulative review R01', async () => {
  await buildN3('.obo-preview');
  const resources = createLearnResources(path.resolve('.obo-preview'));
  const idCourse = resources.course('jlpt-n3', 'id')!;
  const enCourse = resources.course('jlpt-n3', 'en')!;

  const db = new Database(':memory:');
  const store = new LearnStore(db, idCourse, 'id', { language: 'en', resource: enCourse });

  const catalog = store.catalog(resources.courses());
  assert.equal(catalog.courseId, 'jlpt-n3');
  assert.equal(catalog.units.length, 20);
  assert.equal(catalog.reviews.length, 4);
  assert.equal(catalog.levels.find((l) => l.id === 'N3')?.available, true);

  // 1. Bespoke G001 (6 questions + trap check)
  store.markRead('G001');
  const session = store.startPractice('G001', true, 'id');
  assert.equal(session.questions.length, 6);

  let res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q1', optionId: 'a', submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, true);
  res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q2', optionId: 'a', submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, true);
  res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q3', orderedOptionIds: ['b', 'd', 'a', 'c'], submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, true);
  res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q4', inputs: ['引っ越したびに'], submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, false);
  assert.match(res.practice.answers.at(-1)?.explanation ?? '', /の/);
  res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q5', inputs: ['会うたびに'], submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, true);
  res = store.answer({ sessionId: session.id, courseId: 'jlpt-n3', questionId: 'G001-Q6', optionId: 'a', submissionId: randomUUID() }, 'id');
  assert.equal(res.practice.answers.at(-1)?.correct, true);
  assert.equal(res.practice.completed, true);
  assert.equal(res.progress.objectives.G001.completed, true);

  // 2. Authored multi-unit spot checks (G059, G106, G140)
  for (const objId of ['G059', 'G106', 'G140']) {
    const rawObj = idCourse.objectives.find((o) => o.id === objId)!;
    store.markRead(objId);
    const s = store.startPractice(objId, true, 'id');
    assert.equal(s.questions.length, 4);
    for (const q of rawObj.questions) {
      if (q.kind === 'mcq') {
        const r = store.answer({ sessionId: s.id, courseId: 'jlpt-n3', questionId: q.id, optionId: q.correctOptionId, submissionId: randomUUID() }, 'id');
        assert.equal(r.practice.answers.at(-1)?.correct, true, `${q.id} MCQ failed`);
      } else if (q.kind === 'star-order') {
        const r = store.answer({ sessionId: s.id, courseId: 'jlpt-n3', questionId: q.id, orderedOptionIds: q.correctOrder, submissionId: randomUUID() }, 'id');
        assert.equal(r.practice.answers.at(-1)?.correct, true, `${q.id} Star-Order failed`);
      } else if (q.kind === 'production') {
        const answerText = q.productionKey!.accepted[0][0].replace(/\[[^\]]+\]/g, '');
        const r = store.answer({ sessionId: s.id, courseId: 'jlpt-n3', questionId: q.id, inputs: [answerText], submissionId: randomUUID() }, 'id');
        assert.equal(r.practice.answers.at(-1)?.correct, true, `${q.id} Production failed for "${answerText}"`);
      }
    }
    const done = store.practice(s.id, 'en');
    assert.equal(done.completed, true);
    assert.equal(done.score, 100);
    assert.equal(done.language, 'en');
  }

  // 3. Cumulative Review R01 (20 questions across U01-U05)
  const reviewSession = store.startPractice('R01', true, 'id');
  assert.equal(reviewSession.questions.length, 20);
  const enReview = store.practice(reviewSession.id, 'en');
  assert.equal(enReview.language, 'en');
  assert.equal(enReview.questions.length, 20);

  db.close();
});

test('JLPT N3 Lexicon (1200 vocabulary + 350 kanji) loads, grades batches & mini-reviews, resolves confusables, searches, and exports flashcards', async () => {
  await buildN3('.obo-preview');
  const resources = createLearnResources(path.resolve('.obo-preview'));
  const idLex = resources.lexicon('jlpt-n3', 'id');
  const enLex = resources.lexicon('jlpt-n3', 'en');
  if (!idLex || !enLex) {
    assert.fail('Expected both ID and EN jlpt-n3 lexicon resources to load');
  }

  assert.equal(idLex.resource.readyUnits.length, 20);
  assert.equal(enLex.resource.readyUnits.length, 20);
  assert.equal(idLex.resource.items.length, 1550);
  assert.equal(enLex.resource.items.length, 1550);

  const idVocab = idLex.resource.items.filter((i) => i.track === 'vocabulary');
  const idKanji = idLex.resource.items.filter((i) => i.track === 'kanji');
  assert.equal(idVocab.length, 1200);
  assert.equal(idKanji.length, 350);

  // Every vocabulary item has a guide, 2 examples, 2 unique-option questions
  for (const v of idVocab) {
    assert.ok(v.guide?.pos, `Missing guide.pos on ${v.id}`);
    assert.equal(v.examples.length, 2, `Expected 2 examples on ${v.id}`);
    assert.equal(v.questions.length, 2, `Expected 2 questions on ${v.id}`);
    for (const q of v.questions) {
      assert.equal(new Set(q.options.map((o) => o.text)).size, 4, `Duplicate options in ${q.id}`);
    }
  }

  // Every kanji item has 2 distinct real words in full sentences and accurate anchor glosses
  for (const k of idKanji) {
    assert.equal(k.examples.length, 2, `Expected 2 examples on ${k.id}`);
    assert.notEqual(k.examples[0].word, k.examples[1].word, `Duplicate example word on ${k.id} (${k.term})`);
    assert.equal(k.questions.length, 2, `Expected 2 questions on ${k.id}`);
    for (const q of k.questions) {
      assert.equal(new Set(q.options.map((o) => o.text)).size, 4, `Duplicate options in ${q.id}`);
    }
  }

  // Spot check accurate anchor gloss for K001 (住 -> 住所 = alamat / address)
  const k001Id = idKanji.find((k) => k.id === 'K001')!;
  const k001En = enLex.resource.items.find((k) => k.id === 'K001')!;
  assert.match(k001Id.usage, /alamat/);
  assert.match(k001En.usage, /address/);

  const db = new Database(':memory:');
  migrateDatabase(db);
  const lexStore = new LexiconStore(db, idLex.inventory, idLex.resource, 'id', {
    language: 'en',
    resource: enLex,
  });

  // Catalogs & units
  const vocabCat = lexStore.catalog('vocabulary');
  assert.equal(vocabCat.total, 1200);
  assert.equal(vocabCat.availableTotal, 1200);
  assert.equal(vocabCat.units.length, 20);
  assert.equal(vocabCat.units.every((u) => u.available && u.total === 60), true);

  const kanjiCat = lexStore.catalog('kanji');
  assert.equal(kanjiCat.total, 350);
  assert.equal(kanjiCat.availableTotal, 350);
  assert.equal(kanjiCat.units.length, 20);

  // Unit 01 batches (60 vocab -> 12 batches of 5; 15 kanji -> 3 batches of 5)
  const vocabU01 = lexStore.unit('vocabulary', 'U01');
  assert.equal(vocabU01.batches.length, 12);
  assert.equal(vocabU01.items[0].guide?.kanjiLinks?.some((l) => l.kanjiId === 'K002'), true);

  const kanjiU01 = lexStore.unit('kanji', 'U01');
  assert.equal(kanjiU01.batches.length, 3);
  const k001Item = kanjiU01.items.find((k) => k.id === 'K001')!;
  assert.ok((k001Item.relatedVocab?.length ?? 0) >= 1, 'Expected related N3 vocab on K001');
  assert.ok((k001Item.confusables?.length ?? 0) >= 1, 'Expected N3 visual confusables on K001 (住/往/注)');

  // Practice batch U01-B01 (10 questions) and answer Q1 correctly
  lexStore.markRead('vocabulary', vocabU01.batches[0].itemIds);
  const batchSession = lexStore.start('vocabulary', 'U01-B01', true, 'id');
  assert.equal(batchSession.questions.length, 10);
  const firstQ = batchSession.questions[0];
  const rawItem = idLex.resource.items.find((i) => i.id === firstQ.id.split('-Q')[0])!;
  const rawQ = rawItem.questions.find((q) => q.id === firstQ.id)!;
  const graded = lexStore.answer(
    { sessionId: batchSession.id, courseId: 'jlpt-n3', questionId: firstQ.id, optionId: rawQ.correctOptionId as 'a' | 'b' | 'c' | 'd', submissionId: randomUUID() },
    'id'
  );
  assert.equal(graded.answers[0]?.correct, true);

  // Mini-review U01-VR for both Vocabulary and Kanji (includes MCQ + typed production)
  const vocabReview = lexStore.start('vocabulary', 'U01-VR', true, 'id');
  assert.ok(vocabReview.questions.length >= 10);
  assert.ok(vocabReview.questions.some((q) => q.kind === 'production'), 'Expected typed reading question in N3 vocab mini-review');

  const kanjiReview = lexStore.start('kanji', 'U01-VR', true, 'id');
  assert.ok(kanjiReview.questions.length >= 10);
  assert.ok(kanjiReview.questions.some((q) => q.kind === 'production'), 'Expected typed reading question in N3 kanji mini-review');

  // Cross-unit search & flashcard export
  const searchHits = lexStore.search('vocabulary', '暮らし');
  assert.ok(searchHits.some((h) => h.id === 'V0001'));
  const kanjiHits = lexStore.search('kanji', '住');
  assert.ok(kanjiHits.some((h) => h.id === 'K001'));

  const cards = lexStore.courseCards('vocabulary', ['V0001', 'V0002']);
  assert.equal(cards.length, 2);
  assert.equal(cards[0].source.courseId, 'jlpt-n3');

  db.close();
});

