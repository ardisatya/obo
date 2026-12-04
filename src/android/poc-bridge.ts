import type {
  Book,
  BookDetail,
  Chapter,
  Locator,
  OboApi,
  ParsedBook,
  Preferences,
  Settings,
} from '../shared';
import type {
  LearnAnswerInput,
  LearnCatalog,
  LearnCourse,
  LearnCourseId,
  LearnFeedback,
  LearnLesson,
  LearnPosition,
  LearnPractice,
  LearnProgress,
  LearnUnitDetail,
  LearnUnitPreview,
} from '../learn-shared';
import type { ItemTrack, LearnTrack, TrackPosition, TrackState } from '../lexicon-shared';
import type { FsrsSettings, StudyCard, StudyDeck } from '../study-shared';
import { parseEpubBrowser } from './poc-epub';

const STORAGE_SETTINGS = 'obo.android.poc.settings.v1';
const STORAGE_BOOKS = 'obo.android.poc.books.v1';
const STORAGE_LEARN = 'obo.android.poc.learn.v1';
const STORAGE_DECKS = 'obo.android.poc.decks.v1';
const STORAGE_TRACK = 'obo.android.poc.track.v1';

const SAMPLE_BOOK_ID = 'poc-sample-mori';

const DEFAULT_PREFERENCES: Preferences = {
  theme: 'light',
  fontSize: 20,
  lineHeight: 1.9,
  width: 680,
  learnScript: 'kanji',
  language: 'id',
  learnCourse: 'jlpt-n5',
  ttsProvider: 'off',
  sttProvider: 'off',
  voiceSpeed: 1,
  voicevoxSpeaker: 1,
};

const DEFAULT_FSRS: FsrsSettings = {
  desiredRetention: 0.9,
  newCardsPerDay: 20,
  reviewsPerDay: 200,
  learningSteps: ['1m', '10m'],
  relearningSteps: ['10m'],
  maximumInterval: 36500,
  dayStartHour: 4,
  enableFuzz: true,
  weights: [],
};

type StoredBookMeta = Book;
type StoredLearnState = {
  readIds: string[];
  completedIds: string[];
  scores: Record<string, { latest: number; best: number }>;
  position: LearnPosition | null;
};

type PocAssetLoader = {
  fetchBytes(relativePath: string): Promise<Uint8Array>;
  fetchJson<T>(relativePath: string): Promise<T>;
};

const defaultAssetLoader: PocAssetLoader = {
  async fetchBytes(relativePath: string) {
    const res = await fetch(`./poc-assets/${relativePath}`);
    if (!res.ok) throw new Error(`Gagal memuat aset lokal: ${relativePath}`);
    return new Uint8Array(await res.arrayBuffer());
  },
  async fetchJson<T>(relativePath: string) {
    const res = await fetch(`./poc-assets/${relativePath}`);
    if (!res.ok) throw new Error(`Gagal memuat data lokal: ${relativePath}`);
    return (await res.json()) as T;
  },
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function readRawJson<T>(key: string, fallback: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    globalThis.localStorage?.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in PoC mode.
  }
}

