import { afterEach, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Store } from '../electron/store';
import { registerLearn } from '../electron/learn-service';
import { buildLearnPreview } from '../scripts/build-learn-preview.mjs';
import { UPGRADED_N4_UNITS, UPGRADED_N5_UNITS } from '../scripts/rollout-status.mjs';
import type { LearnCourse } from '../src/learn-shared';

const cleanups: (() => void)[] = [];
afterEach(() => cleanups.splice(0).reverse().forEach(fn => fn()));

function createService(resourcePath: string) {
  const store = new Store(':memory:');
  const handlers = new Map<string, (...args: any[]) => any>();
  registerLearn((name, handler) => handlers.set(name, handler), store, resourcePath);
  cleanups.push(() => store.db.close());
  return { store, call: (name: string, ...args: any[]) => handlers.get(name)!(...args) };
}

it('compiles 10-question bilingual pilot mini-reviews (N5 & N4 U01) and 25-question preview cumulative reviews without altering released resources', async () => {
  const previewDir = mkdtempSync(path.join(os.tmpdir(), 'obo-mini-review-preview-'));
  cleanups.push(() => rmSync(previewDir, { recursive: true, force: true }));
  await buildLearnPreview(previewDir);

  const released = JSON.parse(readFileSync('resources/learn/n5.json', 'utf8')) as LearnCourse;
  expect(released.reviews.every(r => r.questionIds.length === 20)).toBe(true);
  expect(released.unitReviews).toBeUndefined();

  const n5Id = JSON.parse(readFileSync(path.join(previewDir, 'learn/n5.json'), 'utf8')) as LearnCourse;
  const n5En = JSON.parse(readFileSync(path.join(previewDir, 'learn/n5.en.json'), 'utf8')) as LearnCourse;
  const n4Id = JSON.parse(readFileSync(path.join(previewDir, 'learn/n4.json'), 'utf8')) as LearnCourse;
  const n4En = JSON.parse(readFileSync(path.join(previewDir, 'learn/n4.en.json'), 'utf8')) as LearnCourse;

  expect(n5Id.reviews.map(r => r.questionIds.length)).toEqual([25, 25, 25, 25]);
  expect(n5En.reviews.map(r => r.questionIds.length)).toEqual([25, 25, 25, 25]);
  expect(n5En.reviews.map(r => r.title)).toEqual([
    'Review 1 · Unit 01–05',
    'Review 2 · Unit 01–10',
    'Review 3 · Unit 01–15',
    'Review 4 · Unit 01–20',
  ]);
  expect(n4Id.reviews.map(r => r.id)).toEqual(['R01', 'R02', 'R03', 'R04']);
  expect(n4Id.reviews.map(r => r.unitIds.length)).toEqual([5, 10, 15, 20]);
  expect(n4Id.reviews.map(r => r.questionIds.length)).toEqual([25, 25, 25, 25]);
  expect(n4Id.reviews.map(r => r.title)).toEqual([
    'Review 1 · Unit 01–05',
    'Review 2 · Unit 01–10',
    'Review 3 · Unit 01–15',
    'Review 4 · Unit 01–20',
  ]);
  expect(n4En.reviews).toEqual(n4Id.reviews);
  const expectedIds = Array.from({ length: 20 }, (_, i) => `U${String(i + 1).padStart(2, '0')}-MR`);
  for (const course of [n5Id, n5En, n4Id, n4En]) {
    expect(course.unitReviews?.map(r => r.id)).toEqual(expectedIds);
    const lessonStems = new Set(course.objectives.flatMap(o => o.questions.map(q => q.stem).filter(Boolean)));
    const coveredObjectives = new Set<string>();
    for (const unit of course.units) {
      const mr = course.unitReviews!.find(r => r.unitId === unit.id)!;
      const expectedCount =
        (course.courseId === 'jlpt-n5' && UPGRADED_N5_UNITS.has(unit.id)) ||
        (course.courseId === 'jlpt-n4' && UPGRADED_N4_UNITS.has(unit.id))
          ? 15
          : 10;
      expect(mr.questions).toHaveLength(expectedCount);
      const unitCovered = new Set(mr.questions.map(q => q.objectiveId));
      for (const oid of unit.objectiveIds) {
        expect(unitCovered.has(oid)).toBe(true);
        coveredObjectives.add(oid);
      }
      for (const q of mr.questions) {
        if (q.stem) expect(lessonStems.has(q.stem)).toBe(false);
      }
    }
    expect(coveredObjectives.size).toBe(course.objectives.length);
  }

  const { store, call } = createService(previewDir);
  const expectedU01Count = UPGRADED_N5_UNITS.has('U01') ? 15 : 10;
  // Zero-spoiler check: public questions must never expose correctOptionId or objectiveId before answering.
  const started = call('learn:startPractice', 'jlpt-n5', 'U01-MR');
  expect(started.questions).toHaveLength(expectedU01Count);
  expect(JSON.stringify(started.questions)).not.toContain('correctOptionId');
  expect(JSON.stringify(started.questions)).not.toContain('objectiveId');

  // Unit detail and last lesson expose unitReview metadata, earlier lessons do not.
  expect(call('learn:unit', 'jlpt-n5', 'U01').unitReview).toMatchObject({ id: 'U01-MR', questionCount: expectedU01Count });
  expect(call('learn:previewLesson', 'jlpt-n5', 'G001').unitReview).toBeUndefined();
  expect(call('learn:previewLesson', 'jlpt-n5', 'G006').unitReview).toMatchObject({ id: 'U01-MR', questionCount: expectedU01Count });

  // Submitting an answer reveals objectiveId and localized objectiveTitle on feedback only.
  const answerFor = (q: any) =>
    q.kind === 'star-order'
      ? { orderedOptionIds: q.options.map((o: any) => o.id) }
      : q.kind === 'production'
        ? { inputs: ['テスト'] }
        : { optionId: q.options[0].id };

  const firstAnswer = call('learn:answer', {
    sessionId: started.id,
    courseId: 'jlpt-n5',
    questionId: started.questions[0].id,
    ...answerFor(started.questions[0]),
    submissionId: randomUUID(),
  });
  expect(firstAnswer.practice.answers).toHaveLength(1);
  expect(firstAnswer.practice.answers[0].objectiveId).toMatch(/^G00[1-6]$/);
  expect(firstAnswer.practice.answers[0].objectiveTitle).toBeTruthy();

  // Switching language mid-session translates both question text and objectiveTitle without losing answers.
  store.savePreferences({ language: 'en' });
  const inEnglish = call('learn:practice', started.id, 'jlpt-n5');
  expect(inEnglish.language).toBe('en');
  expect(inEnglish.answers).toHaveLength(1);
  expect(inEnglish.answers[0].objectiveId).toBe(firstAnswer.practice.answers[0].objectiveId);
  expect(inEnglish.answers[0].objectiveTitle).not.toBe(firstAnswer.practice.answers[0].objectiveTitle);

  // Completing all questions updates unitReviews progress independently of unit/course objective completion.
  store.savePreferences({ language: 'id' });
  let latest = firstAnswer;
  for (let i = 1; i < started.questions.length; i++) {
    const q = started.questions[i];
    latest = call('learn:answer', {
      sessionId: started.id,
      courseId: 'jlpt-n5',
      questionId: q.id,
      ...answerFor(q),
      submissionId: randomUUID(),
    });
  }
  expect(latest.practice.completed).toBe(true);
  expect(latest.progress.completed).toBe(0);
  expect(latest.progress.complete).toBe(false);
  expect(latest.progress.unitReviews?.['U01-MR']).toMatchObject({ completed: true });
  expect(latest.progress.unitReviews?.['U01-MR']?.latest).toBe(latest.practice.score);

  // N4 U01-MR and later units (N5 U20-MR, N4 U20-MR) also work cleanly without spoilers.
  const n4U01Count = UPGRADED_N4_UNITS.has('U01') ? 15 : 10;
  const n5U20Count = UPGRADED_N5_UNITS.has('U20') ? 15 : 10;
  const n4U20Count = UPGRADED_N4_UNITS.has('U20') ? 15 : 10;
  const n4Started = call('learn:startPractice', 'jlpt-n4', 'U01-MR');
  expect(n4Started.questions).toHaveLength(n4U01Count);
  expect(JSON.stringify(n4Started.questions)).not.toContain('objectiveId');
  const n4Ans = call('learn:answer', {
    sessionId: n4Started.id,
    courseId: 'jlpt-n4',
    questionId: n4Started.questions[0].id,
    ...answerFor(n4Started.questions[0]),
    submissionId: randomUUID(),
  });
  expect(n4Ans.practice.answers[0].objectiveId).toMatch(/^G00[1-6]$/);
  expect(call('learn:unit', 'jlpt-n5', 'U20').unitReview).toMatchObject({ id: 'U20-MR', questionCount: n5U20Count });
  expect(call('learn:unit', 'jlpt-n4', 'U20').unitReview).toMatchObject({ id: 'U20-MR', questionCount: n4U20Count });
  expect(call('learn:startPractice', 'jlpt-n5', 'U20-MR').questions).toHaveLength(n5U20Count);
  expect(call('learn:startPractice', 'jlpt-n4', 'U20-MR').questions).toHaveLength(n4U20Count);

  // N4 cumulative reviews R01-R04 run bilingual 25-question sessions without spoilers and track progress independently.
  const n4R01 = call('learn:startPractice', 'jlpt-n4', 'R01');
  expect(n4R01.questions).toHaveLength(25);
  expect(JSON.stringify(n4R01.questions)).not.toContain('correctOptionId');
  expect(JSON.stringify(n4R01.questions)).not.toContain('objectiveId');
  const n4R01First = call('learn:answer', {
    sessionId: n4R01.id,
    courseId: 'jlpt-n4',
    questionId: n4R01.questions[0].id,
    optionId: n4R01.questions[0].options[0].id,
    submissionId: randomUUID(),
  });
  expect(n4R01First.practice.answers[0].objectiveId).toMatch(/^G0(?:0[1-9]|[12]\d|3[0-4])$/);
  expect(n4R01First.practice.answers[0].objectiveTitle).toBeTruthy();
  store.savePreferences({ language: 'en' });
  const n4R01En = call('learn:practice', n4R01.id, 'jlpt-n4');
  expect(n4R01En.language).toBe('en');
  expect(n4R01En.answers).toHaveLength(1);
  expect(n4R01En.answers[0].objectiveTitle).not.toBe(n4R01First.practice.answers[0].objectiveTitle);
  store.savePreferences({ language: 'id' });
  let n4R01Latest = n4R01First;
  for (let i = 1; i < n4R01.questions.length; i++) {
    n4R01Latest = call('learn:answer', {
      sessionId: n4R01.id,
      courseId: 'jlpt-n4',
      questionId: n4R01.questions[i].id,
      optionId: n4R01.questions[i].options[0].id,
      submissionId: randomUUID(),
    });
  }
  expect(n4R01Latest.practice.completed).toBe(true);
  expect(n4R01Latest.progress.reviews.R01).toMatchObject({ completed: true, latest: n4R01Latest.practice.score });
  expect(call('learn:startPractice', 'jlpt-n4', 'R04').questions).toHaveLength(25);
}, 25000);

