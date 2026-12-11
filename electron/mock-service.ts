import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import type { LearnCourseId } from '../src/learn-shared';
import type {
  MockAudioInput,
  MockCatalog,
  MockExamData,
  MockExamSummary,
  MockHistoryItem,
  MockMode,
  MockPracticeCheckFeedback,
  MockSaveDraftInput,
  MockSaveDraftResult,
  MockScoreBreakdown,
  MockSessionPayload,
  MockSessionState,
  MockSessionStatus,
  MockStartInput,
  MockSubmitSectionInput,
} from '../src/mock-shared';
import { gradeMockExam, maskExamForSession } from '../src/mock/mock-grader';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import { ListeningAudioResolver } from './listening-audio';
import type { Store } from './store';
import type { VoiceConfig } from './voice-service';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

type MockSessionRow = {
  id: string;
  courseId: LearnCourseId;
  examId: string;
  mode: MockMode;
  status: MockSessionStatus;
  sectionIndex: number;
  remainingSecJson: string;
  answersJson: string;
  starDraftsJson: string;
  flaggedJson: string;
  audioPlaysJson: string;
  checkedJson: string;
  resultJson: string | null;
  startedAt: string;
  updatedAt: string;
  completedAt: string | null;
};

function safeJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadMockPack(
  resourcePaths: string[],
  courseId: LearnCourseId,
  lang: 'id' | 'en'
): { exams: MockExamData[] } | null {
  const suffixes = lang === 'en' ? ['-en', ''] : [''];
  for (const suffix of suffixes) {
    for (const root of resourcePaths) {
      const file = path.join(root, 'learn', `mock-${STEM[courseId]}${suffix}.json`);
      if (!fs.existsSync(file)) continue;
      try {
        const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
        const exams: MockExamData[] = Array.isArray(parsed?.exams)
          ? parsed.exams
          : parsed?.id
            ? [parsed]
            : [];
        if (exams.length > 0) return { exams };
      } catch {
        // try next fallback path
      }
    }
  }
  return null;
}

function rowToSessionState(row: MockSessionRow): MockSessionState {
  return {
    id: row.id,
    courseId: row.courseId,
    examId: row.examId,
    mode: row.mode === 'practice' ? 'practice' : 'exam',
    status: row.status === 'completed' ? 'completed' : row.status === 'break' ? 'break' : 'in_progress',
    sectionIndex: Number(row.sectionIndex) || 0,
    remainingSec: safeJson<Record<number, number>>(row.remainingSecJson, {}),
    answers: safeJson<Record<string, string>>(row.answersJson, {}),
    starDrafts: safeJson<Record<string, (string | null)[]>>(row.starDraftsJson, {}),
    flagged: safeJson<string[]>(row.flaggedJson, []),
    audioPlays: safeJson<Record<string, number>>(row.audioPlaysJson, {}),
    checkedIds: safeJson<string[]>(row.checkedJson, []),
    startedAt: row.startedAt,
    updatedAt: row.updatedAt,
    completedAt: row.completedAt ?? null,
    result: row.resultJson ? safeJson<MockScoreBreakdown | null>(row.resultJson, null) : null,
  };
}

const startSchema = z.object({
  courseId: defaultCourseId,
  examId: z.string().min(1).max(120),
  mode: z.enum(['exam', 'practice']).optional().default('exam'),
  resume: z.boolean().optional().default(true),
  fresh: z.boolean().optional().default(false),
});

const saveDraftSchema = z.object({
  sessionId: z.string().min(1).max(120),
  answers: z.record(z.string(), z.string()).optional(),
  starDrafts: z.record(z.string(), z.array(z.string().nullable())).optional(),
  flagged: z.array(z.string()).optional(),
  remainingSec: z.record(z.string(), z.number().min(0)).optional(),
  audioPlays: z.record(z.string(), z.number().int().min(0)).optional(),
  checkQuestionId: z.string().min(1).max(120).optional(),
});

