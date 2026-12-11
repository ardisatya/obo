import express from 'express';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash, randomUUID } from 'node:crypto';
import Database from 'better-sqlite3';
import { parse as parseEnv } from 'dotenv';
import { z } from 'zod';
import type { SpeakingCredentials } from './electron/speaking-service';
import type { DictionaryBatchResult, DictionaryEntry, DictionaryStats, ExplainInput, Settings } from './src/shared';
import {
  buildYomitanV3Zip,
  deriveDeinflectRules,
  type JmdictIdEntry,
  type JmdictIdPack,
  type JmdictIdStats,
  type PendingTranslationItem,
} from './electron/jmdict-id-core';
import { appendCheckpoints, loadCheckpoints, translateJmdictBatch } from './electron/jmdict-id-translator';

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 3000);
const DATA_PATH = path.join(ROOT, '.obo-data');
const UPLOAD_PATH = path.join(DATA_PATH, 'uploads');
const RESOURCE_PATH = path.join(ROOT, 'resources');
const PREVIEW_PATH = path.join(ROOT, '.obo-preview');
const IS_PROD = process.env.NODE_ENV === 'production';

const locatorSchema = z.object({
  chapter: z.string().max(2000),
  block: z.string().max(200),
  offset: z.number().int().min(0),
  quote: z.string().max(1000),
});
const rangeSchema = z.object({
  start: locatorSchema,
  end: locatorSchema,
  text: z.string().min(1).max(12000),
});
const idSchema = z.string().regex(/^[a-f\d]{64}$/);

// ---- Local Dictionary Database (JMdict-ID primary + full JMdict-EN fallback + Yomitan v3 imports) ----
const SAMPLE_BOOK_ID_ENTRIES: Array<[string, string, string, string[]]> = [
  ['夕暮れ', 'ゆうぐれ', 'n', ['senja; petang']],
  ['夕方', 'ゆうがた', 'n', ['sore; menjelang petang']],
  ['森', 'もり', 'n', ['hutan']],
  ['雨上がり', 'あめあがり', 'n', ['usai hujan; setelah hujan reda']],
  ['静けさ', 'しずけさ', 'n', ['keheningan; ketenangan']],
  ['包む', 'つつむ', 'v5 v5m', ['menyelimuti; membungkus']],
  ['木の葉', 'このは', 'n', ['dedaunan pohon']],
  ['水滴', 'すいてき', 'n', ['tetesan air']],
  ['落ちる', 'おちる', 'v1', ['jatuh; menetes']],
  ['地面', 'じめん', 'n', ['tanah; permukaan tanah']],
  ['やわらか', 'やわらか', 'adj-na', ['lembut; lunak']],
  ['音', 'おと', 'n', ['suara; bunyi']],
  ['立てる', 'たてる', 'v1', ['menimbulkan (suara); mendirikan']],
  ['雨', 'あめ', 'n', ['hujan']],
  ['やむ', 'やむ', 'v5 v5m', ['reda; berhenti (hujan)']],
  ['彼女', 'かのじょ', 'pn', ['dia (perempuan)']],
  ['ゆっくり', 'ゆっくり', 'adv', ['perlahan-lahan']],
  ['歩く', 'あるく', 'v5 v5k', ['berjalan']],
  ['始める', 'はじめる', 'v1', ['mulai; memulai']],
  ['濡れる', 'ぬれる', 'v1', ['basah; menjadi basah']],
  ['土', 'つち', 'n', ['tanah']],
  ['匂い', 'におい', 'n', ['aroma; bau']],
  ['懐かしい', 'なつかしい', 'adj-i', ['rindu; penuh kenangan; nostalgia']],
  ['記憶', 'きおく', 'n', ['ingatan; memori']],
  ['呼び起こす', 'よびおこす', 'v5 v5s', ['membangkitkan; mengingatkan']],
  ['道', 'みち', 'n', ['jalan']],
  ['そば', 'そば', 'n', ['di samping; di dekat']],
  ['紫', 'むらさき', 'n', ['ungu']],
  ['花', 'はな', 'n', ['bunga']],
  ['静か', 'しずか', 'adj-na', ['tenang; sunyi']],
  ['咲く', 'さく', 'v5 v5k', ['mekar']],
  ['立ち止まる', 'たちどまる', 'v5 v5r', ['berhenti melangkah']],
  ['見つめる', 'みつめる', 'v1', ['menatap']],
  ['不思議', 'ふしぎ', 'adj-na', ['aneh; ajaib']],
  ['お腹', 'おなか', 'n', ['perut']],
  ['空く', 'すく', 'v5 v5k', ['kosong; lapar']],
  ['声', 'こえ', 'n', ['suara']],
  ['帰り道', 'かえりみち', 'n', ['jalan pulang']],
];

