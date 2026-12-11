import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnCourseId } from '../src/learn-shared';
import type {
  ReadingBlock,
  ReadingCatalog,
  ReadingDocumentHeader,
  ReadingGenre,
  ReadingGlossaryEntry,
  ReadingGrammarLink,
  ReadingMode,
  ReadingOptionId,
  ReadingPassageProgress,
  ReadingPassageSummary,
  ReadingQuestionState,
  ReadingSession,
  ReadingUnitRange,
} from '../src/reading-shared';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import type { Store } from './store';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

type SkillProgressRow = {
  itemId: string;
  completed: number;
  attempts: number;
  latestScore: number | null;
  bestPracticeScore: number | null;
  bestExamScore: number | null;
};

type RawReadingQuestion = {
  id: string;
  skill?: string;
  prompt: string;
  promptTranslation?: string;
  options: Array<{ id: ReadingOptionId; text: string }>;
  underlineSpanIds?: string[];
  correctOptionId: ReadingOptionId;
  evidenceSpanIds?: string[];
  explanation?: string;
  optionFeedback?: Record<string, string>;
};

type RawReadingPassage = {
  id: string;
  title?: string;
  titleJa?: string;
  subtitle?: string;
  genre?: ReadingGenre;
  format?: string;
  kind?: string;
  unitRange?: ReadingUnitRange;
  estimatedMinutes?: number;
  documentHeader?: ReadingDocumentHeader;
  blocks?: ReadingBlock[];
  body?: string;
  text?: string;
  glossary?: ReadingGlossaryEntry[];
  grammarLinks?: ReadingGrammarLink[];
  questions?: RawReadingQuestion[];
};

type InternalReadingSession = {
  id: string;
  courseId: LearnCourseId;
  passageId: string;
  title: string;
  subtitle?: string;
  genre: ReadingGenre;
  format?: string;
  unitRange?: ReadingUnitRange;
  estimatedMinutes: number;
  mode: ReadingMode;
  documentHeader?: ReadingDocumentHeader;
  blocks: ReadingBlock[];
  body: string;
  glossary: ReadingGlossaryEntry[];
  grammarLinks: ReadingGrammarLink[];
  questions: RawReadingQuestion[];
  selections: Record<string, ReadingOptionId>;
  submitted: boolean;
  completed: boolean;
  persisted: boolean;
  score: { correct: number; total: number; percent: number } | null;
};

