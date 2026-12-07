import type { ItemProgress } from '../lexicon-shared';
import type { KanjiWriteOutcomeStatus } from './kanji-write-drill';

export type KanjiWriteMasteryStatus = 'none' | 'practiced' | 'hesitant' | 'fluent';
export type KanjiOverallTier = 'unseen' | 'needs-review' | 'learning' | 'mastered';

export type KanjiWriteRecord = {
  status: KanjiWriteMasteryStatus;
  cleanCount: number;
  practiceCount: number;
  lastPracticedAt: number;
};

export type KanjiOverviewEntry = {
  id: string;
  unitId: string;
  unitTitle: string;
  term: string;
  meaning: string;
  on?: string;
  kun?: string;
  strokeCount: number;
  available: boolean;
  inFlashcards: boolean;
  progress: ItemProgress;
  componentGlyphs: string[];
};

export type KanjiMasteryFilter =
  | 'all'
  | 'needs-review'
  | 'unwritten'
  | 'fluent-write'
  | 'mastered'
  | 'flashcards';

export type KanjiMasteryStats = {
  total: number;
  mastered: number;
  learning: number;
  needsReview: number;
  unseen: number;
  fluentWrite: number;
  practicedWrite: number;
  inFlashcards: number;
  withNotes: number;
};

const WRITE_MASTERY_KEY = 'obo:kanji-write-mastery:v1';
const LEGACY_WRITTEN_KEY = 'obo:kanji-written:v1';
const NOTES_STORAGE_KEY = 'obo:kanji-mnemonic-notes:v1';

const changeListeners = new Set<() => void>();

function notifyMasteryChanged(): void {
  for (const fn of changeListeners) fn();
}

export function subscribeKanjiMastery(listener: () => void): () => void {
  changeListeners.add(listener);
  return () => {
    changeListeners.delete(listener);
  };
}

export function readWriteMasteryMap(): Record<string, KanjiWriteRecord> {
  const result: Record<string, KanjiWriteRecord> = {};
  try {
    // Seed from legacy boolean written list if present
    const legacyRaw = localStorage.getItem(LEGACY_WRITTEN_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (Array.isArray(legacy)) {
        for (const ch of legacy) {
          if (typeof ch === 'string' && ch) {
            result[ch] = {
              status: 'practiced',
              cleanCount: 0,
              practiceCount: 1,
              lastPracticedAt: 0,
            };
          }
        }
      }
    }
    const raw = localStorage.getItem(WRITE_MASTERY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        for (const [ch, rec] of Object.entries(parsed)) {
          if (rec && typeof rec === 'object') {
            const r = rec as Partial<KanjiWriteRecord>;
            result[ch] = {
              status:
                r.status === 'fluent' || r.status === 'hesitant' || r.status === 'practiced'
                  ? r.status
                  : 'none',
              cleanCount: typeof r.cleanCount === 'number' ? r.cleanCount : 0,
              practiceCount: typeof r.practiceCount === 'number' ? r.practiceCount : 0,
              lastPracticedAt: typeof r.lastPracticedAt === 'number' ? r.lastPracticedAt : 0,
            };
          }
        }
      }
    }
  } catch {
    // Ignore storage unavailability
  }
  return result;
}

export function getKanjiWriteRecord(character: string): KanjiWriteRecord {
  return (
    readWriteMasteryMap()[character] ?? {
      status: 'none',
      cleanCount: 0,
      practiceCount: 0,
      lastPracticedAt: 0,
    }
  );
}

/** Merge a new writing attempt outcome into persistent per-kanji write mastery. */
export function mergeWriteRecord(
  prev: KanjiWriteRecord | undefined,
  outcome: 'practiced' | KanjiWriteOutcomeStatus,
  now = Date.now(),
): KanjiWriteRecord {
  const base: KanjiWriteRecord = prev ?? {
    status: 'none',
    cleanCount: 0,
    practiceCount: 0,
    lastPracticedAt: 0,
  };

  if (outcome === 'skipped') {
    return {
      ...base,
      status: base.status === 'fluent' ? 'hesitant' : base.status === 'none' ? 'hesitant' : base.status,
      lastPracticedAt: now,
    };
  }

  if (outcome === 'clean') {
    return {
      status: 'fluent',
      cleanCount: base.cleanCount + 1,
      practiceCount: base.practiceCount + 1,
      lastPracticedAt: now,
    };
  }

  if (outcome === 'hesitant') {
    return {
      status: 'hesitant',
      cleanCount: base.cleanCount,
      practiceCount: base.practiceCount + 1,
      lastPracticedAt: now,
    };
  }

  // Studio practice (trace/ghost) never downgrades fluent/hesitant
  return {
    status: base.status === 'none' ? 'practiced' : base.status,
    cleanCount: base.cleanCount,
    practiceCount: base.practiceCount + 1,
    lastPracticedAt: now,
  };
}

