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

test('JLPT N3 P0/P1/P2 editorial parity: offline KanjiVG/pitch assets, Unit Labs & Mini-Reviews, deep Grammar v3, and template-free Vocab/Kanji', async () => {
  const fs = await import('node:fs');
  const { KANJI_COMPONENT_GLOSSES } = await import('../src/data/kanji-component-glosses');
  const { KANJI_CONFUSABLE_PAIRS } = await import('../src/data/kanji-confusables');

  await buildN3('.obo-preview');
  const resources = createLearnResources(path.resolve('.obo-preview'));
  const courseId = resources.course('jlpt-n3', 'id')!;
  const courseEn = resources.course('jlpt-n3', 'en')!;
  const lexId = resources.lexicon('jlpt-n3', 'id')!.resource;
  const lexEn = resources.lexicon('jlpt-n3', 'en')!.resource;

  const vocabId = lexId.items.filter((i) => i.track === 'vocabulary');
  const kanjiId = lexId.items.filter((i) => i.track === 'kanji');
  const n3KanjiChars = kanjiId.map((k) => k.term);

  // P0: Offline KanjiVG strokes (350/350), components (350/350), 0 missing bilingual component glosses
  const strokes = JSON.parse(fs.readFileSync(path.resolve('src/data/kanji-strokes.json'), 'utf8'));
  const components = JSON.parse(fs.readFileSync(path.resolve('src/data/kanji-components.json'), 'utf8'));
  for (const ch of n3KanjiChars) {
    assert.ok(Array.isArray(strokes.characters[ch]) && strokes.characters[ch].length > 0, `Missing KanjiVG strokes for N3 kanji ${ch}`);
    const comp = components.characters[ch];
    assert.ok(Boolean(comp && (comp.atomic === true || comp.components?.length > 0)), `Missing KanjiVG components for N3 kanji ${ch}`);
    for (const part of comp.components ?? []) {
      const hasGloss = Boolean(
        KANJI_COMPONENT_GLOSSES[part.glyph] || (part.original && KANJI_COMPONENT_GLOSSES[part.original])
      );
      assert.ok(hasGloss, `Missing bilingual gloss for component ${part.glyph} (in ${ch})`);
    }
  }

  // P0: Pitch accent 1200/1200, transitivity pairs, and visual confusable pairs touching N3
  let pitchCount = 0;
  let transitivityCount = 0;
  for (const v of vocabId) {
    const guide = v.guide as Record<string, unknown> | undefined;
    const pitch = guide?.pitch as { downstep?: number } | undefined;
    if (pitch && typeof pitch.downstep === 'number') pitchCount++;
    if (guide?.transitivity) transitivityCount++;
  }
  assert.equal(pitchCount, 1200, 'Expected 1200/1200 N3 vocabulary items to have Tokyo pitch accent');
  assert.ok(transitivityCount >= 120, `Expected >=120 N3 vocab with transitivity links, got ${transitivityCount}`);

  const n3ConfusablePairs = KANJI_CONFUSABLE_PAIRS.filter(
    (p) => n3KanjiChars.includes(p.a) || n3KanjiChars.includes(p.b)
  );
  assert.ok(n3ConfusablePairs.length >= 140, `Expected >=140 confusable pairs touching N3, got ${n3ConfusablePairs.length}`);

  // P1: 20 Shunkan Sakubun decks (160 cards), 20 Mini-Scenarios, 20 Cloze Unit Mini-Reviews (200 questions)
  const shunkanId = courseId.shunkan ?? {};
  const shunkanEn = courseEn.shunkan ?? {};
  const scenariosId = courseId.scenarios ?? {};
  const scenariosEn = courseEn.scenarios ?? {};
  assert.equal(Object.keys(shunkanId).length, 20);
  assert.equal(Object.keys(shunkanEn).length, 20);
  assert.equal(Object.keys(scenariosId).length, 20);
  assert.equal(Object.keys(scenariosEn).length, 20);
  const totalShunkanCards = Object.values(shunkanId).reduce((sum, deck) => sum + deck.cards.length, 0);
  assert.equal(totalShunkanCards, 160);

  const unitReviewsId = courseId.unitReviews ?? [];
  const unitReviewsEn = courseEn.unitReviews ?? [];
  assert.equal(unitReviewsId.length, 20);
  assert.equal(unitReviewsEn.length, 20);
  assert.equal(
    unitReviewsId.reduce((sum, r) => sum + r.questions.length, 0),
    200
  );
  for (const review of unitReviewsId) {
    assert.equal(review.questions.length, 10, `Expected 10 questions in ${review.id}`);
    assert.ok(review.questions.some((q) => q.kind === 'star-order'), `Expected star-order in ${review.id}`);
    assert.ok(review.questions.some((q) => q.kind === 'production'), `Expected production in ${review.id}`);
  }

  // P1: Grammar v3 depth across all 140 objectives (0 dup Q&A, >=2 traps, >=3 contextSignals, >=40 visuals)
  let visualsCount = 0;
  for (const obj of courseId.objectives) {
    const g = obj.teaching.guide!;
    const qa = g.formation.qa ?? [];
    assert.equal(new Set(qa.map((entry) => entry.ja)).size, qa.length, `Duplicate Q&A in ${obj.id}`);
    assert.ok((g.examples.traps?.length ?? 0) >= 2, `Expected >=2 traps in ${obj.id}`);
    assert.ok((g.meaning.contextSignals?.length ?? 0) >= 3, `Expected >=3 contextSignals in ${obj.id}`);
    if (g.meaning.visual) visualsCount++;
  }
  assert.ok(visualsCount >= 40, `Expected >=40 Grammar v3 visual diagrams, got ${visualsCount}`);

  // P2: Template-free 1,200 N3 vocab & 350 N3 kanji with >=98% unique sentences & >=35% Sensei Notes
  const bannedFrames = [
    'について丁寧に確認しました',
    'という表現をよく使います',
    'に関して確認しました',
    'を使って説明しました',
    'という漢字はよく見ます',
    'の意味を辞書で調べました',
    'について確認しました',
    'という漢字を使います',
  ];
  const vocabSentences: string[] = [];
  let senseiCount = 0;
  for (const v of vocabId) {
    const guide = v.guide as Record<string, unknown> | undefined;
    const collocations = (guide?.collocations as unknown[] | undefined) ?? [];
    assert.ok(collocations.length >= 2, `Expected >=2 collocations on ${v.id}`);
    if (
      ((guide?.nuance as unknown[] | undefined)?.length ?? 0) > 0 ||
      Boolean(guide?.trap) ||
      Boolean(guide?.transitivity)
    ) {
      senseiCount++;
    }
    for (const ex of v.examples) {
      vocabSentences.push(ex.ja);
      for (const frame of bannedFrames) {
        assert.equal(ex.ja.includes(frame), false, `Template frame "${frame}" found in ${v.id}`);
      }
    }
  }
  assert.equal(vocabSentences.length, 2400);
  const uniqueVocabPct = (new Set(vocabSentences).size / vocabSentences.length) * 100;
  assert.ok(uniqueVocabPct >= 98, `Expected >=98% unique N3 vocab examples, got ${uniqueVocabPct.toFixed(2)}%`);
  assert.ok(senseiCount >= 420, `Expected >=35% (>=420) N3 vocab with Sensei Notes, got ${senseiCount}`);

  for (const k of kanjiId) {
    assert.notEqual(k.examples[0].ja, k.examples[1].ja, `Duplicate kanji example sentence on ${k.id}`);
    for (const ex of k.examples) {
      for (const frame of bannedFrames) {
        assert.equal(ex.ja.includes(frame), false, `Template frame "${frame}" found in ${k.id}`);
      }
    }
  }
  assert.equal(lexEn.items.filter((i) => i.track === 'vocabulary').length, 1200);
  assert.equal(lexEn.items.filter((i) => i.track === 'kanji').length, 350);
});

