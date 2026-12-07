export type LearnCourseId = 'jlpt-n5' | 'jlpt-n4';
export type LearnScriptMode = 'furigana' | 'kanji' | 'kana';
export type LearnQuestionType = 'mcq' | 'cloze' | 'order';
export type LearnQuestionSkill = 'meaning' | 'reading' | 'form' | 'usage' | 'context';

export type LearnUnit = {
  id: string;
  title: string;
  available: boolean;
};

export type LearnQuestionOption = {
  id: string;
  text: string;
};

export type LearnQuestion = {
  id: string;
  type: LearnQuestionType;
  skill: LearnQuestionSkill;
  objectiveId?: string;
  prompt: string;
  stem: string;
  options?: LearnQuestionOption[];
  blanks?: number;
  hideFurigana?: boolean;
};

export type LearnQuestionKey = LearnQuestion & {
  correctOptionId?: string;
  acceptedAnswers?: string[][];
  explanation?: string;
};

export type LearnAnswerRecord = {
  questionId: string;
  objectiveId?: string;
  correct: boolean;
  optionId?: string;
  inputs?: string[];
  correctOptionId?: string;
  acceptedAnswers?: string[];
  feedback?: string;
};

export type LearnPractice = {
  id: string;
  courseId: LearnCourseId;
  contextId: string;
  title: string;
  questions: LearnQuestion[];
  answers: LearnAnswerRecord[];
  score: number | null;
  completed: boolean;
};

export type LearnAnswerInput = {
  sessionId: string;
  courseId: LearnCourseId;
  questionId: string;
  optionId?: string;
  inputs?: string[];
  submissionId: string;
};
