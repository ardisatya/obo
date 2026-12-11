import type { LearnCourseId } from './learn-shared';

export type ReadingGenre = 'short' | 'medium' | 'long' | 'info';
export type ReadingMode = 'practice' | 'exam';
export type ReadingOptionId = 'a' | 'b' | 'c' | 'd';

export type ReadingUnitRange = { from: string; to: string; label?: string };
export type ReadingGlossaryEntry = { term: string; reading: string; meaning: string };
export type ReadingGrammarLink = { objectiveId: string; pattern: string; label?: string; note?: string };

export type ReadingDocumentHeader = {
  badge?: string;
  title?: string;
  from?: string;
  to?: string;
  date?: string;
  subject?: string;
};

export type ReadingTextSpan = { id?: string; text: string };

export type ReadingBlock =
  | {
      type: 'paragraph';
      id: string;
      spans: ReadingTextSpan[];
      translation?: string;
    }
  | {
      type: 'table';
      id: string;
      caption?: string;
      headers: string[];
      rows: Array<{
        id: string;
        cells: ReadingTextSpan[][];
        translation?: string;
      }>;
    }
  | {
      type: 'notes';
      id: string;
      title?: string;
      items: Array<{
        id: string;
        spans: ReadingTextSpan[];
        translation?: string;
      }>;
    };

export type ReadingPassageProgress = {
  completed: boolean;
  attempts: number;
  latestScore: number | null;
  bestPracticeScore: number | null;
  bestExamScore: number | null;
};

export type ReadingPassageSummary = {
  id: string;
  title: string;
  titleJa?: string;
  subtitle?: string;
  genre: ReadingGenre;
  format?: string;
  kind?: string;
  unitRange?: ReadingUnitRange;
  estimatedMinutes: number;
  questionCount: number;
  completed?: boolean;
  bestScore?: { correct: number; total: number } | null;
  progress: ReadingPassageProgress;
};

export type ReadingCatalog = {
  courseId: LearnCourseId;
  completed: number;
  total: number;
  passages: ReadingPassageSummary[];
};

export type ReadingQuestionState = {
  id: string;
  skill?: string;
  prompt: string;
  promptTranslation?: string;
  options: Array<{ id: ReadingOptionId; text: string }>;
  underlineSpanIds?: string[];
  selectedOptionId?: ReadingOptionId;
  correctOptionId?: ReadingOptionId;
  evidenceSpanIds?: string[];
  explanation?: string;
  optionFeedback?: Record<string, string>;
  answered?: boolean;
  correct?: boolean;
};

export type ReadingSession = {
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
  questions: ReadingQuestionState[];
  submitted: boolean;
  completed: boolean;
  score?: { correct: number; total: number; percent: number } | null;
};

export type ReadingApi = {
  catalog(courseId?: LearnCourseId): Promise<ReadingCatalog>;
  start(courseId: LearnCourseId | undefined, passageId: string, mode: ReadingMode, fresh?: boolean): Promise<ReadingSession>;
  session(sessionId: string, courseId?: LearnCourseId): Promise<ReadingSession>;
  answer(input: { sessionId: string; questionId: string; optionId: ReadingOptionId }): Promise<ReadingSession>;
  submitExam(input: { sessionId: string }): Promise<ReadingSession>;
};
