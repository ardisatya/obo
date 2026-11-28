import { afterEach, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Store } from '../electron/store';
import { registerLearn } from '../electron/learn-service';
import { matchesAnnotatedPattern, normalizeJapaneseInput } from '../electron/learn-grader';
import { buildLearnPreview } from '../scripts/build-learn-preview.mjs';
import type { LearnPractice } from '../src/learn-shared';

const cleanups: (() => void)[] = [];
afterEach(() => cleanups.splice(0).reverse().forEach(fn => fn()));

function createService(resourcePath: string) {
  const store = new Store(':memory:');
  const handlers = new Map<string, (...args: any[]) => any>();
  registerLearn((name, handler) => handlers.set(name, handler), store, resourcePath);
  cleanups.push(() => store.db.close());
  return { store, call: (name: string, ...args: any[]) => handlers.get(name)!(...args) };
}

it('matches annotated Japanese patterns across full kanji, full hiragana, mixed forms, and punctuation', () => {
  expect(normalizeJapaneseInput(' 静かなので。 ')).toBe('静かなので');
  expect(matchesAnnotatedPattern('静[しず]かなので', '静かなので')).toBe(true);
  expect(matchesAnnotatedPattern('静[しず]かなので', 'しずかなので')).toBe(true);
  expect(matchesAnnotatedPattern('静[しず]かなので', 'しずかなので。')).toBe(true);
  expect(matchesAnnotatedPattern('電車[でんしゃ]が遅[おく]れたので', '電車がおくれたので')).toBe(true);
  expect(matchesAnnotatedPattern('電車[でんしゃ]が遅[おく]れたので', 'でんしゃが遅れたので')).toBe(true);
  expect(matchesAnnotatedPattern('電車[でんしゃ]が遅[おく]れたので', '電車が遅れるので')).toBe(false);
});