const submitSectionSchema = z.object({
  sessionId: z.string().min(1).max(120),
  sectionIndex: z.number().int().min(0).max(5),
  answers: z.record(z.string(), z.string()).optional(),
  starDrafts: z.record(z.string(), z.array(z.string().nullable())).optional(),
  flagged: z.array(z.string()).optional(),
  remainingSec: z.record(z.string(), z.number().min(0)).optional(),
  audioPlays: z.record(z.string(), z.number().int().min(0)).optional(),
  forceFinish: z.boolean().optional().default(false),
});

export function registerMock(
  register: Register,
  store: Store,
  resourcePath: string,
  dataPath: string,
  voiceConfig: () => Promise<VoiceConfig>,
  fallbackResourcePaths?: string[]
) {
  const resourcePaths = [resourcePath, ...(fallbackResourcePaths ?? [])].filter(
    (p, idx, arr) => Boolean(p) && arr.indexOf(p) === idx
  );
  const audioResolver = new ListeningAudioResolver({
    resourcePath,
    fallbackResourcePaths,
    dataPath,
    voiceConfig,
    language: () => preferredLanguage(store),
  });

  const db = store.db;

  function findExam(courseId: LearnCourseId, examId: string): MockExamData | null {
    const lang = preferredLanguage(store);
    const pack = loadMockPack(resourcePaths, courseId, lang);
    if (!pack) return null;
    return pack.exams.find((e) => e.id === examId) ?? null;
  }

  function getSessionRow(sessionId: string): MockSessionRow | null {
    const row = db.prepare('SELECT * FROM mock_exam_sessions WHERE id = ?').get(sessionId) as MockSessionRow | undefined;
    return row ?? null;
  }

  function buildPayload(row: MockSessionRow): MockSessionPayload | null {
    const exam = findExam(row.courseId, row.examId);
    if (!exam) return null;
    const session = rowToSessionState(row);
    const maskedExam = maskExamForSession(exam, session.mode, session.status, session.checkedIds);
    return { session, exam: maskedExam };
  }

  register('mock:catalog', (course: unknown): MockCatalog | null => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const pack = loadMockPack(resourcePaths, courseId, lang);
    if (!pack) return null;

    const rows = db
      .prepare('SELECT * FROM mock_exam_sessions WHERE courseId = ? ORDER BY updatedAt DESC')
      .all(courseId) as MockSessionRow[];

    const exams: MockExamSummary[] = pack.exams.map((e) => {
      const matching = rows.filter((r) => r.examId === e.id);
      const completed = matching.filter((r) => r.status === 'completed');
      let bestScore: number | null = null;
      let bestPassed: boolean | null = null;
      for (const r of completed) {
        const res = safeJson<MockScoreBreakdown | null>(r.resultJson, null);
        if (!res) continue;
        if (bestScore === null || res.totalScore > bestScore) {
          bestScore = res.totalScore;
          bestPassed = res.passed;
        } else if (res.totalScore === bestScore && res.passed) {
          bestPassed = true;
        }
      }
      const active = matching.find((r) => r.status === 'in_progress' || r.status === 'break') ?? null;

      return {
        id: e.id,
        courseId: e.courseId ?? courseId,
        format: e.format === 'full' ? 'full' : 'mini',
        scoringModel: e.scoringModel ?? (courseId === 'jlpt-n3' ? 'three-bucket' : 'two-bucket'),
        title: e.title,
        subtitle: e.subtitle,
        summary: e.summary,
        totalDurationSec: Number(e.totalDurationSec) || e.sections.reduce((s, sec) => s + (sec.durationSec || 0), 0),
        passThreshold: Number(e.passThreshold) || (courseId === 'jlpt-n3' ? 95 : courseId === 'jlpt-n4' ? 90 : 80),
        langReadThreshold: e.langReadThreshold,
        languageThreshold: e.languageThreshold,
        readingThreshold: e.readingThreshold,
        listeningThreshold: Number(e.listeningThreshold) || 19,
        questionCount: Array.isArray(e.questions) ? e.questions.length : 0,
        sections: e.sections,
        attemptCount: completed.length,
        bestScore,
        bestPassed,
        activeSessionId: active ? active.id : null,
        activeSessionMode: active ? (active.mode === 'practice' ? 'practice' : 'exam') : null,
      };
    });

    return { courseId, exams };
  });

  register('mock:history', (examIdRaw: unknown, course: unknown): MockHistoryItem[] => {
    const courseId = defaultCourseId.parse(course);
    const examId = typeof examIdRaw === 'string' ? examIdRaw.trim() : '*';
    const lang = preferredLanguage(store);
    const pack = loadMockPack(resourcePaths, courseId, lang);
    const examById = new Map((pack?.exams ?? []).map((e) => [e.id, e]));

    const rows = (
      !examId || examId === '*'
        ? db.prepare('SELECT * FROM mock_exam_sessions WHERE courseId = ? ORDER BY startedAt DESC LIMIT 30').all(courseId)
        : db
            .prepare('SELECT * FROM mock_exam_sessions WHERE courseId = ? AND examId = ? ORDER BY startedAt DESC LIMIT 30')
            .all(courseId, examId)
    ) as MockSessionRow[];

    return rows.map((row) => {
      const exam = examById.get(row.examId);
      const res = safeJson<MockScoreBreakdown | null>(row.resultJson, null);
      return {
        id: row.id,
        courseId: row.courseId,
        examId: row.examId,
        examTitle: exam?.title ?? row.examId,
        format: exam?.format === 'full' ? 'full' : 'mini',
        mode: row.mode === 'practice' ? 'practice' : 'exam',
        status: row.status === 'completed' ? 'completed' : row.status === 'break' ? 'break' : 'in_progress',
        startedAt: row.startedAt,
        completedAt: row.completedAt ?? null,
        passed: res ? res.passed : null,
        totalScore: res ? res.totalScore : null,
        maxScore: 180,
        correctCount: res ? res.correctCount : null,
        totalCount: res ? res.totalCount : exam?.questions.length ?? null,
        components: res?.components,
      };
    });
  });

  register('mock:start', (raw: MockStartInput): MockSessionPayload => {
    const input = startSchema.parse(raw);
    const exam = findExam(input.courseId, input.examId);
    if (!exam) {
      throw new Error(`Mock exam ${input.examId} not found for ${input.courseId}.`);
    }

    if (input.resume && !input.fresh) {
      const existing = db
        .prepare(
          "SELECT * FROM mock_exam_sessions WHERE courseId = ? AND examId = ? AND mode = ? AND status IN ('in_progress', 'break') ORDER BY updatedAt DESC LIMIT 1"
        )
        .get(input.courseId, input.examId, input.mode) as MockSessionRow | undefined;
      if (existing) {
        const payload = buildPayload(existing);
        if (payload) return payload;
      }
    }

    const now = new Date().toISOString();
    const remainingSec: Record<number, number> = {};
    for (const sec of exam.sections) {
      remainingSec[sec.index] = Number(sec.durationSec) || 600;
    }

    const id = randomUUID();
    db.prepare(
      `INSERT INTO mock_exam_sessions
        (id, courseId, examId, mode, status, sectionIndex, remainingSecJson, answersJson, starDraftsJson, flaggedJson, audioPlaysJson, checkedJson, resultJson, startedAt, updatedAt, completedAt)
       VALUES (?, ?, ?, ?, 'in_progress', 0, ?, '{}', '{}', '[]', '{}', '[]', NULL, ?, ?, NULL)`
    ).run(id, input.courseId, input.examId, input.mode, JSON.stringify(remainingSec), now, now);

    const row = getSessionRow(id)!;
    return buildPayload(row)!;
  });

  register('mock:session', (sessionId: unknown): MockSessionPayload | null => {
    const id = z.string().min(1).max(120).parse(sessionId);
    const row = getSessionRow(id);
    if (!row) return null;
    return buildPayload(row);
  });

  register('mock:saveDraft', (raw: MockSaveDraftInput): MockSaveDraftResult => {
    const input = saveDraftSchema.parse(raw);
    const row = getSessionRow(input.sessionId);
    if (!row) throw new Error('Mock session not found.');
    if (row.status === 'completed') {
      return { ok: true, checkedIds: safeJson<string[]>(row.checkedJson, []) };
    }

    const prevAnswers = safeJson<Record<string, string>>(row.answersJson, {});
    const nextAnswers = input.answers ? { ...prevAnswers, ...input.answers } : prevAnswers;

    const prevStar = safeJson<Record<string, (string | null)[]>>(row.starDraftsJson, {});
    const nextStar = input.starDrafts ? { ...prevStar, ...input.starDrafts } : prevStar;

    const nextFlagged = input.flagged ?? safeJson<string[]>(row.flaggedJson, []);

    const prevRem = safeJson<Record<number, number>>(row.remainingSecJson, {});
    const nextRem: Record<number, number> = { ...prevRem };
    if (input.remainingSec) {
      for (const [k, v] of Object.entries(input.remainingSec)) {
        nextRem[Number(k)] = Math.max(0, Math.floor(v));
      }
    }

    const prevPlays = safeJson<Record<string, number>>(row.audioPlaysJson, {});
    const nextPlays = input.audioPlays ? { ...prevPlays, ...input.audioPlays } : prevPlays;

    const checkedSet = new Set<string>(safeJson<string[]>(row.checkedJson, []));
    let feedback: MockPracticeCheckFeedback | undefined;

    if (input.checkQuestionId && row.mode === 'practice') {
      const exam = findExam(row.courseId, row.examId);
      const q = exam?.questions.find((item) => item.id === input.checkQuestionId);
      if (q && q.answerId) {
        checkedSet.add(q.id);
        const chosen = nextAnswers[q.id] ?? null;
        feedback = {
          questionId: q.id,
          selectedOptionId: chosen,
          answerId: q.answerId,
          correctOrder: q.correctOrder,
          isCorrect: Boolean(chosen && chosen === q.answerId),
          explanation: q.explanation ?? '',
          evidenceSentenceIds: q.evidenceSentenceIds,
          evidenceTurnIds: q.evidenceTurnIds,
        };
      }
    }

    const checkedIds = [...checkedSet];
    const now = new Date().toISOString();

    db.prepare(
      `UPDATE mock_exam_sessions
       SET answersJson = ?, starDraftsJson = ?, flaggedJson = ?, remainingSecJson = ?, audioPlaysJson = ?, checkedJson = ?, updatedAt = ?
       WHERE id = ?`
    ).run(
      JSON.stringify(nextAnswers),
      JSON.stringify(nextStar),
      JSON.stringify(nextFlagged),
      JSON.stringify(nextRem),
      JSON.stringify(nextPlays),
      JSON.stringify(checkedIds),
      now,
      row.id
    );

    return { ok: true, checkedIds, feedback };
  });

  register('mock:submitSection', (raw: MockSubmitSectionInput): MockSessionPayload => {
    const input = submitSectionSchema.parse(raw);
    const row = getSessionRow(input.sessionId);
    if (!row) throw new Error('Mock session not found.');
    const exam = findExam(row.courseId, row.examId);
    if (!exam) throw new Error('Mock exam content not found.');

    if (row.status === 'completed') {
      return buildPayload(row)!;
    }

    const mergedAnswers = {
      ...safeJson<Record<string, string>>(row.answersJson, {}),
      ...(input.answers ?? {}),
    };
    const mergedStar = {
      ...safeJson<Record<string, (string | null)[]>>(row.starDraftsJson, {}),
      ...(input.starDrafts ?? {}),
    };
    const mergedFlagged = input.flagged ?? safeJson<string[]>(row.flaggedJson, []);
    const mergedRem: Record<number, number> = {
      ...safeJson<Record<number, number>>(row.remainingSecJson, {}),
    };
    if (input.remainingSec) {
      for (const [k, v] of Object.entries(input.remainingSec)) {
        mergedRem[Number(k)] = Math.max(0, Math.floor(v));
      }
    }
    const mergedPlays = {
      ...safeJson<Record<string, number>>(row.audioPlaysJson, {}),
      ...(input.audioPlays ?? {}),
    };

    const now = new Date().toISOString();
    const lastSectionIndex = exam.sections.length - 1;
    const shouldFinish = input.forceFinish || input.sectionIndex >= lastSectionIndex;

    if (shouldFinish) {
      const result = gradeMockExam(exam, mergedAnswers);
      db.prepare(
        `UPDATE mock_exam_sessions
         SET status = 'completed', sectionIndex = ?, answersJson = ?, starDraftsJson = ?, flaggedJson = ?, remainingSecJson = ?, audioPlaysJson = ?, resultJson = ?, updatedAt = ?, completedAt = ?
         WHERE id = ?`
      ).run(
        lastSectionIndex,
        JSON.stringify(mergedAnswers),
        JSON.stringify(mergedStar),
        JSON.stringify(mergedFlagged),
        JSON.stringify(mergedRem),
        JSON.stringify(mergedPlays),
        JSON.stringify(result),
        now,
        now,
        row.id
      );
    } else {
      const nextSection = Math.min(lastSectionIndex, input.sectionIndex + 1);
      db.prepare(
        `UPDATE mock_exam_sessions
         SET status = 'break', sectionIndex = ?, answersJson = ?, starDraftsJson = ?, flaggedJson = ?, remainingSecJson = ?, audioPlaysJson = ?, updatedAt = ?
         WHERE id = ?`
      ).run(
        nextSection,
        JSON.stringify(mergedAnswers),
        JSON.stringify(mergedStar),
        JSON.stringify(mergedFlagged),
        JSON.stringify(mergedRem),
        JSON.stringify(mergedPlays),
        now,
        row.id
      );
    }

    const updated = getSessionRow(row.id)!;
    return buildPayload(updated)!;
  });

  register('mock:advanceBreak', (sessionIdRaw: unknown): MockSessionPayload => {
    const sessionId = z.string().min(1).max(120).parse(sessionIdRaw);
    const row = getSessionRow(sessionId);
    if (!row) throw new Error('Mock session not found.');
    if (row.status === 'break') {
      db.prepare("UPDATE mock_exam_sessions SET status = 'in_progress', updatedAt = ? WHERE id = ?").run(
        new Date().toISOString(),
        row.id
      );
    }
    return buildPayload(getSessionRow(row.id)!)!;
  });

  register('mock:audio', async (raw: MockAudioInput) => {
    const courseId = defaultCourseId.parse(raw?.courseId);
    const questionId = z.string().min(1).max(120).parse(raw?.questionId);
    const turnId = z.string().min(1).max(120).parse(raw?.turnId);
    const speed = typeof raw?.speed === 'number' ? raw.speed : 1.0;

    let examId = typeof raw?.examId === 'string' && raw.examId ? raw.examId : '';
    if (!examId && typeof raw?.sessionId === 'string' && raw.sessionId) {
      const row = getSessionRow(raw.sessionId);
      if (row) examId = row.examId;
    }

    let exam: MockExamData | null = examId ? findExam(courseId, examId) : null;
    if (!exam) {
      const pack = loadMockPack(resourcePaths, courseId, preferredLanguage(store));
      exam = pack?.exams.find((e) => e.questions.some((q) => q.id === questionId)) ?? null;
    }

    const question = exam?.questions.find((q) => q.id === questionId);
    const turn = question?.listening?.turns.find((t) => t.id === turnId);
    if (!exam || !turn) {
      return {
        available: false as const,
        reason: preferredLanguage(store) === 'en' ? 'Audio turn not found.' : 'Dialog audio tidak ditemukan.',
        plainText: '',
        role: 'narrator' as const,
      };
    }

    return audioResolver.resolve({
      courseId,
      setId: exam.id,
      turnId: `${questionId}-${turnId}`,
      role: turn.role,
      text: turn.text,
      speed,
      namespace: 'mock',
    });
  });
}
