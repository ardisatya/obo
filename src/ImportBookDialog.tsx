import { useState } from 'react';
import type { ImportPreview, ImportResult } from './shared';
import StudyDialog from './StudyDialog';
import { useLanguage } from './language';

type Props = {
  preview: Extract<ImportPreview, { duplicate: false }>;
  returnFocus: HTMLElement | null;
  onClose: () => void;
  onImported: (result: ImportResult) => void;
};

export default function ImportBookDialog({ preview, returnFocus, onClose, onImported }: Props) {
  const { t } = useLanguage();
  const [name, setName] = useState(preview.suggestedName);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function cancel() {
    setBusy(true);
    try {
      await window.obo.cancelImport(preview.token);
    } catch {
      // ignore
    } finally {
      setBusy(false);
      onClose();
      returnFocus?.focus();
    }
  }

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError('');
    try {
      const result = await window.obo.confirmImport(preview.token, name.trim());
      onImported(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <StudyDialog title={t('Impor EPUB', 'Import EPUB')} busy={busy} onClose={() => void cancel()}>
      <form className="obo-form" onSubmit={(e) => void confirm(e)}>
        <p className="intro">
          {preview.filename} {preview.author ? `· ${preview.author}` : ''}
        </p>
        <label>
          <span>{t('Judul di Perpustakaan', 'Library Title')}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        {error && <p className="learn-error" role="alert">{error}</p>}
        <div className="popup-actions">
          <button type="button" className="secondary-button" disabled={busy} onClick={() => void cancel()}>
            {t('Batal', 'Cancel')}
          </button>
          <button type="submit" className="primary-button" disabled={busy || !name.trim()}>
            {t('Tambahkan', 'Add Book')}
          </button>
        </div>
      </form>
    </StudyDialog>
  );
}