export function createAndroidPocApi(loader: PocAssetLoader = defaultAssetLoader): OboApi {
  let cachedSample: ParsedBook | null = null;
  let cachedN5: LearnCourse | null = null;
  const activePractices = new Map<string, { practice: LearnPractice; keys: Record<string, { correctOptionId: string; explanation: string; optionFeedback?: Record<string, string>; objectiveId?: string }> }>();

  const loadPreferences = (): Preferences => readJson(STORAGE_SETTINGS, DEFAULT_PREFERENCES);
  const toSettings = (prefs: Preferences): Settings => ({
    ...prefs,
    configured: false,
    model: 'deepseek/deepseek-chat',
    dataPath: 'Android App Storage (PoC)',
    dictionaryVersion: 'PoC Offline Shell (JMdict SQLite tahap berikutnya)',
  });

  const loadBooks = (): StoredBookMeta[] => readRawJson<StoredBookMeta[]>(STORAGE_BOOKS, []);
  const saveBooks = (books: StoredBookMeta[]) => writeJson(STORAGE_BOOKS, books);

  const loadLearnState = (): StoredLearnState =>
    readJson<StoredLearnState>(STORAGE_LEARN, {
      readIds: [],
      completedIds: [],
      scores: {},
      position: null,
    });
  const saveLearnState = (state: StoredLearnState) => writeJson(STORAGE_LEARN, state);

  const loadDecks = (): StudyDeck[] => readRawJson<StudyDeck[]>(STORAGE_DECKS, []);
  const saveDecks = (decks: StudyDeck[]) => writeJson(STORAGE_DECKS, decks);

  const loadTrackState = (): TrackState =>
    readJson<TrackState>(STORAGE_TRACK, { selected: 'grammar', positions: {} });
  const saveTrackState = (state: TrackState) => writeJson(STORAGE_TRACK, state);

  async function ensureSample(): Promise<ParsedBook> {
    if (!cachedSample) {
      const bytes = await loader.fetchBytes('sample.epub');
      cachedSample = parseEpubBrowser(bytes);
    }
    return cachedSample;
  }

  async function ensureN5(): Promise<LearnCourse> {
    if (!cachedN5) {
      cachedN5 = await loader.fetchJson<LearnCourse>('n5.json');
    }
    return cachedN5;
  }

  function buildProgress(course: LearnCourse, state: StoredLearnState): LearnProgress {
    const readSet = new Set(state.readIds);
    const completedSet = new Set(state.completedIds);
    const objectives: LearnProgress['objectives'] = {};
    for (const obj of course.objectives) {
      const sc = state.scores[obj.id];
      objectives[obj.id] = {
        read: readSet.has(obj.id),
        completed: completedSet.has(obj.id),
        latest: sc?.latest ?? null,
        best: sc?.best ?? null,
      };
    }
    const units: LearnProgress['units'] = {};
    for (const u of course.units) {
      const done = u.objectiveIds.filter(id => completedSet.has(id)).length;
      units[u.id] = { completed: done, total: u.objectiveIds.length };
    }
    const reviews: LearnProgress['reviews'] = {};
    for (const r of course.reviews) {
      const sc = state.scores[r.id];
      reviews[r.id] = {
        completed: completedSet.has(r.id),
        latest: sc?.latest ?? null,
        best: sc?.best ?? null,
      };
    }
    const completed = course.objectives.filter(o => completedSet.has(o.id)).length;
    return {
      courseId: course.courseId,
      objectives,
      units,
      reviews,
      completed,
      total: course.objectives.length,
      complete: completed === course.objectives.length && course.objectives.length > 0,
      position: state.position,
    };
  }

  const pocUnsupported = (feature: string) =>
    Promise.reject(new Error(`${feature} belum aktif di versi Android PoC.`));

  return {
    async settings() {
      return toSettings(loadPreferences());
    },
    async saveSettings(partial) {
      const next = { ...loadPreferences(), ...partial };
      writeJson(STORAGE_SETTINGS, next);
      return toSettings(next);
    },
    async chooseEnv() {
      throw new Error('Konfigurasi AI (.env) belum aktif di Android PoC.');
    },

    async books() {
      return loadBooks();
    },
    async importBook(path) {
      if (path !== 'obo:sample') {
        throw new Error('Import EPUB dari penyimpanan HP akan hadir setelah PoC. Coba buku contoh 森の帰り道.');
      }
      const parsed = await ensureSample();
      const books = loadBooks();
      const existing = books.find(b => b.id === SAMPLE_BOOK_ID);
      if (existing) {
        return { id: existing.id, duplicate: true };
      }
      const now = new Date().toISOString();
      const entry: Book = {
        id: SAMPLE_BOOK_ID,
        title: parsed.title,
        author: parsed.author,
        cover: parsed.cover,
        addedAt: now,
        lastRead: now,
        chapterCount: parsed.chapters.length,
        currentChapter: 1,
      };
      saveBooks([entry, ...books]);
      return { id: entry.id, duplicate: false };
    },
    async prepareImport() {
      throw new Error('Import file EPUB dari penyimpanan HP belum aktif di Android PoC. Gunakan "Coba 森の帰り道".');
    },
    async confirmImport() {
      return pocUnsupported('Konfirmasi import EPUB');
    },
    async cancelImport() {
      return;
    },
    droppedPath() {
      return '';
    },
    async book(id: string): Promise<BookDetail> {
      const books = loadBooks();
      const meta = books.find(b => b.id === id);
      if (!meta) throw new Error('Buku tidak ditemukan.');
      const parsed = await ensureSample();
      return {
        ...meta,
        chapters: parsed.chapters.map(({ id: cid, title, path }) => ({ id: cid, title, path })),
        toc: parsed.toc,
      };
    },
    async chapter(bookId: string, chapterPath: string): Promise<Chapter> {
      if (bookId !== SAMPLE_BOOK_ID) throw new Error('Buku tidak ditemukan.');
      const parsed = await ensureSample();
      const found = parsed.chapters.find(c => c.path === chapterPath) ?? parsed.chapters[0];
      if (!found) throw new Error('Bab tidak ditemukan.');
      return found;
    },
    async progress(bookId: string, locator: Locator) {
      const books = loadBooks();
      const parsed = await ensureSample();
      const chapterIndex = Math.max(
        1,
        parsed.chapters.findIndex(c => c.path === locator.chapter) + 1,
      );
      const updated = books.map(b =>
        b.id === bookId
          ? { ...b, progress: locator, currentChapter: chapterIndex, lastRead: new Date().toISOString() }
          : b,
      );
      saveBooks(updated);
    },
    async removeBook(bookId: string) {
      saveBooks(loadBooks().filter(b => b.id !== bookId));
    },

    async lookup() {
      return [];
    },
    async dictionaries() {
      return [
        {
          id: 'poc-placeholder',
          name: 'JMdict Offline (Tahap integrasi SQLite Android)',
          count: 0,
          enabled: false,
          builtin: true,
        },
      ];
    },
    async importDictionary() {
      return pocUnsupported('Import kamus tambahan');
    },
    async toggleDictionary() {
      return;
    },

    async explain() {
      return pocUnsupported('Penjelasan AI');
    },
    async cancel() {
      return;
    },
    async history() {
      return [];
    },

    learn: {
      async courses(): Promise<LearnCourseId[]> {
        return ['jlpt-n5'];
      },
      async catalog(): Promise<LearnCatalog> {
        const course = await ensureN5();
        const state = loadLearnState();
        return {
          courseId: course.courseId,
          version: course.version,
          source: course.source,
          editorial: course.editorial,
          levels: [
            { id: 'N5', available: true },
            { id: 'N4', available: false },
            { id: 'N3', available: false },
            { id: 'N2', available: false },
            { id: 'N1', available: false },
          ],
          units: course.units,
          reviews: course.reviews,
          unitReviews: (course.unitReviews ?? []).map(ur => ({
            id: ur.id,
            unitId: ur.unitId,
            title: ur.title,
            questionCount: ur.questions.length,
          })),
          progress: buildProgress(course, state),
        };
      },
      async unit(_courseId, unitId): Promise<LearnUnitDetail> {
        const course = await ensureN5();
        const unit = course.units.find(u => u.id === unitId);
        if (!unit) throw new Error('Unit tidak ditemukan.');
        const objectives = unit.objectiveIds
          .map(id => course.objectives.find(o => o.id === id))
          .filter((o): o is NonNullable<typeof o> => Boolean(o))
          .map(({ id, title, pattern, track, prerequisite }) => ({
            id,
            title,
            pattern,
            track,
            prerequisite,
          }));
        const unitReview = course.unitReviews?.find(r => r.unitId === unitId);
        return {
          unit,
          objectives,
          vocabulary: course.vocabulary.filter(v => v.unitId === unitId),
          kanji: course.kanji.filter(k => k.unitId === unitId),
          unitReview: unitReview
            ? {
                id: unitReview.id,
                unitId: unitReview.unitId,
                title: unitReview.title,
                questionCount: unitReview.questions.length,
              }
            : undefined,
        };
      },
      async previewUnit(_courseId, unitId): Promise<LearnUnitPreview> {
        const course = await ensureN5();
        const unit = course.units.find(u => u.id === unitId) ?? course.units[0];
        const state = loadLearnState();
        const completedSet = new Set(state.completedIds);
        const readSet = new Set(state.readIds);
        const firstId = unit.objectiveIds.find(id => !completedSet.has(id)) ?? unit.objectiveIds[0];
        const obj = course.objectives.find(o => o.id === firstId) ?? course.objectives[0];
        return {
          unit,
          current: {
            id: obj.id,
            title: obj.title,
            pattern: obj.pattern,
            explanation: obj.explanation,
            example: obj.examples[0] ?? null,
            completed: completedSet.has(obj.id),
            read: readSet.has(obj.id),
          },
        };
      },
      async lesson(_courseId, objectiveId): Promise<LearnLesson> {
        const course = await ensureN5();
        const idx = course.objectives.findIndex(o => o.id === objectiveId);
        if (idx < 0) throw new Error('Materi tidak ditemukan.');
        const obj = course.objectives[idx];
        const state = loadLearnState();
        saveLearnState({ ...state, position: { unitId: obj.unitId, objectiveId: obj.id } });
        const unit = course.units.find(u => u.id === obj.unitId);
        const unitIdx = unit ? unit.objectiveIds.indexOf(obj.id) : -1;
        const unitReview = course.unitReviews?.find(r => r.unitId === obj.unitId);
        const { questions, ...rest } = obj;
        return {
          ...rest,
          questionCount: questions.length,
          previousId: unit && unitIdx > 0 ? unit.objectiveIds[unitIdx - 1] : null,
          nextId: unit && unitIdx >= 0 && unitIdx < unit.objectiveIds.length - 1 ? unit.objectiveIds[unitIdx + 1] : null,
          unitReview: unitReview
            ? {
                id: unitReview.id,
                unitId: unitReview.unitId,
                title: unitReview.title,
                questionCount: unitReview.questions.length,
              }
            : undefined,
        };
      },
      async previewLesson(courseId, objectiveId) {
        return this.lesson(courseId, objectiveId);
      },
      async grammarExplanation() {
        return null;
      },
      async generateGrammarExplanation() {
        return pocUnsupported('Penjelasan AI Grammar');
      },
      async checkWriting() {
        return pocUnsupported('Cek Kalimat AI');
      },
      async evaluateScenario() {
        return pocUnsupported('Evaluasi Skenario AI');
      },
      async grammarAudio(input) {
        return {
          available: false,
          reason: 'Audio ElevenLabs hanya tersedia di aplikasi desktop.',
          plainText: input.text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1'),
          role: input.role,
        };
      },
      async progress() {
        const course = await ensureN5();
        return buildProgress(course, loadLearnState());
      },
      async markRead(_courseId, objectiveId) {
        const course = await ensureN5();
        const state = loadLearnState();
        if (!state.readIds.includes(objectiveId)) {
          state.readIds = [...state.readIds, objectiveId];
          saveLearnState(state);
        }
        return buildProgress(course, state);
      },
      async startPractice(_courseId, contextId): Promise<LearnPractice> {
        const course = await ensureN5();
        const obj = course.objectives.find(o => o.id === contextId);
        if (!obj) {
          throw new Error('Latihan kontekstual ini belum tersedia di Android PoC.');
        }
        const sessionId = `poc-${contextId}-${Date.now()}`;
        const keys: Record<string, { correctOptionId: string; explanation: string; optionFeedback?: Record<string, string>; objectiveId?: string }> = {};
        const questions = obj.questions.map(q => {
          keys[q.id] = {
            correctOptionId: q.correctOptionId,
            explanation: q.explanation,
            optionFeedback: q.optionFeedback,
            objectiveId: obj.id,
          };
          const { correctOptionId: _c, correctOrder: _co, productionKey: _pk, explanation: _e, optionFeedback: _of, ...pub } = q;
          return pub;
        });
        const practice: LearnPractice = {
          id: sessionId,
          contextId,
          title: obj.title,
          questions,
          answers: [],
          completed: false,
          score: null,
        };
        activePractices.set(sessionId, { practice, keys });
        return practice;
      },
      async practice(sessionId) {
        const found = activePractices.get(sessionId);
        if (!found) throw new Error('Sesi latihan tidak ditemukan.');
        return found.practice;
      },
      async answer(input: LearnAnswerInput) {
        const course = await ensureN5();
        const found = activePractices.get(input.sessionId);
        if (!found) throw new Error('Sesi latihan tidak ditemukan.');
        const key = found.keys[input.questionId];
        if (!key) throw new Error('Soal tidak ditemukan.');

        const chosen = input.optionId ?? '';
        const correct = chosen === key.correctOptionId;
        const feedback: LearnFeedback = {
          questionId: input.questionId,
          optionId: chosen,
          correct,
          correctOptionId: key.correctOptionId,
          explanation: key.optionFeedback?.[chosen] ?? key.explanation,
          objectiveId: key.objectiveId,
        };

        const existing = found.practice.answers.filter(a => a.questionId !== input.questionId);
        const answers = [...existing, feedback];
        const completed = answers.length >= found.practice.questions.length;
        const score = completed
          ? Math.round((answers.filter(a => a.correct).length / found.practice.questions.length) * 100)
          : null;

        found.practice = { ...found.practice, answers, completed, score };

        const state = loadLearnState();
        if (!state.readIds.includes(found.practice.contextId)) {
          state.readIds.push(found.practice.contextId);
        }
        if (completed && score !== null) {
          if (!state.completedIds.includes(found.practice.contextId)) {
            state.completedIds.push(found.practice.contextId);
          }
          const prev = state.scores[found.practice.contextId];
          state.scores[found.practice.contextId] = {
            latest: score,
            best: prev ? Math.max(prev.best, score) : score,
          };
        }
        saveLearnState(state);

        return { practice: found.practice, progress: buildProgress(course, state) };
      },
    },

    lexicon: {
      async state() {
        return loadTrackState();
      },
      async select(track: LearnTrack) {
        const current = loadTrackState();
        saveTrackState({ ...current, selected: track });
      },
      async position(track: ItemTrack, position: TrackPosition) {
        const current = loadTrackState();
        saveTrackState({ ...current, positions: { ...current.positions, [track]: position } });
      },
      async catalog(track: ItemTrack) {
        return { track, completed: 0, mastered: 0, needsReview: 0, availableTotal: 0, total: 0, units: [] };
      },
      async unit() {
        return pocUnsupported('Track Kosakata/Kanji');
      },
      async item() {
        return pocUnsupported('Item Kosakata/Kanji');
      },
      async search() {
        return [];
      },
      async audio(input: { text: string; role?: 'narrator' | 'male' | 'female' }) {
        const plainText = input.text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1').trim();
        return { available: false as const, reason: 'Offline system voice', plainText, role: input.role ?? 'narrator' };
      },
      async markRead() {
        return;
      },
      async start() {
        return pocUnsupported('Latihan Kosakata/Kanji');
      },
      async practice() {
        return pocUnsupported('Sesi Kosakata/Kanji');
      },
      async answer() {
        return pocUnsupported('Jawaban Kosakata/Kanji');
      },
      async saveCards() {
        return pocUnsupported('Simpan kartu ke Hafalan');
      },
    },

    reading: {
      async catalog(courseId = 'jlpt-n5') {
        return { courseId, completed: 0, total: 0, passages: [] };
      },
      async start() {
        return pocUnsupported('Track Membaca (Dokkai)');
      },
      async session() {
        return pocUnsupported('Sesi Membaca');
      },
      async answer() {
        return pocUnsupported('Jawaban Membaca');
      },
      async submitExam() {
        return pocUnsupported('Submit Ujian Membaca');
      },
    },

    listening: {
      async catalog(courseId = 'jlpt-n5') {
        return { courseId, completed: 0, total: 0, sets: [] };
      },
      async start() {
        return pocUnsupported('Track Mendengarkan (Choukai)');
      },
      async session() {
        return pocUnsupported('Sesi Mendengarkan');
      },
      async answer() {
        return pocUnsupported('Jawaban Mendengarkan');
      },
      async submitExam() {
        return pocUnsupported('Submit Ujian Mendengarkan');
      },
      async audio() {
        return { available: false, reason: 'Audio Choukai belum dibundel di Android PoC.', plainText: '', role: 'narrator' };
      },
    },

    mock: {
      async catalog(courseId = 'jlpt-n5') {
        return { courseId, exams: [] };
      },
      async start() {
        return pocUnsupported('Simulasi Ujian JLPT');
      },
      async session() {
        return pocUnsupported('Sesi Simulasi Ujian');
      },
      async history() {
        return [];
      },
      async saveDraft() {
        return;
      },
      async submitSection() {
        return pocUnsupported('Submit Simulasi Ujian');
      },
      async advanceBreak() {
        return pocUnsupported('Lanjut Simulasi Ujian');
      },
      async audio() {
        return { available: false, reason: 'Audio Simulasi belum dibundel di Android PoC.', plainText: '', role: 'narrator' };
      },
    },

    study: {
      async defaults() {
        return { ...DEFAULT_FSRS };
      },
      async decks() {
        return loadDecks();
      },
      async createDeck(name: string): Promise<StudyDeck> {
        const trimmed = name.trim();
        if (!trimmed) throw new Error('Nama dek tidak boleh kosong.');
        const deck: StudyDeck = {
          id: `poc-deck-${Date.now()}`,
          name: trimmed,
          settings: { ...DEFAULT_FSRS },
          revision: 1,
          createdAt: new Date().toISOString(),
          total: 0,
          newCount: 0,
          dueCount: 0,
          suspendedCount: 0,
        };
        const decks = [deck, ...loadDecks()];
        saveDecks(decks);
        return deck;
      },
      async updateDeck(id, input) {
        const decks = loadDecks();
        let updated: StudyDeck | null = null;
        const next = decks.map(d => {
          if (d.id !== id) return d;
          updated = { ...d, name: input.name.trim() || d.name, settings: input.settings, revision: d.revision + 1 };
          return updated;
        });
        if (!updated) throw new Error('Dek tidak ditemukan.');
        saveDecks(next);
        return updated;
      },
      async deleteDeck(id) {
        saveDecks(loadDecks().filter(d => d.id !== id));
      },
      async cards(): Promise<StudyCard[]> {
        return [];
      },
      async saveVocabulary() {
        return pocUnsupported('Simpan kosakata ke Hafalan');
      },
      async updateCard() {
        return pocUnsupported('Edit kartu Hafalan');
      },
      async deleteCard() {
        return;
      },
      async marks() {
        return [];
      },
      async queue() {
        return { item: null, nextDueAt: null, newRemaining: 0, dueRemaining: 0, canUndo: false };
      },
      async rate() {
        return pocUnsupported('Review FSRS');
      },
      async undo() {
        return pocUnsupported('Undo review FSRS');
      },
      async translate() {
        return pocUnsupported('Terjemahan AI');
      },
      async optimize() {
        return pocUnsupported('Optimasi FSRS');
      },
      async optimization() {
        return pocUnsupported('Status optimasi FSRS');
      },
      async cancelOptimization() {
        return pocUnsupported('Batalkan optimasi FSRS');
      },
      async applyOptimization() {
        return pocUnsupported('Terapkan optimasi FSRS');
      },
    },
  };
}

export function installAndroidPocBridge(): void {
  if (typeof window === 'undefined' || window.obo) return;
  window.obo = createAndroidPocApi();
  document.documentElement.dataset.platform = 'android';
}
