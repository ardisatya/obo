import { strToU8, zipSync } from 'fflate';

export type JmdictIdSource = 'obo-lexicon' | 'ai-batch' | 'wiktionary-id' | 'wiktionary-ja' | 'wordnet-omw';

export type JmdictIdEntry = {
  id: string;
  kanji: string[];
  kana: string[];
  common: boolean;
  pos: string[];
  rules: string;
  gloss: string[];
  source: JmdictIdSource;
};

export type JmdictIdStats = {
  totalJmdictEntries: number;
  commonJmdictEntries: number;
  indonesianCoveredEntries: number;
  commonCoveredEntries: number;
  coveragePercent: number;
  commonCoveragePercent: number;
  bySource: Record<JmdictIdSource, number>;
  indexedSurfaceCount: number;
  updatedAt: string;
};

export type JmdictIdPack = {
  version: string;
  generatedAt: string;
  jmdictVersion: string;
  attribution: string;
  license: string;
  stats: JmdictIdStats;
  entries: JmdictIdEntry[];
};

export type RawJmdictWord = {
  id: string;
  kanji: Array<{ text: string; common?: boolean }>;
  kana: Array<{ text: string; common?: boolean; appliesToKanji?: string[] }>;
  sense: Array<{
    partOfSpeech?: string[];
    appliesToKanji?: string[];
    appliesToKana?: string[];
    gloss?: Array<{ lang: string; text: string }>;
  }>;
};

export type PendingTranslationItem = {
  id: string;
  kanji: string[];
  kana: string[];
  common: boolean;
  pos: string[];
  enGloss: string[];
};

export type CheckpointRecord = {
  id: string;
  gloss: string[];
  model?: string;
  translatedAt: string;
};

const KANA_ONLY_RE = /^[\u3040-\u309F\u30A0-\u30FFー・々\s]+$/;

/**
 * Maps JMdict part-of-speech tags into space-separated deinflection rules
 * compatible with both Obo's deinflector (electron/dictionary.ts) and Yomitan v3.
 */
export function deriveDeinflectRules(posTags: string[]): string {
  const rules = new Set<string>();
  for (const raw of posTags) {
    const tag = String(raw || '').trim();
    if (!tag) continue;
    if (tag === 'v5k-s') {
      rules.add('v5k-s');
      rules.add('v5');
    } else if (tag.startsWith('v5')) {
      rules.add('v5');
    } else if (tag === 'v1' || tag.startsWith('v1-')) {
      rules.add('v1');
    } else if (tag === 'vk') {
      rules.add('vk');
    } else if (tag === 'vs' || tag.startsWith('vs-')) {
      rules.add('vs');
    } else if (tag === 'adj-i' || tag === 'adj-ix') {
      rules.add('adj-i');
    }
  }
  return [...rules].join(' ');
}

export function cleanIndonesianGloss(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  let text = raw
    .replace(/\s+/g, ' ')
    .replace(/^\s*[-•*]\s*/, '')
    .replace(/\s*\(bahasa [^)]+\)\s*$/i, '')
    .trim();
  if (!text || text.length > 260) return null;
  // Filter noisy empty wiki templates or untranslated template stubs
  if (/^(lihat|see also|sinonim|antonim|bentuk\s+(kanji|kana|hiragana|katakana)\s+dari)\b/i.test(text) && text.length < 40) {
    return null;
  }
  if (/^[\[\]{}().,;:\-_/\s]+$/.test(text)) return null;
  // Remove leading numbering like "1. "
  text = text.replace(/^\d+[.)]\s*/, '').trim();
  return text || null;
}

export function dedupeGlosses(list: string[], maxCount = 8): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of list) {
    const cleaned = cleanIndonesianGloss(raw);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
    if (out.length >= maxCount) break;
  }
  return out;
}

export type WiktionaryIdCandidate = {
  word: string;
  readings: string[];
  glosses: string[];
};

/**
 * Extracts a Japanese entry defined directly in Indonesian from Kaikki id-extract.jsonl.
 */
