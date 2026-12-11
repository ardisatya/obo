import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnCourseId } from '../src/learn-shared';
import type {
  ListeningAnswerInput,
  ListeningAudioInput,
  ListeningAudioResult,
  ListeningCatalog,
  ListeningExamSubmitInput,
  ListeningFeedback,
  ListeningMode,
  ListeningMondai,
  ListeningQuestionKey,
  ListeningQuestionPublic,
  ListeningResource,
  ListeningSession,
  ListeningSetAuthored,
  ListeningSetProgress,
  ListeningSetSummary,
} from '../src/listening-shared';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import { ListeningAudioResolver } from './listening-audio';
import type { Store } from './store';
import type { VoiceConfig } from './voice-service';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

type SkillProgressRow = {
  itemId: string;
  completed: number;
  attempts: number;
  latestScore: number | null;
  bestPracticeScore: number | null;
  bestExamScore: number | null;
};

type InternalListeningSession = {
  id: string;
  courseId: LearnCourseId;
  setId: string;
  mode: ListeningMode;
  mondai: ListeningMondai;
  audioSpeed?: number;
  unitRange: ListeningSetAuthored['unitRange'];
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  glossary: ListeningSetAuthored['glossary'];
  grammarLinks: ListeningSetAuthored['grammarLinks'];
  questions: ListeningQuestionKey[];
  answers: ListeningFeedback[];
  draftSelections: Record<string, string>;
  completed: boolean;
  persisted: boolean;
  score: number | null;
};

