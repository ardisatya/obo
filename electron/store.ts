import Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import type { Book, BookDetail, Chapter, Explanation, Locator, ParsedBook, Preferences, TextRange, TocItem } from '../src/shared';
import { migrateDatabase } from './migrations';

const DEFAULT_PREFERENCES: Preferences = {
  theme: 'light',
  fontSize: 20,
  lineHeight: 1.9,
  width: 34,
  learnScript: 'kanji',
  language: 'id',
  learnCourse: 'jlpt-n3',
  ttsProvider: 'off',
  sttProvider: 'off',
  voiceSpeed: 1,
  voicevoxSpeaker: 3,
};

export class Store {
  readonly db: Database.Database;

  constructor(filename: string) {
    this.db = new Database(filename);
    migrateDatabase(this.db);
  }

  preferences(): Preferences {
    const row = this.db.prepare("SELECT value FROM settings WHERE key='preferences'").get() as { value: string } | undefined;
    if (!row) return { ...DEFAULT_PREFERENCES };
    try {
      return { ...DEFAULT_PREFERENCES, ...JSON.parse(row.value) };
    } catch {
      return { ...DEFAULT_PREFERENCES };
    }
  }

  savePreferences(patch: Partial<Preferences>): Preferences {
    const next: Preferences = { ...this.preferences(), ...patch };
    this.db.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('preferences',?)").run(JSON.stringify(next));
    return next;
  }

  books(): Book[] {
    const rows = this.db
      .prepare('SELECT id, title, author, cover, addedAt, lastRead, progress FROM books ORDER BY COALESCE(lastRead, addedAt) DESC')
      .all() as Array<{
        id: string;
        title: string;
        author: string;
        cover: string | null;
        addedAt: string;
        lastRead: string | null;
        progress: string | null;
      }>;
    const countStmt = this.db.prepare('SELECT COUNT(*) as n FROM chapters WHERE bookId=?');
    const idxStmt = this.db.prepare('SELECT position FROM chapters WHERE bookId=? AND path=?');
    return rows.map((row) => {
      const chapterCount = (countStmt.get(row.id) as { n: number } | undefined)?.n ?? 0;
      const progress: Locator | undefined = row.progress ? JSON.parse(row.progress) : undefined;
      const currentChapter = progress
        ? ((idxStmt.get(row.id, progress.chapter) as { position: number } | undefined)?.position ?? 0) + 1
        : undefined;
      return {
        id: row.id,
        title: row.title,
        author: row.author,
        cover: row.cover ?? undefined,
        addedAt: row.addedAt,
        lastRead: row.lastRead ?? undefined,
        progress,
        chapterCount,
        currentChapter,
      };
    });
  }

  addBook(id: string, parsed: ParsedBook): BookDetail {
    const now = new Date().toISOString();
    this.db.transaction(() => {
      this.db
        .prepare('INSERT OR REPLACE INTO books(id,title,author,cover,toc,addedAt,lastRead,progress) VALUES(?,?,?,?,?,?,?,?)')
        .run(id, parsed.title, parsed.author, parsed.cover ?? null, JSON.stringify(parsed.toc ?? []), now, now, null);
      this.db.prepare('DELETE FROM chapters WHERE bookId=?').run(id);
      const ins = this.db.prepare('INSERT INTO chapters(bookId,position,id,title,path,html,text) VALUES(?,?,?,?,?,?,?)');
      parsed.chapters.forEach((ch, idx) => {
        ins.run(id, idx, ch.id, ch.title, ch.path, ch.html, ch.text);
      });
    })();
    return this.book(id);
  }