export function extractFromIdWiktionaryLine(obj: any): WiktionaryIdCandidate | null {
  if (!obj || typeof obj !== 'object') return null;
  if (obj.lang_code !== 'ja' && obj.lang !== 'Bahasa Jepang' && obj.lang !== 'Jepang') return null;
  const word = typeof obj.word === 'string' ? obj.word.trim() : '';
  if (!word) return null;

  const glosses: string[] = [];
  if (Array.isArray(obj.senses)) {
    for (const s of obj.senses) {
      if (Array.isArray(s?.glosses)) {
        for (const g of s.glosses) {
          if (typeof g === 'string') glosses.push(g);
        }
      } else if (Array.isArray(s?.raw_glosses)) {
        for (const g of s.raw_glosses) {
          if (typeof g === 'string') glosses.push(g);
        }
      }
    }
  }
  const clean = dedupeGlosses(glosses, 6);
  if (clean.length === 0) return null;

  const readings = new Set<string>();
  if (KANA_ONLY_RE.test(word)) readings.add(word);
  if (Array.isArray(obj.forms)) {
    for (const f of obj.forms) {
      const form = typeof f?.form === 'string' ? f.form.trim() : '';
      if (form && KANA_ONLY_RE.test(form) && form.length <= 30) {
        readings.add(form);
      }
    }
  }
  if (Array.isArray(obj.sounds)) {
    for (const snd of obj.sounds) {
      for (const field of ['hiragana', 'katakana', 'kana']) {
        const val = typeof snd?.[field] === 'string' ? snd[field].trim() : '';
        if (val && KANA_ONLY_RE.test(val)) readings.add(val);
      }
    }
  }

  return { word, readings: [...readings], glosses: clean };
}

/**
 * Extracts Indonesian translations attached to Japanese entries in Kaikki ja-extract.jsonl (or en-extract).
 */
export function extractIndonesianTranslationsFromJaLine(obj: any): WiktionaryIdCandidate | null {
  if (!obj || typeof obj !== 'object') return null;
  if (obj.lang_code !== 'ja' && obj.lang !== '日本語' && obj.lang !== 'Japanese') return null;
  const word = typeof obj.word === 'string' ? obj.word.trim() : '';
  if (!word) return null;

  const idWords: string[] = [];
  const collectTrans = (arr: unknown) => {
    if (!Array.isArray(arr)) return;
    for (const tr of arr) {
      if (!tr || typeof tr !== 'object') continue;
      const code = String((tr as any).lang_code || (tr as any).code || '').toLowerCase();
      const lang = String((tr as any).lang || '').toLowerCase();
      if (code === 'id' || lang === 'indonesian' || lang === 'インドネシア語' || lang === 'bahasa indonesia') {
        const val = typeof (tr as any).word === 'string' ? (tr as any).word.trim() : '';
        if (val) idWords.push(val);
      }
    }
  };

  collectTrans(obj.translations);
  if (Array.isArray(obj.senses)) {
    for (const s of obj.senses) {
      collectTrans(s?.translations);
    }
  }

  const clean = dedupeGlosses(idWords, 6);
  if (clean.length === 0) return null;

  const readings = new Set<string>();
  if (KANA_ONLY_RE.test(word)) readings.add(word);
  if (Array.isArray(obj.forms)) {
    for (const f of obj.forms) {
      const form = typeof f?.form === 'string' ? f.form.trim() : '';
      if (form && KANA_ONLY_RE.test(form) && form.length <= 30) {
        readings.add(form);
      }
    }
  }

  return { word, readings: [...readings], glosses: clean };
}

export type WnPos = 'n' | 'v' | 'a' | 'r';

export function jmdictPosToWnPos(posTags: string[]): Set<WnPos> {
  const out = new Set<WnPos>();
  for (const tag of posTags) {
    if (tag.startsWith('v') || tag === 'aux-v') out.add('v');
    if (tag === 'n' || tag.startsWith('n-') || tag === 'vs' || tag === 'pn' || tag === 'ctr') out.add('n');
    if (tag.startsWith('adj')) out.add('a');
    if (tag.startsWith('adv')) out.add('r');
  }
  return out;
}

/**
 * Joins Japanese WordNet (wn-data-jpn.tab) and Wordnet Bahasa Indonesia (wn-data-ind.tab)
 * on shared WordNet 3.0 synset IDs + POS, returning a Map keyed by `${jaWord}::${wnPos}`.
 */
