import { useState } from 'react';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';
import type { SpeakingScenario } from './speaking-shared';
import { useLanguage } from './language';

type Props = {
  scenario: SpeakingScenario;
  showKana: boolean;
  ttsEnabled: boolean;
  playingId: string | null;
  onPlayAudio: (id: string, text: string, style?: string) => void;
  onBack: () => void;
  onStartRoleplay: () => void;
};

export default function SpeakingWarmup({
  scenario,
  showKana,
  ttsEnabled,
  playingId,
  onPlayAudio,
  onBack,
  onStartRoleplay,
}: Props) {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const cards = scenario.warmupCards;
  const card = cards[index];
  if (!card) {
    return null;
  }

  const promptText = language === 'en' ? card.promptEn : card.prompt;
  const noteText = language === 'en' ? card.noteEn : card.note;
  const playKey = `warmup-${card.id}`;

  return (
    <section className="speaking-card" aria-label={t('Pemanasan Respon Cepat', 'Quick Response Warmup')}>
      <div className="speaking-session-bar">
        <div>
          <button type="button" className="text-button" onClick={onBack}>
            <ArrowLeft size={16} /> {t('Kembali ke katalog', 'Back to catalog')}
          </button>
          <h2 style={{ marginTop: 8 }}>
            {t('Pemanasan Respon Cepat', 'Quick Response Warmup')} ({index + 1}/{cards.length})
          </h2>
          <p className="speaking-subtitle" style={{ marginTop: 4 }}>
            {t(
              'Ucapkan kalimat bahasa Jepangnya dengan suara keras dalam 3–5 detik sebelum membuka contoh natural (100% offline).',
              'Say the Japanese sentence out loud in 3–5 seconds before revealing the natural example (100% offline).'
            )}
          </p>
        </div>
        <button type="button" className="secondary-button" onClick={onStartRoleplay}>
          {t('Langsung ke Roleplay', 'Skip to Roleplay')} <ArrowRight size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: 'var(--space-5)' }}>
        <div className="speaking-warmup-prompt">
          <span className="speaking-box-label">{t('Situasi / Prompt', 'Prompt')}</span>
          <p>{promptText}</p>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--muted)' }}>
            {t('Pola target:', 'Target pattern:')} <strong lang="ja">{card.patternHint}</strong>
          </div>
        </div>

        {!revealed ? (
          <div className="speaking-actions-row">
            <button
              type="button"
              className="primary-button"
              onClick={() => setRevealed(true)}
            >
              {t('Sudah kuucapkan — Lihat contoh natural', 'I said it — Reveal natural example')}
            </button>
          </div>
        ) : (
          <div className="speaking-box mint">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <span className="speaking-box-label">{t('Contoh Natural', 'Natural Example')}</span>
                <p className="speaking-jp" lang="ja">{showKana ? card.answerKana : card.answerJa}</p>
                {!showKana && <p className="speaking-kana" lang="ja">{card.answerKana}</p>}
              </div>
              {ttsEnabled && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => onPlayAudio(playKey, card.answerJa, scenario.partnerVoiceStyle)}
                >
                  <Volume2 size={16} /> {playingId === playKey ? t('Memutar…', 'Playing…') : t('Dengar', 'Listen')}
                </button>
              )}
            </div>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>{noteText}</p>
            <div className="speaking-actions-row">
              {index + 1 < cards.length ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setIndex((n) => n + 1);
                    setRevealed(false);
                  }}
                >
                  {t('Kartu berikutnya', 'Next card')} <ArrowRight size={16} />
                </button>
              ) : (
                <button type="button" className="primary-button" onClick={onStartRoleplay}>
                  {t('Siap! Mulai Roleplay', 'Ready! Start Roleplay')} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
