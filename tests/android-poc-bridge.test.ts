import { describe, expect, it, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { parseEpubBrowser } from '../src/android/poc-epub';
import { createAndroidPocApi } from '../src/android/poc-bridge';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
    clear: () => {
      map.clear();
    },
  };
}

describe('Android PoC EPUB parser & bridge', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('parses resources/sample.epub in browser-safe mode without Node built-ins', () => {
    const bytes = new Uint8Array(fs.readFileSync(path.join(process.cwd(), 'resources/sample.epub')));
    const parsed = parseEpubBrowser(bytes);
    expect(parsed.title).toContain('森の帰り道');
    expect(parsed.chapters.length).toBeGreaterThan(0);
    expect(parsed.chapters[0].html).toContain('data-block="b0"');
    expect(parsed.chapters[0].text.length).toBeGreaterThan(20);
  });

  it('persists settings, opens sample book, loads N5 grammar catalog, and manages local decks', async () => {
    const api = createAndroidPocApi({
      async fetchBytes(rel) {
        return new Uint8Array(fs.readFileSync(path.join(process.cwd(), 'resources', rel)));
      },
      async fetchJson<T>(rel: string) {
        return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'resources/learn', rel), 'utf8')) as T;
      },
    });

    const initialSettings = await api.settings();
    expect(initialSettings.theme).toBe('light');

    const updated = await api.saveSettings({ theme: 'dark', language: 'en', learnScript: 'furigana' });
    expect(updated.theme).toBe('dark');
    expect(updated.language).toBe('en');
    expect(updated.learnScript).toBe('furigana');

    const imported = await api.importBook('obo:sample');
    expect(imported?.duplicate).toBe(false);
    const books = await api.books();
    expect(books).toHaveLength(1);
    const detail = await api.book(books[0].id);
    const chapter = await api.chapter(detail.id, detail.chapters[0].path);
    expect(chapter.html).toContain('data-block=');

    const catalog = await api.learn.catalog('jlpt-n5');
    expect(catalog.units.length).toBe(20);
    const firstUnit = await api.learn.unit('jlpt-n5', catalog.units[0].id);
    expect(firstUnit.objectives.length).toBeGreaterThan(0);
    const firstLesson = await api.learn.lesson('jlpt-n5', firstUnit.objectives[0].id);
    expect(firstLesson.id).toBe(firstUnit.objectives[0].id);

    const deck = await api.study.createDeck('N5 Percobaan');
    expect(deck.name).toBe('N5 Percobaan');
    expect(await api.study.decks()).toHaveLength(1);
  });
});