it('preserves historical 20-question R01 snapshots while starting fresh 25-question reviews after upgrade', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'obo-r25-history-'));
  cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(path.join(dir, 'learn'));

  const released = JSON.parse(readFileSync('resources/learn/n5.json', 'utf8')) as LearnCourse;
  const upgraded = structuredClone(released);
  upgraded.version = '1.2.0-r25-test';
  const r01Units = upgraded.units.slice(0, 5);
  const q25: string[] = [];
  for (let pick = 0; pick < 25; pick++) {
    const unit = r01Units[pick % 5];
    const round = Math.floor(pick / 5);
    const obj = upgraded.objectives.find(o => o.id === unit.objectiveIds[round % unit.objectiveIds.length])!;
    q25.push(obj.questions[(round + (pick % 5)) % obj.questions.length].id);
  }
  upgraded.reviews[0].questionIds = q25;

  writeFileSync(path.join(dir, 'learn/n5.json'), JSON.stringify(released));
  const store = new Store(':memory:');
  cleanups.push(() => store.db.close());

  const h1 = new Map<string, (...args: any[]) => any>();
  registerLearn((n, f) => h1.set(n, f), store, dir);
  const oldSession = h1.get('learn:startPractice')!('jlpt-n5', 'R01');
  expect(oldSession.questions).toHaveLength(20);
  h1.get('learn:answer')!({
    sessionId: oldSession.id,
    courseId: 'jlpt-n5',
    questionId: oldSession.questions[0].id,
    optionId: oldSession.questions[0].options[0].id,
    submissionId: randomUUID(),
  });

  // Upgrade resource to 25-question R01: existing session keeps its 20-question immutable snapshot.
  writeFileSync(path.join(dir, 'learn/n5.json'), JSON.stringify(upgraded));
  const h2 = new Map<string, (...args: any[]) => any>();
  registerLearn((n, f) => h2.set(n, f), store, dir);
  const resumed = h2.get('learn:startPractice')!('jlpt-n5', 'R01');
  expect(resumed.id).toBe(oldSession.id);
  expect(resumed.questions).toHaveLength(20);
  expect(resumed.answers).toHaveLength(1);

  // Fresh retry uses the new 25-question pool.
  const fresh = h2.get('learn:startPractice')!('jlpt-n5', 'R01', true);
  expect(fresh.id).not.toBe(oldSession.id);
  expect(fresh.questions).toHaveLength(25);
});
