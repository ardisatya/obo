import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  Check,
  ChevronDown,
  NotebookPen,
  PenTool,
  Plus,
  Repeat,
} from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import { useLanguage } from './language';
import {
  computeOverallTier,
  filterOverviewEntries,
  pickSmartWriteDrillIds,
  readKanjiNotesMap,
  readWriteMasteryMap,
  subscribeKanjiMastery,
  summarizeKanjiMastery,
  type KanjiMasteryFilter,
  type KanjiOverviewEntry,
} from './utils/kanji-mastery';

type Props = {
  course: LearnCourseId;
  busy: boolean;
  refreshNonce?: number;
  onOpenKanjiItem: (itemId: string, unitId: string) => void;
  onStartSmartWriteDrill: (itemIds: string[], title: string) => void;
  onImportToFlashcards: (itemIds: string[]) => void;
};

export default function KanjiMasteryMap({
  course,
  busy,
  refreshNonce = 0,
  onOpenKanjiItem,
  onStartSmartWriteDrill,
  onImportToFlashcards,
}: Props) {
  const { t } = useLanguage();
  const [entries, setEntries] = useState<KanjiOverviewEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<KanjiMasteryFilter>('all');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>('');
  const [masteryTick, setMasteryTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(prev => prev && entries.length === 0);
    const load = window.obo.lexicon.overview
      ? window.obo.lexicon.overview('kanji', course)
      : Promise.resolve<KanjiOverviewEntry[]>([]);
    void load
      .then(list => {
        if (!active) return;
        setEntries(list);
        setSelectedId(prev => prev || list[0]?.id || '');
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [course, refreshNonce]);

  useEffect(() => subscribeKanjiMastery(() => setMasteryTick(n => n + 1)), []);

  const writeMap = useMemo(() => readWriteMasteryMap(), [masteryTick]);
  const notesMap = useMemo(() => readKanjiNotesMap(), [masteryTick]);

  const stats = useMemo(
    () => summarizeKanjiMastery(entries, writeMap, notesMap),
    [entries, writeMap, notesMap],
  );

  const units = useMemo(() => {
    const map = new Map<string, string>();
    for (const e of entries) {
      if (!map.has(e.unitId)) map.set(e.unitId, e.unitTitle);
    }
    return [...map.entries()];
  }, [entries]);

  const filtered = useMemo(
    () => filterOverviewEntries(entries, filter, writeMap, unitFilter),
    [entries, filter, writeMap, unitFilter],
  );

  const selected = useMemo(
    () => filtered.find(e => e.id === selectedId) ?? filtered[0] ?? entries[0] ?? null,
    [filtered, selectedId, entries],
  );

  const smartDrillIds = useMemo(
    () => pickSmartWriteDrillIds(filtered.length > 0 ? filtered : entries, writeMap, 8),
    [filtered, entries, writeMap],
  );

  const reviewIds = useMemo(
    () =>
      entries
        .filter(e => {
          const wStatus = writeMap[e.term]?.status ?? 'none';
          return computeOverallTier(e.progress, wStatus) === 'needs-review' && e.available && !e.inFlashcards;
        })
        .map(e => e.id),
    [entries, writeMap],
  );

  if (loading) {
    return (
      <p className="vocabulary-loading" role="status">
        {t('Memuat peta penguasaan kanji…', 'Loading kanji mastery map…')}
      </p>
    );
  }

  const selectedWrite = selected ? writeMap[selected.term] : undefined;
  const selectedWriteStatus = selectedWrite?.status ?? 'none';
  const selectedNote = selected ? notesMap[selected.term] ?? '' : '';

  const filterChips: Array<{ id: KanjiMasteryFilter; label: string; count?: number }> = [
    { id: 'all', label: t('Semua', 'All'), count: stats.total },
    { id: 'needs-review', label: t('Perlu diulang', 'Needs review'), count: stats.needsReview },
    { id: 'unwritten', label: t('Belum lancar tulis', 'Needs writing'), count: stats.total - stats.fluentWrite },
    { id: 'fluent-write', label: t('Lancar tulis', 'Fluent write'), count: stats.fluentWrite },
    { id: 'mastered', label: t('Dikuasai', 'Mastered'), count: stats.mastered },
    { id: 'flashcards', label: t('Di Hafalan', 'In Flashcards'), count: stats.inFlashcards },
  ];

  return (
    <section className="kanji-map-view" aria-label={t('Peta penguasaan kanji', 'Kanji mastery map')}>
      {/* 4-Dimension Summary Strip */}
      <div className="kanji-map-stats">
        <div className="kanji-map-stat is-mastered">
          <span>{t('Dikuasai', 'Mastered')}</span>
          <strong>
            {stats.mastered}
            <small> / {stats.total}</small>
          </strong>
        </div>
        <div className="kanji-map-stat is-fluent">
          <span>{t('Lancar tulis (Ingatan)', 'Fluent writing')}</span>
          <strong>
            {stats.fluentWrite}
            <small> / {stats.total}</small>
          </strong>
        </div>
        <div className="kanji-map-stat is-review">
          <span>{t('Perlu diulang', 'Needs review')}</span>
          <strong>{stats.needsReview}</strong>
        </div>
        <div className="kanji-map-stat is-srs">
          <span>{t('Di Hafalan · Catatan', 'Flashcards · Notes')}</span>
          <strong>
            {stats.inFlashcards}
            <small> · {stats.withNotes} {t('catatan', 'notes')}</small>
          </strong>
        </div>
      </div>

      {/* Filter & Smart Drill Bar */}
      <div className="kanji-map-controls">
        <div className="kanji-map-filters" role="group" aria-label={t('Filter peta kanji', 'Filter kanji map')}>
          {filterChips.map(chip => (
            <button
              key={chip.id}
              type="button"
              className="kanji-map-filter-btn"
              aria-pressed={filter === chip.id}
              onClick={() => setFilter(chip.id)}
            >
              <span>{chip.label}</span>
              {chip.count !== undefined && <small>{chip.count}</small>}
            </button>
          ))}
        </div>

        <div className="kanji-map-actions">
          <div className="kanji-map-unit-select">
            <select
              aria-label={t('Filter berdasarkan unit', 'Filter by unit')}
              value={unitFilter}
              onChange={e => setUnitFilter(e.target.value)}
            >
              <option value="all">{t('Semua unit (20)', 'All units (20)')}</option>
              {units.map(([uId, uTitle]) => (
                <option key={uId} value={uId}>
                  Unit {uId.slice(1)} · {uTitle}
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </div>

          {smartDrillIds.length > 0 && (
            <button
              type="button"
              className="primary-button"
              disabled={busy}
              onClick={() =>
                onStartSmartWriteDrill(
                  smartDrillIds,
                  t(
                    `Latih tulis prioritas (${smartDrillIds.length} kanji)`,
                    `Priority write drill (${smartDrillIds.length} kanji)`,
                  ),
                )
              }
            >
              <PenTool size={15} aria-hidden="true" />
              <span>
                {t(`Latih tulis prioritas (${smartDrillIds.length})`, `Priority write drill (${smartDrillIds.length})`)}
              </span>
            </button>
          )}

          {reviewIds.length > 0 && (
            <button
              type="button"
              className="secondary-button"
              disabled={busy}
              onClick={() => onImportToFlashcards(reviewIds)}
            >
              <Plus size={15} aria-hidden="true" />
              <span>{t(`Hafalan (${reviewIds.length})`, `Add ${reviewIds.length} to SRS`)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Matrix + Quick Inspector Layout */}
      <div className="kanji-map-layout">
        <div className="kanji-map-grid-wrap">
          {filtered.length === 0 ? (
            <div className="kanji-map-empty">
              <p>{t('Tidak ada kanji pada filter ini.', 'No kanji match this filter yet.')}</p>
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setFilter('all');
                  setUnitFilter('all');
                }}
              >
                {t('Tampilkan semua kanji', 'Show all kanji')}
              </button>
            </div>
          ) : (
            <div className="kanji-map-grid" role="grid" aria-label={t('Matriks kanji', 'Kanji mastery grid')}>
              {filtered.map(entry => {
                const wStatus = writeMap[entry.term]?.status ?? 'none';
                const tier = computeOverallTier(entry.progress, wStatus);
                const hasNote = Boolean(notesMap[entry.term]);
                const isSelected = selected?.id === entry.id;
                const readDot = entry.progress.mastered
                  ? 'is-done'
                  : entry.progress.needsReview
                    ? 'is-warn'
                    : entry.progress.completed || entry.progress.read
                      ? 'is-mid'
                      : '';
                const writeDot =
                  wStatus === 'fluent'
                    ? 'is-done'
                    : wStatus === 'hesitant'
                      ? 'is-warn'
                      : wStatus === 'practiced'
                        ? 'is-mid'
                        : '';
                const srsDot = entry.inFlashcards ? 'is-srs' : '';

                return (
                  <button
                    key={entry.id}
                    type="button"
                    className={`kanji-map-tile is-${tier}${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    aria-label={`${entry.term} — ${entry.meaning} (Unit ${entry.unitId.slice(1)})`}
                    title={`${entry.term} · ${entry.meaning} · Unit ${entry.unitId.slice(1)}`}
                    onClick={() => setSelectedId(entry.id)}
                  >
                    {hasNote && <span className="kanji-map-note-dot" aria-hidden="true" />}
                    <span className="kanji-map-glyph" lang="ja">
                      {entry.term}
                    </span>
                    <span className="kanji-map-dots" aria-hidden="true">
                      <i className={readDot} />
                      <i className={writeDot} />
                      <i className={srsDot} />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="kanji-map-legend" aria-label={t('Keterangan indikator', 'Indicator legend')}>
            <span>
              <i className="is-done" /> {t('Kuis/Tulis lancar', 'Mastered / Fluent')}
            </span>
            <span>
              <i className="is-mid" /> {t('Sedang dilatih', 'Practiced')}
            </span>
            <span>
              <i className="is-warn" /> {t('Perlu diulang', 'Needs review')}
            </span>
            <span>
              <i className="is-srs" /> {t('Di Hafalan (SRS)', 'In Flashcards')}
            </span>
            <span className="kanji-map-legend-order">
              {t('3 titik: Baca · Tulis · Hafalan', '3 dots: Read · Write · SRS')}
            </span>
          </div>
        </div>

        {/* Selected Kanji Inspector */}
        {selected && (
          <aside className="kanji-map-inspector" aria-label={t('Detail kanji terpilih', 'Selected kanji details')}>
            <div className="kanji-map-inspector-head">
              <span className="kanji-map-inspector-unit">
                Unit {selected.unitId.slice(1)} · {selected.unitTitle}
              </span>
              {selected.strokeCount > 0 && (
                <span className="kanji-map-inspector-strokes">
                  {t(`${selected.strokeCount} goresan`, `${selected.strokeCount} strokes`)}
                </span>
              )}
            </div>

            <div className="kanji-map-inspector-hero">
              <strong lang="ja">{selected.term}</strong>
              <h3>{selected.meaning}</h3>
              {(selected.on || selected.kun) && (
                <p className="kanji-map-inspector-readings" lang="ja">
                  {[selected.on && `On: ${selected.on}`, selected.kun && `Kun: ${selected.kun}`]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>

            <dl className="kanji-map-skill-list">
              <div>
                <dt>{t('Baca & Kuis', 'Reading & Quiz')}</dt>
                <dd>
                  {selected.progress.mastered ? (
                    <span className="kanji-drill-status-pill is-clean">
                      <Check size={12} aria-hidden="true" />
                      {t('Dikuasai 100%', 'Mastered 100%')}
                    </span>
                  ) : selected.progress.needsReview ? (
                    <span className="kanji-drill-status-pill is-hesitant">
                      <Repeat size={12} aria-hidden="true" />
                      {t(`Perlu ulang (${selected.progress.latest ?? 0}%)`, `Review (${selected.progress.latest ?? 0}%)`)}
                    </span>
                  ) : selected.progress.read ? (
                    <span className="kanji-drill-status-pill is-skipped">{t('Sudah dibaca', 'Read')}</span>
                  ) : (
                    <span className="kanji-drill-status-pill is-skipped">{t('Belum dimulai', 'Not started')}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>{t('Tulis Ingatan', 'Recall Writing')}</dt>
                <dd>
                  {selectedWriteStatus === 'fluent' ? (
                    <span className="kanji-drill-status-pill is-clean">
                      <Check size={12} aria-hidden="true" />
                      {t('Lancar', 'Fluent')}
                    </span>
                  ) : selectedWriteStatus === 'hesitant' ? (
                    <span className="kanji-drill-status-pill is-hesitant">
                      <Repeat size={12} aria-hidden="true" />
                      {t('Ragu · latih lagi', 'Hesitant')}
                    </span>
                  ) : selectedWriteStatus === 'practiced' ? (
                    <span className="kanji-drill-status-pill is-skipped">{t('Pernah ditulis', 'Practiced')}</span>
                  ) : (
                    <span className="kanji-drill-status-pill is-skipped">{t('Belum ditulis', 'Unwritten')}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>{t('Hafalan (SRS)', 'Flashcards')}</dt>
                <dd>
                  {selected.inFlashcards ? (
                    <span className="kanji-drill-status-pill is-clean">
                      <BookmarkCheck size={12} aria-hidden="true" />
                      {t('Tersimpan', 'Saved')}
                    </span>
                  ) : (
                    <span className="kanji-drill-status-pill is-skipped">{t('Belum disimpan', 'Not saved')}</span>
                  )}
                </dd>
              </div>
            </dl>

            {selectedNote && (
              <div className="kanji-map-inspector-note">
                <span>
                  <NotebookPen size={13} aria-hidden="true" />
                  {t('Catatan ingatanku', 'My memory hook')}
                </span>
                <p>{selectedNote}</p>
              </div>
            )}

            <div className="kanji-map-inspector-actions">
              <button
                type="button"
                className="primary-button"
                disabled={busy}
                onClick={() => onOpenKanjiItem(selected.id, selected.unitId)}
              >
                <span>{t('Buka Studio Goresan', 'Open Stroke Studio')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              {selected.available && !selected.inFlashcards && (
                <button
                  type="button"
                  className="secondary-button"
                  disabled={busy}
                  onClick={() => onImportToFlashcards([selected.id])}
                >
                  <Plus size={15} aria-hidden="true" />
                  <span>{t('Tambah ke Hafalan', 'Add to Flashcards')}</span>
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
