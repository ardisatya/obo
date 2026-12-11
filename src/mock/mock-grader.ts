import type { LearnCourseId } from '../learn-shared';
import type {
  MockExamData,
  MockMode,
  MockMondaiStat,
  MockQuestion,
  MockScoreBreakdown,
  MockScoreComponent,
  MockScoreComponentId,
  MockScoringModel,
  MockSessionStatus,
} from '../mock-shared';

export type ScoringSpec = {
  scoringModel: MockScoringModel;
  passThreshold: number;
  components: Array<{
    id: MockScoreComponentId;
    labelId: string;
    labelEn: string;
    maxScore: number;
    minPass: number;
  }>;
};

export function getScoringSpec(
  courseId: LearnCourseId,
  exam?: Partial<Pick<MockExamData, 'scoringModel' | 'passThreshold' | 'langReadThreshold' | 'languageThreshold' | 'readingThreshold' | 'listeningThreshold'>>
): ScoringSpec {
  const model: MockScoringModel =
    exam?.scoringModel ?? (courseId === 'jlpt-n3' ? 'three-bucket' : 'two-bucket');

  if (model === 'three-bucket') {
    return {
      scoringModel: 'three-bucket',
      passThreshold: exam?.passThreshold ?? 95,
      components: [
        {
          id: 'language',
          labelId: 'Pengetahuan Bahasa (Kosakata & Tata Bahasa)',
          labelEn: 'Language Knowledge (Vocab & Grammar)',
          maxScore: 60,
          minPass: exam?.languageThreshold ?? 19,
        },
        {
          id: 'reading',
          labelId: 'Membaca (Dokkai)',
          labelEn: 'Reading',
          maxScore: 60,
          minPass: exam?.readingThreshold ?? 19,
        },
        {
          id: 'listening',
          labelId: 'Mendengarkan (Choukai)',
          labelEn: 'Listening',
          maxScore: 60,
          minPass: exam?.listeningThreshold ?? 19,
        },
      ],
    };
  }

  const defaultPass = courseId === 'jlpt-n4' ? 90 : 80;
  return {
    scoringModel: 'two-bucket',
    passThreshold: exam?.passThreshold ?? defaultPass,
    components: [
      {
        id: 'lang-read',
        labelId: 'Pengetahuan Bahasa & Membaca',
        labelEn: 'Language Knowledge & Reading',
        maxScore: 120,
        minPass: exam?.langReadThreshold ?? 38,
      },
      {
        id: 'listening',
        labelId: 'Mendengarkan (Choukai)',
        labelEn: 'Listening',
        maxScore: 60,
        minPass: exam?.listeningThreshold ?? 19,
      },
    ],
  };
}

export function classifyQuestionBucket(
  question: Pick<MockQuestion, 'sectionIndex' | 'kind' | 'subSkill'>,
  scoringModel: MockScoringModel
): MockScoreComponentId {
  if (question.sectionIndex === 2 || question.kind === 'listening' || question.subSkill.startsWith('listening')) {
    return 'listening';
  }
  if (scoringModel === 'two-bucket') {
    return 'lang-read';
  }
  if (question.kind === 'reading' || question.subSkill.startsWith('reading')) {
    return 'reading';
  }
  return 'language';
}

