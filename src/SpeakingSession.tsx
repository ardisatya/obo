import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Eye,
  Headphones,
  Lightbulb,
  LoaderCircle,
  Mic,
  Send,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { SpeakingApi, SpeakingSessionDetail, SttProvider } from './speaking-shared';
import { useLanguage } from './language';

type Props = {
  transcribe: SpeakingApi['stt'];
  session: SpeakingSessionDetail;
  defaultKana: boolean;
  ttsEnabled: boolean;
  sttProvider: SttProvider;
  aiConfigured: boolean;
  busy: boolean;
  reviewBusy: boolean;
  error: string;
  playingId: string | null;
  onPlayAudio: (id: string, text: string, style?: string) => void;
  onBack: () => void;
  onSend: (text: string, mode: 'voice' | 'text') => Promise<void>;
  onCancel: () => void;
  onPeek: (kind: 'hint' | 'translation' | 'text') => Promise<void>;
  onToggleAudioFirst: (enabled: boolean) => Promise<void>;
  onFinishReview: () => Promise<void>;
  onOpenSettings: () => void;
};

export default function SpeakingSession({
  transcribe,
  session,
  defaultKana,
  ttsEnabled,
  sttProvider,
  aiConfigured,
  busy,
  reviewBusy,
  error,
  playingId,
  onPlayAudio,
  onBack,
  onSend,
  onCancel,
  onPeek,
  onToggleAudioFirst,
  onFinishReview,
  onOpenSettings,
}: Props) {
  const { language, t } = useLanguage();
  const [draft, setDraft] = useState('');
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('text');
  const [showKana, setShowKana] = useState(defaultKana);
  const [hintOpen, setHintOpen] = useState(false);
  const [revealedTurns, setRevealedTurns] = useState<Set<string>>(new Set());
  const [translatedTurns, setTranslatedTurns] = useState<Set<string>>(new Set());
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [micError, setMicError] = useState('');
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      try {
        recorderRef.current?.stop();
      } catch {}
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
    };
  }, []);

  const userTurnCount = session.turns.filter((turn) => turn.sender === 'user').length;
  const completedMissions = new Set(session.context.completedMissionIds);
  const usedTargets = new Set(session.context.usedHafalanTerms);

  async function toggleHint() {
    if (!hintOpen) {
      setHintOpen(true);
      await onPeek('hint');
    } else {
      setHintOpen(false);
    }
  }

  async function revealTurnText(turnId: string) {
    if (revealedTurns.has(turnId)) return;
    setRevealedTurns((prev) => new Set(prev).add(turnId));
    await onPeek('text');
  }

  async function toggleTranslation(turnId: string) {
    if (translatedTurns.has(turnId)) {
      setTranslatedTurns((prev) => {
        const next = new Set(prev);
        next.delete(turnId);
        return next;
      });
    } else {
      setTranslatedTurns((prev) => new Set(prev).add(turnId));
      await onPeek('translation');
    }
  }

  async function handleSubmit() {
    const clean = draft.trim();
    if (!clean || busy || reviewBusy) return;
    setDraft('');
    setHintOpen(false);
    await onSend(clean, inputMode);
    setInputMode('text');
  }

  async function toggleRecord() {
    setMicError('');
    if (recording) {
      recorderRef.current?.stop();
      setRecording(false);
      return;
    }
    if (sttProvider === 'off') {
      setMicError(
        t(
          'Pengenalan suara (STT) belum aktif. Aktifkan di Pengaturan → Suara & Percakapan, atau ketik balasanmu.',
          'Speech-to-text is off. Enable it in Settings → Voice & Speaking, or type your reply.'
        )
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      recorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (!blob.size) return;
        setTranscribing(true);
        try {
          const buf = new Uint8Array(await blob.arrayBuffer());
          const res = await transcribe({ requestId: crypto.randomUUID(), audio: buf, mimeType });
          setDraft((prev) => (prev.trim() ? `${prev.trim()} ${res.text}` : res.text));
          setInputMode('voice');
        } catch (err) {
          setMicError(String(err instanceof Error ? err.message : err).replace(/^Error invoking remote method '[^']+': Error: /, ''));
        } finally {
          setTranscribing(false);
        }
      };
      recorder.start();
      setRecording(true);
    } catch {
      setMicError(
        t(
          'Mikrofon tidak dapat diakses. Periksa izin mikrofon Windows atau ketik balasanmu.',
          'Could not access microphone. Check Windows mic permissions or type your reply.'
        )
      );
    }
  }

  const registerLabel =
    session.register === 'casual'
      ? t('Kasual (Tameguchi)', 'Casual (Tameguchi)')
      : session.register === 'keigo'
        ? t('Formal / Keigo', 'Formal / Keigo')
        : t('Sopan (です/ます)', 'Polite (です/ます)');

  return (
    <section className="speaking-card" aria-label={t('Sesi Percakapan', 'Speaking Session')}>
      <div className="speaking-session-bar">
        <div>
          <button type="button" className="text-button" onClick={onBack}>
            <ArrowLeft size={16} /> {t('Kembali ke katalog', 'Back to catalog')}
          </button>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <h2>{session.title}</h2>
            <span className="speaking-badge sky">{session.level}</span>
            <span className="speaking-badge">{registerLabel}</span>
            {session.round > 1 && (
              <span className="speaking-badge mint">
                {t(`Putaran ${session.round}`, `Round ${session.round}`)}
              </span>
            )}
          </div>
        </div>

        <div className="speaking-session-controls">
          <button
            type="button"
            className={`speaking-chip ${showKana ? 'active' : ''}`}
            onClick={() => setShowKana((v) => !v)}
          >
            {showKana ? t('Kana: ON', 'Kana: ON') : t('Kanji', 'Kanji')}
          </button>
          <button
            type="button"
            className={`speaking-chip ${session.audioFirst ? 'active' : ''}`}
            onClick={() => void onToggleAudioFirst(!session.audioFirst)}
          >
            <Headphones size={14} /> {session.audioFirst ? t('Audio-First: ON', 'Audio-First: ON') : t('Audio-First: OFF', 'Audio-First: OFF')}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={userTurnCount === 0 || busy || reviewBusy}
            onClick={() => void onFinishReview()}
          >
            {reviewBusy ? <LoaderCircle size={16} className="spin" /> : <Sparkles size={16} />}
            {t('Selesai & Lihat Ulasan', 'Finish & Review')}
          </button>
        </div>
      </div>

      {!aiConfigured && (
        <div className="speaking-error-banner" style={{ marginTop: 14 }} role="alert">
          <span>
            <AlertCircle size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            {t(
              'Kunci OpenRouter belum dikonfigurasi. Pilih file .env di Pengaturan agar lawan bicara AI dapat merespons.',
              'OpenRouter key is not configured. Select your .env file in Settings so the AI partner can reply.'
            )}
          </span>
          <button type="button" className="text-button" onClick={onOpenSettings}>
            {t('Buka Pengaturan', 'Open Settings')}
          </button>
        </div>
      )}

      {(error || micError) && (
        <div className="speaking-error-banner" style={{ marginTop: 14 }} role="alert">
          <span>{error || micError}</span>
        </div>
      )}

      <div className="speaking-session-grid" style={{ marginTop: 'var(--space-5)' }}>
        {/* Left: Conversation Thread & Composer */}
        <div>
          {session.context.bookContext && (
            <div className="speaking-box sand" style={{ marginBottom: 'var(--space-4)' }}>
              <span className="speaking-box-label">
                {t('Konteks Buku EPUB', 'EPUB Book Context')} · {session.context.bookContext.bookTitle} ({session.context.bookContext.chapterTitle})
              </span>
              <p className="speaking-kana" lang="ja" style={{ color: 'var(--ink)' }}>
                {session.context.bookContext.excerpt}
              </p>
            </div>
          )}

          <div className="speaking-thread">
            {session.turns.map((turn) => {
              const isPartner = turn.sender === 'partner';
              const textHidden = isPartner && session.audioFirst && !revealedTurns.has(turn.id);
              const showTrans = translatedTurns.has(turn.id);
              const isPlaying = playingId === turn.id;
              return (
                <div key={turn.id} className={`speaking-bubble-wrap ${turn.sender}`}>
                  <span className="speaking-bubble-sender">
                    {isPartner ? session.context.partnerName : t('Kamu', 'You')}
                  </span>
                  <div className={`speaking-bubble ${turn.sender}`}>
                    {isPartner && ttsEnabled && (
                      <div className="speaking-bubble-tools">
                        <button
                          type="button"
                          className="speaking-chip"
                          onClick={() => onPlayAudio(turn.id, turn.text, session.context.partnerVoiceStyle)}
                        >
                          <Volume2 size={14} /> {isPlaying ? t('Memutar…', 'Playing…') : t('Dengar', 'Listen')}
                        </button>
                        {textHidden && (
                          <span style={{ color: 'var(--muted)' }}>
                            {t('Mode Audio-First: dengarkan dulu sebelum mengintip teks', 'Audio-First: listen before peeking at text')}
                          </span>
                        )}
                      </div>
                    )}

                    {!textHidden && (
                      <p className="speaking-jp" lang="ja">
                        {showKana && turn.reading ? turn.reading : turn.text}
                      </p>
                    )}

                    {isPartner && (
                      <div className="speaking-bubble-tools">
                        {textHidden && (
                          <button type="button" className="text-button" onClick={() => void revealTurnText(turn.id)}>
                            <Eye size={14} /> {t('Intip teks Jepang', 'Peek Japanese text')}
                          </button>
                        )}
                        {turn.translation && (
                          <button type="button" className="text-button" onClick={() => void toggleTranslation(turn.id)}>
                            {showTrans ? t('Sembunyikan arti', 'Hide meaning') : t('Lihat arti', 'Show meaning')}
                          </button>
                        )}
                      </div>
                    )}

                    {isPartner && showTrans && turn.translation && (
                      <div className="speaking-trans">{turn.translation}</div>
                    )}
                  </div>
                </div>
              );
            })}

            {busy && (
              <div className="speaking-bubble-wrap partner">
                <div className="speaking-bubble partner" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <LoaderCircle size={16} className="spin" />
                  <span>{t('Lawan bicara sedang menanggapi…', 'Partner is replying…')}</span>
                  <button type="button" className="text-button" onClick={onCancel}>
                    {t('Batalkan', 'Cancel')}
                  </button>
                </div>
              </div>
            )}
          </div>

          {session.context.shouldWrapUp && (
            <div className="speaking-box mint" style={{ marginTop: 12 }}>
              <strong>{t('Tujuan percakapan sudah terasa lengkap!', 'Conversation goals look complete!')}</strong>
              <span style={{ fontSize: 'var(--text-sm)' }}>
                {t(
                  'Kamu boleh melanjutkan obrolan, atau klik “Selesai & Lihat Ulasan” untuk melihat evaluasi tenang.',
                  'You can keep chatting, or click “Finish & Review” for your calm coaching review.'
                )}
              </span>
            </div>
          )}

          <div className="speaking-composer">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)' }}>
                {t(
                  'Fase Mengalir — fokus berkomunikasi; koreksi grammar & naturalness disimpan untuk layar Ulasan.',
                  'Flow Mode — focus on communicating; grammar & naturalness notes wait for the Review screen.'
                )}
              </span>
              {session.context.starterHints.length > 0 && (
                <button type="button" className="text-button" onClick={() => void toggleHint()}>
                  <Lightbulb size={15} />{' '}
                  {hintOpen
                    ? t('Tutup petunjuk', 'Hide hint')
                    : session.stage === 'freetalk'
                      ? t('Lupa kata? Tips parafrase', 'Forgot a word? Paraphrase tip')
                      : t('Petunjuk kalimat', 'Sentence hint')}
                </button>
              )}
            </div>

            {hintOpen && (
              <div className="speaking-box sand">
                {session.context.starterHints.map((hint, idx) => (
                  <div key={idx} style={{ marginBottom: idx < session.context.starterHints.length - 1 ? 8 : 0 }}>
                    <strong lang="ja" style={{ fontFamily: 'var(--font-japanese)', fontSize: 'var(--text-base)' }}>
                      {hint.pattern}
                    </strong>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)', marginTop: 2 }}>
                      {language === 'en' ? hint.tipEn : hint.tip}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="speaking-composer-row">
              <button
                type="button"
                className={`speaking-mic-btn ${recording ? 'recording' : ''}`}
                disabled={busy || reviewBusy || transcribing}
                onClick={() => void toggleRecord()}
                aria-label={recording ? t('Hentikan rekaman', 'Stop recording') : t('Bicara dengan mikrofon', 'Speak with microphone')}
              >
                {transcribing ? (
                  <LoaderCircle size={17} className="spin" />
                ) : recording ? (
                  <Square size={16} />
                ) : (
                  <Mic size={17} />
                )}
                {transcribing
                  ? t('Mentranskripsi…', 'Transcribing…')
                  : recording
                    ? t('Selesai bicara', 'Stop speaking')
                    : t('Bicara', 'Speak')}
              </button>

              <textarea
                aria-label={t('Balasan bahasa Jepang', 'Japanese reply')}
                lang="ja"
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setInputMode('text');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void handleSubmit();
                  }
                }}
                placeholder={t('Ucapkan lewat tombol Bicara atau ketik balasan bahasa Jepangmu…', 'Use Speak or type your Japanese reply…')}
                disabled={busy || reviewBusy}
              />

              <button
                type="button"
                className="primary-button"
                disabled={!draft.trim() || busy || reviewBusy}
                onClick={() => void handleSubmit()}
              >
                <Send size={16} /> {t('Kirim', 'Send')}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Context, Missions & Hafalan Targets */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="speaking-box">
            <span className="speaking-box-label">{t('Tujuan Can-Do', 'Can-Do Goal')}</span>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
              {language === 'en' ? session.context.canDoEn : session.context.canDo}
            </p>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)', marginTop: 4 }}>
              {t('Lawan bicara:', 'Partner:')} <strong>{session.context.partnerName}</strong> ·{' '}
              {language === 'en' ? session.context.partnerRoleEn : session.context.partnerRole}
            </div>
          </div>

          <div className="speaking-box">
            <span className="speaking-box-label">
              {t('Alur & Misi', 'Goals')} ({completedMissions.size}/{session.context.missions.length})
            </span>
            <ul className="speaking-mission-list">
              {session.context.missions.map((mission) => {
                const done = completedMissions.has(mission.id);
                return (
                  <li key={mission.id}>
                    <span className={`speaking-mission-dot ${done ? 'done' : ''}`}>{done ? <Check size={12} /> : null}</span>
                    <span style={{ textDecoration: done ? 'line-through' : undefined, color: done ? 'var(--muted)' : undefined }}>
                      {language === 'en' ? mission.textEn : mission.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {session.context.hafalanTargets.length > 0 && (
            <div className="speaking-box mint">
              <span className="speaking-box-label">
                {t('Misi Kata Hafalan', 'Hafalan Word Targets')} ({usedTargets.size}/{session.context.hafalanTargets.length})
              </span>
              {session.context.hafalanTargets.map((target) => {
                const used = usedTargets.has(target.term);
                return (
                  <div
                    key={target.cardId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 10px',
                      borderRadius: 10,
                      background: 'var(--surface)',
                      color: 'var(--ink)',
                      fontSize: 'var(--text-xs)',
                    }}
                  >
                    <div>
                      <strong lang="ja" style={{ fontFamily: 'var(--font-japanese)', fontSize: 'var(--text-base)' }}>
                        {target.term}
                      </strong>{' '}
                      {target.reading && <span style={{ color: 'var(--muted)' }}>({target.reading})</span>}
                      <div style={{ color: 'var(--muted)' }}>{target.meaning}</div>
                    </div>
                    <span className={`speaking-badge ${used ? 'mint' : ''}`}>
                      {used ? t('Terpakai', 'Used') : t('Target', 'Target')}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="speaking-box" style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)' }}>
            <span className="speaking-box-label">{t('Sinyal Kemandirian', 'Independence Signals')}</span>
            <div>
              {t('Petunjuk dibuka:', 'Hints used:')} <strong>{session.hintsUsed}</strong> · {t('Intip arti:', 'Meaning peeks:')}{' '}
              <strong>{session.translationsPeeked}</strong>
              {session.audioFirst && (
                <>
                  {' '}
                  · {t('Intip teks:', 'Text peeks:')} <strong>{session.textPeeked}</strong>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
