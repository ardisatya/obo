import type { LearnCourseId } from './learn-shared';
import type { ListeningAudioResult, ListeningSpeakerRole } from './listening-shared';

export type MockMode = 'exam' | 'practice';
export type MockScoringModel = 'two-bucket' | 'three-bucket';
export type MockSectionCode = 'moji-goi' | 'bunpou-dokkai' | 'choukai' | string;
export type MockQuestionKind = 'mcq' | 'star-order' | 'cloze' | 'reading' | 'listening';
export type MockSessionStatus = 'in_progress' | 'break' | 'completed';

export type MockSectionMeta = {
  index: number;
  code: MockSectionCode;
  titleJa: string;
  title: string;
  description: string;
  durationSec: number;
  questionCount: number;
};

export type MockOption = {
  id: string;
  text: string;
  visualId?: string;
};

export type MockGlossaryItem = {
  term: string;
  reading?: string;
  meaning: string;
};

export type MockListeningTurn = {
  id: string;
  role: ListeningSpeakerRole;
  speaker?: string;
  text: string;
  translation?: string;
  pauseAfterMs?: number;
  choiceOptionId?: string;
};

export type MockSituationCard = {
  place: string;
  speakerRole: string;
  listenerRole: string;
  description: string;
  illustration?: string;
};

export type MockListeningData = {
  mondai: 'task' | 'point' | 'gist' | 'utterance' | 'response';
  audioOnlyQuestion?: boolean;
  audioOnlyOptions?: boolean;
  situationCard?: MockSituationCard;
  glossary?: MockGlossaryItem[];
  turns: MockListeningTurn[];
};

export type MockStarOrderData = {
  before: string;
  after: string;
  starSlot: number;
};

export type MockQuestion = {
  id: string;
  sectionIndex: number;
  kind: MockQuestionKind;
  subSkill: string;
  mondaiLabel: string;
  prompt: string;
  noFurigana?: boolean;
  underlinedTarget?: string;
  grammarObjectiveId?: string;
  clozePassageId?: string;
  blankNumber?: number;
  readingPassageId?: string;
  starOrder?: MockStarOrderData;
  listening?: MockListeningData;
  options: MockOption[];
  // Revealed only in completed sessions or after explicit check in practice mode
  answerId?: string;
  correctOrder?: string[];
  explanation?: string;
  evidenceSentenceIds?: string[];
  evidenceTurnIds?: string[];
};

export type MockClozePassage = {
  id: string;
  title: string;
  intro: string;
  paragraphs: string[];
  fullTranslation?: string;
};

export type MockReadingSentence = {
  id: string;
  ja: string;
  translation?: string;
};

export type MockReadingTableRow = {
  id: string;
  cells: string[];
  translation?: string;
};

