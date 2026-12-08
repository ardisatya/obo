import type { LearnCourseId } from './learn-shared';

export type ReadingUnitRange = { from: string; to: string };
export type ReadingGlossaryEntry = { term: string; reading: string; meaning: string };
export type ReadingGrammarLink = { objectiveId: string; pattern: string; label?: string };

export type ReadingPassageSummary = {
  id: string;
  title: string;
  titleJa?: string;
  kind?: string;
  unitRange?: ReadingUnitRange;
  questionCount: number;
  completed?: boolean;
  bestScore?: { correct: number; total: number } | null;
};

export type ReadingCatalog = {
  courseId: LearnCourseId;
  passages: ReadingPassageSummary[];
};

export type ReadingSession = {
  id: string;
  passageId: string;
  title: string;
  mode: 'practice' | 'exam';
  body: string;
  glossary?: ReadingGlossaryEntry[];
  grammarLinks?: ReadingGrammarLink[];
  questions: Array<{
    id: string;
    prompt: string;
    options: Array<{ id: 'a' | 'b' | 'c' | 'd'; text: string }>;
    selectedOptionId?: 'a' | 'b' | 'c' | 'd';
    correctOptionId?: 'a' | 'b' | 'c' | 'd';
    explanation?: string;
  }>;
  submitted?: boolean;
  score?: { correct: number; total: number } | null;
};

export type ReadingApi = {
  catalog(courseId?: LearnCourseId): Promise<ReadingCatalog>;
  start(courseId: LearnCourseId | undefined, passageId: string, mode: 'practice' | 'exam', fresh?: boolean): Promise<ReadingSession>;
  session(sessionId: string, courseId?: LearnCourseId): Promise<ReadingSession>;
  answer(input: Record<string, unknown>): Promise<ReadingSession>;
  submitExam(input: Record<string, unknown>): Promise<ReadingSession>;
};
