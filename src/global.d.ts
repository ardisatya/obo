import type { LearnAnswerInput, LearnCourseId } from './learn-shared';
import type {
  ItemTrack,
  LexiconItem,
  LexiconPractice,
  LexiconSearchHit,
  LexiconUnit,
  TrackCatalog,
  TrackPosition,
} from './lexicon-shared';
import type { SaveCourseCardsResult } from './study-shared';
import type { KanjiOverviewEntry } from './utils/kanji-mastery';

declare global {
  const __OBO_ANDROID_POC__: boolean | undefined;
  const __OBO_SPEAKING__: boolean | undefined;

  interface Window {
    obo: {
      lexicon: {
        catalog: (track: ItemTrack, courseId?: LearnCourseId) => Promise<TrackCatalog>;
        unit: (track: ItemTrack, unitId: string, courseId?: LearnCourseId) => Promise<LexiconUnit>;
        position: (track: ItemTrack, pos: TrackPosition, courseId?: LearnCourseId) => Promise<void>;
        markRead: (track: ItemTrack, itemIds: string[], courseId?: LearnCourseId) => Promise<void>;
        start: (track: ItemTrack, contextId: string, fresh?: boolean, courseId?: LearnCourseId) => Promise<LexiconPractice>;
        practice: (practiceId: string, courseId?: LearnCourseId) => Promise<LexiconPractice>;
        answer: (input: LearnAnswerInput) => Promise<LexiconPractice>;
        search: (track: ItemTrack, query: string, courseId?: LearnCourseId) => Promise<LexiconSearchHit[]>;
        importToFlashcards: (
          track: ItemTrack,
          itemIds: string[],
          deckName: string,
          courseId?: LearnCourseId,
        ) => Promise<SaveCourseCardsResult>;
        flashcards: () => Promise<Array<{ id: string; track: ItemTrack; unitId: string; term: string; reading: string; meaning: string; deckName: string }>>;
        overview?: (track: ItemTrack, courseId?: LearnCourseId) => Promise<KanjiOverviewEntry[]>;
        itemsByIds?: (track: ItemTrack, ids: string[], courseId?: LearnCourseId) => Promise<LexiconItem[]>;
      };
    };
  }
}

export {};