export function gradeMockExam(
  exam: MockExamData,
  answers: Record<string, string | undefined>
): MockScoreBreakdown {
  const spec = getScoringSpec(exam.courseId, exam);
  const bucketCounts = new Map<MockScoreComponentId, { correct: number; total: number }>();
  for (const c of spec.components) {
    bucketCounts.set(c.id, { correct: 0, total: 0 });
  }

  const mondaiMap = new Map<string, MockMondaiStat>();
  let correctCount = 0;
  const totalCount = exam.questions.length;

  for (const q of exam.questions) {
    const bucketId = classifyQuestionBucket(q, spec.scoringModel);
    const bucket = bucketCounts.get(bucketId) ?? { correct: 0, total: 0 };
    bucket.total += 1;

    const chosen = answers[q.id];
    const isCorrect = Boolean(q.answerId && chosen && chosen === q.answerId);
    if (isCorrect) {
      bucket.correct += 1;
      correctCount += 1;
    }
    bucketCounts.set(bucketId, bucket);

    const mKey = `${q.sectionIndex}::${q.subSkill}`;
    const existing = mondaiMap.get(mKey);
    if (existing) {
      existing.total += 1;
      if (isCorrect) existing.correct += 1;
    } else {
      mondaiMap.set(mKey, {
        sectionIndex: q.sectionIndex,
        subSkill: q.subSkill,
        mondaiLabel: q.mondaiLabel,
        correct: isCorrect ? 1 : 0,
        total: 1,
      });
    }
  }

  const components: MockScoreComponent[] = spec.components.map((def) => {
    const counts = bucketCounts.get(def.id) ?? { correct: 0, total: 0 };
    const score = counts.total > 0 ? Math.round((counts.correct / counts.total) * def.maxScore) : 0;
    return {
      id: def.id,
      labelId: def.labelId,
      labelEn: def.labelEn,
      score,
      maxScore: def.maxScore,
      minPass: def.minPass,
      passed: score >= def.minPass,
      correct: counts.correct,
      total: counts.total,
    };
  });

  const totalScore = components.reduce((sum, c) => sum + c.score, 0);
  const totalPassed = totalScore >= spec.passThreshold;
  const failedCutoffIds = components.filter((c) => !c.passed).map((c) => c.id);
  const allComponentsPassed = failedCutoffIds.length === 0;
  const passed = totalPassed && allComponentsPassed;

  return {
    scoringModel: spec.scoringModel,
    totalScore,
    maxScore: 180,
    passThreshold: spec.passThreshold,
    passed,
    totalPassed,
    allComponentsPassed,
    failedCutoffIds,
    correctCount,
    totalCount,
    components,
    mondaiStats: [...mondaiMap.values()],
  };
}

/**
 * Masks answer keys, explanations, evidence pointers, and exam-prohibited aids
 * (translations & glossaries) while an exam session is in progress.
 */
export function maskExamForSession(
  exam: MockExamData,
  mode: MockMode,
  status: MockSessionStatus,
  checkedIds: Iterable<string> = []
): MockExamData {
  if (status === 'completed') {
    return exam;
  }

  const revealed = mode === 'practice' ? new Set(checkedIds) : new Set<string>();
  const hideTranslationsAndGlossary = mode === 'exam';

  const questions: MockQuestion[] = exam.questions.map((q) => {
    const isRevealed = revealed.has(q.id);
    const listening = q.listening
      ? {
          ...q.listening,
          glossary: hideTranslationsAndGlossary ? undefined : q.listening.glossary,
          turns: q.listening.turns.map((turn) =>
            hideTranslationsAndGlossary ? { ...turn, translation: undefined } : turn
          ),
        }
      : undefined;

    if (isRevealed) {
      return { ...q, listening };
    }

    return {
      ...q,
      listening,
      answerId: undefined,
      correctOrder: undefined,
      explanation: undefined,
      evidenceSentenceIds: undefined,
      evidenceTurnIds: undefined,
    };
  });

  const clozePassages = hideTranslationsAndGlossary
    ? exam.clozePassages.map((p) => ({ ...p, fullTranslation: undefined }))
    : exam.clozePassages;

  const readingPassages = hideTranslationsAndGlossary
    ? exam.readingPassages.map((p) => ({
        ...p,
        glossary: undefined,
        fullTranslation: undefined,
        blocks: p.blocks.map((b) => {
          if (b.type === 'table') {
            return { ...b, rows: b.rows.map((r) => ({ ...r, translation: undefined })) };
          }
          return { ...b, sentences: b.sentences.map((s) => ({ ...s, translation: undefined })) };
        }),
      }))
    : exam.readingPassages;

  return {
    ...exam,
    clozePassages,
    readingPassages,
    questions,
  };
}
