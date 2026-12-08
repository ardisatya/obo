import { useEffect, useState } from 'react';
import type { SaveVocabularyResult, StudyDeck, VocabularyDraft } from './study-shared';
import StudyDialog from './StudyDialog';
import { useLanguage } from './language';

type Props = {
  draft: VocabularyDraft;
  onClose: () => void;
  onSaved: (result: SaveVocabularyResult) => void;
};

export default function SaveVocabularyDialog({ draft, onClose, onSaved }: Props) {
  const { t } = useLanguage();
  const [decks, setDecks] = useState<StudyDeck[]>([]);
  const [deckId, setDeckId] = useState('');
  const [term, setTerm] = useState(draft.term);
  const [reading, setReading] = useState(draft.reading);
  const [meaning, setMeaning] = useState(draft.meaning);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    window.obo.study
      .decks()
      .then((list) => {
        setDecks(list);
        if (list[0]) setDeckId(list[0].id);
      })
      .catch(() => {});
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!deckId || !term.trim()) return;
    setBusy(true);
    setError('');
    try {
      const result = await window.obo.study.saveVocabulary({
        deckId,
        term: term.trim(),
        reading: reading.trim(),
        meaning: meaning.trim(),
        dictionary: draft.dictionary,
        source: draft.source,
        surface: draft.surface,
      });
      onSaved(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <StudyDialog title={t('Simpan ke Hafalan', 'Save to Study')} busy={busy} onClose={onClose}>
      <form className="obo-form" onSubmit={(e) => void submit(e)}>
        <label>
          <span>{t('Dek', 'Deck')}</span>
          <select value={deckId} onChange={(e) => setDeckId(e.target.value)}>
            {decks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t('Kata', 'Term')}</span>
          <input lang="ja" value={term} onChange={(e) => setTerm(e.target.value)} required />
        </label>
        <label>
          <span>{t('Cara baca', 'Reading')}</span>
          <input lang="ja" value={reading} onChange={(e) => setReading(e.target.value)} />
        </label>
        <label>
          <span>{t('Arti', 'Meaning')}</span>
          <textarea rows={3} value={meaning} onChange={(e) => setMeaning(e.target.value)} />
        </label>
        {error && <p className="learn-error" role="alert">{error}</p>}
        <div className="popup-actions">
          <button type="button" className="secondary-button" disabled={busy} onClick={onClose}>
            {t('Batal', 'Cancel')}
          </button>
          <button type="submit" className="primary-button" disabled={busy || !deckId}>
            {t('Simpan', 'Save')}
          </button>
        </div>
      </form>
    </StudyDialog>
  );
}