export function buildOmwJaToIdMap(jpnTabText: string, indTabText: string): Map<string, string[]> {
  const indBySynset = new Map<string, string[]>();
  for (const line of indTabText.split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const parts = line.split('\t');
    if (parts.length < 3 || !parts[1].endsWith(':lemma')) continue;
    const synset = parts[0].trim();
    const lemma = parts[2].trim().replace(/_/g, ' ');
    if (!synset || !lemma || lemma.length > 60) continue;
    const arr = indBySynset.get(synset);
    if (arr) arr.push(lemma);
    else indBySynset.set(synset, [lemma]);
  }

  const jpnBySynset = new Map<string, string[]>();
  for (const line of jpnTabText.split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const parts = line.split('\t');
    if (parts.length < 3 || !parts[1].endsWith(':lemma')) continue;
    const synset = parts[0].trim();
    if (!indBySynset.has(synset)) continue;
    const rawWord = parts[2].trim().replace(/\+/g, '');
    if (!rawWord || rawWord.length > 30 || /\s/.test(rawWord)) continue;
    const arr = jpnBySynset.get(synset);
    if (arr) arr.push(rawWord);
    else jpnBySynset.set(synset, [rawWord]);
  }

  const out = new Map<string, string[]>();
  for (const [synset, jaWords] of jpnBySynset) {
    const idWords = indBySynset.get(synset);
    if (!idWords || idWords.length === 0) continue;
    // Skip overly broad catch-all synsets that add noisy unrelated glosses
    if (idWords.length > 18 || jaWords.length > 24) continue;
    const posChar = synset.slice(-1) as WnPos;
    if (posChar !== 'n' && posChar !== 'v' && posChar !== 'a' && posChar !== 'r') continue;
    const topId = dedupeGlosses(idWords, 4);
    if (topId.length === 0) continue;

    for (const ja of jaWords) {
      const key = `${ja}::${posChar}`;
      const existing = out.get(key);
      if (existing) {
        if (existing.length < 8) existing.push(...topId);
      } else {
        out.set(key, [...topId]);
      }
    }
  }
  return out;
}

export type AlignmentMaps = {
  aiCheckpoints: Map<string, string[]>;
  oboLexiconByPair: Map<string, string[]>;
  oboLexiconByWord: Map<string, string[]>;
  wiktionaryIdByPair: Map<string, string[]>;
  wiktionaryIdByWord: Map<string, string[]>;
  wiktionaryJaByWord: Map<string, string[]>;
  wordnetOmwByWordPos?: Map<string, string[]>;
};

export function pairKey(term: string, reading: string): string {
  return `${term}::${reading}`;
}

/**
 * Aligns Indonesian gloss sources onto the complete JMdict structural backbone.
 * Preserves JMdict kanji, kana, POS tags, deinflection rules, and common priority.
 */
