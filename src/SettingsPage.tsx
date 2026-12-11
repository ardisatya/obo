import { useCallback, useEffect, useState } from 'react';
import { BookOpen, Download, Loader2, Search, Sparkles, Upload, X } from 'lucide-react';
import type { DictionaryEntry, DictionaryInfo, DictionaryStats, Preferences, Settings } from './shared';
import { useLanguage } from './language';

type Props = {
  pending: number;
  saveError: string;
  settings: Settings;
  onUpdate: (next: Settings) => void;
  onSave: (patch: Partial<Preferences>) => Promise<void>;
  onClose: () => void;
};

const QUICK_LOOKUPS = ['食べていました', '図書館', '懐かしい', '申し込む', '裁判', '経済'];

function formatMb(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB';
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

export default function SettingsPage({ pending, saveError, settings, onSave, onClose }: Props) {
  const { t, language } = useLanguage();
  const locale = language === 'en' ? 'en-US' : 'id-ID';

  const [dicts, setDicts] = useState<DictionaryInfo[]>([]);
  const [stats, setStats] = useState<DictionaryStats | null>(null);
  const [dictLoading, setDictLoading] = useState(true);
  const [dictBusy, setDictBusy] = useState(false);
  const [dictNotice, setDictNotice] = useState('');
  const [dictError, setDictError] = useState('');

  const [batchLoading, setBatchLoading] = useState(false);
  const [batchNotice, setBatchNotice] = useState('');
  const [batchError, setBatchError] = useState('');

  const [query, setQuery] = useState('食べていました');
  const [lookupResults, setLookupResults] = useState<DictionaryEntry[]>([]);
  const [lookupBusy, setLookupBusy] = useState(false);

  const loadDictionaryState = useCallback(async () => {
    setDictLoading(true);
    try {
      const [list, st] = await Promise.all([
        window.obo.dictionaries(),
        window.obo.dictionaryStats ? window.obo.dictionaryStats() : Promise.resolve(null),
      ]);
      setDicts(list);
      setStats(st);
    } catch {
      // ignore initial load error
    } finally {
      setDictLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDictionaryState();
  }, [loadDictionaryState]);

  const runLookup = useCallback(async (text: string) => {
    const clean = text.trim();
    if (!clean) {
      setLookupResults([]);
      return;
    }
    setLookupBusy(true);
    try {
      let rows = await window.obo.lookup(clean);
      if (rows.length === 0) {
        rows = await window.obo.lookup(clean, 0);
      }
      setLookupResults(rows.slice(0, 6));
    } catch {
      setLookupResults([]);
    } finally {
      setLookupBusy(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runLookup(query);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [query, dicts, runLookup]);

  async function handleToggleDictionary(id: string, enabled: boolean) {
    setDictError('');
    setDictNotice('');
    try {
      await window.obo.toggleDictionary(id, enabled);
      setDicts((prev) => prev.map((d) => (d.id === id ? { ...d, enabled } : d)));
    } catch (err) {
      setDictError(err instanceof Error ? err.message : t('Gagal mengubah status kamus.', 'Failed to toggle dictionary.'));
    }
  }

  async function handleImportYomitan() {
    setDictError('');
    setDictNotice('');
    setDictBusy(true);
    try {
      const res = await window.obo.importDictionary();
      if (!res) return;
      setDictNotice(
        t(
          `Berhasil mengimpor "${res.name}" (${res.count.toLocaleString('id-ID')} entri).`,
          `Imported "${res.name}" (${res.count.toLocaleString('en-US')} entries).`
        )
      );
      await loadDictionaryState();
    } catch (err) {
      setDictError(err instanceof Error ? err.message : t('Gagal mengimpor ZIP kamus.', 'Failed to import dictionary ZIP.'));
    } finally {
      setDictBusy(false);
    }
  }

  async function handleRunBatch() {
    if (!window.obo.runDictionaryBatch) return;
    setBatchError('');
    setBatchNotice('');
    setBatchLoading(true);
    try {
      const res = await window.obo.runDictionaryBatch({ limit: 40, provider: 'auto' });
      setStats(res.stats);
      setBatchNotice(
        t(
          `+${res.added} entri JMdict–ID berhasil diterjemahkan (${res.providerUsed}: ${res.modelUsed}) dan langsung aktif di kamus lokal.`,
          `+${res.added} JMdict–ID entries translated (${res.providerUsed}: ${res.modelUsed}) and indexed immediately.`
        )
      );
      await loadDictionaryState();
    } catch (err) {
      setBatchError(
        err instanceof Error
          ? err.message
          : t('Gagal menjalankan batch terjemahan JMdict–ID.', 'Failed to run JMdict–ID translation batch.')
      );
    } finally {
      setBatchLoading(false);
    }
  }

  const exportUrl = window.obo.exportYomitanUrl ? window.obo.exportYomitanUrl() : '/api/obo/dictionary/export-yomitan';

  return (
    <div className="settings-dialog" role="dialog" aria-modal="true" aria-label={t('Pengaturan', 'Settings')}>
      <header className="settings-top-header">
        <div>
          <h2>{t('Pengaturan', 'Settings')}</h2>
          <p>
            {t(
              'Sesuaikan bahasa antarmuka, tampilan tema, dan kamus lokal Jepang–Indonesia.',
              'Customize interface language, theme, and local Japanese–Indonesian dictionaries.'
            )}
          </p>
        </div>
        <button type="button" className="icon-button" aria-label={t('Tutup pengaturan', 'Close settings')} onClick={onClose}>
          <X size={20} />
        </button>
      </header>

      <div className="settings-scroll">
        {saveError && (
          <p className="learn-error" role="alert">
            {saveError}
          </p>
        )}

        <section className="settings-section">
          <h3>{t('Bahasa Antarmuka & Materi', 'Interface & Study Language')}</h3>
          <div className="setting-row">
            <div className="setting-copy">
              <strong>{t('Bahasa', 'Language')}</strong>
              <p>{t('Mengubah bahasa penjelasan grammar, contoh, dan antarmuka.', 'Changes grammar guides, examples, and UI language.')}</p>
            </div>
            <div className="segmented">
              <button
                type="button"
                className={settings.language === 'id' ? 'active' : undefined}
                disabled={pending > 0}
                onClick={() => void onSave({ language: 'id' })}
              >
                Bahasa Indonesia
              </button>
              <button
                type="button"
                className={settings.language === 'en' ? 'active' : undefined}
                disabled={pending > 0}
                onClick={() => void onSave({ language: 'en' })}
              >
                English
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3>{t('Tampilan', 'Appearance')}</h3>
          <div className="setting-row">
            <div className="setting-copy">
              <strong>{t('Tema', 'Theme')}</strong>
              <p>{t('Pilih tema terang atau gelap sesuai pencahayaan ruang belajarmu.', 'Choose light or dark mode to suit your reading environment.')}</p>
            </div>
            <div className="segmented">
              <button
                type="button"
                className={settings.theme === 'light' ? 'active' : undefined}
                disabled={pending > 0}
                onClick={() => void onSave({ theme: 'light' })}
              >
                {t('Terang', 'Light')}
              </button>
              <button
                type="button"
                className={settings.theme === 'dark' ? 'active' : undefined}
                disabled={pending > 0}
                onClick={() => void onSave({ theme: 'dark' })}
              >
                {t('Gelap', 'Dark')}
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section" aria-label={t('Kamus Lokal', 'Local Dictionaries')}>
          <div className="section-heading">
            <div>
              <h3>{t('Kamus Lokal (Jepang–Indonesia)', 'Local Dictionaries (Japanese–Indonesian)')}</h3>
              <p className="dict-section-subtitle">
                {t(
                  'Berbasis struktur penuh JMdict dengan deinflection kata kerja/sifat, siap offline dan kompatibel dengan format ZIP Yomitan v3.',
                  'Anchored to full JMdict structure with verb/adjective deinflection, offline-ready and Yomitan v3 ZIP compatible.'
                )}
              </p>
            </div>
            <div className="dict-action-group">
              <button
                type="button"
                className="secondary-button"
                disabled={dictBusy}
                onClick={() => void handleImportYomitan()}
              >
                <Upload size={14} />
                {dictBusy ? t('Mengimpor…', 'Importing…') : t('Impor ZIP Yomitan', 'Import Yomitan ZIP')}
              </button>
              {stats?.yomitanZipReady && (
                <a
                  href={exportUrl}
                  download="obo-jmdict-id-yomitan-v3.zip"
                  className="primary-button dict-download-link"
                >
                  <Download size={14} />
                  {t('Unduh ZIP Yomitan v3', 'Download Yomitan v3 ZIP')} ({formatMb(stats.yomitanZipBytes)})
                </a>
              )}
            </div>
          </div>

          {dictNotice && <p className="import-summary">{dictNotice}</p>}
          {dictError && (
            <p className="learn-error" role="alert">
              {dictError}
            </p>
          )}

          {dictLoading ? (
            <p className="indexing">
              <Loader2 size={14} className="spin" /> {t('Memuat daftar kamus lokal…', 'Loading local dictionaries…')}
            </p>
          ) : (
            <div className="dict-list">
              {dicts.map((d) => {
                const roleHint =
                  d.id === 'jmdict-id'
                    ? t('Prioritas utama · definisi Bahasa Indonesia', 'Primary · Indonesian definitions')
                    : d.id === 'jmdict-en'
                      ? t('Cadangan otomatis untuk kata langka yang belum diterjemahkan', 'Automatic fallback for rare untranslated terms')
                      : t('Kamus tambahan Yomitan v3', 'Imported Yomitan v3 dictionary');
                return (
                  <label key={d.id} className="dictionary-toggle">
                    <input
                      type="checkbox"
                      checked={d.enabled}
                      onChange={(e) => void handleToggleDictionary(d.id, e.target.checked)}
                    />
                    <div className="dict-toggle-body">
                      <div className="dict-toggle-title-row">
                        <strong>{d.name}</strong>
                        <span className="dict-count-num">
                          {d.count.toLocaleString(locale)} {t('entri', 'entries')}
                        </span>
                      </div>
                      <small>{roleHint}</small>
                    </div>
                  </label>
                );
              })}
            </div>
          )}

          {stats && (
            <div className="dict-coverage-panel">
              <div className="dict-coverage-header">
                <div className="dict-coverage-title">
                  <BookOpen size={16} />
                  <strong>{t('Cakupan Korpus JMdict–ID', 'JMdict–ID Corpus Coverage')}</strong>
                </div>
                <span className="dict-coverage-meta">
                  {stats.totalJmdictEntries.toLocaleString(locale)} {t('entri dasar JMdict', 'JMdict entries')}
                </span>
              </div>

              <div className="dict-progress-grid">
                <div className="dict-progress-block">
                  <div className="dict-progress-label">
                    <span>{t('Kata Umum (Common)', 'Common Words')}</span>
                    <strong>
                      {stats.commonCoveredEntries.toLocaleString(locale)} / {stats.commonJmdictEntries.toLocaleString(locale)} (
                      {stats.commonCoveragePercent}%)
                    </strong>
                  </div>
                  <div className="dict-progress-track" aria-hidden="true">
                    <div
                      className="dict-progress-fill primary"
                      style={{ width: `${Math.min(100, Math.max(2, stats.commonCoveragePercent))}%` }}
                    />
                  </div>
                </div>

                <div className="dict-progress-block">
                  <div className="dict-progress-label">
                    <span>{t('Total Seluruh JMdict', 'Total Full JMdict')}</span>
                    <strong>
                      {stats.indonesianCoveredEntries.toLocaleString(locale)} / {stats.totalJmdictEntries.toLocaleString(locale)} (
                      {stats.coveragePercent}%)
                    </strong>
                  </div>
                  <div className="dict-progress-track" aria-hidden="true">
                    <div
                      className="dict-progress-fill secondary"
                      style={{ width: `${Math.min(100, Math.max(2, stats.coveragePercent))}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="dict-source-grid">
                <div className="dict-source-cell">
                  <span>WordNet OMW</span>
                  <strong>{(stats.bySource['wordnet-omw'] ?? 0).toLocaleString(locale)}</strong>
                </div>
                <div className="dict-source-cell">
                  <span>Obo Lexicon</span>
                  <strong>{(stats.bySource['obo-lexicon'] ?? 0).toLocaleString(locale)}</strong>
                </div>
                <div className="dict-source-cell">
                  <span>Wiktionary JA</span>
                  <strong>{(stats.bySource['wiktionary-ja'] ?? 0).toLocaleString(locale)}</strong>
                </div>
                <div className="dict-source-cell">
                  <span>Wiktionary ID</span>
                  <strong>{(stats.bySource['wiktionary-id'] ?? 0).toLocaleString(locale)}</strong>
                </div>
                <div className="dict-source-cell">
                  <span>{t('Batch AI', 'AI Batch')}</span>
                  <strong>{(stats.bySource['ai-batch'] ?? 0).toLocaleString(locale)}</strong>
                </div>
              </div>

              <div className="dict-pipeline-row">
                <div className="dict-pipeline-copy">
                  <strong>{t('Pipeline Perluasan JMdict–ID (Resumable)', 'JMdict–ID Expansion Pipeline (Resumable)')}</strong>
                  <p>
                    {t(
                      `Sisa antrean: ${stats.pendingCount.toLocaleString('id-ID')} entri (diprioritaskan kata umum dulu). Setiap batch disimpan ke checkpoint lokal & langsung memperbarui SQLite serta ZIP Yomitan v3.`,
                      `Remaining queue: ${stats.pendingCount.toLocaleString('en-US')} entries (common words first). Each batch saves to a local checkpoint and updates SQLite & Yomitan v3 ZIP.`
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="secondary-button"
                  disabled={batchLoading || stats.pendingCount === 0}
                  onClick={() => void handleRunBatch()}
                >
                  {batchLoading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                  {batchLoading
                    ? t('Menerjemahkan…', 'Translating…')
                    : t('Terjemahkan Batch (+40 kata)', 'Translate Next Batch (+40)')}
                </button>
              </div>

              {batchNotice && <p className="import-summary">{batchNotice}</p>}
              {batchError && (
                <p className="learn-error" role="alert">
                  {batchError}
                </p>
              )}
            </div>
          )}

          <div className="dict-tester-panel">
            <div className="dict-tester-head">
              <strong>{t('Uji Pencarian Kamus Lokal', 'Test Local Dictionary Lookup')}</strong>
              <span>{t('Mendukung bentuk konjugasi (deinflection)', 'Supports conjugated forms (deinflection)')}</span>
            </div>
            <div className="dict-tester-input-wrap">
              <Search size={15} className="dict-tester-icon" />
              <input
                type="search"
                className="dict-tester-input"
                lang="ja"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('Ketik kata Jepang, mis. 食べていました atau 図書館…', 'Type a Japanese word, e.g. 食べていました or 図書館…')}
                aria-label={t('Uji pencarian kata Jepang', 'Test Japanese word lookup')}
              />
            </div>
            <div className="dict-quick-row">
              {QUICK_LOOKUPS.map((word) => (
                <button
                  key={word}
                  type="button"
                  lang="ja"
                  className={`dict-quick-btn ${query === word ? 'active' : ''}`}
                  onClick={() => setQuery(word)}
                >
                  {word}
                </button>
              ))}
            </div>
            <div className="dict-tester-results" aria-live="polite">
              {lookupBusy ? (
                <p className="dict-tester-empty">{t('Mencari…', 'Searching…')}</p>
              ) : lookupResults.length === 0 ? (
                <p className="dict-tester-empty">
                  {t('Tidak ada kecocokan untuk kata tersebut pada kamus yang aktif.', 'No match found in currently enabled dictionaries.')}
                </p>
              ) : (
                lookupResults.map((entry, idx) => (
                  <div key={`${entry.dictionary}-${entry.term}-${entry.reading}-${idx}`} className="dict-tester-item">
                    <div className="dict-tester-item-head">
                      <div>
                        <strong lang="ja">{entry.term}</strong>
                        {entry.reading && entry.reading !== entry.term && (
                          <span lang="ja" className="dict-tester-reading">
                            {entry.reading}
                          </span>
                        )}
                      </div>
                      <span className="dict-tester-source">{entry.dictionary}</span>
                    </div>
                    <p className="dict-tester-gloss">{entry.gloss.slice(0, 5).join('; ')}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="settings-section attribution">
          <h3>{t('Atribusi & Lisensi Kamus', 'Dictionary Attribution & License')}</h3>
          <p className="version">{settings.dictionaryVersion}</p>
          <p>
            {t(
              'Struktur entri, kanji, kana, dan kelas kata menggunakan JMdict © EDRDG (jmdict-simplified) di bawah lisensi CC BY-SA 4.0. Definisi Bahasa Indonesia memadukan Wiktionary/Kaikki (CC BY-SA 4.0), Japanese WordNet (NICT) × Wordnet Bahasa Indonesia (NTU/OMW, MIT), leksikon Obo, serta perluasan batch terjemahan.',
              'Entry structure, kanji, kana, and part-of-speech tags use JMdict © EDRDG (jmdict-simplified) under CC BY-SA 4.0. Indonesian glosses combine Wiktionary/Kaikki (CC BY-SA 4.0), Japanese WordNet (NICT) × Wordnet Bahasa Indonesia (NTU/OMW, MIT), Obo lexicon, and resumable translation batches.'
            )}
          </p>
        </section>
      </div>
    </div>
  );
}
