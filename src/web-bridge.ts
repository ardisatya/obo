import type { OboApi } from './shared';
import type { LexiconItem, LexiconUnit, TrackCatalog } from './lexicon-shared';
import type { KanjiOverviewEntry } from './utils/kanji-mastery';
import kanjiStrokesData from './data/kanji-strokes.json';

const KANJI_STROKES = (kanjiStrokesData as { characters?: Record<string, string[]> }).characters ?? {};

const droppedFiles = new Map<string, File>();

async function invoke<T = unknown>(operation: string, ...args: unknown[]): Promise<T> {
  const res = await fetch(`/api/obo/${encodeURIComponent(operation)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ args }),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(typeof payload?.error === 'string' ? payload.error : `Request failed (${res.status})`);
  }
  return payload.result as T;
}

function pickBrowserFile(accept: string): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    document.body.appendChild(input);

    let settled = false;
    const cleanup = (file: File | null) => {
      if (settled) return;
      settled = true;
      window.removeEventListener('focus', onFocus);
      input.remove();
      resolve(file);
    };

    const onFocus = () => {
      window.setTimeout(() => {
        cleanup(input.files?.[0] ?? null);
      }, 350);
    };

    input.addEventListener('change', () => {
      cleanup(input.files?.[0] ?? null);
    });
    window.addEventListener('focus', onFocus);
    input.click();
  });
}

async function uploadBrowserFile(file: File, kind: 'epub' | 'dict'): Promise<string> {
  const buf = await file.arrayBuffer();
  const res = await fetch(
    `/api/obo/upload?kind=${encodeURIComponent(kind)}&name=${encodeURIComponent(file.name)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: buf,
    }
  );
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || typeof payload?.path !== 'string') {
    throw new Error(typeof payload?.error === 'string' ? payload.error : 'Upload gagal.');
  }
  return payload.path;
}

async function resolveImportPath(inputPath?: string): Promise<string | null> {
  if (inputPath === 'obo:sample') return 'obo:sample';
  if (inputPath && inputPath.startsWith('obo-drop://')) {
    const file = droppedFiles.get(inputPath);
    droppedFiles.delete(inputPath);
    if (!file) return null;
    return uploadBrowserFile(file, 'epub');
  }
  if (inputPath) return inputPath;
  const picked = await pickBrowserFile('.epub,application/epub+zip');
  if (!picked) return null;
  return uploadBrowserFile(picked, 'epub');
}

