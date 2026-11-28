import { useEffect, useRef, useState } from 'react';
import { AlertCircle, LoaderCircle } from 'lucide-react';
import type { Book, Settings } from './shared';
import type {
  SpeakingApi,
  SpeakingCatalogResponse,
  SpeakingHafalanTarget,
  SpeakingPersona,
  SpeakingRegister,
  SpeakingReviewItem,
  SpeakingScenario,
  SpeakingSessionDetail,
} from './speaking-shared';
import SpeakingCatalog from './SpeakingCatalog';
import SpeakingWarmup from './SpeakingWarmup';
import SpeakingSession from './SpeakingSession';
import SpeakingReview from './SpeakingReview';
import { useLanguage } from './language';
import './speaking.css';

const errMsg = (error: unknown) =>
  String(error instanceof Error ? error.message : error).replace(/^Error invoking remote method '[^']+': Error: /, '');

type Props = {
  api: SpeakingApi;
  active: boolean;
  books: Book[];
  settings: Settings | null;
  onOpenSettings: () => void;
  onNotice: (text: string) => void;
  onStudyChanged: () => void;
};

type Mode = 'catalog' | 'warmup' | 'session' | 'review';

export default function Speaking({ api, active, books, settings, onOpenSettings, onNotice, onStudyChanged }: Props) {
  const { t } = useLanguage();
  const [catalogData, setCatalogData] = useState<SpeakingCatalogResponse | null>(null);
  const [hafalan, setHafalan] = useState<SpeakingHafalanTarget[]>([]);
  const [mode, setMode] = useState<Mode>('catalog');
  const [warmupScenario, setWarmupScenario] = useState<{ scenario: SpeakingScenario; hafalanIds: string[] } | null>(null);
  const [session, setSession] = useState<SpeakingSessionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [reviewBusy, setReviewBusy] = useState(false);
  const [error, setError] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const activeRequestId = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  async function refreshCatalog() {
    const [cat, candidates] = await Promise.all([
      api.catalog(),
      api.hafalanCandidates(24),
    ]);
    setCatalogData(cat);
    setHafalan(candidates);
  }

  useEffect(() => {
    let alive = true;
    setLoading(true);
    refreshCatalog()
      .catch((e) => {
        if (alive) setError(errMsg(e));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!active) {
      audioRef.current?.pause();
      setPlayingId(null);
    }
  }, [active]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (activeRequestId.current) void api.cancel(activeRequestId.current);
    };
  }, []);

  const ttsEnabled = (settings?.ttsProvider ?? 'off') !== 'off';
  const sttProvider = settings?.sttProvider ?? 'off';

  async function playAudio(id: string, text: string, style?: string) {
    setError('');
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    setPlayingId(id);
    const reqId = crypto.randomUUID();
    try {
      const res = await api.tts({
        requestId: reqId,
        text,
        style,
        speed: settings?.voiceSpeed ?? 1,
      });
      if (!audioRef.current) audioRef.current = new Audio();
      const audio = audioRef.current;
      audio.src = `data:${res.mimeType};base64,${res.dataBase64}`;
      audio.onended = () => setPlayingId((curr) => (curr === id ? null : curr));
      audio.onerror = () => setPlayingId((curr) => (curr === id ? null : curr));
      await audio.play();
    } catch (e) {
      setPlayingId(null);
      setError(errMsg(e));
    }
  }

  async function startScenario(scenario: SpeakingScenario, hafalanCardIds: string[]) {
    setBusy(true);
    setError('');
    try {
      const created = await api.start({
        stage: scenario.stage,
        scenarioId: scenario.id,
        hafalanCardIds,
      });
      setSession(created);
      setMode('session');
      void refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function startBook(input: {
    bookId: string;
    chapterPath: string;
    level: 'N4' | 'N4-N3';
    register: 'polite' | 'casual';
    hafalanCardIds: string[];
  }) {
    setBusy(true);
    setError('');
    const reqId = crypto.randomUUID();
    activeRequestId.current = reqId;
    try {
      const created = await api.startBook({ requestId: reqId, ...input });
      setSession(created);
      setMode('session');
      void refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      activeRequestId.current = null;
      setBusy(false);
    }
  }

  async function startFreeTalk(input: {
    persona: SpeakingPersona;
    register: SpeakingRegister;
    audioFirst: boolean;
    customTopic: string;
    customPartnerRole: string;
    hafalanCardIds: string[];
  }) {
    setBusy(true);
    setError('');
    try {
      const created = await api.start({
        stage: 'freetalk',
        scenarioId: input.persona.id,
        register: input.register,
        audioFirst: input.audioFirst,
        customTopic: input.customTopic,
        customPartnerRole: input.customPartnerRole,
        hafalanCardIds: input.hafalanCardIds,
      });
      setSession(created);
      setMode('session');
      void refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function sendTurn(text: string, inputMode: 'voice' | 'text') {
    if (!session) return;
    setBusy(true);
    setError('');
    const reqId = crypto.randomUUID();
    activeRequestId.current = reqId;
    try {
      const updated = await api.reply({
        requestId: reqId,
        sessionId: session.id,
        text,
        inputMode,
      });
      setSession(updated);
      const last = updated.turns[updated.turns.length - 1];
      if (ttsEnabled && last && last.sender === 'partner' && updated.audioFirst) {
        void playAudio(last.id, last.text, updated.context.partnerVoiceStyle);
      }
    } catch (e) {
      setError(errMsg(e));
    } finally {
      activeRequestId.current = null;
      setBusy(false);
    }
  }

  async function finishReview() {
    if (!session) return;
    setReviewBusy(true);
    setError('');
    const reqId = crypto.randomUUID();
    activeRequestId.current = reqId;
    try {
      const reviewed = await api.review({ requestId: reqId, sessionId: session.id });
      setSession(reviewed);
      setMode('review');
      void refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      activeRequestId.current = null;
      setReviewBusy(false);
    }
  }

  async function repeatSession() {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      const next = await api.repeat(session.id);
      setSession(next);
      setMode('session');
      void refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function openSession(sessionId: string) {
    setBusy(true);
    setError('');
    try {
      const detail = await api.session(sessionId);
      setSession(detail);
      setMode(detail.status === 'reviewed' && detail.review ? 'review' : 'session');
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function deleteSession(sessionId: string) {
    try {
      await api.deleteSession(sessionId);
      await refreshCatalog();
    } catch (e) {
      setError(errMsg(e));
    }
  }

  async function savePhrase(suggestion: NonNullable<SpeakingReviewItem['saveSuggestion']>) {
    const res = await api.savePhrase({
      term: suggestion.term,
      reading: suggestion.reading,
      meaning: suggestion.meaning,
    });
    onStudyChanged();
    onNotice(
      res.duplicate
        ? t(`“${suggestion.term}” sudah ada di dek ${res.deckName}.`, `“${suggestion.term}” is already in ${res.deckName}.`)
        : t(`“${suggestion.term}” tersimpan ke dek ${res.deckName}.`, `Saved “${suggestion.term}” to ${res.deckName}.`)
    );
  }

  if (loading) {
    return (
      <div className="speaking-root">
        <div className="speaking-shell">
          <div className="speaking-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <LoaderCircle size={20} className="spin" />
            <span>{t('Menyiapkan ruang percakapan…', 'Preparing speaking workspace…')}</span>
          </div>
        </div>
      </div>
    );
  }

  if (!catalogData) {
    return (
      <div className="speaking-root">
        <div className="speaking-shell">
          <div className="speaking-card">
            <div className="speaking-error-banner" role="alert">
              <span>
                <AlertCircle size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {error || t('Katalog percakapan belum tersedia.', 'Speaking catalog unavailable.')}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="speaking-root">
      <div className="speaking-shell">
        {mode === 'catalog' && error && (
          <div className="speaking-error-banner" role="alert">
            <span>{error}</span>
          </div>
        )}

        {mode === 'catalog' && (
          <SpeakingCatalog
            data={catalogData}
            books={books}
            hafalanCandidates={hafalan}
            busy={busy}
            aiConfigured={Boolean(settings?.configured)}
            onStartScenario={startScenario}
            onStartWarmup={(scenario, hafalanIds) => {
              setWarmupScenario({ scenario, hafalanIds });
              setError('');
              setMode('warmup');
            }}
            onStartBook={startBook}
            onStartFreeTalk={startFreeTalk}
            onOpenSession={openSession}
            onDeleteSession={deleteSession}
            onOpenSettings={onOpenSettings}
          />
        )}

        {mode === 'warmup' && warmupScenario && (
          <SpeakingWarmup
            scenario={warmupScenario.scenario}
            showKana={settings?.learnScript !== 'kanji'}
            ttsEnabled={ttsEnabled}
            playingId={playingId}
            onPlayAudio={(id, text, style) => void playAudio(id, text, style)}
            onBack={() => setMode('catalog')}
            onStartRoleplay={() => void startScenario(warmupScenario.scenario, warmupScenario.hafalanIds)}
          />
        )}

        {mode === 'session' && session && (
          <SpeakingSession
            transcribe={api.stt}
            session={session}
            defaultKana={settings?.learnScript !== 'kanji'}
            ttsEnabled={ttsEnabled}
            sttProvider={sttProvider}
            aiConfigured={Boolean(settings?.configured)}
            busy={busy}
            reviewBusy={reviewBusy}
            error={error}
            playingId={playingId}
            onPlayAudio={(id, text, style) => void playAudio(id, text, style)}
            onBack={() => {
              setMode('catalog');
              void refreshCatalog();
            }}
            onSend={sendTurn}
            onCancel={() => {
              if (activeRequestId.current) void api.cancel(activeRequestId.current);
            }}
            onPeek={async (kind) => {
              const updated = await api.peek(session.id, kind);
              setSession(updated);
            }}
            onToggleAudioFirst={async (enabled) => {
              const updated = await api.setAudioFirst(session.id, enabled);
              setSession(updated);
            }}
            onFinishReview={finishReview}
            onOpenSettings={onOpenSettings}
          />
        )}

        {mode === 'review' && session && (
          <SpeakingReview
            session={session}
            ttsEnabled={ttsEnabled}
            playingId={playingId}
            onPlayAudio={(id, text, style) => void playAudio(id, text, style)}
            onBack={() => {
              setMode('catalog');
              void refreshCatalog();
            }}
            onRepeat={repeatSession}
            onSavePhrase={savePhrase}
          />
        )}
      </div>
    </div>
  );
}
