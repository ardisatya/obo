import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, BookOpen, Check, Database, FileText, Folder, Info, LoaderCircle, Monitor, Moon, Sparkles, Sun, Type, Upload } from 'lucide-react';
import type { DictionaryInfo, Preferences, Settings } from './shared';
import './settings.css';
import { version } from '../package.json';
import { useLanguage } from './language';
import { useSlidingIndicator } from './motion';

const message = (error: unknown) => String(error instanceof Error ? error.message : error).replace(/^Error invoking remote method '[^']+': Error: /, '');
type Props = {
  settings: Settings;
  pending: number;
  saveError: string;
  onSave: (patch: Partial<Preferences>) => Promise<void>;
  onUpdate: (settings: Settings) => void;
  onClose: () => void;
};

function Group({ title, description, icon, children }: { title: string; description?: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="calm-group">
      <div className="calm-group-label">
        {icon}
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </div>
      <div className="calm-group-content">{children}</div>
    </section>
  );
}

export default function SettingsPage({ settings, pending, saveError, onSave, onUpdate, onClose }: Props) {
  const { t, locale } = useLanguage();
  const [dictionaries, setDictionaries] = useState<DictionaryInfo[] | null>(null);
  const [dictError, setDictError] = useState('');
  const [summary, setSummary] = useState('');
  const [operationError, setOperationError] = useState('');
  const [dictBusy, setDictBusy] = useState(false);
  const [envBusy, setEnvBusy] = useState(false);
  const alive = useRef(true);
  const back = useRef<HTMLButtonElement>(null);
  const operationLock = useRef(false);
  const themeGroup = useRef<HTMLDivElement>(null);
  const themePill = useRef<HTMLSpanElement>(null);
  const langGroup = useRef<HTMLDivElement>(null);
  const langPill = useRef<HTMLSpanElement>(null);

  useSlidingIndicator(themeGroup, themePill, settings.theme);
  useSlidingIndicator(langGroup, langPill, settings.language);

  useEffect(() => {
    alive.current = true;
    const previous = document.activeElement as HTMLElement | null;
    back.current?.focus();
    void loadDictionaries();
    return () => {
      alive.current = false;
      previous?.focus();
    };
  }, []);

  async function loadDictionaries() {
    setDictError('');
    try {
      const result = await window.obo.dictionaries();
      if (alive.current) setDictionaries(result);
    } catch (error) {
      if (alive.current) setDictError(message(error));
    }
  }

  function save(patch: Partial<Preferences>) {
    return onSave(patch).catch(() => {});
  }

  async function chooseEnv() {
    if (operationLock.current) return;
    operationLock.current = true;
    setEnvBusy(true);
    setOperationError('');
    try {
      const result = await window.obo.chooseEnv();
      if (result && alive.current) onUpdate(result);
    } catch (error) {
      if (alive.current) setOperationError(message(error));
    } finally {
      operationLock.current = false;
      if (alive.current) setEnvBusy(false);
    }
  }

  async function dictionaryOperation(operation: () => Promise<void>) {
    if (operationLock.current) return;
    operationLock.current = true;
    setDictBusy(true);
    setOperationError('');
    setSummary('');
    try {
      await operation();
    } catch (error) {
      if (alive.current) setOperationError(message(error));
    } finally {
      operationLock.current = false;
      if (alive.current) setDictBusy(false);
    }
  }

  function toggleDictionary(dictionary: DictionaryInfo, enabled: boolean) {
    if (operationLock.current) return;
    setDictionaries(current => current?.map(item => (item.id === dictionary.id ? { ...item, enabled } : item)) ?? null);
    void dictionaryOperation(async () => {
      try {
        await window.obo.toggleDictionary(dictionary.id, enabled);
      } catch (error) {
        await loadDictionaries();
        throw error;
      }
      await loadDictionaries();
    });
  }

  const error = saveError || operationError || dictError;

  return (
    <section className="calm-settings" role="region" aria-labelledby="calm-title" tabIndex={0}>
      <header className="calm-header">
        <button ref={back} className="text-button calm-back" aria-label={t('Tutup pengaturan', 'Close settings')} onClick={onClose}>
          <ArrowLeft size={17} />
          {t('Kembali', 'Back')}
        </button>
        <h1 id="calm-title">{t('Pengaturan', 'Settings')}</h1>
      </header>

      <div className="calm-scroll">
        <Group title={t('Umum', 'General')} icon={<Monitor size={21} />}>
          <div className="calm-general-grid">
            <div className="calm-control-block">
              <span className="calm-caption">{t('Tema', 'Theme')}</span>
              <div ref={themeGroup} className="segmented calm-theme" role="group" aria-label={t('Tema aplikasi', 'App theme')}>
                <span ref={themePill} className="sliding-pill" aria-hidden="true" />
                <button type="button" aria-pressed={settings.theme === 'light'} className={settings.theme === 'light' ? 'active' : ''} onClick={() => void save({ theme: 'light' })}>
                  <Sun size={17} />
                  {t('Terang', 'Light')}
                </button>
                <button type="button" aria-pressed={settings.theme === 'dark'} className={settings.theme === 'dark' ? 'active' : ''} onClick={() => void save({ theme: 'dark' })}>
                  <Moon size={17} />
                  {t('Gelap', 'Dark')}
                </button>
              </div>
            </div>
            <div className="calm-control-block">
              <span className="calm-caption">{t('Bahasa aplikasi', 'App language')}</span>
              <div ref={langGroup} className="segmented calm-theme" role="group" aria-label={t('Bahasa aplikasi', 'App language')}>
                <span ref={langPill} className="sliding-pill" aria-hidden="true" />
                <button type="button" lang="id" aria-pressed={settings.language === 'id'} className={settings.language === 'id' ? 'active' : ''} disabled={pending > 0} onClick={() => void save({ language: 'id' })}>
                  Bahasa Indonesia
                </button>
                <button type="button" lang="en" aria-pressed={settings.language === 'en'} className={settings.language === 'en' ? 'active' : ''} disabled={pending > 0} onClick={() => void save({ language: 'en' })}>
                  English
                </button>
              </div>
            </div>
          </div>
          {saveError && (
            <p className="calm-error" role="alert">
              {t('Perubahan belum tersimpan.', 'Changes could not be saved.')} {saveError} {t('Coba ubah pengaturan lagi.', 'Try changing the setting again.')}
            </p>
          )}
        </Group>

        <Group title={t('Pembaca Buku', 'Book Reader')} description={t('Tipografi untuk buku EPUB.', 'Typography for EPUB books.')} icon={<Type size={21} />}>
          <div className="calm-sliders">
            <label>
              <span>{t('Ukuran teks', 'Text size')}</span>
              <input aria-label={t('Ukuran teks', 'Text size')} type="range" min="16" max="36" value={settings.fontSize} onChange={e => void save({ fontSize: +e.target.value })} />
              <output>{settings.fontSize}px</output>
            </label>
            <label>
              <span>{t('Tinggi baris', 'Line height')}</span>
              <input aria-label={t('Tinggi baris', 'Line height')} type="range" min="1.4" max="2.8" step="0.1" value={settings.lineHeight} onChange={e => void save({ lineHeight: +e.target.value })} />
              <output>{settings.lineHeight.toFixed(1)}</output>
            </label>
            <label>
              <span>{t('Lebar bacaan', 'Reading width')}</span>
              <input aria-label={t('Lebar bacaan', 'Reading width')} type="range" min="24" max="44" value={settings.width} onChange={e => void save({ width: +e.target.value })} />
              <output>{settings.width}em</output>
            </label>
          </div>
        </Group>

        <Group title={t('Penjelasan AI', 'AI explanations')} icon={<Sparkles size={21} />}>
          <div className="calm-ai">
            <div className="calm-ai-summary">
              <strong>OpenRouter</strong>
              <span className={`calm-key-status ${settings.configured ? 'configured' : ''}`}>
                <span className={`status-dot ${settings.configured ? '' : 'unconfigured'}`} />
                {settings.configured ? t('Kunci tersedia', 'Key available') : t('Kunci belum tersedia', 'Key unavailable')}
              </span>
            </div>
            <button type="button" className="primary-button" disabled={envBusy || dictBusy} onClick={() => void chooseEnv()}>
              {envBusy ? <LoaderCircle size={17} className="spin" /> : <FileText size={17} />} {t('Pilih file .env', 'Select .env file')}
            </button>
          </div>
          {settings.envPath && <p className="calm-env-path">{settings.envPath}</p>}
        </Group>

        <Group title={t('Kamus offline', 'Offline dictionary')} icon={<BookOpen size={21} />}>
          <div className="calm-dictionaries">
            <div className="calm-dictionary-list">
              {dictError ? (
                <div>
                  <p className="calm-error" role="alert">{dictError}</p>
                  <button type="button" className="text-button" onClick={() => void loadDictionaries()}>{t('Coba lagi', 'Try again')}</button>
                </div>
              ) : dictionaries === null ? (
                <p className="calm-help" role="status">
                  <LoaderCircle size={16} className="spin" />
                  {t('Menyiapkan indeks kamus…', 'Preparing dictionary index…')}
                </p>
              ) : !dictionaries.length ? (
                <p className="calm-help">{t('Belum ada kamus. Impor ZIP Yomitan untuk mulai mencari kosakata.', 'Import a Yomitan ZIP to start looking up words.')}</p>
              ) : (
                dictionaries.map(dictionary => (
                  <label className="calm-dictionary" key={dictionary.id}>
                    <input type="checkbox" aria-label={dictionary.name} disabled={dictBusy || envBusy} checked={dictionary.enabled} onChange={event => toggleDictionary(dictionary, event.target.checked)} />
                    <span>
                      <strong>{dictionary.name}</strong>
                      {dictionary.builtin && <span className="calm-badge">{t('Bawaan', 'Built in')}</span>}
                      <small>
                        {dictionary.count.toLocaleString(locale)} {t('entri', 'entries')} · {dictionary.enabled ? t('Aktif', 'Enabled') : t('Nonaktif', 'Disabled')}
                      </small>
                    </span>
                  </label>
                ))
              )}
            </div>
            <button
              type="button"
              className="secondary-button"
              disabled={dictBusy || envBusy}
              onClick={() =>
                void dictionaryOperation(async () => {
                  const result = await window.obo.importDictionary();
                  if (result) {
                    await loadDictionaries();
                    if (alive.current) setSummary(`${result.name}: ${result.count.toLocaleString(locale)} ${t('entri', 'entries')}. ${result.warnings.join(' ')}`);
                  }
                })
              }
            >
              {dictBusy ? <LoaderCircle size={17} className="spin" /> : <Upload size={17} />} {t('Impor ZIP Yomitan', 'Import Yomitan ZIP')}
            </button>
          </div>
          {summary && <p className="calm-import-summary" role="status">{summary}</p>}
        </Group>

        <Group title={t('Penyimpanan & atribusi', 'Storage and attribution')} icon={<Database size={21} />}>
          <div className="calm-storage">
            <div>
              <span className="calm-caption">{t('Folder data lokal', 'Local data folder')}</span>
              <div className="calm-data-location">
                <Folder size={17} />
                <span className="calm-data-path">{settings.dataPath}</span>
              </div>
            </div>
            <div className="calm-attribution">
              <span className="calm-caption">{t('Atribusi', 'Attribution')}</span>
              <p>JMdict / EDRDG · CC BY-SA 4.0</p>
              <details>
                <summary>{t('Lisensi & sumber', 'Licenses and sources')}</summary>
                <p>
                  {t(
                    'Data JSON oleh scriptin/jmdict-simplified. Urutan goresan KanjiVG oleh Ulrich Apel dan kontributor: CC BY-SA 3.0. Plus Jakarta Sans dan Noto Serif JP: SIL Open Font License 1.1. Versi sumber dan lisensi lengkap tersedia di folder resources aplikasi.',
                    'JSON data by scriptin/jmdict-simplified. KanjiVG stroke order by Ulrich Apel and contributors under CC BY-SA 3.0. Plus Jakarta Sans and Noto Serif JP use SIL Open Font License 1.1. Source versions and full licenses are in the app’s resources folder.',
                  )}
                </p>
              </details>
            </div>
          </div>
        </Group>

        {operationError && (
          <p className="calm-error calm-operation-error" role="alert">
            {operationError} {t('Silakan coba lagi.', 'Try again.')}
          </p>
        )}
      </div>

      <footer className="calm-footer">
        <span>
          <Info size={16} />
          Obo {version}
        </span>
        <span className={error ? 'calm-error' : 'calm-save-status'} role="status">
          {pending || envBusy || dictBusy ? (
            <>
              <LoaderCircle size={16} className="spin" />
              {t('Menyimpan…', 'Saving…')}
            </>
          ) : error ? (
            <>
              <Info size={16} />
              {t('Periksa pesan pengaturan', 'Check settings messages')}
            </>
          ) : (
            <>
              <Check size={16} />
              {t('Perubahan tersimpan otomatis', 'Changes save automatically')}
            </>
          )}
        </span>
      </footer>
    </section>
  );
}
