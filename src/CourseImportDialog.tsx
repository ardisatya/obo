import { useState } from 'react';
import { BookmarkCheck, Plus, X } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import type { ItemTrack } from './lexicon-shared';
import { useLanguage } from './language';

export default function CourseImportDialog({
  course,
  track,
  ids,
  context,
  onClose,
  onSaved,
}: {
  course: LearnCourseId;
  track: ItemTrack;
  ids: string[];
  context?: string;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const { t } = useLanguage();
  const [saving, setSaving] = useState(false);
  const [deckName, setDeckName] = useState(
    track === 'kanji'
      ? `Obo Kanji ${course === 'jlpt-n4' ? 'N4' : 'N5'}`
      : `Obo Kosakata ${course === 'jlpt-n4' ? 'N4' : 'N5'}`,
  );

  async function handleSave() {
    setSaving(true);
    try {
      const res = await window.obo.lexicon.importToFlashcards(track, ids, deckName.trim() || 'Hafalan Obo', course);
      onSaved(res.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="obo-dialog-backdrop" role="presentation" onClick={onClose}>
      <div
        className="obo-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="obo-import-title"
        onClick={e => e.stopPropagation()}
      >
        <header className="obo-dialog-header">
          <h2 id="obo-import-title">
            <BookmarkCheck size={18} aria-hidden="true" />
            {t('Tambah ke Hafalan (SRS)', 'Add to Flashcards (SRS)')}
          </h2>
          <button type="button" className="text-button" aria-label={t('Tutup', 'Close')} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        <p className="obo-dialog-desc">
          {t(
            `Simpan ${ids.length} ${track === 'kanji' ? 'kanji' : 'kosakata'}${context ? ` dari ${context}` : ''} ke dek Hafalan untuk diulang berkala.`,
            `Save ${ids.length} ${track === 'kanji' ? 'kanji' : 'vocabulary'} items${context ? ` from ${context}` : ''} to your Flashcards deck.`,
          )}
        </p>

        <label className="obo-dialog-field">
          <span>{t('Nama dek Hafalan', 'Flashcard deck name')}</span>
          <input
            type="text"
            value={deckName}
            onChange={e => setDeckName(e.target.value)}
            disabled={saving}
          />
        </label>

        <footer className="obo-dialog-footer">
          <button type="button" className="secondary-button" disabled={saving} onClick={onClose}>
            {t('Batal', 'Cancel')}
          </button>
          <button type="button" className="primary-button" disabled={saving} onClick={() => void handleSave()}>
            <Plus size={15} aria-hidden="true" />
            {saving ? t('Menyimpan…', 'Saving…') : t(`Simpan ${ids.length} kartu`, `Save ${ids.length} cards`)}
          </button>
        </footer>
      </div>
    </div>
  );
}