export function installWebBridge(): void {
  if (typeof window === 'undefined' || window.obo) return;

  const api: OboApi = {
    lexicon: {
      state: (course) => invoke('lexicon:state', course),
      select: (track, course) => invoke('lexicon:select', track, course),
      position: (track, position, course) => invoke('lexicon:position', track, position, course),
      catalog: (track, course) => invoke('lexicon:catalog', track, course),
      unit: (track, id, course) => invoke('lexicon:unit', track, id, course),
      item: (track, id, course) => invoke('lexicon:item', track, id, course),
      search: (track, query, course) => invoke('lexicon:search', track, query, course),
      audio: (input) => invoke('lexicon:audio', input),
      markRead: (track, ids, course) => invoke('lexicon:markRead', track, ids, course),
      start: (track, context, fresh, course) => invoke('lexicon:start', track, context, fresh, course),
      practice: (sessionId, course) => invoke('lexicon:practice', sessionId, course),
      answer: (input) => invoke('lexicon:answer', input),
      saveCards: (input) => invoke('lexicon:saveCards', input),
      overview: async (track, course) => {
        const catalog = await invoke<TrackCatalog>('lexicon:catalog', track, course);
        const units = await Promise.all(
          catalog.units.map((u) => invoke<LexiconUnit>('lexicon:unit', track, u.id, course).catch(() => null))
        );
        const entries: KanjiOverviewEntry[] = [];
        for (const u of units) {
          if (!u) continue;
          for (const item of u.items) {
            const prog = u.progress[item.id] ?? {
              read: false,
              completed: false,
              mastered: false,
              needsReview: false,
              latest: null,
              best: null,
            };
            const strokeCount = KANJI_STROKES[item.term]?.length ?? 0;
            entries.push({
              id: item.id,
              unitId: item.unitId,
              unitTitle: u.unit.title,
              term: item.term,
              meaning: item.meaning,
              on: item.on,
              kun: item.kun,
              strokeCount,
              available: item.available,
              inFlashcards: Boolean(item.inFlashcards),
              progress: prog,
              componentGlyphs: (item.components ?? []).map((c) => c.glyph),
            });
          }
        }
        return entries;
      },
      itemsByIds: async (track, ids, course) => {
        if (!ids.length) return [];
        const wanted = new Set(ids);
        const catalog = await invoke<TrackCatalog>('lexicon:catalog', track, course);
        const units = await Promise.all(
          catalog.units.map((u) => invoke<LexiconUnit>('lexicon:unit', track, u.id, course).catch(() => null))
        );
        const byId = new Map<string, LexiconItem>();
        for (const u of units) {
          if (!u) continue;
          for (const item of u.items) {
            if (wanted.has(item.id)) byId.set(item.id, item);
          }
        }
        return ids.map((id) => byId.get(id)).filter((x): x is LexiconItem => Boolean(x));
      },
    },
    learn: {
      courses: () => invoke('learn:courses'),
      catalog: (course) => invoke('learn:catalog', course),
      unit: (course, id) => invoke('learn:unit', course, id),
      previewUnit: (course, id) => invoke('learn:previewUnit', course, id),
      lesson: (course, id) => invoke('learn:lesson', course, id),
      previewLesson: (course, id) => invoke('learn:previewLesson', course, id),
      grammarExplanation: (input) => invoke('learn:grammarExplanation', input),
      generateGrammarExplanation: (input) => invoke('learn:generateGrammarExplanation', input),
      checkWriting: (input) => invoke('learn:checkWriting', input),
      evaluateScenario: (input) => invoke('learn:evaluateScenario', input),
      grammarAudio: (input) => invoke('learn:grammarAudio', input),
      progress: (course) => invoke('learn:progress', course),
      markRead: (course, id) => invoke('learn:markRead', course, id),
      startPractice: (course, id, fresh) =>
        fresh === undefined ? invoke('learn:startPractice', course, id) : invoke('learn:startPractice', course, id, fresh),
      practice: (sessionId, course) => invoke('learn:practice', sessionId, course),
      answer: (input) => invoke('learn:answer', input),
    },
    reading: {
      catalog: (course) => invoke('reading:catalog', course),
      start: (course, passageId, mode, fresh) =>
        fresh === undefined ? invoke('reading:start', course, passageId, mode) : invoke('reading:start', course, passageId, mode, fresh),
      session: (sessionId, course) => invoke('reading:session', sessionId, course),
      answer: (input) => invoke('reading:answer', input),
      submitExam: (input) => invoke('reading:submitExam', input),
    },
    listening: {
      catalog: (course) => invoke('listening:catalog', course),
      start: (course, setId, mode, fresh) =>
        fresh === undefined ? invoke('listening:start', course, setId, mode) : invoke('listening:start', course, setId, mode, fresh),
      session: (sessionId, course) => invoke('listening:session', sessionId, course),
      answer: (input) => invoke('listening:answer', input),
      submitExam: (input) => invoke('listening:submitExam', input),
      audio: (input) => invoke('listening:audio', input),
    },
    mock: {
      catalog: (course) => invoke('mock:catalog', course),
      start: (input) => invoke('mock:start', input),
      session: (sessionId, course) => invoke('mock:session', sessionId, course),
      history: (examId, course) => invoke('mock:history', examId, course),
      saveDraft: (input) => invoke('mock:saveDraft', input),
      submitSection: (input) => invoke('mock:submitSection', input),
      advanceBreak: (sessionId, course) => invoke('mock:advanceBreak', sessionId, course),
      audio: (input) => invoke('mock:audio', input),
    },
    study: {
      defaults: () => invoke('study:defaults'),
      decks: () => invoke('study:decks'),
      createDeck: (name) => invoke('study:createDeck', name),
      updateDeck: (id, input) => invoke('study:updateDeck', id, input),
      deleteDeck: (id) => invoke('study:deleteDeck', id),
      cards: (id) => invoke('study:cards', id),
      saveVocabulary: (input) => invoke('study:saveVocabulary', input),
      updateCard: (input) => invoke('study:updateCard', input),
      deleteCard: (id) => invoke('study:deleteCard', id),
      marks: (id, chapter) => invoke('study:marks', id, chapter),
      queue: (id) => invoke('study:queue', id),
      rate: (input) => invoke('study:rate', input),
      undo: (id) => invoke('study:undo', id),
      translate: (input) => invoke('study:translate', input),
      optimize: (id) => invoke('study:optimize', id),
      optimization: (id) => invoke('study:optimization', id),
      cancelOptimization: (id) => invoke('study:cancelOptimization', id),
      applyOptimization: (id) => invoke('study:applyOptimization', id),
    },
    books: () => invoke('books'),
    importBook: async (path) => {
      const resolved = await resolveImportPath(path);
      if (!resolved) return null;
      return invoke('importBook', resolved);
    },
    prepareImport: async (path) => {
      const resolved = await resolveImportPath(path);
      if (!resolved) return null;
      return invoke('prepareImport', resolved);
    },
    confirmImport: (token, name) => invoke('confirmImport', token, name),
    cancelImport: (token) => invoke('cancelImport', token),
    droppedPath: (file: File) => {
      const key = `obo-drop://${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      droppedFiles.set(key, file);
      return key;
    },
    book: (id) => invoke('book', id),
    chapter: (id, chapter) => invoke('chapter', id, chapter),
    progress: (id, locator) => invoke('progress', id, locator),
    removeBook: (id) => invoke('removeBook', id),
    lookup: (text, offset) => invoke('lookup', text, offset),
    dictionaries: () => invoke('dictionaries'),
    importDictionary: async () => {
      const picked = await pickBrowserFile('.zip,application/zip');
      if (!picked) return null;
      const uploaded = await uploadBrowserFile(picked, 'dict');
      return invoke('importDictionary', uploaded);
    },
    toggleDictionary: (id, enabled) => invoke('toggleDictionary', id, enabled),
    dictionaryStats: () => invoke('dictionaryStats'),
    runDictionaryBatch: (input) => invoke('runDictionaryBatch', input),
    exportYomitanUrl: () => '/api/obo/dictionary/export-yomitan',
    explain: (input) => invoke('explain', input),
    cancel: (id) => invoke('cancel', id),
    history: (id) => invoke('history', id),
    settings: () => invoke('settings'),
    saveSettings: (p) => invoke('saveSettings', p),
    chooseEnv: () => invoke('chooseEnv'),
  };

  window.obo = api;
}