function createDictionaryEngine(
  dataPath: string,
  resourcePath: string,
  dictLib: {
    parseDictionary: (buf: Buffer) => any;
    lookupTerms: (text: string, offset?: number) => string[];
    findMatches: (text: string, offset: number | undefined, entries: DictionaryEntry[]) => DictionaryEntry[];
  }
) {
  const { parseDictionary, lookupTerms, findMatches } = dictLib;
  const db = new Database(path.join(dataPath, 'dictionaries.sqlite'));
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS dictionaries(id TEXT PRIMARY KEY,name TEXT,revision TEXT,count INTEGER,enabled INTEGER,builtin INTEGER);
    CREATE TABLE IF NOT EXISTS entries(dictId TEXT,term TEXT,reading TEXT,pos TEXT,gloss TEXT,score INTEGER);
    CREATE INDEX IF NOT EXISTS term_lookup ON entries(term);
    CREATE INDEX IF NOT EXISTS reading_lookup ON entries(reading);
  `);
  const insert = db.prepare('INSERT INTO entries VALUES(?,?,?,?,?,?)');

  function indexJmdictId(force = false): boolean {
    const gzFile = path.join(resourcePath, 'jmdict-id.json.gz');
    if (!fsSync.existsSync(gzFile)) return false;
    let pack: JmdictIdPack;
    try {
      pack = JSON.parse(zlib.gunzipSync(fsSync.readFileSync(gzFile)).toString('utf8'));
    } catch (err) {
      console.warn('Could not parse resources/jmdict-id.json.gz:', err);
      return false;
    }
    const revision = `${pack.version}:${pack.stats?.indonesianCoveredEntries ?? pack.entries.length}`;
    const existing = db.prepare("SELECT revision, enabled FROM dictionaries WHERE id='jmdict-id'").get() as any;
    if (!force && existing?.revision === revision) {
      // Remove legacy obo-core if jmdict-id is already active
      db.prepare("DELETE FROM entries WHERE dictId='obo-core'").run();
      db.prepare("DELETE FROM dictionaries WHERE id='obo-core'").run();
      return true;
    }
    const keepEnabled = existing ? Number(existing.enabled) : 1;
    db.transaction(() => {
      db.prepare("DELETE FROM entries WHERE dictId IN ('jmdict-id','obo-core')").run();
      db.prepare("DELETE FROM dictionaries WHERE id='obo-core'").run();
      let count = 0;
      const seenTerms = new Set<string>();
      for (const entry of pack.entries) {
        const score = entry.common ? 120 : 50;
        const pos = [...new Set([...(entry.rules ? entry.rules.split(/\s+/) : []), ...(entry.pos || [])])]
          .filter(Boolean)
          .join(' ');
        const glossJson = JSON.stringify(entry.gloss);
        const writtenList = entry.kanji.length > 0 ? entry.kanji : [''];
        const readingList = entry.kana.length > 0 ? entry.kana : [''];
        for (const written of writtenList) {
          for (const reading of readingList) {
            const term = written || reading;
            if (!term) continue;
            seenTerms.add(term);
            insert.run('jmdict-id', term, reading, pos, glossJson, score);
            count++;
          }
        }
      }
      // Ensure sample EPUB book vocabulary is always covered in Indonesian
      for (const [term, reading, pos, gloss] of SAMPLE_BOOK_ID_ENTRIES) {
        if (seenTerms.has(term)) continue;
        insert.run('jmdict-id', term, reading, pos, JSON.stringify(gloss), 115);
        count++;
      }
      db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,?,1)').run(
        'jmdict-id',
        'JMdict–ID · Jepang–Indonesia',
        revision,
        count,
        keepEnabled
      );
    })();
    return true;
  }

  function findRealJmdictEnFile(): { file: string; version: string } | null {
    const candidates = [
      {
        file: path.join(dataPath, 'dict-cache', 'jmdict-eng.json'),
        meta: path.join(dataPath, 'dict-cache', 'jmdict-meta.json'),
      },
      {
        file: path.join(resourcePath, 'jmdict.json'),
        meta: path.join(resourcePath, 'dictionary-source.json'),
      },
    ];
    for (const c of candidates) {
      try {
        if (!fsSync.existsSync(c.file)) continue;
        const stat = fsSync.statSync(c.file);
        if (stat.size <= 10000) continue;
        const fd = fsSync.openSync(c.file, 'r');
        const headBuf = Buffer.alloc(64);
        fsSync.readSync(fd, headBuf, 0, 64, 0);
        fsSync.closeSync(fd);
        if (headBuf.toString('utf8').startsWith('version https://git-lfs')) continue;
        const version = fsSync.existsSync(c.meta)
          ? JSON.parse(fsSync.readFileSync(c.meta, 'utf8')).version || 'jmdict-en'
          : 'jmdict-en';
        return { file: c.file, version: String(version) };
      } catch {
        // try next candidate
      }
    }
    return null;
  }

  function indexJmdictEn(): boolean {
    const found = findRealJmdictEnFile();
    if (!found) return false;
    const existing = db.prepare("SELECT revision, enabled FROM dictionaries WHERE id='jmdict-en'").get() as any;
    if (existing?.revision === found.version) {
      db.prepare("DELETE FROM entries WHERE dictId='jmdict'").run();
      db.prepare("DELETE FROM dictionaries WHERE id='jmdict'").run();
      return true;
    }
    const keepEnabled = existing ? Number(existing.enabled) : 1;
    const data = JSON.parse(fsSync.readFileSync(found.file, 'utf8'));
    db.transaction(() => {
      db.prepare("DELETE FROM entries WHERE dictId IN ('jmdict-en','jmdict')").run();
      db.prepare("DELETE FROM dictionaries WHERE id='jmdict'").run();
      let count = 0;
      const applies = (restrictions: string[], text: string) =>
        !restrictions?.length || restrictions.includes('*') || restrictions.includes(text);
      for (const word of data.words || []) {
        const kanji = word.kanji?.length ? word.kanji.map((k: any) => k.text) : [''];
        for (const written of kanji) {
          for (const kana of word.kana || []) {
            if (written && !applies(kana.appliesToKanji, written)) continue;
            const senses = (word.sense || []).filter(
              (s: any) => applies(s.appliesToKanji, written) && applies(s.appliesToKana, kana.text)
            );
            const gloss = senses.flatMap((s: any) =>
              (s.gloss || []).filter((g: any) => g.lang === 'eng').map((g: any) => g.text)
            );
            if (!gloss.length) continue;
            const posTags = [...new Set(senses.flatMap((s: any) => s.partOfSpeech || []))] as string[];
            const rules = deriveDeinflectRules(posTags);
            const pos = [...new Set([...(rules ? rules.split(/\s+/) : []), ...posTags])].filter(Boolean).join(' ');
            insert.run('jmdict-en', written || kana.text, kana.text, pos, JSON.stringify(gloss), kana.common ? 10 : 0);
            count++;
          }
        }
      }
      db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,?,1)').run(
        'jmdict-en',
        'JMdict · Jepang–Inggris (Fallback)',
        found.version,
        count,
        keepEnabled
      );
    })();
    return true;
  }

  function init() {
    const hasId = indexJmdictId(false);
    const hasEn = indexJmdictEn();
    if (hasId || hasEn) return;

    // Graceful fallback when neither JMdict-ID nor full JMdict JSON is present
    const existing = db.prepare("SELECT revision FROM dictionaries WHERE id='obo-core'").get() as any;
    if (existing?.revision === 'lexicon-v2') return;

    db.transaction(() => {
      db.prepare("DELETE FROM entries WHERE dictId='obo-core'").run();
      let count = 0;
      for (const [term, reading, pos, gloss] of SAMPLE_BOOK_ID_ENTRIES) {
        insert.run('obo-core', term, reading, pos, JSON.stringify(gloss), 15);
        count++;
      }
      for (const baseDir of [PREVIEW_PATH, resourcePath]) {
        for (const file of ['n5-lexicon.json', 'n4-lexicon.json', 'n3-lexicon.json']) {
          const lexPath = path.join(baseDir, 'learn', file);
          if (!fsSync.existsSync(lexPath)) continue;
          try {
            const lex = JSON.parse(fsSync.readFileSync(lexPath, 'utf8'));
            for (const item of lex.items || []) {
              if (!item.term) continue;
              const meaning = Array.isArray(item.meaning) ? item.meaning : [String(item.meaning || '')];
              insert.run('obo-core', item.term, item.reading || item.term, item.pos || '', JSON.stringify(meaning), 10);
              count++;
            }
          } catch {
            // ignore unreadable lexicon file
          }
        }
      }
      db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,1,1)').run(
        'obo-core',
        'Kamus Inti Obo (JLPT N5–N3)',
        'lexicon-v2',
        count
      );
    })();
  }

  init();

  return {
    reloadJmdictId: () => indexJmdictId(true),
    dictionaries: () =>
      (
        db
          .prepare(
            `SELECT * FROM dictionaries ORDER BY CASE WHEN id='jmdict-id' THEN 0 WHEN builtin=0 THEN 1 ELSE 2 END, name`
          )
          .all() as any[]
      ).map((d) => ({
        ...d,
        enabled: !!d.enabled,
        builtin: !!d.builtin,
      })),
    toggle: (id: string, enabled: boolean) => {
      db.prepare('UPDATE dictionaries SET enabled=? WHERE id=?').run(enabled ? 1 : 0, id);
    },
    importDict: (filePath: string) => {
      const parsed = parseDictionary(fsSync.readFileSync(filePath));
      const dictId = createHash('sha256').update(parsed.name).digest('hex');
      db.transaction(() => {
        db.prepare('DELETE FROM entries WHERE dictId=?').run(dictId);
        for (const e of parsed.entries) {
          insert.run(dictId, e.term, e.reading, e.rules || e.pos, JSON.stringify(e.gloss), e.score ?? 0);
        }
        db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,1,0)').run(
          dictId,
          parsed.name,
          parsed.revision,
          parsed.entries.length
        );
      })();
      return { name: parsed.name, count: parsed.entries.length, warnings: parsed.warnings };
    },
    lookup: (text: string, offset?: number): DictionaryEntry[] => {
      const terms = lookupTerms(text, offset);
      const entries: DictionaryEntry[] = [];
      for (let i = 0; i < terms.length; i += 400) {
        const chunk = terms.slice(i, i + 400);
        const placeholders = chunk.map(() => '?').join(',');
        const rows = db
          .prepare(
            `SELECT e.*,d.name AS dictionary FROM entries e JOIN dictionaries d ON e.dictId=d.id
             WHERE d.enabled=1 AND (term IN (${placeholders}) OR reading IN (${placeholders}))
             ORDER BY CASE WHEN e.dictId='jmdict-id' THEN 0 WHEN d.builtin=0 THEN 1 ELSE 2 END, e.score DESC
             LIMIT 500`
          )
          .all(...chunk, ...chunk) as any[];
        entries.push(...rows.map((r) => ({ ...r, gloss: JSON.parse(r.gloss) })));
      }
      return findMatches(text, offset, entries);
    },
    close: () => db.close(),
  };
}

async function bootstrap() {
  const hasFullCore = [
    'electron/store.ts',
    'electron/epub-imports.ts',
    'electron/epub.ts',
    'electron/ai.ts',
    'electron/dictionary.ts',
    'electron/study-service.ts',
    'electron/lexicon-service.ts',
    'electron/learn-service.ts',
    'electron/reading-service.ts',
    'electron/listening-service.ts',
    'electron/mock-service.ts',
    'src/Reader.tsx',
    'src/language-messages.ts',
  ].every((rel) => fsSync.existsSync(path.join(ROOT, rel)));

  if (!hasFullCore) {
    throw new Error('Core Obo repository files are missing. Pull the full repository before starting server.ts.');
  }

  const [
    { Store },
    { EpubImports },
    { getBlocks, parseEpub },
    { explanationCacheKey, generateExplanation },
    dictLib,
    { registerStudy },
    { registerLexicon },
    { registerLearn },
    { registerReading },
    { registerListening },
    { registerMock },
    { localizeMessage },
  ] = await Promise.all([
    import('./electron/store'),
    import('./electron/epub-imports'),
    import('./electron/epub'),
    import('./electron/ai'),
    import('./electron/dictionary'),
    import('./electron/study-service'),
    import('./electron/lexicon-service'),
    import('./electron/learn-service'),
    import('./electron/reading-service'),
    import('./electron/listening-service'),
    import('./electron/mock-service'),
    import('./src/language-messages'),
  ]);

  await fs.mkdir(path.join(DATA_PATH, 'books'), { recursive: true });
  await fs.mkdir(UPLOAD_PATH, { recursive: true });

  const store = new Store(path.join(DATA_PATH, 'obo.sqlite'));
  const dict = createDictionaryEngine(DATA_PATH, RESOURCE_PATH, dictLib);
  const controllers = new Map<string, AbortController>();
  const handlers = new Map<string, (...args: any[]) => unknown>();

  const ui = (id: string, en: string) => (store.preferences().language === 'en' ? en : id);

  function register(name: string, handler: (...args: any[]) => unknown) {
    handlers.set(name, handler);
  }

  async function readEnvFile(): Promise<Record<string, string>> {
    const filename = path.join(ROOT, '.env');
    try {
      return parseEnv(await fs.readFile(filename));
    } catch {
      return {};
    }
  }

  async function credentials() {
    const env = await readEnvFile();
    return {
      key: env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY || '',
      model: env.OPENROUTER_MODEL || process.env.OPENROUTER_MODEL || 'deepseek/deepseek-v4.1-flash',
    };
  }

  async function speakingCredentials(): Promise<SpeakingCredentials> {
    const prefs = store.preferences();
    const env = await readEnvFile();
    const baseKey = env.OPENAI_API_KEY || process.env.OPENAI_API_KEY || '';
    return {
      key: env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY || '',
      model: env.OPENROUTER_MODEL || process.env.OPENROUTER_MODEL || 'deepseek/deepseek-v4.1-flash',
      voice: {
        ttsProvider: prefs.ttsProvider,
        sttProvider: prefs.sttProvider,
        voiceSpeed: prefs.voiceSpeed,
        voicevoxUrl: env.VOICEVOX_URL || process.env.VOICEVOX_URL || 'http://127.0.0.1:50021',
        voicevoxSpeaker: Number.isFinite(prefs.voicevoxSpeaker)
          ? prefs.voicevoxSpeaker
          : Number(env.VOICEVOX_SPEAKER || 3),
        elevenlabsApiKey: env.ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY || '',
        elevenlabsBaseUrl: env.ELEVENLABS_BASE_URL || process.env.ELEVENLABS_BASE_URL || 'https://api.elevenlabs.io',
        ttsApiKey: env.OBO_TTS_API_KEY || process.env.OBO_TTS_API_KEY || baseKey,
        ttsBaseUrl: env.OBO_TTS_BASE_URL || process.env.OBO_TTS_BASE_URL || 'https://api.openai.com/v1',
        ttsModel: env.OBO_TTS_MODEL || process.env.OBO_TTS_MODEL || 'gpt-4o-mini-tts',
        ttsVoice: env.OBO_TTS_VOICE || process.env.OBO_TTS_VOICE || 'coral',
        sttApiKey: env.OBO_STT_API_KEY || process.env.OBO_STT_API_KEY || baseKey,
        sttBaseUrl: env.OBO_STT_BASE_URL || process.env.OBO_STT_BASE_URL || 'https://api.openai.com/v1',
        sttModel: env.OBO_STT_MODEL || process.env.OBO_STT_MODEL || 'gpt-4o-mini-transcribe',
        whisperUrl: env.WHISPER_URL || process.env.WHISPER_URL || 'http://127.0.0.1:8178',
      },
    };
  }

  let batchRunning = false;

  async function getDictionaryStats(): Promise<DictionaryStats | null> {
    const statsFile = path.join(RESOURCE_PATH, 'jmdict-id-stats.json');
    if (!fsSync.existsSync(statsFile)) return null;
    try {
      const base = JSON.parse(fsSync.readFileSync(statsFile, 'utf8')) as JmdictIdStats;
      const zipPath = path.join(RESOURCE_PATH, 'jmdict-id-yomitan-v3.zip');
      const zipStat = fsSync.existsSync(zipPath) ? fsSync.statSync(zipPath) : null;
      const env = await readEnvFile();
      const hasGeminiKey = Boolean(env.GEMINI_API_KEY || process.env.GEMINI_API_KEY);
      const hasOpenrouterKey = Boolean(env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY);
      const pendingCount = Math.max(0, base.totalJmdictEntries - base.indonesianCoveredEntries);
      return {
        ...base,
        pendingCount,
        yomitanZipReady: Boolean(zipStat && zipStat.size > 0),
        yomitanZipBytes: zipStat ? zipStat.size : 0,
        hasGeminiKey,
        hasOpenrouterKey,
        batchRunning,
      };
    } catch {
      return null;
    }
  }

  async function getSettings(): Promise<Settings> {
    const creds = await credentials();
    const dStats = await getDictionaryStats();
    const dictionaryVersion = dStats
      ? ui(
          `JMdict–ID (${dStats.indonesianCoveredEntries.toLocaleString('id-ID')} entri ID / ${dStats.totalJmdictEntries.toLocaleString('id-ID')} JMdict) · CC BY-SA 4.0`,
          `JMdict–ID (${dStats.indonesianCoveredEntries.toLocaleString('en-US')} ID entries / ${dStats.totalJmdictEntries.toLocaleString('en-US')} JMdict) · CC BY-SA 4.0`
        )
      : ui('JMdict / Kamus Inti · lihat Atribusi', 'JMdict / Core Dict · see Attribution');
    return {
      ...store.preferences(),
      configured: !!creds.key,
      model: creds.model,
      dataPath: DATA_PATH,
      dictionaryVersion,
    };
  }

  function checkedId(value: unknown) {
    return idSchema.parse(value);
  }

  function actualSelection(bookId: string, input: ExplainInput) {
    const { start, end } = input.range;
    if (start.chapter !== end.chapter) {
      throw new Error(ui('Pilih teks dalam satu bab.', 'Select text within one chapter.'));
    }
    const chapter = store.chapter(bookId, start.chapter);
    const blocks = getBlocks(chapter.html);
    const a = blocks.findIndex((b) => b.id === start.block);
    const b = blocks.findIndex((block) => block.id === end.block);
    if (a < 0 || b < a || start.offset > blocks[a].text.length || end.offset > blocks[b].text.length) {
      throw new Error(
        ui('Lokasi pilihan tidak valid. Pilih teks lagi.', 'Selection location is invalid. Select the passage again.')
      );
    }
    const all = blocks.map((blk) => blk.text).join('\n');
    const offset = (index: number, local: number) =>
      blocks.slice(0, index).reduce((n, item) => n + item.text.length + 1, 0) + local;
    const from = offset(a, start.offset);
    const to = offset(b, end.offset);
    const selected = all.slice(from, to);
    if (to <= from || !selected.trim() || [...selected].length > 6000) {
      throw new Error(
        ui('Pilih teks antara 1 dan 6.000 karakter.', 'Select between 1 and 6,000 characters.')
      );
    }
    return {
      text: selected,
      before: [...all.slice(0, from)].slice(-1000).join(''),
      after: [...all.slice(to)].slice(0, 1000).join(''),
    };
  }

  // Ensure .obo-preview/learn (N5 Grammar v3/Vocab v2 + full JLPT N3) exists even on a fresh container start.
  const hasPreviewLearn = () =>
    [
      'n5.json',
      'n3.json',
      'n3.en.json',
      'n3-lexicon.json',
      'n3-lexicon.en.json',
      'reading-n3.json',
      'reading-n3-en.json',
      'listening-n3.json',
      'listening-n3-en.json',
    ].every((file) => fsSync.existsSync(path.join(PREVIEW_PATH, 'learn', file)));
  if (!hasPreviewLearn()) {
    try {
      const { buildLearnPreview } = await import('./scripts/build-learn-preview.mjs');
      await buildLearnPreview(PREVIEW_PATH);
    } catch (err) {
      console.warn('Could not build .obo-preview/learn on startup; falling back to resources/learn:', err);
    }
  }
  const learnResourcePath = hasPreviewLearn() ? PREVIEW_PATH : RESOURCE_PATH;
  const audioFallbackPaths = learnResourcePath !== RESOURCE_PATH ? [RESOURCE_PATH] : undefined;

  // Register ALL real Obo services
  const studyService = registerStudy(register, store, credentials, controllers, learnResourcePath);
  registerLearn(
    register,
    store,
    learnResourcePath,
    { credentials, controllers },
    {
      dataPath: DATA_PATH,
      voiceConfig: async () => (await speakingCredentials()).voice,
      fallbackResourcePaths: audioFallbackPaths,
    }
  );
  registerLexicon(register, store, learnResourcePath, studyService.saveCourseCards, {
    dataPath: DATA_PATH,
    voiceConfig: async () => (await speakingCredentials()).voice,
    fallbackResourcePaths: audioFallbackPaths,
  });
  registerReading(register, store, learnResourcePath);
  registerListening(
    register,
    store,
    learnResourcePath,
    DATA_PATH,
    async () => (await speakingCredentials()).voice,
    audioFallbackPaths
  );
  registerMock(
    register,
    store,
    learnResourcePath,
    DATA_PATH,
    async () => (await speakingCredentials()).voice,
    audioFallbackPaths
  );

  const imports = new EpubImports(store, path.join(DATA_PATH, 'books'), async (filename) =>
    parseEpub(fsSync.readFileSync(filename))
  );

  async function prepareImport(input?: unknown) {
    let filename = input == null ? undefined : z.string().max(32768).parse(input);
    if (filename === 'obo:sample') filename = path.join(RESOURCE_PATH, 'sample.epub');
    if (!filename) return null;
    return imports.prepare(filename);
  }

  register('books', () => store.books());
  register('prepareImport', prepareImport);
  register('confirmImport', (token, name) =>
    imports.confirm(z.string().uuid().parse(token), z.string().max(800).parse(name))
  );
  register('cancelImport', (token) => imports.cancel(z.string().uuid().parse(token)));
  register('importBook', async (input?: unknown) => {
    const preview = await prepareImport(input);
    if (!preview || preview.duplicate) return preview;
    return imports.confirm(preview.token, preview.suggestedName);
  });
  register('book', (id) => store.book(checkedId(id)));
  register('chapter', (id, chapter) => store.chapter(checkedId(id), z.string().max(2000).parse(chapter)));
  register('progress', (id, input) => {
    const loc = locatorSchema.parse(input);
    store.chapter(checkedId(id), loc.chapter);
    store.progress(id, loc);
  });
  register('removeBook', async (id) => {
    checkedId(id);
    for (const controller of controllers.values()) controller.abort();
    store.remove(id);
    await fs.unlink(path.join(DATA_PATH, 'books', id + '.epub')).catch(() => {});
  });
  register('lookup', (text, offset) => {
    const s = z.string().max(1000).parse(text);
    const o = offset == null ? undefined : z.number().int().min(0).max(Math.max(0, s.length - 1)).parse(offset);
    return dict.lookup(s, o);
  });
  register('dictionaries', () => dict.dictionaries());
  register('toggleDictionary', (id, enabled) =>
    dict.toggle(z.string().max(100).parse(id), z.boolean().parse(enabled))
  );
  register('importDictionary', async (filePath?: unknown) => {
    if (typeof filePath !== 'string' || !filePath) return null;
    const info = await fs.stat(filePath);
    if (info.size > 128 * 1024 * 1024) {
      throw new Error(ui('ZIP kamus terlalu besar (maksimal 128 MB).', 'Dictionary ZIP exceeds 128 MB.'));
    }
    return dict.importDict(filePath);
  });
  register('dictionaryStats', getDictionaryStats);
  register('runDictionaryBatch', async (rawInput?: unknown): Promise<DictionaryBatchResult> => {
    if (batchRunning) {
      throw new Error(
        ui('Batch terjemahan kamus sedang berjalan. Tunggu hingga selesai.', 'A dictionary translation batch is already running.')
      );
    }
    const input = z
      .object({
        limit: z.number().int().min(1).max(120).optional(),
        provider: z.enum(['auto', 'gemini', 'openrouter']).optional(),
      })
      .optional()
      .parse(rawInput);

    const pendingFile = path.join(DATA_PATH, 'dict-cache', 'jmdict-id-pending.json.gz');
    const packFile = path.join(RESOURCE_PATH, 'jmdict-id.json.gz');
    const statsFile = path.join(RESOURCE_PATH, 'jmdict-id-stats.json');
    const zipFile = path.join(RESOURCE_PATH, 'jmdict-id-yomitan-v3.zip');
    const checkpointFile = path.join(DATA_PATH, 'jmdict-id-checkpoints.jsonl');

    if (!fsSync.existsSync(pendingFile) || !fsSync.existsSync(packFile)) {
      throw new Error(
        ui(
          'Antrean JMdict–ID belum siap. Jalankan npm run dictionary:id:build terlebih dahulu.',
          'JMdict–ID queue not found. Run npm run dictionary:id:build first.'
        )
      );
    }

    const env = await readEnvFile();
    const geminiApiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
    const openrouterApiKey = env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY || '';
    const openrouterModel = env.OPENROUTER_MODEL || process.env.OPENROUTER_MODEL || 'deepseek/deepseek-v4.1-flash';

    batchRunning = true;
    try {
      const pendingAll = JSON.parse(zlib.gunzipSync(fsSync.readFileSync(pendingFile)).toString('utf8')) as PendingTranslationItem[];
      const doneMap = loadCheckpoints(checkpointFile);
      const remaining = pendingAll.filter((item) => !doneMap.has(item.id));
      const limit = input?.limit ?? 40;
      const slice = remaining.slice(0, limit);
      if (slice.length === 0) {
        const stats = await getDictionaryStats();
        if (!stats) throw new Error('Stats unavailable');
        return { added: 0, attempted: 0, providerUsed: 'gemini', modelUsed: 'none', stats };
      }

      const translated = await translateJmdictBatch({
        items: slice,
        provider: input?.provider ?? 'auto',
        geminiApiKey,
        openrouterApiKey,
        openrouterModel,
      });

      if (translated.records.length > 0) {
        appendCheckpoints(checkpointFile, translated.records);
        const byId = new Map(slice.map((item) => [item.id, item]));
        const pack = JSON.parse(zlib.gunzipSync(fsSync.readFileSync(packFile)).toString('utf8')) as JmdictIdPack;
        const existingIds = new Set(pack.entries.map((e) => e.id));
        const translatedIds = new Set<string>();

        for (const rec of translated.records) {
          translatedIds.add(rec.id);
          if (existingIds.has(rec.id)) continue;
          const src = byId.get(rec.id);
          if (!src) continue;
          const newEntry: JmdictIdEntry = {
            id: src.id,
            kanji: src.kanji,
            kana: src.kana,
            common: src.common,
            pos: src.pos,
            rules: deriveDeinflectRules(src.pos),
            gloss: rec.gloss,
            source: 'ai-batch',
          };
          pack.entries.push(newEntry);
          pack.stats.indonesianCoveredEntries++;
          if (src.common) pack.stats.commonCoveredEntries++;
          pack.stats.bySource['ai-batch'] = (pack.stats.bySource['ai-batch'] ?? 0) + 1;
          pack.stats.indexedSurfaceCount += Math.max(1, src.kanji.length) * Math.max(1, src.kana.length);
        }

        const now = new Date().toISOString();
        pack.generatedAt = now;
        pack.stats.updatedAt = now;
        pack.stats.coveragePercent = Number(
          ((pack.stats.indonesianCoveredEntries / Math.max(1, pack.stats.totalJmdictEntries)) * 100).toFixed(2)
        );
        pack.stats.commonCoveragePercent = Number(
          ((pack.stats.commonCoveredEntries / Math.max(1, pack.stats.commonJmdictEntries)) * 100).toFixed(2)
        );

        fsSync.writeFileSync(packFile, zlib.gzipSync(Buffer.from(JSON.stringify(pack), 'utf8'), { level: 9 }));
        fsSync.writeFileSync(statsFile, JSON.stringify(pack.stats, null, 2));
        fsSync.writeFileSync(zipFile, Buffer.from(buildYomitanV3Zip(pack)));

        const nextPending = remaining.filter((item) => !translatedIds.has(item.id));
        fsSync.writeFileSync(pendingFile, zlib.gzipSync(Buffer.from(JSON.stringify(nextPending), 'utf8'), { level: 6 }));

        dict.reloadJmdictId();
      }

      const stats = await getDictionaryStats();
      if (!stats) throw new Error('Could not read updated JMdict-ID stats');
      return {
        added: translated.records.length,
        attempted: slice.length,
        providerUsed: translated.providerUsed,
        modelUsed: translated.modelUsed,
        stats,
      };
    } finally {
      batchRunning = false;
    }
  });
  register('settings', getSettings);
  register('saveSettings', async (input) => {
    const parsed = z
      .object({
        theme: z.enum(['light', 'dark']).optional(),
        fontSize: z.number().min(16).max(36).optional(),
        lineHeight: z.number().min(1.4).max(2.8).optional(),
        width: z.number().min(24).max(44).optional(),
        learnScript: z.enum(['kanji', 'furigana', 'kana']).optional(),
        language: z.enum(['id', 'en']).optional(),
        learnCourse: z.enum(['jlpt-n5', 'jlpt-n4', 'jlpt-n3']).optional(),
        ttsProvider: z.enum(['off', 'voicevox', 'elevenlabs', 'openai']).optional(),
        sttProvider: z.enum(['off', 'openai', 'whisper-local']).optional(),
        voiceSpeed: z.number().min(0.7).max(1.3).optional(),
        voicevoxSpeaker: z.number().int().min(0).max(500).optional(),
      })
      .strict()
      .parse(input);
    store.savePreferences(parsed);
    return getSettings();
  });
  register('chooseEnv', () => {
    throw new Error(
      ui(
        'Konfigurasikan OPENROUTER_API_KEY melalui file .env di server.',
        'Configure OPENROUTER_API_KEY via the server .env file.'
      )
    );
  });
  register('history', (id) => store.history(checkedId(id)));
  register('cancel', (id) => {
    controllers.get(z.string().max(100).parse(id))?.abort();
  });
  register('explain', async (raw) => {
    const input = z
      .object({
        requestId: z.string().min(1).max(100),
        bookId: idSchema,
        range: rangeSchema,
        kind: z.enum(['sentence', 'word']),
        regenerate: z.boolean().optional(),
      })
      .parse(raw);
    const selection = actualSelection(input.bookId, input);
    const language = store.preferences().language;
    const creds = await credentials();
    const cacheKey = explanationCacheKey(
      { book: input.bookId, range: input.range, ...selection, model: creds.model, kind: input.kind },
      language
    );
    if (!input.regenerate) {
      const cached = store.cached(cacheKey);
      if (cached) return cached;
    }
    if (controllers.size) {
      throw new Error(
        ui(
          'Tunggu penjelasan aktif selesai atau batalkan terlebih dahulu.',
          'Wait for the current explanation or cancel it first.'
        )
      );
    }
    const controller = new AbortController();
    controllers.set(input.requestId, controller);
    const timer = setTimeout(() => controller.abort(), 120000);
    try {
      const content = await generateExplanation({ ...creds, ...selection, kind: input.kind, language }, controller.signal);
      if (controller.signal.aborted) throw new Error(ui('Permintaan dibatalkan.', 'Request canceled.'));
      return store.saveExplanation(input.bookId, { ...input.range, text: selection.text }, content, creds.model, input.kind, cacheKey);
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error(ui('Permintaan dibatalkan atau melewati batas waktu. Coba lagi.', 'The request was canceled or timed out. Try again.'));
      }
      if (error instanceof TypeError) {
        throw new Error(ui('Tidak dapat terhubung ke OpenRouter. Periksa koneksi internet.', 'Could not reach OpenRouter. Check your internet connection.'));
      }
      throw error;
    } finally {
      clearTimeout(timer);
      controllers.delete(input.requestId);
    }
  });

  // ---- Express App ----
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  app.post(
    '/api/obo/upload',
    express.raw({ type: 'application/octet-stream', limit: '128mb' }),
    async (req, res) => {
      try {
        const kind = req.query.kind === 'dict' ? 'dict' : 'epub';
        const ext = kind === 'dict' ? '.zip' : '.epub';
        const rawName = typeof req.query.name === 'string' ? path.basename(req.query.name) : `upload${ext}`;
        const safeName = rawName.replace(/[^a-zA-Z0-9._\-\u3000-\u9FFF]/g, '_');
        const dest = path.join(UPLOAD_PATH, `${randomUUID()}-${safeName.endsWith(ext) ? safeName : safeName + ext}`);
        const body = req.body as Buffer;
        if (!Buffer.isBuffer(body) || body.length === 0) {
          res.status(400).json({ error: ui('File kosong.', 'File is empty.') });
          return;
        }
        await fs.writeFile(dest, body);
        res.json({ path: dest });
      } catch (err) {
        res.status(500).json({ error: err instanceof Error ? err.message : 'Upload failed' });
      }
    }
  );

  app.get('/api/obo/dictionary/export-yomitan', (_req, res) => {
    try {
      const zipPath = path.join(RESOURCE_PATH, 'jmdict-id-yomitan-v3.zip');
      if (!fsSync.existsSync(zipPath)) {
        const packFile = path.join(RESOURCE_PATH, 'jmdict-id.json.gz');
        if (!fsSync.existsSync(packFile)) {
          res.status(404).json({ error: ui('Paket JMdict–ID belum tersedia.', 'JMdict–ID package is not built yet.') });
          return;
        }
        const pack = JSON.parse(zlib.gunzipSync(fsSync.readFileSync(packFile)).toString('utf8')) as JmdictIdPack;
        fsSync.writeFileSync(zipPath, Buffer.from(buildYomitanV3Zip(pack)));
      }
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="obo-jmdict-id-yomitan-v3.zip"');
      fsSync.createReadStream(zipPath).pipe(res);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Export failed' });
    }
  });

  app.post('/api/obo/:operation', async (req, res) => {
    const operation = decodeURIComponent(req.params.operation);
    const handler = handlers.get(operation);
    if (!handler) {
      res.status(404).json({ error: `Unknown Obo operation: ${operation}` });
      return;
    }
    const args = Array.isArray(req.body?.args) ? req.body.args : [];
    try {
      const result = await handler(...args);
      res.json({ result: result === undefined ? null : result });
    } catch (error) {
      const lang = store.preferences().language;
      const message =
        error instanceof z.ZodError
          ? ui('Data permintaan tidak valid.', 'Invalid request data.')
          : error instanceof Error
            ? localizeMessage(error.message, lang)
            : ui('Operasi gagal.', 'The operation failed.');
      res.status(400).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Obo web server listening on http://0.0.0.0:${PORT}`);
  });

  process.on('SIGTERM', () => {
    studyService.close();
    dict.close();
    store.db.close();
    process.exit(0);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start Obo web server:', err);
  process.exit(1);
});
