import { X } from 'lucide-react';
import type { Preferences, Settings } from './shared';
import { useLanguage } from './language';

type Props = {
  pending: number;
  saveError: string;
  settings: Settings;
  onUpdate: (next: Settings) => void;
  onSave: (patch: Partial<Preferences>) => Promise<void>;
  onClose: () => void;
};

export default function SettingsPage({ pending, saveError, settings, onSave, onClose }: Props) {
  const { t } = useLanguage();

  return (
    <div className="settings-dialog" role="dialog" aria-modal="true" aria-label={t('Pengaturan', 'Settings')}>
      <div className="settings-scroll">
        <header className="library-header">
          <div>
            <h1>{t('Pengaturan', 'Settings')}</h1>
            <p className="intro">
              {t('Sesuaikan bahasa antarmuka, tampilan tema, dan kenyamanan membaca.', 'Customize interface language, theme, and reading comfort.')}
            </p>
          </div>
          <button type="button" className="icon-button" aria-label={t('Tutup pengaturan', 'Close settings')} onClick={onClose}>
            <X size={20} />
          </button>
        </header>

        {saveError && (
          <p className="learn-error" role="alert">
            {saveError}
          </p>
        )}

        <section className="settings-section">
          <h2>{t('Bahasa Antarmuka & Materi', 'Interface & Study Language')}</h2>
          <div className="setting-row">
            <div className="setting-info">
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
          <h2>{t('Tampilan', 'Appearance')}</h2>
          <div className="setting-row">
            <div className="setting-info">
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

        <section className="settings-section">
          <h2>{t('Informasi Lokal', 'Local Info')}</h2>
          <div className="setting-row">
            <div className="setting-info">
              <strong>{t('Kamus', 'Dictionary')}</strong>
              <p>{settings.dictionaryVersion}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
