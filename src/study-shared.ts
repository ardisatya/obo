import type { TextRange } from './shared';

export type ReviewRating = 1 | 2 | 3 | 4;
export type FsrsSettings = {
  desiredRetention: number; newCardsPerDay: number; reviewsPerDay: number | null;
  learningSteps: string[]; relearningSteps: string[]; maximumInterval: number;
  dayStartHour: number; enableFuzz: boolean; weights: number[];
};
export type StudyDeck = {
  id: string; name: string; settings: FsrsSettings; revision: number; createdAt: string;
  total: number; newCount: number; dueCount: number; suspendedCount: number;
};
export type VocabularySource = {
  id: string; bookId: string | null; bookTitle: string; chapterTitle: string;
  range: TextRange; context: string;
};
export type CourseCardSource={courseId:string;track:'vocabulary'|'kanji';itemId:string;unitId:string;version:string;title:string;examples:{text:string;reading:string;translation:string;sentence?:string}[];on?:string;kun?:string};
type CardBase = {
  id: string; deckId: string; term: string; reading: string; meaning: string;
  dictionary: string; suspended: boolean; state: string; dueAt: string;
  schedule: Record<string, unknown>; revision: number; createdAt: string; updatedAt: string;
  sources: VocabularySource[];
  courseSources:CourseCardSource[];
};
export type VocabularyCard=CardBase & {kind:'vocabulary'};
export type KanjiCard=CardBase & {kind:'kanji'};
export type StudyCard=VocabularyCard|KanjiCard;
export type CourseCardDraft={kind:'vocabulary'|'kanji';term:string;reading:string;meaning:string;source:CourseCardSource};
export type SaveCourseCardsResult={deck:StudyDeck;cards:StudyCard[];duplicates:number};
export type SaveVocabularyInput = {
  deckId: string; term: string; reading: string; meaning: string; dictionary?: string;
  source?: { bookId: string; range: TextRange }; surface?: string;
};
export type VocabularyDraft = Omit<SaveVocabularyInput, 'deckId'> & { context?: string };
export type SaveVocabularyResult = { card: VocabularyCard; duplicate: boolean };
export type UpdateVocabularyInput = { id: string; deckId: string; term: string; reading: string; meaning: string; suspended: boolean };
export type SavedVocabularyMark = { cardId: string; deckId: string; deckName: string; term: string; range: TextRange };
export type ReviewPreview = { rating: ReviewRating; label: string; dueAt: string; interval: string };
export type ReviewQueue = {
  item: { token: string; card: StudyCard; previews: ReviewPreview[] } | null;
  nextDueAt: string | null; newRemaining: number; dueRemaining: number; canUndo: boolean;
};
export type OptimizationJob = {
  id: string; deckId: string; revision: number;
  status: 'running' | 'completed' | 'cancelled' | 'failed' | 'applied';
  progress: number; message: string; weights?: number[];
};
export type StudyApi = {
  defaults(): Promise<FsrsSettings>;
  decks(): Promise<StudyDeck[]>;
  createDeck(name: string): Promise<StudyDeck>;
  updateDeck(id: string, input: { name: string; settings: FsrsSettings }): Promise<StudyDeck>;
  deleteDeck(id: string): Promise<void>;
  cards(deckId: string): Promise<StudyCard[]>;
  saveVocabulary(input: SaveVocabularyInput): Promise<SaveVocabularyResult>;
  updateCard(input: UpdateVocabularyInput): Promise<StudyCard>;
  deleteCard(id: string): Promise<void>;
  marks(bookId: string, chapter: string): Promise<SavedVocabularyMark[]>;
  queue(deckId: string): Promise<ReviewQueue>;
  rate(input: { token: string; rating: ReviewRating; durationMs: number }): Promise<ReviewQueue>;
  undo(deckId: string): Promise<ReviewQueue>;
  translate(input: { requestId: string; term: string; reading: string; source?: { bookId: string; range: TextRange }; surface?: string }): Promise<string>;
  optimize(deckId: string): Promise<OptimizationJob>;
  optimization(jobId: string): Promise<OptimizationJob>;
  cancelOptimization(jobId: string): Promise<OptimizationJob>;
  applyOptimization(jobId: string): Promise<StudyDeck>;
};
