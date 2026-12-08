import type Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import type {
  CourseCardDraft,
  CourseCardSource,
  FsrsSettings,
  ReviewPreview,
  ReviewQueue,
  ReviewRating,
  SaveCourseCardsResult,
  SaveVocabularyInput,
  SaveVocabularyResult,
  SavedVocabularyMark,
  StudyCard,
  StudyDeck,
  UpdateVocabularyInput,
  VocabularyCard,
  VocabularySource,
} from '../src/study-shared';
import { migrateDatabase } from './migrations';

export const DEFAULT_FSRS_SETTINGS: FsrsSettings = {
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

export class StudyStore {
  private readonly tokens = new Map<string, { deckId: string; cardId: string }>();

  constructor(private readonly db: Database.Database) {
    migrateDatabase(db);
    this.ensureDefaultDeck();
  }

  private ensureDefaultDeck(): void {
    const count = (this.db.prepare('SELECT COUNT(*) as n FROM study_decks').get() as { n: number }).n;
    if (count === 0) {
      this.createDeck('Kosakata Umum');
    }
  }

  defaults(): FsrsSettings {
    return { ...DEFAULT_FSRS_SETTINGS };
  }

  private hydrateDeck(row: {
    id: string;
    name: string;
    settings: string;
    revision: number;
    createdAt: string;
  }): StudyDeck {
    const now = new Date().toISOString();
    const counts = this.db
      .prepare(
        `SELECT
          COUNT(*) as total,
          SUM(CASE WHEN suspended=0 AND state='new' THEN 1 ELSE 0 END) as newCount,
          SUM(CASE WHEN suspended=0 AND state!='new' AND dueAt<=? THEN 1 ELSE 0 END) as dueCount,
          SUM(CASE WHEN suspended=1 THEN 1 ELSE 0 END) as suspendedCount
         FROM study_cards WHERE deckId=?`
      )
      .get(now, row.id) as { total: number; newCount: number | null; dueCount: number | null; suspendedCount: number | null };
    return {
      id: row.id,
      name: row.name,
      settings: { ...DEFAULT_FSRS_SETTINGS, ...JSON.parse(row.settings || '{}') },
      revision: row.revision,
      createdAt: row.createdAt,
      total: counts.total ?? 0,
      newCount: counts.newCount ?? 0,
      dueCount: counts.dueCount ?? 0,
      suspendedCount: counts.suspendedCount ?? 0,
    };
  }

  decks(): StudyDeck[] {
    const rows = this.db.prepare('SELECT * FROM study_decks ORDER BY createdAt ASC').all() as Array<{
      id: string;
      name: string;
      settings: string;
      revision: number;
      createdAt: string;
    }>;
    return rows.map((r) => this.hydrateDeck(r));
  }

  deck(id: string): StudyDeck {
    const row = this.db.prepare('SELECT * FROM study_decks WHERE id=?').get(id) as
      | { id: string; name: string; settings: string; revision: number; createdAt: string }
      | undefined;
    if (!row) throw new Error('Dek tidak ditemukan.');
    return this.hydrateDeck(row);
  }

  createDeck(name: string): StudyDeck {
    const clean = name.trim() || 'Dek Baru';
    const id = randomUUID();
    const now = new Date().toISOString();
    this.db
      .prepare('INSERT INTO study_decks(id,name,settings,revision,createdAt) VALUES(?,?,?,1,?)')
      .run(id, clean, JSON.stringify(DEFAULT_FSRS_SETTINGS), now);
    return this.deck(id);
  }

  updateDeck(id: string, input: { name: string; settings: FsrsSettings }): StudyDeck {
    const current = this.deck(id);
    this.db
      .prepare('UPDATE study_decks SET name=?, settings=?, revision=? WHERE id=?')
      .run(input.name.trim() || current.name, JSON.stringify(input.settings), current.revision + 1, id);
    return this.deck(id);
  }

  deleteDeck(id: string): void {
    this.db.transaction(() => {
      const cardIds = (this.db.prepare('SELECT id FROM study_cards WHERE deckId=?').all(id) as { id: string }[]).map((r) => r.id);
      for (const cid of cardIds) {
        this.db.prepare('DELETE FROM study_sources WHERE cardId=?').run(cid);
        this.db.prepare('DELETE FROM study_course_sources WHERE cardId=?').run(cid);
      }
      this.db.prepare('DELETE FROM study_cards WHERE deckId=?').run(id);
      this.db.prepare('DELETE FROM study_decks WHERE id=?').run(id);
    })();
  }

  private hydrateCard(row: any): StudyCard {
    const sources = (
      this.db.prepare('SELECT id, bookId, bookTitle, chapterTitle, rangeJson, context FROM study_sources WHERE cardId=?').all(row.id) as any[]
    ).map((s) => ({
      id: s.id,
      bookId: s.bookId,
      bookTitle: s.bookTitle,
      chapterTitle: s.chapterTitle,
      range: JSON.parse(s.rangeJson),
      context: s.context,
    })) as VocabularySource[];

    const courseSources = (
      this.db.prepare('SELECT * FROM study_course_sources WHERE cardId=?').all(row.id) as any[]
    ).map((s) => {
      let snap: any = {};
      try {
        snap = JSON.parse(s.snapshot || '{}');
      } catch {
        snap = {};
      }
      return {
        courseId: s.courseId,
        track: s.track as 'vocabulary' | 'kanji',
        itemId: s.itemId,
        unitId: snap.unitId ?? '',
        version: s.version,
        title: snap.title ?? '',
        examples: snap.examples ?? [],
        on: snap.on ?? undefined,
        kun: snap.kun ?? undefined,
      };
    }) as CourseCardSource[];

    return {
      id: row.id,
      deckId: row.deckId,
      kind: row.kind === 'kanji' ? 'kanji' : 'vocabulary',
      term: row.term,
      reading: row.reading,
      meaning: row.meaning,
      dictionary: row.dictionary,
      suspended: Boolean(row.suspended),
      state: row.state,
      dueAt: row.dueAt,
      schedule: JSON.parse(row.schedule || '{}'),
      revision: row.revision,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      sources,
      courseSources,
    };
  }

  cards(deckId: string): StudyCard[] {
    const rows = this.db.prepare('SELECT * FROM study_cards WHERE deckId=? ORDER BY createdAt DESC').all(deckId) as any[];
    return rows.map((r) => this.hydrateCard(r));
  }

  saveVocabulary(input: SaveVocabularyInput): SaveVocabularyResult {
    const deck = this.deck(input.deckId);
    const existing = this.db
      .prepare('SELECT * FROM study_cards WHERE deckId=? AND term=? AND reading=? LIMIT 1')
      .get(deck.id, input.term, input.reading) as any | undefined;
    if (existing) {
      return { card: this.hydrateCard(existing) as VocabularyCard, duplicate: true };
    }
    const id = randomUUID();
    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO study_cards(id,deckId,kind,term,reading,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt)
         VALUES(?,?,'vocabulary',?,?,?,?,0,'new',?,'{}',1,?,?)`
      )
      .run(id, deck.id, input.term, input.reading, input.meaning, input.dictionary ?? '', now, now, now);
    if (input.source) {
      this.db
        .prepare('INSERT INTO study_sources(id,cardId,bookId,bookTitle,chapterTitle,chapterPath,rangeJson,context) VALUES(?,?,?,?,?,?,?,?)')
        .run(
          randomUUID(),
          id,
          input.source.bookId,
          '',
          '',
          input.source.range.start.chapter,
          JSON.stringify(input.source.range),
          input.source.range.text
        );
    }
    const row = this.db.prepare('SELECT * FROM study_cards WHERE id=?').get(id);
    return { card: this.hydrateCard(row) as VocabularyCard, duplicate: false };
  }

  saveCourseCards = (input: { deckId?: string; cards: CourseCardDraft[] }): SaveCourseCardsResult => {
    const deck = input.deckId ? this.deck(input.deckId) : this.decks()[0] ?? this.createDeck('Kosakata Umum');
    const drafts = input.cards;
    const saved: StudyCard[] = [];
    let duplicates = 0;
    const now = new Date().toISOString();

    this.db.transaction(() => {
      for (const draft of drafts) {
        const existing = this.db
          .prepare('SELECT * FROM study_cards WHERE deckId=? AND kind=? AND term=? LIMIT 1')
          .get(deck.id, draft.kind, draft.term) as any | undefined;
        let cardId: string;
        if (existing) {
          duplicates++;
          cardId = existing.id;
        } else {
          cardId = randomUUID();
          this.db
            .prepare(
              `INSERT INTO study_cards(id,deckId,kind,term,reading,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt)
               VALUES(?,?,?,?,?,?,'Obo Learn',0,'new',?,'{}',1,?,?)`
            )
            .run(cardId, deck.id, draft.kind, draft.term, draft.reading, draft.meaning, now, now, now);
        }
        const s = draft.source;
        const snapshot = JSON.stringify({
          unitId: s.unitId,
          title: s.title,
          examples: s.examples ?? [],
          on: s.on ?? undefined,
          kun: s.kun ?? undefined,
        });
        this.db
          .prepare(
            `INSERT OR IGNORE INTO study_course_sources(cardId,courseId,track,itemId,version,snapshot)
             VALUES(?,?,?,?,?,?)`
          )
          .run(cardId, s.courseId, s.track, s.itemId, s.version, snapshot);
        const row = this.db.prepare('SELECT * FROM study_cards WHERE id=?').get(cardId);
        saved.push(this.hydrateCard(row));
      }
    })();

    return { deck: this.deck(deck.id), cards: saved, duplicates };
  };

  updateCard(input: UpdateVocabularyInput): StudyCard {
    const existing = this.db.prepare('SELECT * FROM study_cards WHERE id=?').get(input.id) as any | undefined;
    if (!existing) throw new Error('Kartu tidak ditemukan.');
    this.db
      .prepare('UPDATE study_cards SET deckId=?, term=?, reading=?, meaning=?, suspended=?, revision=?, updatedAt=? WHERE id=?')
      .run(
        input.deckId,
        input.term,
        input.reading,
        input.meaning,
        input.suspended ? 1 : 0,
        Number(existing.revision || 1) + 1,
        new Date().toISOString(),
        input.id
      );
    return this.hydrateCard(this.db.prepare('SELECT * FROM study_cards WHERE id=?').get(input.id));
  }

  deleteCard(id: string): void {
    this.db.transaction(() => {
      this.db.prepare('DELETE FROM study_sources WHERE cardId=?').run(id);
      this.db.prepare('DELETE FROM study_course_sources WHERE cardId=?').run(id);
      this.db.prepare('DELETE FROM study_cards WHERE id=?').run(id);
    })();
  }

  marks(bookId: string, chapter: string): SavedVocabularyMark[] {
    const rows = this.db
      .prepare(
        `SELECT s.cardId, s.rangeJson, c.deckId, c.term, d.name as deckName
         FROM study_sources s
         JOIN study_cards c ON c.id = s.cardId
         JOIN study_decks d ON d.id = c.deckId
         WHERE s.bookId=? AND s.chapterPath=?`
      )
      .all(bookId, chapter) as any[];
    return rows.map((r) => ({
      cardId: r.cardId,
      deckId: r.deckId,
      deckName: r.deckName,
      term: r.term,
      range: JSON.parse(r.rangeJson),
    }));
  }

  queue(deckId: string): ReviewQueue {
    const deck = this.deck(deckId);
    const now = new Date();
    const nowIso = now.toISOString();
    const nextRow = this.db
      .prepare(
        `SELECT * FROM study_cards
         WHERE deckId=? AND suspended=0 AND (state='new' OR dueAt<=?)
         ORDER BY CASE WHEN state='new' THEN 1 ELSE 0 END, dueAt ASC LIMIT 1`
      )
      .get(deck.id, nowIso) as any | undefined;

    if (!nextRow) {
      const future = this.db
        .prepare('SELECT dueAt FROM study_cards WHERE deckId=? AND suspended=0 ORDER BY dueAt ASC LIMIT 1')
        .get(deck.id) as { dueAt: string } | undefined;
      return {
        item: null,
        nextDueAt: future?.dueAt ?? null,
        newRemaining: deck.newCount,
        dueRemaining: deck.dueCount,
        canUndo: false,
      };
    }

    const card = this.hydrateCard(nextRow);
    const token = randomUUID();
    this.tokens.set(token, { deckId: deck.id, cardId: card.id });

    const offsets: Array<[ReviewRating, string, number, string]> = [
      [1, 'Lagi', 10 * 60_000, '10m'],
      [2, 'Sulit', 12 * 3600_000, '12j'],
      [3, 'Baik', 24 * 3600_000, '1h'],
      [4, 'Mudah', 4 * 24 * 3600_000, '4h'],
    ];
    const previews: ReviewPreview[] = offsets.map(([rating, label, ms, interval]) => ({
      rating,
      label,
      dueAt: new Date(now.getTime() + ms).toISOString(),
      interval,
    }));

    return {
      item: { token, card, previews },
      nextDueAt: null,
      newRemaining: deck.newCount,
      dueRemaining: deck.dueCount,
      canUndo: false,
    };
  }

  rate(input: { token: string; rating: ReviewRating; durationMs: number }): ReviewQueue {
    const entry = this.tokens.get(input.token);
    if (!entry) throw new Error('Sesi review tidak ditemukan.');
    this.tokens.delete(input.token);

    const msMap: Record<ReviewRating, number> = {
      1: 10 * 60_000,
      2: 12 * 3600_000,
      3: 24 * 3600_000,
      4: 4 * 24 * 3600_000,
    };
    const nextDue = new Date(Date.now() + msMap[input.rating]).toISOString();
    const nextState = input.rating === 1 ? 'learning' : 'review';
    this.db
      .prepare('UPDATE study_cards SET state=?, dueAt=?, updatedAt=? WHERE id=?')
      .run(nextState, nextDue, new Date().toISOString(), entry.cardId);

    return this.queue(entry.deckId);
  }
}
