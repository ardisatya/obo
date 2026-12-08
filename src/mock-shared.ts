import type { LearnCourseId } from './learn-shared';

export type MockExamSummary = {
  id: string;
  title: string;
  description?: string;
  sections: Array<{ id: string; title: string; minutes: number; questionCount: number }>;
};

export type MockCatalog = {
  courseId: LearnCourseId;
  exams: MockExamSummary[];
};

export type MockHistoryItem = {
  id: string;
  examId: string;
  startedAt: string;
  completedAt?: string | null;
  passed?: boolean;
  totalScore?: number;
  maxScore?: number;
};

export type MockApi = {
  catalog(courseId?: LearnCourseId): Promise<MockCatalog>;
  start(input: Record<string, unknown>): Promise<any>;
  session(sessionId: string, courseId?: LearnCourseId): Promise<any>;
  history(examId: string, courseId?: LearnCourseId): Promise<MockHistoryItem[]>;
  saveDraft(input: Record<string, unknown>): Promise<any>;
  submitSection(input: Record<string, unknown>): Promise<any>;
  advanceBreak(sessionId: string, courseId?: LearnCourseId): Promise<any>;
  audio(input: Record<string, unknown>): Promise<any>;
};