export type MockReadingBlock =
  | { type: 'paragraph'; sentences: MockReadingSentence[] }
  | { type: 'notice-box'; heading?: string; sentences: MockReadingSentence[] }
  | { type: 'bullet-list'; sentences: MockReadingSentence[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: MockReadingTableRow[] };

export type MockReadingPassage = {
  id: string;
  kind: 'short' | 'medium' | 'long' | 'info' | string;
  title: string;
  documentLabel?: string;
  header?: { to?: string; from?: string; date?: string; subject?: string };
  blocks: MockReadingBlock[];
  glossary?: MockGlossaryItem[];
  fullTranslation?: string;
};

export type MockExamData = {
  id: string;
  courseId: LearnCourseId;
  format: 'mini' | 'full';
  scoringModel: MockScoringModel;
  title: string;
  subtitle?: string;
  summary?: string;
  totalDurationSec: number;
  passThreshold: number;
  langReadThreshold?: number;
  languageThreshold?: number;
  readingThreshold?: number;
  listeningThreshold: number;
  sections: MockSectionMeta[];
  clozePassages: MockClozePassage[];
  readingPassages: MockReadingPassage[];
  questions: MockQuestion[];
};

export type MockScoreComponentId = 'lang-read' | 'language' | 'reading' | 'listening';

export type MockScoreComponent = {
  id: MockScoreComponentId;
  labelId: string;
  labelEn: string;
  score: number;
  maxScore: number;
  minPass: number;
  passed: boolean;
  correct: number;
  total: number;
};

export type MockMondaiStat = {
  sectionIndex: number;
  subSkill: string;
  mondaiLabel: string;
  correct: number;
  total: number;
};

export type MockScoreBreakdown = {
  scoringModel: MockScoringModel;
  totalScore: number;
  maxScore: 180;
  passThreshold: number;
  passed: boolean;
  totalPassed: boolean;
  allComponentsPassed: boolean;
  failedCutoffIds: MockScoreComponentId[];
  correctCount: number;
  totalCount: number;
  components: MockScoreComponent[];
  mondaiStats: MockMondaiStat[];
};

export type MockExamSummary = {
  id: string;
  courseId: LearnCourseId;
  format: 'mini' | 'full';
  scoringModel: MockScoringModel;
  title: string;
  subtitle?: string;
  summary?: string;
  totalDurationSec: number;
  passThreshold: number;
  langReadThreshold?: number;
  languageThreshold?: number;
  readingThreshold?: number;
  listeningThreshold: number;
  questionCount: number;
  sections: MockSectionMeta[];
  attemptCount: number;
  bestScore: number | null;
  bestPassed: boolean | null;
  activeSessionId: string | null;
  activeSessionMode: MockMode | null;
};

export type MockCatalog = {
  courseId: LearnCourseId;
  exams: MockExamSummary[];
};

export type MockHistoryItem = {
  id: string;
  courseId: LearnCourseId;
  examId: string;
  examTitle: string;
  format: 'mini' | 'full';
  mode: MockMode;
  status: MockSessionStatus;
  startedAt: string;
  completedAt: string | null;
  passed: boolean | null;
  totalScore: number | null;
  maxScore: number;
  correctCount: number | null;
  totalCount: number | null;
  components?: MockScoreComponent[];
};

export type MockSessionState = {
  id: string;
  courseId: LearnCourseId;
  examId: string;
  mode: MockMode;
  status: MockSessionStatus;
  sectionIndex: number;
  remainingSec: Record<number, number>;
  answers: Record<string, string>;
  starDrafts: Record<string, (string | null)[]>;
  flagged: string[];
  audioPlays: Record<string, number>;
  checkedIds: string[];
  startedAt: string;
  updatedAt: string;
  completedAt: string | null;
  result: MockScoreBreakdown | null;
};

export type MockSessionPayload = {
  session: MockSessionState;
  exam: MockExamData;
};

export type MockPracticeCheckFeedback = {
  questionId: string;
  selectedOptionId: string | null;
  answerId: string;
  correctOrder?: string[];
  isCorrect: boolean;
  explanation: string;
  evidenceSentenceIds?: string[];
  evidenceTurnIds?: string[];
};

export type MockStartInput = {
  courseId: LearnCourseId;
  examId: string;
  mode?: MockMode;
  resume?: boolean;
  fresh?: boolean;
};

export type MockSaveDraftInput = {
  sessionId: string;
  answers?: Record<string, string>;
  starDrafts?: Record<string, (string | null)[]>;
  flagged?: string[];
  remainingSec?: Record<number, number>;
  audioPlays?: Record<string, number>;
  checkQuestionId?: string;
};

export type MockSaveDraftResult = {
  ok: true;
  checkedIds: string[];
  feedback?: MockPracticeCheckFeedback;
};

export type MockSubmitSectionInput = {
  sessionId: string;
  sectionIndex: number;
  answers?: Record<string, string>;
  starDrafts?: Record<string, (string | null)[]>;
  flagged?: string[];
  remainingSec?: Record<number, number>;
  audioPlays?: Record<string, number>;
  forceFinish?: boolean;
};

export type MockAudioInput = {
  sessionId?: string;
  courseId: LearnCourseId;
  examId?: string;
  questionId: string;
  turnId: string;
  speed?: number;
};

export type MockApi = {
  catalog(courseId?: LearnCourseId): Promise<MockCatalog | null>;
  start(input: MockStartInput): Promise<MockSessionPayload>;
  session(sessionId: string, courseId?: LearnCourseId): Promise<MockSessionPayload | null>;
  history(examId: string, courseId?: LearnCourseId): Promise<MockHistoryItem[]>;
  saveDraft(input: MockSaveDraftInput): Promise<MockSaveDraftResult>;
  submitSection(input: MockSubmitSectionInput): Promise<MockSessionPayload>;
  advanceBreak(sessionId: string, courseId?: LearnCourseId): Promise<MockSessionPayload>;
  audio(input: MockAudioInput): Promise<ListeningAudioResult>;
};
