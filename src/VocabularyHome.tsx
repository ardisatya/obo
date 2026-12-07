import type { ReactNode, Ref } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import type { LexiconSearchHit, LexiconUnit, TrackCatalog } from './lexicon-shared';
import { useLanguage } from './language';

type Batch = LexiconUnit['batches'][number];

export default function VocabularyHome({
  catalog,
  detail,
  level,
  unitId,
  busy,
  headingRef,
  onUnit,
  onSession,
}: {
  course: LearnCourseId;
  catalog: TrackCatalog;
  detail: LexiconUnit;
  level: 'N4' | 'N5';
  unitId: string;
  busy: boolean;
  words: ReactNode;
  headingRef: Ref<HTMLHeadingElement>;
  onUnit: (id: string) => void;
  onSession: (batch: Batch) => void;
  onOpenSearchHit?: (hit: LexiconSearchHit) => void;
  onUnitReview?: () => void;
  onWeakPractice?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="vocabulary-home">
      <header className="lexicon-heading vocabulary-heading">
        <div>
          <h1 ref={headingRef} tabIndex={-1}>
            {t('Kosakata Jepang', 'Japanese Vocabulary')}
          </h1>
          <p>{t(`${catalog.units.length} unit ${level} · ${catalog.total} kata`, `${catalog.units.length} ${level} units · ${catalog.total} words`)}</p>
        </div>
      </header>
      <div className="vocabulary-unit-bar">
        <div className="vocabulary-unit-picker">
          <label htmlFor="vocab-unit">{t('Unit kosakata', 'Vocabulary unit')}</label>
          <select id="vocab-unit" value={unitId} disabled={busy} onChange={e => onUnit(e.target.value)}>
            {catalog.units.map(u => (
              <option key={u.id} value={u.id}>
                Unit {u.id.slice(1)} · {u.title}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </div>
      <div className="vocabulary-review-grid">
        {detail.batches.map(batch => (
          <div key={batch.id} className="vocabulary-review-card">
            <div className="vocabulary-review-copy">
              <strong>{batch.title}</strong>
              <p>{t(`${batch.itemIds.length} kata dalam sesi ini`, `${batch.itemIds.length} words in this session`)}</p>
            </div>
            <button type="button" className="secondary-button" disabled={busy} onClick={() => onSession(batch)}>
              {t('Buka sesi', 'Open session')}
              <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
