import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { MockExamData } from '../mock-shared';
import { classifyQuestionBucket, getScoringSpec, gradeMockExam, maskExamForSession } from './mock-grader';

function loadPack(filename: string): { exams: MockExamData[] } {
  const full = path.join(process.cwd(), 'resources', 'learn', filename);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

describe('JLPT Mock Grader — Official 0–180 Scoring & Cutoffs', () => {
  it('enforces official JLPT N5 2-bucket scoring and sectional cutoff', () => {
    const n5 = loadPack('mock-n5.json').exams[0];
    const spec = getScoringSpec('jlpt-n5', n5);
    assert.equal(spec.scoringModel, 'two-bucket');
    assert.equal(spec.passThreshold, 80);
    assert.deepEqual(
      spec.components.map((c) => [c.id, c.maxScore, c.minPass]),
      [
        ['lang-read', 120, 38],
        ['listening', 60, 19],
      ]
    );

    // Perfect answers -> 180/180 PASS
    const allRight = Object.fromEntries(n5.questions.map((q) => [q.id, q.answerId!]));
    const perfect = gradeMockExam(n5, allRight);
    assert.equal(perfect.totalScore, 180);
    assert.equal(perfect.passed, true);
    assert.equal(perfect.failedCutoffIds.length, 0);

    // All Lang+Read correct (120/120), 0 Listening (0/60) -> total 120 >= 80, MUST FAIL listening cutoff!
    const noListening = Object.fromEntries(
      n5.questions.filter((q) => q.sectionIndex !== 2).map((q) => [q.id, q.answerId!])
    );
    const failedCutoff = gradeMockExam(n5, noListening);
    assert.equal(failedCutoff.totalScore, 120);
    assert.equal(failedCutoff.totalPassed, true);
    assert.equal(failedCutoff.allComponentsPassed, false);
    assert.deepEqual(failedCutoff.failedCutoffIds, ['listening']);
    assert.equal(failedCutoff.passed, false);
  });

  it('enforces official JLPT N4 2-bucket scoring with 90/180 pass mark', () => {
    const n4 = loadPack('mock-n4.json').exams[0];
    const spec = getScoringSpec('jlpt-n4', n4);
    assert.equal(spec.scoringModel, 'two-bucket');
    assert.equal(spec.passThreshold, 90);

    // Confirm word-usage Mondai 5 exists in N4
    const hasWordUsage = n4.questions.some((q) => q.subSkill === 'word-usage');
    assert.equal(hasWordUsage, true);

    const blank = gradeMockExam(n4, {});
    assert.equal(blank.totalScore, 0);
    assert.equal(blank.passed, false);
    assert.deepEqual(blank.failedCutoffIds, ['lang-read', 'listening']);
  });

  it('enforces official JLPT N3 3-bucket scoring (Language 60 + Reading 60 + Listening 60, pass 95, min 19 each)', () => {
    const n3 = loadPack('mock-n3.json').exams[0];
    const spec = getScoringSpec('jlpt-n3', n3);
    assert.equal(spec.scoringModel, 'three-bucket');
    assert.equal(spec.passThreshold, 95);
    assert.deepEqual(
      spec.components.map((c) => [c.id, c.maxScore, c.minPass]),
      [
        ['language', 60, 19],
        ['reading', 60, 19],
        ['listening', 60, 19],
      ]
    );

    // Verify S1 Vocab + S2 Grammar/Star/Cloze go to 'language', S2 Reading goes to 'reading', S3 goes to 'listening'
    for (const q of n3.questions) {
      const bucket = classifyQuestionBucket(q, 'three-bucket');
      if (q.sectionIndex === 0) assert.equal(bucket, 'language');
      if (q.sectionIndex === 1 && (q.kind === 'mcq' || q.kind === 'star-order' || q.kind === 'cloze')) {
        assert.equal(bucket, 'language');
      }
      if (q.kind === 'reading') assert.equal(bucket, 'reading');
      if (q.sectionIndex === 2) assert.equal(bucket, 'listening');
    }

    // All Language (60) + Listening (60) right, 0 Reading (0) -> Total 120 >= 95, MUST FAIL Reading cutoff!
    const zeroReading = Object.fromEntries(
      n3.questions.filter((q) => q.kind !== 'reading').map((q) => [q.id, q.answerId!])
    );
    const res = gradeMockExam(n3, zeroReading);
    assert.equal(res.totalScore, 120);
    assert.equal(res.totalPassed, true);
    assert.equal(res.allComponentsPassed, false);
    assert.deepEqual(res.failedCutoffIds, ['reading']);
    assert.equal(res.passed, false);

    // Perfect N3 -> 180/180 PASS
    const allRight = Object.fromEntries(n3.questions.map((q) => [q.id, q.answerId!]));
    const perfect = gradeMockExam(n3, allRight);
    assert.equal(perfect.totalScore, 180);
    assert.equal(perfect.passed, true);
  });

  it('masks answer keys, explanations, translations, and glossaries in Strict Exam mode', () => {
    const n3 = loadPack('mock-n3.json').exams[0];
    const maskedExam = maskExamForSession(n3, 'exam', 'in_progress', [n3.questions[0].id]);

    for (const q of maskedExam.questions) {
      assert.equal(q.answerId, undefined);
      assert.equal(q.correctOrder, undefined);
      assert.equal(q.explanation, undefined);
      assert.equal(q.evidenceSentenceIds, undefined);
      assert.equal(q.evidenceTurnIds, undefined);
      if (q.listening) {
        assert.equal(q.listening.glossary, undefined);
        for (const t of q.listening.turns) {
          assert.equal(t.translation, undefined);
        }
      }
    }
    for (const p of maskedExam.readingPassages) {
      assert.equal(p.glossary, undefined);
      assert.equal(p.fullTranslation, undefined);
    }

    // Practice mode reveals ONLY explicitly checked question IDs
    const checkedId = n3.questions[0].id;
    const maskedPractice = maskExamForSession(n3, 'practice', 'in_progress', [checkedId]);
    assert.equal(maskedPractice.questions[0].answerId, n3.questions[0].answerId);
    assert.ok(maskedPractice.questions[0].explanation);
    assert.equal(maskedPractice.questions[1].answerId, undefined);
    assert.equal(maskedPractice.questions[1].explanation, undefined);

    // Completed session returns full unmasked data
    const unmasked = maskExamForSession(n3, 'exam', 'completed');
    assert.equal(unmasked.questions[0].answerId, n3.questions[0].answerId);
    assert.ok(unmasked.readingPassages[0].fullTranslation);
  });

  it('validates all 13 compiled bilingual JLPT N5, N4, and N3 packs end-to-end', () => {
    const expectedCounts: Record<string, number> = {
      'mock-n5.json': 5,
      'mock-n5-en.json': 5,
      'mock-n4.json': 5,
      'mock-n4-en.json': 5,
      'mock-n3.json': 3,
      'mock-n3-en.json': 3,
    };

    for (const [file, count] of Object.entries(expectedCounts)) {
      const pack = loadPack(file);
      assert.equal(pack.exams.length, count, `${file} exam count`);
      for (const exam of pack.exams) {
        assert.equal(exam.sections.length, 3, `${exam.id} must have 3 sections`);
        const allRight = Object.fromEntries(exam.questions.map((q) => [q.id, q.answerId!]));
        const score = gradeMockExam(exam, allRight);
        assert.equal(score.totalScore, 180, `${exam.id} perfect score`);
        assert.equal(score.passed, true, `${exam.id} perfect pass`);
        assert.ok(score.mondaiStats.length >= 10, `${exam.id} mondai breakdown`);
      }
    }
  });
});
