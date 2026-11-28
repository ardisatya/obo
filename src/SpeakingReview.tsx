import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BookmarkPlus, Check, Mic, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { SpeakingReviewItem, SpeakingSessionDetail } from './speaking-shared';
import { useLanguage } from './language';

type Props = {
  session: SpeakingSessionDetail;
  ttsEnabled: boolean;
  playingId: string | null;
  onPlayAudio: (id: string, text: string, style?: string) => void;
  onBack: () => void;
  onRepeat: () => Promise<void>;
  onSavePhrase: (item: NonNullable<SpeakingReviewItem['saveSuggestion']>) => Promise<void>;
};

export default function SpeakingReview({
  session,
  ttsEnabled,
  playingId,
  onPlayAudio,
  onBack,
  onRepeat,
  onSavePhrase,
}: Props) {
  const { t } = useLanguage();
  const [savedTerms, setSavedTerms] = useState<Set<string>>(new Set());
  const [savingTerm, setSavingTerm] = useState<string | null>(null);
  const [recordingIdx, setRecordingIdx] = useState<number | null>(null);
  const [localRecordings, setLocalRecordings] = useState<Record<number, string>>({});
  const [shadowError, setShadowError] = useState('');
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const localAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      try {
        recorderRef.current?.stop();
      } catch {}
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      Object.values(localRecordings).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [localRecordings]);

  const review = session.review;
  if (!review) return null;

  const isIndependent = review.canDo.achieved && session.hintsUsed === 0 && session.translationsPeeked === 0;

  async function handleSave(suggestion: NonNullable<SpeakingReviewItem['saveSuggestion']>) {
    if (savedTerms.has(suggestion.term) || savingTerm) return;
    setSavingTerm(suggestion.term);
    try {
      await onSavePhrase(suggestion);
      setSavedTerms((prev) => new Set(prev).add(suggestion.term));
    } finally {
      setSavingTerm(null);
    }
  }

  async function toggleSelfShadow(idx: number) {
    setShadowError('');
    if (recordingIdx === idx) {
      recorderRef.current?.stop();
      setRecordingIdx(null);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        if (!blob.size) return;
        const url = URL.createObjectURL(blob);
        setLocalRecordings((prev) => {
          if (prev[idx]) URL.revokeObjectURL(prev[idx]);
          return { ...prev, [idx]: url };
        });
      };
      recorder.start();
      setRecordingIdx(idx);
    } catch {
      setShadowError(
        t(
          'Mikrofon tidak tersedia untuk rekaman Self-Shadowing lokal.',
          'Microphone unavailable for local Self-Shadowing recording.'
        )
      );
    }
  }

  function playLocalShadow(idx: number) {
    const url = localRecordings[idx];
    if (!url) return;
    if (!localAudioRef.current) localAudioRef.current = new Audio();
    localAudioRef.current.src = url;
    void localAudioRef.current.play();
  }

  return (
    <section className="speaking-card" aria-label={t('Ulasan Percakapan', 'Conversation Review')}>
      <div className="speaking-session-bar">
        <div>
          <button type="button" className="text-button" onClick={onBack}>
            <ArrowLeft size={16} /> {t('Kembali ke katalog', 'Back to catalog')}
          </button>
          <h2 style={{ marginTop: 8 }}>
            {t('Ulasan Sesi', 'Session Review')} — {session.title}
          </h2>
          <p className="speaking-subtitle" style={{ marginTop: 4 }}>{review.canDo.summary}</p>
        </div>

        <button type="button" className="primary-button" onClick={() => void onRepeat()}>
          <RotateCcw size={16} /> {t(`Ulangi Skenario (Putaran ${session.round + 1})`, `Repeat Scenario (Round ${session.round + 1})`)}
        </button>
      </div>

      {/* 4 Objective Signals — no fake numeric score */}
      <div className="speaking-signal-grid" style={{ marginTop: 'var(--space-5)' }}>
        <div className={`speaking-signal ${review.canDo.achieved ? 'mint' : 'sand'}`}>
          <span>{t('Tujuan Can-Do', 'Can-Do Goal')}</span>
          <strong>
            {review.canDo.achieved ? t('Tercapai', 'Achieved') : t('Sebagian tercapai', 'Partially achieved')} (
            {review.canDo.achievedCount}/{review.canDo.totalMissions})
          </strong>
        </div>
        <div className={`speaking-signal ${isIndependent ? 'mint' : ''}`}>
          <span>{t('Kemandirian', 'Independence')}</span>
          <strong>
            {isIndependent
              ? t('Mandiri penuh (0 bantuan)', 'Fully independent (0 aids)')
              : t(`${session.hintsUsed} petunjuk · ${session.translationsPeeked} arti`, `${session.hintsUsed} hints · ${session.translationsPeeked} peeks`)}
          </strong>
        </div>
        <div className={`speaking-signal ${review.canDo.registerConsistent ? 'sky' : 'sand'}`}>
          <span>{t('Gaya Bahasa (Register)', 'Speech Register')}</span>
          <strong>{review.canDo.registerConsistent ? t('Konsisten', 'Consistent') : t('Perlu diselaraskan', 'Needs alignment')}</strong>
        </div>
        <div className="speaking-signal">
          <span>{t('Target Kata Hafalan', 'Hafalan Targets')}</span>
          <strong>
            {session.context.hafalanTargets.length
              ? `${session.context.usedHafalanTerms.length}/${session.context.hafalanTargets.length} ${t('terpakai', 'used')}`
              : t('Tidak dipilih', 'None selected')}
          </strong>
        </div>
      </div>

      {review.canDo.registerNote && (
        <div className="speaking-box sky" style={{ marginTop: 'var(--space-4)' }}>
          <span className="speaking-box-label">{t('Catatan Gaya Bahasa', 'Register Note')}</span>
          <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>{review.canDo.registerNote}</p>
        </div>
      )}

      {shadowError && (
        <div className="speaking-error-banner" style={{ marginTop: 'var(--space-4)' }} role="alert">
          <span>{shadowError}</span>
        </div>
      )}

      {/* Detailed Coaching Items + Self-Shadowing + Save to Hafalan */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: 'var(--space-5)' }}>
        <h3>{t('Catatan Bahasa, Naturalness & Self-Shadowing', 'Language Notes, Naturalness & Self-Shadowing')}</h3>
        {review.items.map((item, idx) => {
          const badgeClass = item.kind === 'correction' ? 'danger' : item.kind === 'naturalness' ? 'sand' : 'mint';
          const badgeLabel =
            item.kind === 'correction'
              ? t('Keliru / Kurang Pas → Perbaikan', 'Correction')
              : item.kind === 'naturalness'
                ? t('Upgrade Naturalness', 'Naturalness Upgrade')
                : t('Sudah Natural', 'Natural');
          const suggestion = item.saveSuggestion;
          const isSaved = suggestion ? savedTerms.has(suggestion.term) : false;
          const playId = `review-item-${idx}`;

          return (
            <article key={idx} className="speaking-review-item">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className={`speaking-badge ${badgeClass}`}>{badgeLabel}</span>
                {suggestion && (
                  <button
                    type="button"
                    className={`speaking-chip ${isSaved ? 'active' : ''}`}
                    disabled={isSaved || savingTerm === suggestion.term}
                    onClick={() => void handleSave(suggestion)}
                  >
                    {isSaved ? <Check size={14} /> : <BookmarkPlus size={14} />}
                    {isSaved
                      ? t(`Tersimpan: ${suggestion.term}`, `Saved: ${suggestion.term}`)
                      : t(`Simpan “${suggestion.term}” ke Hafalan`, `Save “${suggestion.term}” to Study`)}
                  </button>
                )}
              </div>

              {item.original !== item.improved ? (
                <div className="speaking-review-compare">
                  <div className="speaking-compare-box">
                    <span className="speaking-box-label">{t('Yang kamu ucapkan', 'What you said')}</span>
                    <p className="speaking-jp" lang="ja" style={{ fontSize: 17 }}>{item.original}</p>
                  </div>
                  <div className="speaking-compare-box improved">
                    <span className="speaking-box-label">{t('Versi lebih tepat / natural', 'Improved / natural version')}</span>
                    <p className="speaking-jp" lang="ja" style={{ fontSize: 17 }}>{item.improved}</p>
                    {item.improvedReading && <p className="speaking-kana" lang="ja">{item.improvedReading}</p>}
                  </div>
                </div>
              ) : (
                <div className="speaking-compare-box improved">
                  <p className="speaking-jp" lang="ja" style={{ fontSize: 17 }}>{item.improved}</p>
                  {item.improvedReading && <p className="speaking-kana" lang="ja">{item.improvedReading}</p>}
                </div>
              )}

              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, color: 'var(--muted)' }}>{item.explanation}</p>

              {/* Self-Shadowing A/B Controls */}
              <div className="speaking-actions-row" style={{ paddingTop: 0 }}>
                {ttsEnabled && (
                  <button
                    type="button"
                    className="speaking-chip"
                    onClick={() => onPlayAudio(playId, item.improved, session.context.partnerVoiceStyle)}
                  >
                    <Volume2 size={14} /> {playingId === playId ? t('Memutar…', 'Playing…') : t('Dengar contoh', 'Listen')}
                  </button>
                )}
                <button
                  type="button"
                  className={`speaking-chip ${recordingIdx === idx ? 'danger' : ''}`}
                  onClick={() => void toggleSelfShadow(idx)}
                >
                  {recordingIdx === idx ? <Square size={13} /> : <Mic size={14} />}
                  {recordingIdx === idx ? t('Stop rekaman', 'Stop recording') : t('Rekam tiruan (lokal)', 'Record imitation (local)')}
                </button>
                {localRecordings[idx] && (
                  <button type="button" className="speaking-chip active" onClick={() => playLocalShadow(idx)}>
                    <Play size={13} /> {t('Putar suaraku', 'Play my voice')}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {review.recurringNotes.length > 0 && (
        <div className="speaking-box sand" style={{ marginTop: 'var(--space-5)' }}>
          <span className="speaking-box-label">{t('Pengingat untuk Sesi Berikutnya', 'Reminder for Next Time')}</span>
          <ul className="speaking-mission-list">
            {review.recurringNotes.map((note, idx) => (
              <li key={idx}>• {note}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="speaking-box sky" style={{ marginTop: 'var(--space-5)', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <strong>{t('Ulangi skenario yang sama sekali lagi', 'Repeat the same scenario once more')}</strong>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)', marginTop: 4, lineHeight: 1.6 }}>
            {t(
              'Mengulang skenario setelah membaca perbaikan (Task Repetition) membantu frasa baru keluar lebih refleks.',
              'Repeating the same scenario after reviewing corrections (Task Repetition) locks new phrasing into active recall.'
            )}
          </p>
        </div>
        <button type="button" className="primary-button" onClick={() => void onRepeat()}>
          <RotateCcw size={16} /> {t(`Mulai Putaran ${session.round + 1}`, `Start Round ${session.round + 1}`)}
        </button>
      </div>
    </section>
  );
}