function loadListeningFile(resourcePath: string, courseId: LearnCourseId, lang: 'id' | 'en'): ListeningResource | null {
  const suffix = lang === 'en' ? '-en' : '';
  const file = path.join(resourcePath, 'learn', `listening-${STEM[courseId]}${suffix}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as ListeningResource;
  } catch {
    return null;
  }
}

function normalizeMondai(raw: unknown): ListeningMondai {
  if (raw === 'task' || raw === 'point' || raw === 'gist' || raw === 'utterance' || raw === 'response') {
    return raw;
  }
  return 'task';
}

function loadProgressMap(store: Store, courseId: LearnCourseId): Map<string, Omit<ListeningSetProgress, 'activePracticeSessionId' | 'activeExamSessionId'>> {
  const map = new Map<string, Omit<ListeningSetProgress, 'activePracticeSessionId' | 'activeExamSessionId'>>();
  const rows = store.db
    .prepare(
      `SELECT itemId, completed, attempts, latestScore, bestPracticeScore, bestExamScore
       FROM learn_skill_progress
       WHERE courseId = ? AND track = 'listening'`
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

function persistProgress(store: Store, courseId: LearnCourseId, itemId: string, mode: ListeningMode, percent: number): void {
  const now = new Date().toISOString();
  const practiceScore = mode === 'practice' ? percent : null;
  const examScore = mode === 'exam' ? percent : null;
  store.db
    .prepare(
      `INSERT INTO learn_skill_progress(
         courseId, track, itemId, completed, attempts, latestScore, bestPracticeScore, bestExamScore, updatedAt
       ) VALUES (?, 'listening', ?, 1, 1, ?, ?, ?, ?)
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

function gradeQuestion(question: ListeningQuestionKey, optionId: string): ListeningFeedback {
  const revealedOptionTexts: Record<string, string> | undefined = question.audioOnlyOptions
    ? Object.fromEntries(question.options.map((opt) => [opt.id, opt.text]))
    : undefined;
  return {
    questionId: question.id,
    optionId,
    correct: optionId === question.correctOptionId,
    correctOptionId: question.correctOptionId,
    explanation: question.explanation,
    optionFeedback: question.optionFeedback ?? {},
    evidenceTurnIds: question.evidenceTurnIds ?? [],
    ...(revealedOptionTexts ? { revealedOptionTexts } : {}),
  };
}

function toPublicSession(internal: InternalListeningSession): ListeningSession {
  const answeredIds = new Set(internal.answers.map((a) => a.questionId));
  const questions: ListeningQuestionPublic[] = internal.questions.map((q) => {
    const revealed = internal.completed || answeredIds.has(q.id);
    return {
      id: q.id,
      mondai: normalizeMondai(q.mondai),
      prompt: q.prompt,
      promptTranslation: q.promptTranslation,
      situation: q.situation,
      turns: q.turns,
      audioOnlyOptions: Boolean(q.audioOnlyOptions),
      options: q.options.map((opt) => ({
        id: opt.id,
        audioTurnId: opt.audioTurnId,
        visualId: opt.visualId,
        ...(q.audioOnlyOptions && !revealed ? {} : { text: opt.text }),
      })),
    };
  });

  return {
    id: internal.id,
    courseId: internal.courseId,
    setId: internal.setId,
    mode: internal.mode,
    mondai: internal.mondai,
    audioSpeed: internal.audioSpeed,
    unitRange: internal.unitRange,
    title: internal.title,
    subtitle: internal.subtitle,
    estimatedMinutes: internal.estimatedMinutes,
    glossary: internal.glossary,
    grammarLinks: internal.grammarLinks,
    questions,
    answers: internal.answers,
    draftSelections: { ...internal.draftSelections },
    completed: internal.completed,
    score: internal.score,
  };
}

export function registerListening(
  register: Register,
  store: Store,
  resourcePath: string,
  dataPath: string,
  voiceConfig: () => Promise<VoiceConfig>,
  fallbackResourcePaths?: string[]
) {
  const sessions = new Map<string, InternalListeningSession>();
  const resolver = new ListeningAudioResolver({
    resourcePath,
    fallbackResourcePaths,
    dataPath,
    voiceConfig,
    language: () => preferredLanguage(store),
  });

  function findActiveSessionId(courseId: LearnCourseId, setId: string, mode: ListeningMode): string | null {
    for (const s of sessions.values()) {
      if (s.courseId === courseId && s.setId === setId && s.mode === mode && !s.completed) {
        return s.id;
      }
    }
    return null;
  }

  register('listening:catalog', (course: unknown): ListeningCatalog | null => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadListeningFile(resourcePath, courseId, lang) ?? loadListeningFile(resourcePath, courseId, 'id');
    if (!data) return null;
    const rawSets = Array.isArray(data.sets) ? data.sets : [];
    const progressMap = loadProgressMap(store, courseId);

    const sets: ListeningSetSummary[] = rawSets.map((set) => {
      const saved = progressMap.get(set.id);
      const progress: ListeningSetProgress = {
        completed: saved?.completed ?? false,
        attempts: saved?.attempts ?? 0,
        latestScore: saved?.latestScore ?? null,
        bestPracticeScore: saved?.bestPracticeScore ?? null,
        bestExamScore: saved?.bestExamScore ?? null,
        activePracticeSessionId: findActiveSessionId(courseId, set.id, 'practice'),
        activeExamSessionId: findActiveSessionId(courseId, set.id, 'exam'),
      };
      return {
        id: set.id,
        courseId,
        mondai: normalizeMondai(set.mondai),
        difficulty: set.difficulty,
        unitRange: set.unitRange,
        title: set.title ?? set.id,
        subtitle: set.subtitle ?? '',
        estimatedMinutes: Number(set.estimatedMinutes ?? 4),
        questionCount: Array.isArray(set.questions) ? set.questions.length : 0,
        progress,
      };
    });

    const completed = sets.filter((s) => s.progress.completed).length;
    return {
      courseId,
      completed,
      total: sets.length,
      sets,
    };
  });

  register(
    'listening:start',
    (course: unknown, setId: string, mode: ListeningMode = 'practice', fresh = false): ListeningSession => {
      const courseId = defaultCourseId.parse(course);
      const safeMode: ListeningMode = mode === 'exam' ? 'exam' : 'practice';
      if (!fresh) {
        const activeId = findActiveSessionId(courseId, setId, safeMode);
        if (activeId) {
          const existing = sessions.get(activeId);
          if (existing) return toPublicSession(existing);
        }
      }

      const lang = preferredLanguage(store);
      const data = loadListeningFile(resourcePath, courseId, lang) ?? loadListeningFile(resourcePath, courseId, 'id');
      const set = (data?.sets ?? []).find((s) => s.id === setId);
      if (!set) {
        throw new Error(lang === 'en' ? 'Listening set not found.' : 'Sesi mendengarkan tidak ditemukan.');
      }

      const internal: InternalListeningSession = {
        id: randomUUID(),
        courseId,
        setId: set.id,
        mode: safeMode,
        mondai: normalizeMondai(set.mondai),
        audioSpeed: set.audioSpeed,
        unitRange: set.unitRange,
        title: set.title ?? set.id,
        subtitle: set.subtitle ?? '',
        estimatedMinutes: Number(set.estimatedMinutes ?? 4),
        glossary: Array.isArray(set.glossary) ? set.glossary : [],
        grammarLinks: Array.isArray(set.grammarLinks) ? set.grammarLinks : [],
        questions: Array.isArray(set.questions) ? set.questions : [],
        answers: [],
        draftSelections: {},
        completed: false,
        persisted: false,
        score: null,
      };
      sessions.set(internal.id, internal);
      return toPublicSession(internal);
    }
  );

  register('listening:session', (sessionId: string): ListeningSession => {
    const internal = sessions.get(String(sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Listening session not found.' : 'Sesi mendengarkan tidak ditemukan.');
    }
    return toPublicSession(internal);
  });

  register('listening:answer', (input: ListeningAnswerInput): ListeningSession => {
    const internal = sessions.get(String(input?.sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Listening session not found.' : 'Sesi mendengarkan tidak ditemukan.');
    }
    const question = internal.questions.find((q) => q.id === input?.questionId);
    if (!question || !input?.optionId || !question.options.some((opt) => opt.id === input.optionId)) {
      return toPublicSession(internal);
    }
    if (internal.completed) {
      return toPublicSession(internal);
    }

    if (internal.mode === 'exam') {
      internal.draftSelections[question.id] = input.optionId;
      return toPublicSession(internal);
    }

    // Practice mode: grade immediately and lock answered question
    if (!internal.answers.some((a) => a.questionId === question.id)) {
      internal.draftSelections[question.id] = input.optionId;
      internal.answers.push(gradeQuestion(question, input.optionId));
    }

    if (internal.questions.length > 0 && internal.answers.length >= internal.questions.length) {
      const correct = internal.answers.filter((a) => a.correct).length;
      internal.completed = true;
      internal.score = Math.round((correct / internal.questions.length) * 100);
      if (!internal.persisted) {
        persistProgress(store, internal.courseId, internal.setId, 'practice', internal.score);
        internal.persisted = true;
      }
    }

    return toPublicSession(internal);
  });

  register('listening:submitExam', (input: ListeningExamSubmitInput): ListeningSession => {
    const internal = sessions.get(String(input?.sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      throw new Error(lang === 'en' ? 'Listening session not found.' : 'Sesi mendengarkan tidak ditemukan.');
    }
    if (!internal.completed) {
      for (const entry of input?.answers ?? []) {
        if (entry?.questionId && entry?.optionId) {
          internal.draftSelections[entry.questionId] = entry.optionId;
        }
      }
      internal.answers = internal.questions.map((q) => gradeQuestion(q, internal.draftSelections[q.id] ?? ''));
      const correct = internal.answers.filter((a) => a.correct).length;
      internal.completed = true;
      internal.score = internal.questions.length > 0 ? Math.round((correct / internal.questions.length) * 100) : 0;
      if (!internal.persisted) {
        persistProgress(store, internal.courseId, internal.setId, internal.mode, internal.score);
        internal.persisted = true;
      }
    }
    return toPublicSession(internal);
  });

  register('listening:audio', async (input: ListeningAudioInput): Promise<ListeningAudioResult> => {
    const internal = sessions.get(String(input?.sessionId ?? ''));
    if (!internal) {
      const lang = preferredLanguage(store);
      return {
        available: false,
        reason: lang === 'en' ? 'Listening session not found.' : 'Sesi mendengarkan tidak ditemukan.',
        plainText: '',
        role: 'narrator',
      };
    }
    const question = internal.questions.find((q) => q.id === input?.questionId);
    const turn = question?.turns.find((t) => t.id === input?.turnId);
    if (!question || !turn) {
      const lang = preferredLanguage(store);
      return {
        available: false,
        reason: lang === 'en' ? 'Audio clip not found.' : 'Klip audio tidak ditemukan.',
        plainText: '',
        role: 'narrator',
      };
    }
    return resolver.resolve({
      courseId: internal.courseId,
      setId: internal.setId,
      turnId: `${question.id}-${turn.id}`,
      role: turn.role,
      text: turn.text,
      speed: input.speed ?? internal.audioSpeed ?? 1.0,
      namespace: 'listening',
    });
  });
}
