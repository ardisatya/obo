import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOverallTier,
  filterOverviewEntries,
  mergeWriteRecord,
  pickSmartWriteDrillIds,
  summarizeKanjiMastery,
  type KanjiOverviewEntry,
  type KanjiWriteRecord,
} from './kanji-mastery';

function makeEntry(overrides: Partial<KanjiOverviewEntry> = {}): KanjiOverviewEntry {
  return {
    id: 'K001',
    unitId: 'U01',
    unitTitle: 'Perkenalan & Identitas',
    term: '日',
    meaning: 'hari; matahari',
    strokeCount: 4,
    available: true,
    inFlashcards: false,
    progress: {
      read: false,
      completed: false,
      mastered: false,
      needsReview: false,
      latest: null,
      best: null,
    },
    componentGlyphs: [],
    ...overrides,
  };
}

test('mergeWriteRecord promotes clean to fluent, marks hesitant, and preserves existing status on trace practice', () => {
  const r1 = mergeWriteRecord(undefined, 'practiced', 100);
  assert.equal(r1.status, 'practiced');
  assert.equal(r1.practiceCount, 1);

  const r2 = mergeWriteRecord(r1, 'clean', 200);
  assert.equal(r2.status, 'fluent');
  assert.equal(r2.cleanCount, 1);
  assert.equal(r2.practiceCount, 2);

  // Studio trace practice should not downgrade fluent
  const r3 = mergeWriteRecord(r2, 'practiced', 300);
  assert.equal(r3.status, 'fluent');
  assert.equal(r3.practiceCount, 3);

  // Hesitant recall drill marks kanji as hesitant so user reinforces it
  const r4 = mergeWriteRecord(r3, 'hesitant', 400);
  assert.equal(r4.status, 'hesitant');
});

test('computeOverallTier combines quiz progress and writing mastery accurately', () => {
  const emptyProgress = makeEntry().progress;
  assert.equal(computeOverallTier(emptyProgress, 'none'), 'unseen');
  assert.equal(computeOverallTier(emptyProgress, 'practiced'), 'learning');
  assert.equal(computeOverallTier(emptyProgress, 'hesitant'), 'needs-review');
  assert.equal(
    computeOverallTier({ ...emptyProgress, completed: true, mastered: true }, 'none'),
    'mastered',
  );
  assert.equal(
    computeOverallTier({ ...emptyProgress, completed: true, needsReview: true }, 'fluent'),
    'needs-review',
  );
});

test('summarizeKanjiMastery and filterOverviewEntries compute counts and filter subsets accurately', () => {
  const entries: KanjiOverviewEntry[] = [
    makeEntry({
      id: 'K001',
      term: '日',
      unitId: 'U01',
      inFlashcards: true,
      progress: { read: true, completed: true, mastered: true, needsReview: false, latest: 100, best: 100 },
    }),
    makeEntry({
      id: 'K002',
      term: '本',
      unitId: 'U01',
      progress: { read: true, completed: true, mastered: false, needsReview: true, latest: 50, best: 50 },
    }),
    makeEntry({ id: 'K003', term: '人', unitId: 'U02' }),
    makeEntry({ id: 'K004', term: '学', unitId: 'U02' }),
  ];

  const writeMap: Record<string, KanjiWriteRecord> = {
    日: { status: 'fluent', cleanCount: 2, practiceCount: 2, lastPracticedAt: 100 },
    学: { status: 'hesitant', cleanCount: 0, practiceCount: 1, lastPracticedAt: 120 },
  };
  const notesMap = { 学: 'Anak 子 belajar di bawah atap 冖' };

  const stats = summarizeKanjiMastery(entries, writeMap, notesMap);
  assert.equal(stats.total, 4);
  assert.equal(stats.mastered, 1);
  assert.equal(stats.needsReview, 2); // 本 (quiz review) + 学 (hesitant write)
  assert.equal(stats.unseen, 1); // 人
  assert.equal(stats.fluentWrite, 1);
  assert.equal(stats.inFlashcards, 1);
  assert.equal(stats.withNotes, 1);

  assert.deepEqual(
    filterOverviewEntries(entries, 'needs-review', writeMap).map(e => e.id),
    ['K002', 'K004'],
  );
  assert.deepEqual(
    filterOverviewEntries(entries, 'fluent-write', writeMap).map(e => e.id),
    ['K001'],
  );
  assert.deepEqual(
    filterOverviewEntries(entries, 'all', writeMap, 'U02').map(e => e.id),
    ['K003', 'K004'],
  );
});

test('pickSmartWriteDrillIds prioritizes hesitant kanji first, then quiz needs-review, then unwritten', () => {
  const entries: KanjiOverviewEntry[] = [
    makeEntry({ id: 'K001', term: '日', unitId: 'U01' }), // fluent -> excluded
    makeEntry({ id: 'K002', term: '本', unitId: 'U01' }), // unwritten -> prio 2
    makeEntry({
      id: 'K003',
      term: '人',
      unitId: 'U01',
      progress: { read: true, completed: true, mastered: false, needsReview: true, latest: 50, best: 50 },
    }), // quiz needs-review -> prio 1
    makeEntry({ id: 'K004', term: '学', unitId: 'U02' }), // hesitant -> prio 0
  ];
  const writeMap: Record<string, KanjiWriteRecord> = {
    日: { status: 'fluent', cleanCount: 1, practiceCount: 1, lastPracticedAt: 10 },
    学: { status: 'hesitant', cleanCount: 0, practiceCount: 1, lastPracticedAt: 20 },
  };

  assert.deepEqual(pickSmartWriteDrillIds(entries, writeMap, 5), ['K004', 'K003', 'K002']);
});