export function recordKanjiWriteOutcome(
  character: string,
  outcome: 'practiced' | KanjiWriteOutcomeStatus,
): KanjiWriteRecord {
  const map = readWriteMasteryMap();
  const next = mergeWriteRecord(map[character], outcome);
  map[character] = next;
  try {
    localStorage.setItem(WRITE_MASTERY_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
  notifyMasteryChanged();
  return next;
}

export function readKanjiNotesMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string' && v.trim()) clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

export function getKanjiNote(character: string): string {
  return readKanjiNotesMap()[character] ?? '';
}

export function saveKanjiNote(character: string, note: string): void {
  const map = readKanjiNotesMap();
  const trimmed = note.trim().slice(0, 240);
  if (trimmed) {
    map[character] = trimmed;
  } else {
    delete map[character];
  }
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
  notifyMasteryChanged();
}

export function computeOverallTier(
  progress: ItemProgress,
  writeStatus: KanjiWriteMasteryStatus,
): KanjiOverallTier {
  if (progress.needsReview || writeStatus === 'hesitant') {
    return 'needs-review';
  }
  if (progress.mastered || (progress.completed && writeStatus === 'fluent')) {
    return 'mastered';
  }
  if (
    progress.completed ||
    progress.read ||
    progress.latest !== null ||
    writeStatus === 'fluent' ||
    writeStatus === 'practiced'
  ) {
    return 'learning';
  }
  return 'unseen';
}

export function summarizeKanjiMastery(
  entries: KanjiOverviewEntry[],
  writeMap: Record<string, KanjiWriteRecord>,
  notesMap: Record<string, string>,
): KanjiMasteryStats {
  const stats: KanjiMasteryStats = {
    total: entries.length,
    mastered: 0,
    learning: 0,
    needsReview: 0,
    unseen: 0,
    fluentWrite: 0,
    practicedWrite: 0,
    inFlashcards: 0,
    withNotes: 0,
  };

  for (const entry of entries) {
    const wStatus = writeMap[entry.term]?.status ?? 'none';
    const tier = computeOverallTier(entry.progress, wStatus);
    if (tier === 'mastered') stats.mastered++;
    else if (tier === 'needs-review') stats.needsReview++;
    else if (tier === 'learning') stats.learning++;
    else stats.unseen++;

    if (wStatus === 'fluent') stats.fluentWrite++;
    if (wStatus === 'fluent' || wStatus === 'practiced' || wStatus === 'hesitant') {
      stats.practicedWrite++;
    }
    if (entry.inFlashcards) stats.inFlashcards++;
    if (notesMap[entry.term]?.trim()) stats.withNotes++;
  }

  return stats;
}

export function filterOverviewEntries(
  entries: KanjiOverviewEntry[],
  filter: KanjiMasteryFilter,
  writeMap: Record<string, KanjiWriteRecord>,
  unitFilter = 'all',
): KanjiOverviewEntry[] {
  return entries.filter(entry => {
    if (unitFilter !== 'all' && entry.unitId !== unitFilter) return false;
    const wStatus = writeMap[entry.term]?.status ?? 'none';
    const tier = computeOverallTier(entry.progress, wStatus);

    switch (filter) {
      case 'needs-review':
        return tier === 'needs-review';
      case 'unwritten':
        return wStatus === 'none' || wStatus === 'hesitant';
      case 'fluent-write':
        return wStatus === 'fluent';
      case 'mastered':
        return tier === 'mastered';
      case 'flashcards':
        return entry.inFlashcards;
      default:
        return true;
    }
  });
}

/** Pick up to `limit` high-priority kanji for a smart cross-unit write drill (hesitant first, then review, then unwritten). */
export function pickSmartWriteDrillIds(
  entries: KanjiOverviewEntry[],
  writeMap: Record<string, KanjiWriteRecord>,
  limit = 8,
): string[] {
  const scored = entries
    .filter(e => e.strokeCount > 0)
    .map(e => {
      const wStatus = writeMap[e.term]?.status ?? 'none';
      const priority =
        wStatus === 'hesitant'
          ? 0
          : e.progress.needsReview
            ? 1
            : wStatus === 'none'
              ? 2
              : wStatus === 'practiced'
                ? 3
                : 4;
      return { id: e.id, unitId: e.unitId, priority };
    })
    .filter(item => item.priority < 4)
    .sort((a, b) => a.priority - b.priority || a.unitId.localeCompare(b.unitId) || a.id.localeCompare(b.id));

  return scored.slice(0, limit).map(s => s.id);
}