test('JLPT N3 Grammar P0–P2 bilingual (ID + EN) copywriting parity across all 140 lessons', async () => {
  await buildN3('.obo-preview');
  const resources = createLearnResources(path.resolve('.obo-preview'));
  const courseId = resources.course('jlpt-n3', 'id')!;
  const courseEn = resources.course('jlpt-n3', 'en')!;

  assert.equal(courseId.objectives.length, 140);
  assert.equal(courseEn.objectives.length, 140);

  for (const [lang, course] of [
    ['id', courseId],
    ['en', courseEn],
  ] as const) {
    const eHeads = new Set<string>();
    const eLeads = new Set<string>();
    const bdTitles = new Set<string>();

    for (const obj of course.objectives) {
      const g = obj.teaching.guide!;
      const title = obj.title;

      // P1: Clean functional + nuance titles (no pattern suffix, no ..., no " / ", no nested/double parens)
      assert.ok(title.length >= 16 && title.length <= 64, `${obj.id} (${lang}) title length ${title.length}: "${title}"`);
      assert.equal(/\(〜|\(\s*お／ご/.test(title), false, `${obj.id} (${lang}) title still embeds Japanese pattern: "${title}"`);
      assert.equal(/\.\.\.| \/ /.test(title), false, `${obj.id} (${lang}) title has ... or slash: "${title}"`);
      assert.equal(/\([^)]*\(|\).*\(/.test(title), false, `${obj.id} (${lang}) title has double/nested parens: "${title}"`);

      // P1: Concise teacher-voice meaning heading
      const mHead = g.meaning.heading;
      assert.ok(mHead.length <= 98, `${obj.id} (${lang}) meaning.heading too long (${mHead.length}): "${mHead}"`);
      assert.equal(/^(Menyatakan|Mengungkapkan)\b/.test(mHead), false, `${obj.id} (${lang}) textbook meaning.heading: "${mHead}"`);

      // P0: Accurate related pattern glosses & no broken "お" split
      for (const rel of g.cheatSheet.related ?? []) {
        assert.notEqual(rel.ja.trim(), 'お', `${obj.id} (${lang}) broken split "お" in cheatSheet.related`);
        assert.equal(
          /pola sejenis untuk dibandingkan|related expression to compare/i.test(rel.meaning),
          false,
          `${obj.id} (${lang}) placeholder related meaning on ${rel.ja}: "${rel.meaning}"`
        );
      }

      // P0: Boundary trap must NOT copy valid comparison sentence into red strikethrough "wrong"
      const boundaryTrap = g.examples.traps?.find((t) => t.kind === 'boundary');
      const cmpRow = g.examples.comparison?.rows?.find((r) => r.ja);
      const cmpExample = cmpRow ? ('cells' in cmpRow ? cmpRow.cells[1] : cmpRow.right) : undefined;
      if (boundaryTrap && cmpExample) {
        assert.notEqual(
          boundaryTrap.wrong.replace(/==/g, '').trim(),
          cmpExample.replace(/==/g, '').trim(),
          `${obj.id} (${lang}) boundary trap reuses valid comparison sentence as wrong`
        );
      }

      // P2: Zero boilerplate headings, leads, writing prompts, and Q&A
      assert.equal(
        /^Sambungkan sesuai rumus|^Connect using ==/.test(g.formation.heading),
        false,
        `${obj.id} (${lang}) boilerplate formation.heading`
      );
      assert.equal(
        /^Lihat pemakaiannya dalam kalimat|^See it in a sentence, conversation/.test(g.examples.heading),
        false,
        `${obj.id} (${lang}) boilerplate examples.heading`
      );
      assert.equal(
        /^Perhatikan nuansa ==|^Notice the nuance of ==/.test(g.examples.lead ?? ''),
        false,
        `${obj.id} (${lang}) boilerplate examples.lead`
      );
      assert.equal(
        /^Coba buat satu kalimat memakai|^Try writing one sentence using/.test(g.writing.heading),
        false,
        `${obj.id} (${lang}) boilerplate writing.heading`
      );
      for (const turn of g.formation.qa ?? []) {
        assert.equal(
          /の接続\[せつぞく\]で、(よく間違\[まちが\]えやすい|気\[き\]をつける)/.test(turn.ja),
          false,
          `${obj.id} (${lang}) boilerplate formation.qa`
        );
      }

      eHeads.add(g.examples.heading);
      eLeads.add(g.examples.lead ?? '');
      bdTitles.add(g.meaning.breakdownTitle ?? '');
    }

    assert.equal(eHeads.size, 140, `Expected 140 unique examples.heading (${lang}), got ${eHeads.size}`);
    assert.equal(eLeads.size, 140, `Expected 140 unique examples.lead (${lang}), got ${eLeads.size}`);
    assert.ok(bdTitles.size >= 40, `Expected varied breakdownTitle (${lang}), got ${bdTitles.size}`);
  }

  // Spot check G109 keeps お／ご〜ください intact in related patterns
  const g109Id = courseId.objectives.find((o) => o.id === 'G109')!;
  assert.ok(
    g109Id.teaching.guide?.cheatSheet.related?.some((r) => r.ja.includes('お／ご')),
    'Expected G109 cheatSheet.related to preserve お／ご〜ください intact'
  );
});