export function alignIndonesianToJmdict(
  jmdictWords: RawJmdictWord[],
  maps: AlignmentMaps,
  meta: { version: string; jmdictVersion: string }
): { pack: JmdictIdPack; pending: PendingTranslationItem[] } {
  const entries: JmdictIdEntry[] = [];
  const pending: PendingTranslationItem[] = [];
  const bySource: Record<JmdictIdSource, number> = {
    'obo-lexicon': 0,
    'ai-batch': 0,
    'wiktionary-id': 0,
    'wiktionary-ja': 0,
    'wordnet-omw': 0,
  };

  let commonJmdictEntries = 0;
  let commonCoveredEntries = 0;
  let indexedSurfaceCount = 0;

  for (const word of jmdictWords) {
    const kanjiList = (word.kanji ?? []).map((k) => k.text).filter(Boolean);
    const kanaList = (word.kana ?? []).map((k) => k.text).filter(Boolean);
    if (kanjiList.length === 0 && kanaList.length === 0) continue;

    const isCommon =
      (word.kanji ?? []).some((k) => Boolean(k.common)) ||
      (word.kana ?? []).some((k) => Boolean(k.common));
    if (isCommon) commonJmdictEntries++;

    const posSet = new Set<string>();
    const enGlosses: string[] = [];
    for (const s of word.sense ?? []) {
      for (const p of s.partOfSpeech ?? []) posSet.add(p);
      for (const g of s.gloss ?? []) {
        if (g.lang === 'eng' && g.text) enGlosses.push(g.text);
      }
    }
    const pos = [...posSet];
    const rules = deriveDeinflectRules(pos);

    const lookupGloss = (byPair: Map<string, string[]>, byWord: Map<string, string[]>): string[] => {
      const found: string[] = [];
      for (const kj of kanjiList) {
        for (const kn of kanaList) {
          const hit = byPair.get(pairKey(kj, kn));
          if (hit) found.push(...hit);
        }
      }
      if (found.length > 0) return dedupeGlosses(found, 8);
      for (const kj of kanjiList) {
        const hit = byWord.get(kj);
        if (hit) found.push(...hit);
      }
      if (found.length > 0) return dedupeGlosses(found, 8);
      // Only match kana-only words against kana keys to prevent homophone collisions (e.g. かみ = 神/紙/髪)
      if (kanjiList.length === 0) {
        for (const kn of kanaList) {
          const hit = byWord.get(kn);
          if (hit) found.push(...hit);
        }
      }
      return dedupeGlosses(found, 8);
    };

    let gloss: string[] = [];
    let source: JmdictIdSource | null = null;

    // 1. AI batch checkpoint (full multi-sense JMdict translation)
    const aiHit = maps.aiCheckpoints.get(word.id);
    if (aiHit && aiHit.length > 0) {
      gloss = dedupeGlosses(aiHit, 8);
      source = 'ai-batch';
    }

    // 2. Obo curated lexicon (merge ahead of or alongside Wiktionary)
    const oboHit = lookupGloss(maps.oboLexiconByPair, maps.oboLexiconByWord);
    if (oboHit.length > 0) {
      if (!source) {
        gloss = oboHit;
        source = 'obo-lexicon';
      } else {
        gloss = dedupeGlosses([...oboHit, ...gloss], 8);
      }
    }

    // 3. Indonesian Wiktionary direct Japanese entries
    const wikIdHit = lookupGloss(maps.wiktionaryIdByPair, maps.wiktionaryIdByWord);
    if (wikIdHit.length > 0) {
      if (!source) {
        gloss = wikIdHit;
        source = 'wiktionary-id';
      } else {
        gloss = dedupeGlosses([...gloss, ...wikIdHit], 8);
      }
    }

    // 4. Japanese Wiktionary Indonesian translations
    if (!source) {
      const wikJaFound: string[] = [];
      for (const kj of kanjiList) {
        const hit = maps.wiktionaryJaByWord.get(kj);
        if (hit) wikJaFound.push(...hit);
      }
      if (wikJaFound.length === 0 && kanjiList.length === 0) {
        for (const kn of kanaList) {
          const hit = maps.wiktionaryJaByWord.get(kn);
          if (hit) wikJaFound.push(...hit);
        }
      }
      const wikJaClean = dedupeGlosses(wikJaFound, 6);
      if (wikJaClean.length > 0) {
        gloss = wikJaClean;
        source = 'wiktionary-ja';
      }
    }

    // 5. Open Multilingual Wordnet (Japanese WordNet × Wordnet Bahasa Indonesia, POS-aligned)
    if (!source && maps.wordnetOmwByWordPos && maps.wordnetOmwByWordPos.size > 0) {
      const wnPosSet = jmdictPosToWnPos(pos);
      if (wnPosSet.size > 0) {
        const omwFound: string[] = [];
        for (const kj of kanjiList) {
          for (const wp of wnPosSet) {
            const hit = maps.wordnetOmwByWordPos.get(`${kj}::${wp}`);
            if (hit) omwFound.push(...hit);
          }
        }
        if (omwFound.length === 0 && kanjiList.length === 0) {
          for (const kn of kanaList) {
            for (const wp of wnPosSet) {
              const hit = maps.wordnetOmwByWordPos.get(`${kn}::${wp}`);
              if (hit) omwFound.push(...hit);
            }
          }
        }
        const omwClean = dedupeGlosses(omwFound, 6);
        if (omwClean.length > 0) {
          gloss = omwClean;
          source = 'wordnet-omw';
        }
      }
    }

    if (source && gloss.length > 0) {
      bySource[source]++;
      if (isCommon) commonCoveredEntries++;
      const surfaces = Math.max(1, kanjiList.length) * Math.max(1, kanaList.length);
      indexedSurfaceCount += surfaces;
      entries.push({
        id: word.id,
        kanji: kanjiList,
        kana: kanaList,
        common: isCommon,
        pos,
        rules,
        gloss,
        source,
      });
    } else if (enGlosses.length > 0) {
      pending.push({
        id: word.id,
        kanji: kanjiList,
        kana: kanaList,
        common: isCommon,
        pos,
        enGloss: enGlosses.slice(0, 6),
      });
    }
  }

  // Sort pending queue so common words are translated first
  pending.sort((a, b) => Number(b.common) - Number(a.common));

  const totalJmdictEntries = jmdictWords.length;
  const indonesianCoveredEntries = entries.length;
  const now = new Date().toISOString();

  const stats: JmdictIdStats = {
    totalJmdictEntries,
    commonJmdictEntries,
    indonesianCoveredEntries,
    commonCoveredEntries,
    coveragePercent: totalJmdictEntries > 0 ? Number(((indonesianCoveredEntries / totalJmdictEntries) * 100).toFixed(2)) : 0,
    commonCoveragePercent:
      commonJmdictEntries > 0 ? Number(((commonCoveredEntries / commonJmdictEntries) * 100).toFixed(2)) : 0,
    bySource,
    indexedSurfaceCount,
    updatedAt: now,
  };

  const pack: JmdictIdPack = {
    version: meta.version,
    generatedAt: now,
    jmdictVersion: meta.jmdictVersion,
    attribution:
      'JMdict © Electronic Dictionary Research and Development Group (EDRDG) via jmdict-simplified; Wiktionary/Kaikki contributors (CC BY-SA 4.0); Japanese WordNet (NICT) & Wordnet Bahasa (NTU/OMW, MIT).',
    license: 'CC BY-SA 4.0',
    stats,
    entries,
  };

  return { pack, pending };
}

