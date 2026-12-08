import { useEffect, useState } from 'react';
import { BookmarkPlus, Sparkles, X } from 'lucide-react';
import type { DictionaryEntry, TextRange } from './shared';
import type { VocabularyDraft } from './study-shared';
import type { TextAction } from './Reader';
import { useLanguage } from './language';

type Props = {
  bookId: string;
  action: TextAction;
  onClose: () => void;
  onSave: (draft: VocabularyDraft) => void;
  onExplain: (range: TextRange, kind: 'sentence' | 'word') => void;
};

export default function VocabularyPopup({ bookId, action, onClose, onSave, onExplain }: Props) {
  const { t } = useLanguage();
  const [entries, setEntries] = useState<DictionaryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    window.obo
      .lookup(action.word ?? action.range.text, 0)
      .then((res) => {
        if (alive) setEntries(res);
      })
      .catch(() => {
        if (alive) setEntries([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [action.word, action.range.text]);

  const first = entries[0];

  return (
    <div
      className="vocabulary-popup"
      role="dialog"
      aria-label={t('Kamus kata', 'Dictionary lookup')}
      style={{ position: 'fixed', left: Math.min(Math.max(16, action.x), window.innerWidth - 340), top: Math.min(action.y, window.innerHeight - 260) }}
    >
      <header className="popup-header">
        <strong lang="ja" className="word-heading">
          {action.range.text.slice(0, 40)}
        </strong>
        <button type="button" className="icon-button" aria-label={t('Tutup', 'Close')} onClick={onClose}>
          <X size={16} />
        </button>
      </header>
      <div className="dictionary-results">
        {loading ? (
          <p className="lookup-loading">{t('Mencari di kamus…', 'Looking up…')}</p>
        ) : entries.length === 0 ? (
          <p className="lookup-empty">{t('Tidak ditemukan di kamus lokal.', 'No local dictionary match.')}</p>
        ) : (
          entries.slice(0, 4).map((entry, idx) => (
            <div key={idx} className="dictionary-entry">
              <div>
                <strong lang="ja">{entry.term}</strong>{' '}
                {entry.reading && <span className="word-reading" lang="ja">{entry.reading}</span>}
              </div>
              <p className="glosses">{entry.gloss.join('; ')}</p>
            </div>
          ))
        )}
      </div>
      <div className="popup-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() =>
            onSave({
              term: first?.term ?? action.range.text.slice(0, 40),
              reading: first?.reading ?? '',
              meaning: first?.gloss.join('; ') ?? '',
              dictionary: first?.dictionary ?? '',
              source: { bookId, range: action.range },
              context: action.context,
            })
          }
        >
          <BookmarkPlus size={15} /> {t('Simpan ke Hafalan', 'Save to Study')}
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={() => onExplain(action.range, action.range.text.length > 10 ? 'sentence' : 'word')}
        >
          <Sparkles size={15} /> {t('Jelaskan', 'Explain')}
        </button>
      </div>
    </div>
  );
}