  book(id: string): BookDetail {
    const row = this.db
      .prepare('SELECT id, title, author, cover, toc, addedAt, lastRead, progress FROM books WHERE id=?')
      .get(id) as
      | {
          id: string;
          title: string;
          author: string;
          cover: string | null;
          toc: string;
          addedAt: string;
          lastRead: string | null;
          progress: string | null;
        }
      | undefined;
    if (!row) throw new Error('Buku tidak ditemukan.');
    const chapters = this.db
      .prepare('SELECT id, title, path FROM chapters WHERE bookId=? ORDER BY position ASC')
      .all(id) as Pick<Chapter, 'id' | 'title' | 'path'>[];
    const progress: Locator | undefined = row.progress ? JSON.parse(row.progress) : undefined;
    const currentIndex = progress ? chapters.findIndex((c) => c.path === progress.chapter) : -1;
    return {
      id: row.id,
      title: row.title,
      author: row.author,
      cover: row.cover ?? undefined,
      addedAt: row.addedAt,
      lastRead: row.lastRead ?? undefined,
      progress,
      chapterCount: chapters.length,
      currentChapter: currentIndex >= 0 ? currentIndex + 1 : undefined,
      chapters,
      toc: JSON.parse(row.toc || '[]') as TocItem[],
    };
  }

  chapter(bookId: string, chapterPath: string): Chapter {
    const row = this.db
      .prepare('SELECT id, title, path, html, text FROM chapters WHERE bookId=? AND path=?')
      .get(bookId, chapterPath) as Chapter | undefined;
    if (!row) throw new Error('Bab tidak ditemukan.');
    return row;
  }

  progress(bookId: string, locator: Locator): void {
    this.db
      .prepare('UPDATE books SET progress=?, lastRead=? WHERE id=?')
      .run(JSON.stringify(locator), new Date().toISOString(), bookId);
  }

  remove(bookId: string): void {
    this.db.transaction(() => {
      this.db.prepare('DELETE FROM explanations WHERE bookId=?').run(bookId);
      this.db.prepare('DELETE FROM chapters WHERE bookId=?').run(bookId);
      this.db.prepare('DELETE FROM books WHERE id=?').run(bookId);
    })();
  }

  history(bookId: string): Explanation[] {
    const rows = this.db
      .prepare('SELECT id, bookId, range, content, model, kind, createdAt FROM explanations WHERE bookId=? ORDER BY createdAt DESC LIMIT 100')
      .all(bookId) as Array<{
        id: string;
        bookId: string;
        range: string;
        content: string;
        model: string;
        kind: 'sentence' | 'word';
        createdAt: string;
      }>;
    return rows.map((r) => ({
      id: r.id,
      bookId: r.bookId,
      range: JSON.parse(r.range) as TextRange,
      content: r.content,
      model: r.model,
      kind: r.kind,
      createdAt: r.createdAt,
    }));
  }

  cached(cacheKey: string): Explanation | null {
    const row = this.db
      .prepare('SELECT id, bookId, range, content, model, kind, createdAt FROM explanations WHERE cacheKey=? ORDER BY createdAt DESC LIMIT 1')
      .get(cacheKey) as
      | {
          id: string;
          bookId: string;
          range: string;
          content: string;
          model: string;
          kind: 'sentence' | 'word';
          createdAt: string;
        }
      | undefined;
    if (!row) return null;
    return {
      id: row.id,
      bookId: row.bookId,
      range: JSON.parse(row.range) as TextRange,
      content: row.content,
      model: row.model,
      kind: row.kind,
      createdAt: row.createdAt,
    };
  }

  saveExplanation(
    bookId: string,
    range: TextRange,
    content: string,
    model: string,
    kind: 'sentence' | 'word',
    cacheKey: string
  ): Explanation {
    const id = randomUUID();
    const createdAt = new Date().toISOString();
    this.db
      .prepare('INSERT INTO explanations(id,bookId,range,content,model,kind,cacheKey,createdAt) VALUES(?,?,?,?,?,?,?,?)')
      .run(id, bookId, JSON.stringify(range), content, model, kind, cacheKey, createdAt);
    return { id, bookId, range, content, model, kind, createdAt };
  }
}