function loadReadingFile(resourcePath: string, courseId: LearnCourseId, lang: 'id' | 'en'): { passages?: RawReadingPassage[] } | null {
  const suffix = lang === 'en' ? '-en' : '';
  const file = path.join(resourcePath, 'learn', `reading-${STEM[courseId]}${suffix}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function normalizeGenre(raw: unknown): ReadingGenre {
  if (raw === 'short' || raw === 'medium' || raw === 'long' || raw === 'info') return raw;
  return 'short';
}

function blocksToPlainBody(blocks: ReadingBlock[] | undefined, fallback?: string): string {
  if (fallback && fallback.trim()) return fallback;
  if (!Array.isArray(blocks) || !blocks.length) return '';
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === 'paragraph') {
      parts.push(block.spans.map((s) => s.text).join(''));
    } else if (block.type === 'table') {
      parts.push(
        block.rows
          .map((row) => row.cells.map((cell) => cell.map((s) => s.text).join('')).join(' / '))
          .join('\n')
      );
    } else if (block.type === 'notes') {
      parts.push(block.items.map((item) => item.spans.map((s) => s.text).join('')).join('\n'));
    }
  }
  return parts.filter(Boolean).join('\n\n');
}

function emptyProgress(): ReadingPassageProgress {
  return {
    completed: false,
    attempts: 0,
    latestScore: null,
    bestPracticeScore: null,
    bestExamScore: null,
  };
}

function loadProgressMap(store: Store, courseId: LearnCourseId): Map<string, ReadingPassageProgress> {
  const map = new Map<string, ReadingPassageProgress>();
  const rows = store.db
    .prepare(
      `SELECT itemId, completed, attempts, latestScore, bestPracticeScore, bestExamScore
       FROM learn_skill_progress
       WHERE courseId = ? AND track = 'reading'`
    )
    .all(courseId) as SkillProgressRow[];
  for (const row of rows) {
    map.set(row.itemId, {
      completed: Boolean(row.completed),
      attempts: Number(row.attempts ?? 0),
      latestScore: row.latestScore ?? null,
      bestPracticeScore: row.bestPracticeScore ?? null,
      bestExamScore: row.bestExamScore ?? null,
    });
  }
  return map;
}

function persistProgress(store: Store, courseId: LearnCourseId, itemId: string, mode: ReadingMode, percent: number): void {
  const now = new Date().toISOString();
  const practiceScore = mode === 'practice' ? percent : null;
  const examScore = mode === 'exam' ? percent : null;
  store.db
    .prepare(
      `INSERT INTO learn_skill_progress(
         courseId, track, itemId, completed, attempts, latestScore, bestPracticeScore, bestExamScore, updatedAt
       ) VALUES (?, 'reading', ?, 1, 1, ?, ?, ?, ?)
       ON CONFLICT(courseId, track, itemId) DO UPDATE SET
         completed = 1,
         attempts = learn_skill_progress.attempts + 1,
         latestScore = excluded.latestScore,
         bestPracticeScore = CASE
           WHEN excluded.bestPracticeScore IS NULL THEN learn_skill_progress.bestPracticeScore
           WHEN learn_skill_progress.bestPracticeScore IS NULL THEN excluded.bestPracticeScore
           ELSE MAX(learn_skill_progress.bestPracticeScore, excluded.bestPracticeScore)
         END,
         bestExamScore = CASE
           WHEN excluded.bestExamScore IS NULL THEN learn_skill_progress.bestExamScore
           WHEN learn_skill_progress.bestExamScore IS NULL THEN excluded.bestExamScore
           ELSE MAX(learn_skill_progress.bestExamScore, excluded.bestExamScore)
         END,
         updatedAt = excluded.updatedAt`
    )
    .run(courseId, itemId, percent, practiceScore, examScore, now);
}

function computeScore(internal: InternalReadingSession): { correct: number; total: number; percent: number } {
  const total = internal.questions.length;
  const correct = internal.questions.filter(
    (q) => Boolean(internal.selections[q.id]) && internal.selections[q.id] === q.correctOptionId
  ).length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { correct, total, percent };
}

function toPublicSession(internal: InternalReadingSession): ReadingSession {
  const questions: ReadingQuestionState[] = internal.questions.map((q) => {
    const selectedOptionId = internal.selections[q.id];
    const answered = Boolean(selectedOptionId);
    const reveal = internal.submitted || (internal.mode === 'practice' && answered);
    return {
      id: q.id,
      skill: q.skill,
      prompt: q.prompt,
      promptTranslation: q.promptTranslation,
      options: q.options,
      underlineSpanIds: q.underlineSpanIds,
      selectedOptionId,
      answered,
      correct: reveal ? selectedOptionId === q.correctOptionId : undefined,
      ...(reveal
        ? {
            correctOptionId: q.correctOptionId,
            evidenceSpanIds: q.evidenceSpanIds ?? [],
            explanation: q.explanation,
            optionFeedback: q.optionFeedback ?? {},
          }
        : {}),
    };
  });

  return {
    id: internal.id,
    courseId: internal.courseId,
    passageId: internal.passageId,
    title: internal.title,
    subtitle: internal.subtitle,
    genre: internal.genre,
    format: internal.format,
    unitRange: internal.unitRange,
    estimatedMinutes: internal.estimatedMinutes,
    mode: internal.mode,
    documentHeader: internal.documentHeader,
    blocks: internal.blocks,
    body: internal.body,
    glossary: internal.glossary,
    grammarLinks: internal.grammarLinks,
    questions,
    submitted: internal.submitted,
    completed: internal.completed,
    score: internal.score,
  };
}

export function registerReading(register: Register, store: Store, resourcePath: string) {
  const sessions = new Map<string, InternalReadingSession>();

  register('reading:catalog', (course: unknown): ReadingCatalog | null => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadReadingFile(resourcePath, courseId, lang) ?? loadReadingFile(resourcePath, courseId, 'id');
    if (!data) return null;
    const rawPassages = Array.isArray(data.passages) ? data.passages : [];
    const progressMap = loadProgressMap(store, courseId);

    const passages: ReadingPassageSummary[] = rawPassages.map((p) => {
      const id = String(p.id);
      const questionCount = Array.isArray(p.questions) ? p.questions.length : 0;
      const progress = progressMap.get(id) ?? emptyProgress();
      const bestPercent = Math.max(progress.bestPracticeScore ?? -1, progress.bestExamScore ?? -1);
      const bestScore =
        bestPercent >= 0 && questionCount > 0
          ? { correct: Math.round((bestPercent / 100) * questionCount), total: questionCount }
          : null;
      return {
        id,
        title: String(p.title ?? id),
        titleJa: p.titleJa ? String(p.titleJa) : p.documentHeader?.title,
        subtitle: p.subtitle ? String(p.subtitle) : undefined,
        genre: normalizeGenre(p.genre),
        format: p.format ? String(p.format) : undefined,
        kind: p.kind ? String(p.kind) : p.genre ? String(p.genre) : undefined,
        unitRange: p.unitRange,
        estimatedMinutes: Number(p.estimatedMinutes ?? 3),
        questionCount,
        completed: progress.completed,
        bestScore,
        progress,
      };
    });

    const completed = passages.filter((p) => p.progress.completed).length;
    return {
      courseId,
      completed,
      total: passages.length,
      passages,
    };
  });

  register(
    'reading:start',
    (course: unknown, passageId: string, mode: ReadingMode = 'practice', fresh = false): ReadingSession => {
      const courseId = defaultCourseId.parse(course);
      const safeMode: ReadingMode = mode === 'exam' ? 'exam' : 'practice';
      if (!fresh) {
        for (const existing of sessions.values()) {
          if (
            existing.courseId === courseId &&
            existing.passageId === passageId &&
            existing.mode === safeMode &&
            !existing.completed
          ) {
            return toPublicSession(existing);
          }
        }
      }

      const lang = preferredLanguage(store);
      const data = loadReadingFile(resourcePath, courseId, lang) ?? loadReadingFile(resourcePath, courseId, 'id');
      const passage = (data?.passages ?? []).find((p) => p.id === passageId);
      if (!passage) {
        throw new Error(lang === 'en' ? 'Reading passage not found.' : 'Bacaan tidak ditemukan.');
      }

      const blocks = Array.isArray(passage.blocks) ? passage.blocks : [];
      const internal: InternalReadingSession = {
        id: randomUUID(),
        courseId,
        passageId: passage.id,
        title: passage.title ?? passage.id,
        subtitle: passage.subtitle,
        genre: normalizeGenre(passage.genre),
        format: passage.format,
        unitRange: passage.unitRange,
        estimatedMinutes: Number(passage.estimatedMinutes ?? 3),
        mode: safeMode,
        documentHeader: passage.documentHeader,
        blocks,
        body: blocksToPlainBody(blocks, passage.body ?? passage.text),
        glossary: Array.isArray(passage.glossary) ? passage.glossary : [],
        grammarLinks: Array.isArray(passage.grammarLinks) ? passage.grammarLinks : [],
        questions: Array.isArray(passage.questions) ? passage.questions : [],
        selections: {},
        submitted: false,
        completed: false,
        persisted: false,
        score: null,
      };
      sessions.set(internal.id, internal);
      return toPublicSession(internal);
    }
  );

  register('reading:session', (sessionId: string): ReadingSession => {
    const internal = sessions.get(String(sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Reading session not found.' : 'Sesi membaca tidak ditemukan.');
    }
    return toPublicSession(internal);
  });

  register('reading:answer', (input: { sessionId?: string; questionId?: string; optionId?: ReadingOptionId }): ReadingSession => {
    const internal = sessions.get(String(input?.sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Reading session not found.' : 'Sesi membaca tidak ditemukan.');
    }
    const questionId = String(input?.questionId ?? '');
    const optionId = input?.optionId;
    const question = internal.questions.find((q) => q.id === questionId);
    if (!question || !optionId || !question.options.some((opt) => opt.id === optionId)) {
      return toPublicSession(internal);
    }
    if (internal.submitted) {
      return toPublicSession(internal);
    }
    if (internal.mode === 'practice' && internal.selections[questionId]) {
      return toPublicSession(internal);
    }

    internal.selections[questionId] = optionId;

    if (internal.mode === 'practice') {
      const allAnswered =
        internal.questions.length > 0 && internal.questions.every((q) => Boolean(internal.selections[q.id]));
      if (allAnswered) {
        internal.completed = true;
        internal.submitted = true;
        internal.score = computeScore(internal);
        if (!internal.persisted) {
          persistProgress(store, internal.courseId, internal.passageId, 'practice', internal.score.percent);
          internal.persisted = true;
        }
      }
    }

    return toPublicSession(internal);
  });

  register('reading:submitExam', (input: { sessionId?: string }): ReadingSession => {
    const internal = sessions.get(String(input?.sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Reading session not found.' : 'Sesi membaca tidak ditemukan.');
    }
    internal.submitted = true;
    internal.completed = true;
    internal.score = computeScore(internal);
    if (!internal.persisted) {
      persistProgress(store, internal.courseId, internal.passageId, internal.mode, internal.score.percent);
      internal.persisted = true;
    }
    return toPublicSession(internal);
  });
}
