import { randomUUID } from 'node:crypto';
import type { Register } from './learn-service';
import type { Store } from './store';
import { StudyStore } from './study-store';

export function registerStudy(
  register: Register,
  store: Store,
  _credentials: () => Promise<{ key: string; model: string }>,
  _controllers: Map<string, AbortController>,
  _resourcePath?: string
) {
  const study = new StudyStore(store.db);

  register('study:defaults', () => study.defaults());
  register('study:decks', () => study.decks());
  register('study:createDeck', (name: string) => study.createDeck(name));
  register('study:updateDeck', (id: string, input: any) => study.updateDeck(id, input));
  register('study:deleteDeck', (id: string) => study.deleteDeck(id));
  register('study:cards', (deckId: string) => study.cards(deckId));
  register('study:saveVocabulary', (input: any) => study.saveVocabulary(input));
  register('study:updateCard', (input: any) => study.updateCard(input));
  register('study:deleteCard', (id: string) => study.deleteCard(id));
  register('study:marks', (bookId: string, chapter: string) => study.marks(bookId, chapter));
  register('study:queue', (deckId: string) => study.queue(deckId));
  register('study:rate', (input: any) => study.rate(input));
  register('study:undo', (deckId: string) => study.queue(deckId));
  register('study:translate', async (input: any) => String(input?.term ?? ''));
  register('study:optimize', (deckId: string) => ({
    id: randomUUID(),
    deckId,
    revision: 1,
    status: 'completed',
    progress: 100,
    message: 'Parameter FSRS default aktif.',
  }));
  register('study:optimization', (jobId: string) => ({
    id: jobId,
    deckId: '',
    revision: 1,
    status: 'completed',
    progress: 100,
    message: 'Selesai.',
  }));
  register('study:cancelOptimization', (jobId: string) => ({
    id: jobId,
    deckId: '',
    revision: 1,
    status: 'cancelled',
    progress: 0,
    message: 'Dibatalkan.',
  }));
  register('study:applyOptimization', (deckId: string) => study.decks()[0] ?? study.createDeck('Kosakata Umum'));

  return {
    saveCourseCards: study.saveCourseCards,
    close() {
      // shared SQLite connection closed by Store
    },
  };
}