/**
 * Validates AI-translated batch output against requested JMdict items.
 * Rejects empty arrays, hallucinated IDs, and untranslated English boilerplate.
 */
export function validateTranslatedBatch(
  requested: PendingTranslationItem[],
  rawItems: Array<{ id?: unknown; gloss?: unknown }>
): CheckpointRecord[] {
  const byId = new Map(requested.map((r) => [r.id, r]));
  const now = new Date().toISOString();
  const accepted: CheckpointRecord[] = [];
  const seen = new Set<string>();

  for (const item of rawItems) {
    const id = typeof item?.id === 'string' ? item.id.trim() : '';
    if (!id || seen.has(id) || !byId.has(id)) continue;
    const rawList = Array.isArray(item.gloss) ? item.gloss.filter((g): g is string => typeof g === 'string') : [];
    const req = byId.get(id)!;
    const enSet = new Set(req.enGloss.map((e) => e.trim().toLowerCase()));

    const filtered = rawList
      .map((g) => cleanIndonesianGloss(g))
      .filter((g): g is string => {
        if (!g) return false;
        const lower = g.toLowerCase();
        // Reject verbatim copies of multi-word English definitions
        if (enSet.has(lower) && /\s/.test(lower) && !/^(sushi|ramen|anime|manga|kimono|origami|samurai|karaoke|tsunami|tofu)\b/i.test(lower)) {
          return false;
        }
        // Reject AI meta-chatter
        if (/^(here is|terjemahan:|note:|catatan:)/i.test(lower)) return false;
        return true;
      });

    const gloss = dedupeGlosses(filtered, 6);
    if (gloss.length === 0) continue;
    seen.add(id);
    accepted.push({ id, gloss, translatedAt: now });
  }

  return accepted;
}

/**
 * Compiles a JmdictIdPack into a standards-compliant Yomitan v3 ZIP archive
 * (index.json + chunked term_bank_N.json, parseable by both Yomitan and Obo's parseDictionary).
 */
export function buildYomitanV3Zip(pack: JmdictIdPack): Uint8Array {
  const index = {
    title: 'Obo JMdict–ID (Jepang–Indonesia)',
    format: 3,
    revision: pack.version,
    sequenced: true,
    author: 'Obo · EDRDG JMdict & Wiktionary/Kaikki',
    url: 'https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project',
    description:
      'Kamus lokal Jepang–Indonesia berbasis struktur JMdict (EDRDG) dengan penyelarasan Wiktionary/Kaikki dan pipeline terjemahan Indonesia. Dilengkapi tag kelas kata untuk deinflection.',
    attribution: pack.attribution,
  };

  type YomitanRow = [string, string, string, string, number, string[], number, string];
  const rows: YomitanRow[] = [];

  for (const entry of pack.entries) {
    const seq = Number(entry.id) || 0;
    const defTags = entry.pos.slice(0, 4).join(' ');
    const score = entry.common ? 100 : 10;
    const writtenList = entry.kanji.length > 0 ? entry.kanji : [''];
    const readingList = entry.kana.length > 0 ? entry.kana : [''];

    for (const written of writtenList) {
      for (const reading of readingList) {
        const term = written || reading;
        const yomi = written ? reading : '';
        if (!term) continue;
        rows.push([term, yomi, defTags, entry.rules, score, entry.gloss, seq, entry.common ? 'common' : '']);
      }
    }
  }

  const files: Record<string, Uint8Array> = {
    'index.json': strToU8(JSON.stringify(index, null, 2)),
  };

  const CHUNK_SIZE = 10000;
  let bankIdx = 1;
  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    const chunk = rows.slice(i, i + CHUNK_SIZE);
    files[`term_bank_${bankIdx}.json`] = strToU8(JSON.stringify(chunk));
    bankIdx++;
  }

  return zipSync(files, { level: 6 });
}