it('grades 6-question N4 lessons, 5-question N5 lessons, and 15-question mini-reviews with 4-blank grouped Cloze and spoiler-free cues', async () => {
  const previewDir = mkdtempSync(path.join(os.tmpdir(), 'obo-formats-preview-'));
  cleanups.push(() => rmSync(previewDir, { recursive: true, force: true }));
  await buildLearnPreview(previewDir);

  const { store, call } = createService(previewDir);

  // 1. N4 G063 pilot lesson: 6 questions (2 MCQ + 1 Star-Order + 2 Cued Completion + 1 Dialogue Response)
  const lessonPractice: LearnPractice = call('learn:startPractice', 'jlpt-n4', 'G063');
  expect(lessonPractice.questions).toHaveLength(6);
  expect(lessonPractice.questions.map(q => q.kind ?? 'mcq')).toEqual([
    'mcq', 'mcq', 'star-order', 'production', 'production', 'production',
  ]);

  // Zero-spoiler check across all public questions & cues
  const publicJson = JSON.stringify(lessonPractice.questions);
  expect(publicJson).not.toContain('correctOptionId');
  expect(publicJson).not.toContain('correctOrder');
  expect(publicJson).not.toContain('accepted');
  expect(publicJson).not.toContain('traps');
  expect(publicJson).not.toContain('sample');
  for (const q of lessonPractice.questions.filter(item => item.kind === 'production')) {
    expect(q.production!.cues.join(' ')).not.toContain('ので');
  }

  // Q1 & Q2: MCQ
  const r1 = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[0].id, optionId: 'a', submissionId: randomUUID(),
  });
  expect(r1.practice.answers[0].correct).toBe(true);
  const r2 = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[1].id, optionId: 'c', submissionId: randomUUID(),
  });
  expect(r2.practice.answers[1].correct).toBe(true);

  // Q3: Star-order — partial star right (swapped other slots) returns false with clear note
  const starWrong = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[2].id,
    orderedOptionIds: ['d', 'b', 'a', 'c'],
    submissionId: randomUUID(),
  });
  expect(starWrong.practice.answers[2].correct).toBe(false);
  expect(starWrong.practice.answers[2].explanation).toContain('★');

  // Q4: Genki Cued Completion #1 — specific diagnostic trap ('しずかので' -> missing な)
  const trapSubmission = randomUUID();
  const q4Trap = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[3].id,
    inputs: ['しずかので'],
    submissionId: trapSubmission,
  });
  expect(q4Trap.practice.answers[3].correct).toBe(false);
  expect(q4Trap.practice.answers[3].explanation).toContain('な');
  expect(q4Trap.practice.answers[3].sampleAnswer).toContain('静[しず]かなので');

  // Idempotent retry succeeds
  expect(call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[3].id,
    inputs: ['しずかので'],
    submissionId: trapSubmission,
  }).practice.answers).toHaveLength(4);

  // Switch language to English mid-session and confirm trap feedback translates cleanly
  store.savePreferences({ language: 'en' });
  const inEn: LearnPractice = call('learn:practice', lessonPractice.id, 'jlpt-n4');
  expect(inEn.language).toBe('en');
  expect(inEn.answers[3].explanation).toContain('な before ので');
  expect(inEn.answers[2].explanation).toContain('Your ★ choice is right');

  // Q5 & Q6: Complete with full hiragana & mixed kanji+hiragana
  store.savePreferences({ language: 'id' });
  const q5Done = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[4].id,
    inputs: ['しゅくじつなので'],
    submissionId: randomUUID(),
  });
  expect(q5Done.practice.answers[4].correct).toBe(true);
  const q6Done = call('learn:answer', {
    sessionId: lessonPractice.id, courseId: 'jlpt-n4', questionId: lessonPractice.questions[5].id,
    inputs: ['電車がおくれたので。'],
    submissionId: randomUUID(),
  });
  expect(q6Done.practice.completed).toBe(true);
  expect(q6Done.practice.answers[5].correct).toBe(true);
  expect(q6Done.practice.score).toBe(67); // 4 of 6 correct

  // 2. N5 G026 pilot lesson: 5 questions, full phrase production without particle spoiler in cues
  const n5G026: LearnPractice = call('learn:startPractice', 'jlpt-n5', 'G026');
  expect(n5G026.questions).toHaveLength(5);
  expect(n5G026.questions.map(q => q.kind ?? 'mcq')).toEqual(['mcq', 'mcq', 'star-order', 'production', 'production']);
  for (const q of n5G026.questions.filter(item => item.kind === 'production')) {
    expect(q.production!.cues.join(' ')).not.toContain('へ');
  }
  const n5Prod = call('learn:answer', {
    sessionId: n5G026.id, courseId: 'jlpt-n5', questionId: n5G026.questions[3].id,
    inputs: ['スーパーへいきます'],
    submissionId: randomUUID(),
  });
  expect(n5Prod.practice.answers[0].correct).toBe(true);

  // 3. 15-question Unit Mini-Reviews (N4 U10-MR & N5 U05-MR): verify 4-blank Cloze passage stays grouped in order 1..4
  for (const [courseId, reviewId] of [['jlpt-n4', 'U10-MR'], ['jlpt-n5', 'U05-MR']] as const) {
    const mr: LearnPractice = call('learn:startPractice', courseId, reviewId);
    expect(mr.questions).toHaveLength(15);
    const clozeIndices = mr.questions
      .map((q, idx) => (q.kind === 'cloze' ? { idx, blank: q.cloze!.blank } : null))
      .filter((x): x is { idx: number; blank: number } => Boolean(x));
    expect(clozeIndices).toHaveLength(4);
    expect(clozeIndices.map(x => x.blank)).toEqual([1, 2, 3, 4]);
    expect(clozeIndices[1].idx).toBe(clozeIndices[0].idx + 1);
    expect(clozeIndices[2].idx).toBe(clozeIndices[1].idx + 1);
    expect(clozeIndices[3].idx).toBe(clozeIndices[2].idx + 1);
  }
}, 25_000);
