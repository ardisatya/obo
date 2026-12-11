import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  Languages,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Volume2,
  XCircle,
} from 'lucide-react';
import { courseLevel, type LearnCourseId } from '../learn-shared';
import type {
  ListeningCatalog,
  ListeningFeedback,
  ListeningMode,
  ListeningQuestionPublic,
  ListeningSession,
  ListeningTurn,
} from '../listening-shared';
import { Japanese, LessonText } from '../LearnJapanese';
import { useLanguage } from '../language';
import {
  LISTENING_MONDAI_ORDER,
  bestProgressScore,
  findNextItemId,
  formatOptionNumber,
  listeningMondaiLabel,
  listeningSpeakerLabel,
  type ListeningMondaiFilter,
} from '../reading/skill-helpers';
import GlossaryPanel from '../reading/GlossaryPanel';
import { ListeningAudioPlayer, type AudioPlaybackState } from './audio-engine';
import { ListeningOptionVisual, ListeningSituationIllustration } from './listening-visuals';
import '../reading/skill-tracks.css';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: ListeningCatalog | null;
  onOpenGrammar: (objectiveId: string) => void;
  onOpenSettings: () => void;
  onExamLockChange?: (locked: boolean) => void;
};

const SPEED_CHOICES = [0.85, 1.0, 1.15] as const;

const INITIAL_AUDIO_STATE: AudioPlaybackState = {
  status: 'idle',
  activeTurnId: null,
  activeRole: null,
  turnIndex: -1,
  totalTurns: 0,
  source: null,
  notice: '',
};

export default function Listening({
  course,
  active,
  initialCatalog,
  onOpenGrammar,
  onOpenSettings,
  onExamLockChange,
}: Props) {
  const { language, t } = useLanguage();
  const [catalog, setCatalog] = useState<ListeningCatalog | null>(initialCatalog ?? null);
  const [mondaiFilter, setMondaiFilter] = useState<ListeningMondaiFilter>('all');
  const [session, setSession] = useState<ListeningSession | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [speed, setSpeed] = useState<number>(1.0);
  const [audioState, setAudioState] = useState<AudioPlaybackState>(INITIAL_AUDIO_STATE);
  const [showTranslation, setShowTranslation] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [grammarOpen, setGrammarOpen] = useState(false);
  const [showAllDistractors, setShowAllDistractors] = useState(false);
  const [playedInExam, setPlayedInExam] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0 });
  }, [session?.id]);

  const playerRef = useRef<ListeningAudioPlayer | null>(null);
  if (!playerRef.current) {
    playerRef.current = new ListeningAudioPlayer();
  }

  useEffect(() => {
    return () => {
      playerRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (!active) {
      playerRef.current?.stop();
    }
  }, [active]);

  useEffect(() => {
    playerRef.current?.stop();
    setCatalog(initialCatalog ?? null);
    setSession(null);
    setMondaiFilter('all');
    setActiveIndex(0);
    setAudioState(INITIAL_AUDIO_STATE);
    setPlayedInExam({});
    setError('');
  }, [course, initialCatalog]);

  useEffect(() => {
    if (!active || catalog) return;
    void window.obo.listening.catalog(course).then(setCatalog).catch((e) => setError(String(e)));
  }, [active, course, catalog]);

  useEffect(() => {
    const locked = Boolean(session && session.mode === 'exam' && !session.completed);
    onExamLockChange?.(locked);
  }, [session, onExamLockChange]);

  useEffect(() => () => onExamLockChange?.(false), [onExamLockChange]);

  async function refreshCatalog() {
    try {
      const next = await window.obo.listening.catalog(course);
      setCatalog(next);
    } catch {
      // ignore background refresh error
    }
  }

  async function openSet(setId: string, mode: ListeningMode, fresh = true) {
    playerRef.current?.stop();
    setLoading(true);
    setError('');
    try {
      const next = await window.obo.listening.start(course, setId, mode, fresh);
      setSession(next);
      setActiveIndex(0);
      setSpeed(mode === 'exam' ? 1.0 : next.audioSpeed && next.audioSpeed <= 0.9 ? 0.85 : 1.0);
      setAudioState(INITIAL_AUDIO_STATE);
      setPlayedInExam({});
      setShowTranslation(false);
      setTranscriptOpen(false);
      setGlossaryOpen(false);
      setGrammarOpen(false);
      setShowAllDistractors(false);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  function playTurns(question: ListeningQuestionPublic, turns: ListeningTurn[], markExamPlay = false) {
    if (!session || !turns.length) return;
    const isExamLocked = session.mode === 'exam' && !session.completed;
    if (isExamLocked && markExamPlay && playedInExam[question.id]) return;
    void playerRef.current?.playSequence({
      sessionId: session.id,
      courseId: session.courseId,
      questionId: question.id,
      turns,
      speed: isExamLocked ? 1.0 : speed,
      onState: setAudioState,
      onComplete: () => {
        if (isExamLocked && markExamPlay) {
          setPlayedInExam((prev) => ({ ...prev, [question.id]: true }));
        }
      },
    });
  }

  function toggleMainPlayback(question: ListeningQuestionPublic) {
    const isExamLocked = Boolean(session && session.mode === 'exam' && !session.completed);
    if (isExamLocked && playedInExam[question.id]) return;
    if (audioState.status === 'playing') {
      if (!isExamLocked) playerRef.current?.pause();
      return;
    }
    if (audioState.status === 'paused') {
      playerRef.current?.resume();
      return;
    }
    playTurns(question, question.turns, true);
  }

  async function chooseOption(questionId: string, optionId: string) {
    if (!session) return;
    setError('');
    try {
      const next = await window.obo.listening.answer({
        sessionId: session.id,
        courseId: session.courseId,
        questionId,
        optionId,
        submissionId: `${session.id}:${questionId}:${Date.now()}`,
      });
      setSession({ ...next });
      setShowAllDistractors(false);
      if (next.completed) {
        void refreshCatalog();
      }
    } catch (e) {
      setError(String(e));
    }
  }

  async function submitExam() {
    if (!session) return;
    playerRef.current?.stop();
    setError('');
    try {
      const answers = session.questions
        .filter((q) => Boolean(session.draftSelections?.[q.id]))
        .map((q) => ({
          questionId: q.id,
          optionId: session.draftSelections![q.id],
          submissionId: `${session.id}:${q.id}:${Date.now()}`,
        }));
      const next = await window.obo.listening.submitExam({
        sessionId: session.id,
        courseId: session.courseId,
        answers,
      });
      setSession({ ...next });
      void refreshCatalog();
    } catch (e) {
      setError(String(e));
    }
  }

  const availableMondai = useMemo(() => {
    const present = new Set((catalog?.sets ?? []).map((s) => s.mondai));
    return LISTENING_MONDAI_ORDER.filter((m) => present.has(m));
  }, [catalog]);

  const filteredSets = useMemo(() => {
    const all = catalog?.sets ?? [];
    if (mondaiFilter === 'all') return all;
    return all.filter((s) => s.mondai === mondaiFilter);
  }, [catalog, mondaiFilter]);

  if (session) {
    const currentQuestion: ListeningQuestionPublic | undefined = session.questions[activeIndex] ?? session.questions[0];
    const examLocked = session.mode === 'exam' && !session.completed;
    const canRevealAids = !examLocked;
    const feedbackByQ = new Map<string, ListeningFeedback>(session.answers.map((a) => [a.questionId, a]));
    const feedback = currentQuestion ? feedbackByQ.get(currentQuestion.id) : undefined;
    const revealed = Boolean(feedback || session.completed);
    const selectedOptionId = feedback?.optionId ?? (currentQuestion ? session.draftSelections?.[currentQuestion.id] : undefined);
    const evidenceTurnSet = new Set(revealed ? feedback?.evidenceTurnIds ?? [] : []);
    const answeredCount = session.questions.filter(
      (q) => Boolean(feedbackByQ.has(q.id) || session.draftSelections?.[q.id])
    ).length;
    const nextSetId = findNextItemId(catalog?.sets ?? [], session.setId);
    const correctCount = session.answers.filter((a) => a.correct).length;
    const examAudioFinished = Boolean(currentQuestion && playedInExam[currentQuestion.id]);
    const hideWrittenPromptInExam = Boolean(
      examLocked &&
        currentQuestion &&
        (currentQuestion.mondai === 'gist' || currentQuestion.mondai === 'response') &&
        !examAudioFinished,
    );
    const hasOptionVisuals = Boolean(currentQuestion?.options.some((opt) => Boolean(opt.visualId)));

    const progressPct =
      audioState.totalTurns > 0 && audioState.turnIndex >= 0
        ? Math.min(100, Math.round(((audioState.turnIndex + 1) / audioState.totalTurns) * 100))
        : 0;

    const audioSourceLabel =
      audioState.source === 'bundled'
        ? t('Audio studio lokal', 'Bundled studio audio')
        : audioState.source === 'cache'
          ? t('Audio tersimpan (cache)', 'Cached TTS audio')
          : audioState.source === 'elevenlabs'
            ? 'ElevenLabs TTS'
            : audioState.source === 'voicevox'
              ? 'VOICEVOX'
              : audioState.source === 'openai'
                ? 'OpenAI TTS'
                : t('Suara Jepang browser', 'Browser Japanese voice');

    const metaParts = [
      listeningMondaiLabel(session.mondai, language),
      session.unitRange?.label ?? `${session.unitRange.from}–${session.unitRange.to}`,
      `${session.questions.length} ${t('soal', 'questions')}`,
      `~${session.estimatedMinutes} ${t('mnt', 'min')}`,
    ].filter(Boolean);

    return (
      <section className="learn-page" ref={pageRef}>
        <div className="learn-shell">
          <div className="skill-shell">
            <header className="skill-session-bar">
              <div className="skill-session-left">
                <button
                  type="button"
                  className="skill-back-btn"
                  onClick={() => {
                    playerRef.current?.stop();
                    setSession(null);
                    void refreshCatalog();
                  }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  {t('Semua set dengar', 'All listening sets')}
                </button>
                <h1 className="skill-session-title">{session.title}</h1>
                <div className="skill-session-meta">{metaParts.join(' · ')}</div>
              </div>

              <div className="skill-session-controls">
                <div className="skill-mode-switch" role="group" aria-label={t('Mode belajar', 'Study mode')}>
                  <button
                    type="button"
                    aria-pressed={session.mode === 'practice'}
                    disabled={loading}
                    onClick={() => {
                      if (session.mode !== 'practice') void openSet(session.setId, 'practice', true);
                    }}
                  >
                    {t('Latihan', 'Practice')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={session.mode === 'exam'}
                    disabled={loading}
                    onClick={() => {
                      if (session.mode !== 'exam') void openSet(session.setId, 'exam', true);
                    }}
                  >
                    {t('Ujian', 'Exam')}
                  </button>
                </div>

                {canRevealAids ? (
                  <button
                    type="button"
                    className="skill-toggle-btn"
                    aria-pressed={showTranslation}
                    onClick={() => setShowTranslation((v) => !v)}
                  >
                    <Languages size={14} aria-hidden="true" />
                    {showTranslation ? t('Sembunyikan Terjemahan', 'Hide Translation') : t('Terjemahan', 'Translation')}
                  </button>
                ) : (
                  <span className="skill-exam-note">
                    {t('Mode Ujian · Transkrip & furigana dikunci', 'Exam Mode · Transcript & furigana locked')}
                  </span>
                )}

                <button type="button" className="skill-toggle-btn" onClick={onOpenSettings}>
                  <Settings size={14} aria-hidden="true" />
                  {t('Audio', 'Audio')}
                </button>
              </div>
            </header>

            {error && (
              <p className="learn-error" role="alert">
                {error}
              </p>
            )}

            <div className="listening-stage">
              {session.completed && session.score !== null && (
                <div className="skill-recap-card" role="status">
                  <div className="skill-recap-score">
                    <span className="skill-recap-num">
                      {correctCount} / {session.questions.length} · {session.score}%
                    </span>
                    <span className="skill-recap-label">
                      {session.mode === 'exam'
                        ? t('Ujian selesai — transkrip dan bukti dialog kini terbuka.', 'Exam complete — transcripts and evidence turns are now unlocked.')
                        : t('Set selesai — tinjau transkrip atau lanjut ke set berikutnya.', 'Set complete — review the transcript or continue to the next set.')}
                    </span>
                  </div>
                  <div className="skill-recap-actions">
                    <button
                      type="button"
                      className="secondary-button skill-btn-sm"
                      onClick={() => void openSet(session.setId, session.mode, true)}
                    >
                      <RotateCcw size={13} aria-hidden="true" /> {t('Ulangi', 'Retry')}
                    </button>
                    {session.mode === 'practice' && (
                      <button
                        type="button"
                        className="secondary-button skill-btn-sm"
                        onClick={() => void openSet(session.setId, 'exam', true)}
                      >
                        {t('Coba Mode Ujian', 'Try Exam Mode')}
                      </button>
                    )}
                    {nextSetId && (
                      <button
                        type="button"
                        className="primary-button skill-btn-sm"
                        onClick={() => void openSet(nextSetId, session.mode, true)}
                      >
                        {t('Set Berikutnya', 'Next Set')} <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Question Navigator */}
              <div className="skill-qnav" role="navigation" aria-label={t('Navigasi soal', 'Question navigation')}>
                {session.questions.map((q, idx) => {
                  const fb = feedbackByQ.get(q.id);
                  const hasDraft = Boolean(session.draftSelections?.[q.id]);
                  const stateClass =
                    idx === activeIndex
                      ? 'is-current'
                      : fb
                        ? fb.correct
                          ? 'is-correct'
                          : 'is-wrong'
                        : hasDraft
                          ? 'is-answered'
                          : '';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`skill-qnav-btn ${stateClass}`.trim()}
                      aria-current={idx === activeIndex ? 'step' : undefined}
                      onClick={() => {
                        playerRef.current?.stop();
                        setAudioState(INITIAL_AUDIO_STATE);
                        setActiveIndex(idx);
                        setShowAllDistractors(false);
                      }}
                    >
                      {t('Soal', 'Q')} {idx + 1}
                    </button>
                  );
                })}
              </div>

              {currentQuestion && (
                <>
                  {/* Mondai 4 Situation Card */}
                  {currentQuestion.situation && (
                    <div
                      className={`listening-situation-card${currentQuestion.situation.illustration ? ' has-visual' : ''}`}
                    >
                      {currentQuestion.situation.illustration && (
                        <ListeningSituationIllustration illustration={currentQuestion.situation.illustration} />
                      )}
                      <div className="listening-situation-copy">
                        <div className="listening-situation-meta">
                          <Japanese text={currentQuestion.situation.place} /> ·{' '}
                          <Japanese text={currentQuestion.situation.speakerRole} /> →{' '}
                          <Japanese text={currentQuestion.situation.listenerRole} />
                        </div>
                        <p className="listening-situation-desc">
                          <Japanese text={currentQuestion.situation.description} />
                        </p>
                        {showTranslation && canRevealAids && currentQuestion.situation.descriptionTranslation && (
                          <p className="skill-prompt-tr" style={{ marginTop: 0 }}>
                            {currentQuestion.situation.descriptionTranslation}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Multi-Speaker Audio Player Card */}
                  <div className="listening-audio-card">
                    <div className="listening-audio-row">
                      <div className="listening-audio-primary">
                        <button
                          type="button"
                          className="primary-button skill-btn-sm"
                          disabled={examLocked && (examAudioFinished || audioState.status === 'playing' || audioState.status === 'loading')}
                          onClick={() => toggleMainPlayback(currentQuestion)}
                        >
                          {examLocked && examAudioFinished ? (
                            <>
                              <Lock size={13} aria-hidden="true" /> {t('Audio Selesai (1/1)', 'Audio Played (1/1)')}
                            </>
                          ) : audioState.status === 'playing' ? (
                            examLocked ? (
                              <>
                                <Volume2 size={14} aria-hidden="true" /> {t('Sedang Memutar…', 'Playing…')}
                              </>
                            ) : (
                              <>
                                <Pause size={14} aria-hidden="true" /> {t('Jeda', 'Pause')}
                              </>
                            )
                          ) : audioState.status === 'paused' ? (
                            <>
                              <Play size={14} aria-hidden="true" /> {t('Lanjutkan', 'Resume')}
                            </>
                          ) : (
                            <>
                              <Play size={14} aria-hidden="true" /> {t('Putar Audio', 'Play Audio')}
                            </>
                          )}
                        </button>

                        {!examLocked && (
                          <button
                            type="button"
                            className="secondary-button skill-btn-sm"
                            onClick={() => playTurns(currentQuestion, currentQuestion.turns)}
                          >
                            <RotateCcw size={13} aria-hidden="true" /> {t('Putar Ulang', 'Replay')}
                          </button>
                        )}
                      </div>

                      {examLocked ? (
                        <span className="listening-exam-quota">
                          {t('Batas putar ujian:', 'Exam plays:')} {examAudioFinished ? '1 / 1' : '0 / 1'} · 1×
                        </span>
                      ) : (
                        <div className="listening-speed-group" role="group" aria-label={t('Kecepatan audio', 'Audio speed')}>
                          {SPEED_CHOICES.map((val) => (
                            <button
                              key={val}
                              type="button"
                              aria-pressed={Math.abs(speed - val) < 0.01}
                              onClick={() => setSpeed(val)}
                            >
                              {val.toFixed(2).replace(/0$/, '')}×
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="listening-progress-track" aria-hidden="true">
                      <div
                        className="listening-progress-fill"
                        style={{ width: `${examLocked && examAudioFinished ? 100 : progressPct}%` }}
                      />
                    </div>

                    <div className="listening-audio-status">
                      <span>
                        <Volume2 size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                        {examLocked && examAudioFinished
                          ? t('Audio ujian sudah diputar 1× untuk soal ini', 'Exam audio has been played once for this question')
                          : audioState.status === 'playing' || audioState.status === 'loading' || audioState.status === 'paused'
                            ? `${t('Bagian', 'Part')} ${audioState.turnIndex + 1} / ${audioState.totalTurns}${
                                audioState.activeRole ? ` · ${listeningSpeakerLabel(audioState.activeRole, language)}` : ''
                              }`
                            : t(
                                `${currentQuestion.turns.length} bagian audio siap diputar`,
                                `${currentQuestion.turns.length} audio turns ready`
                              )}
                      </span>
                      <span>{audioSourceLabel}</span>
                    </div>
                  </div>

                  {/* Question & Choices Card */}
                  <div className="skill-question-card">
                    <div className="skill-question-head">
                      <span>
                        {t('Soal', 'Question')} {activeIndex + 1} / {session.questions.length} ·{' '}
                        {listeningMondaiLabel(currentQuestion.mondai, language, true)}
                      </span>
                      {currentQuestion.audioOnlyOptions && !revealed && (
                        <span>{t('Pilihan disajikan lewat audio', 'Audio-only choices')}</span>
                      )}
                    </div>

                    {hideWrittenPromptInExam ? (
                      <div className="listening-hidden-prompt" role="status">
                        <Headphones size={16} aria-hidden="true" />
                        <span>
                          {t(
                            'Dengarkan audio hingga selesai — pertanyaan ujian dibacakan di akhir rekaman.',
                            'Listen to the full recording — the exam question is spoken at the end of the audio.',
                          )}
                        </span>
                      </div>
                    ) : (
                      <>
                        <p className="skill-prompt">
                          <Japanese text={currentQuestion.prompt} />
                        </p>
                        {showTranslation && canRevealAids && currentQuestion.promptTranslation && (
                          <p className="skill-prompt-tr">{currentQuestion.promptTranslation}</p>
                        )}
                      </>
                    )}

                    <div className={`skill-options${hasOptionVisuals ? ' is-visual-grid' : ''}`}>
                      {currentQuestion.options.map((opt, idx) => {
                        const isSelected = selectedOptionId === opt.id;
                        const isCorrectOpt = revealed && feedback?.correctOptionId === opt.id;
                        const isWrongSelected = revealed && isSelected && feedback?.correctOptionId !== opt.id;
                        const btnClass = [
                          'skill-option-btn',
                          opt.visualId ? 'has-visual' : '',
                          isCorrectOpt ? 'is-correct' : isWrongSelected ? 'is-wrong' : isSelected ? 'is-selected' : '',
                        ]
                          .filter(Boolean)
                          .join(' ');
                        const locked = session.completed || (session.mode === 'practice' && Boolean(feedback));
                        const revealedText = opt.text ?? feedback?.revealedOptionTexts?.[opt.id];
                        const optionTurn = opt.audioTurnId
                          ? currentQuestion.turns.find((tr) => tr.id === opt.audioTurnId)
                          : undefined;

                        return (
                          <div key={opt.id} className="skill-option-row">
                            <button
                              type="button"
                              className={btnClass}
                              disabled={locked}
                              onClick={() => void chooseOption(currentQuestion.id, opt.id)}
                            >
                              {opt.visualId && <ListeningOptionVisual visualId={opt.visualId} />}
                              <div className="skill-option-label-row">
                                <span className="skill-option-key">{formatOptionNumber(opt.id, idx)}</span>
                                <span>
                                  {revealedText ? (
                                    <Japanese text={revealedText} />
                                  ) : (
                                    <span>
                                      {t(`Pilihan ${formatOptionNumber(opt.id, idx)}`, `Option ${formatOptionNumber(opt.id, idx)}`)}
                                    </span>
                                  )}
                                </span>
                              </div>
                            </button>

                            {optionTurn && canRevealAids && (
                              <button
                                type="button"
                                className={`skill-option-audio-btn${audioState.activeTurnId === optionTurn.id ? ' is-playing' : ''}`}
                                aria-label={t(
                                  `Putar audio pilihan ${formatOptionNumber(opt.id, idx)}`,
                                  `Play audio for option ${formatOptionNumber(opt.id, idx)}`
                                )}
                                onClick={() => playTurns(currentQuestion, [optionTurn])}
                              >
                                <Volume2 size={16} aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {revealed && feedback && (
                      <div className={`skill-feedback ${feedback.correct ? 'is-correct' : 'is-wrong'}`}>
                        <div className="skill-feedback-title">
                          {feedback.correct ? (
                            <>
                              <CheckCircle2 size={16} aria-hidden="true" />
                              {t('Jawaban tepat', 'Correct answer')}
                            </>
                          ) : (
                            <>
                              <XCircle size={16} aria-hidden="true" />
                              {t('Belum tepat', 'Not quite')} · {t('Kunci:', 'Answer:')}{' '}
                              {formatOptionNumber(
                                feedback.correctOptionId,
                                currentQuestion.options.findIndex((o) => o.id === feedback.correctOptionId)
                              )}
                            </>
                          )}
                        </div>
                        {feedback.explanation && (
                          <p className="skill-feedback-body">
                            <LessonText text={feedback.explanation} />
                          </p>
                        )}
                        {feedback.optionFeedback && Object.keys(feedback.optionFeedback).length > 0 && (
                          <div className="skill-option-notes">
                            {currentQuestion.options
                              .filter(
                                (opt) =>
                                  showAllDistractors ||
                                  opt.id === feedback.optionId ||
                                  opt.id === feedback.correctOptionId
                              )
                              .map((opt, idx) => {
                                const note = feedback.optionFeedback?.[opt.id];
                                if (!note) return null;
                                return (
                                  <div key={opt.id} className="skill-option-note-item">
                                    <strong>{formatOptionNumber(opt.id, idx)}.</strong>
                                    <LessonText text={note} />
                                  </div>
                                );
                              })}
                            {currentQuestion.options.length > 2 && (
                              <button
                                type="button"
                                className="skill-back-btn"
                                onClick={() => setShowAllDistractors((v) => !v)}
                              >
                                {showAllDistractors
                                  ? t('Ringkas analisis pilihan', 'Show key options only')
                                  : t('Lihat analisis semua pilihan', 'View all option notes')}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="skill-q-footer">
                      <button
                        type="button"
                        className="secondary-button skill-btn-sm"
                        disabled={activeIndex === 0}
                        onClick={() => {
                          playerRef.current?.stop();
                          setAudioState(INITIAL_AUDIO_STATE);
                          setActiveIndex((i) => Math.max(0, i - 1));
                          setShowAllDistractors(false);
                        }}
                      >
                        <ArrowLeft size={13} aria-hidden="true" /> {t('Sebelumnya', 'Previous')}
                      </button>

                      {session.mode === 'exam' && !session.completed ? (
                        activeIndex + 1 < session.questions.length ? (
                          <button
                            type="button"
                            className="secondary-button skill-btn-sm"
                            onClick={() => {
                              playerRef.current?.stop();
                              setAudioState(INITIAL_AUDIO_STATE);
                              setActiveIndex((i) => Math.min(session.questions.length - 1, i + 1));
                            }}
                          >
                            {t('Soal Berikutnya', 'Next Question')} <ArrowRight size={13} aria-hidden="true" />
                          </button>
                        ) : (
                          <button type="button" className="primary-button skill-btn-sm" onClick={() => void submitExam()}>
                            {t('Kumpulkan Ujian', 'Submit Exam')}
                          </button>
                        )
                      ) : activeIndex + 1 < session.questions.length ? (
                        <button
                          type="button"
                          className="primary-button skill-btn-sm"
                          onClick={() => {
                            playerRef.current?.stop();
                            setAudioState(INITIAL_AUDIO_STATE);
                            setActiveIndex((i) => Math.min(session.questions.length - 1, i + 1));
                            setShowAllDistractors(false);
                          }}
                        >
                          {t('Soal Berikutnya', 'Next Question')} <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="skill-card-stats">
                          {session.completed ? t('Semua soal selesai', 'All questions completed') : ''}
                        </span>
                      )}
                    </div>

                    {session.mode === 'exam' && !session.completed && activeIndex + 1 < session.questions.length && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="button" className="primary-button skill-btn-sm" onClick={() => void submitExam()}>
                          {t('Kumpulkan Ujian', 'Submit Exam')} ({answeredCount}/{session.questions.length})
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Transcript & Translation (Practice or post-Exam only) */}
                  {canRevealAids && (
                    <div className="skill-aid-card">
                      <button
                        type="button"
                        className="skill-aid-toggle"
                        aria-expanded={transcriptOpen}
                        onClick={() => setTranscriptOpen((v) => !v)}
                      >
                        <span>
                          {t('Transkrip & Terjemahan', 'Transcript & Translation')} ({currentQuestion.turns.length})
                        </span>
                        {transcriptOpen ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
                      </button>
                      {transcriptOpen && (
                        <div className="skill-aid-body">
                          <div className="listening-transcript-list">
                            {currentQuestion.turns.map((turn) => {
                              const isActiveTurn = audioState.activeTurnId === turn.id;
                              const isEvidence = evidenceTurnSet.has(turn.id);
                              const rowClass = [
                                'listening-turn-row',
                                isEvidence ? 'is-evidence' : '',
                                isActiveTurn ? 'is-active' : '',
                              ]
                                .filter(Boolean)
                                .join(' ');
                              return (
                                <div key={turn.id} className={rowClass}>
                                  <div className="listening-turn-content">
                                    <span className="listening-turn-role">
                                      {listeningSpeakerLabel(turn.role, language)}
                                      {isEvidence ? ` · ${t('Bukti jawaban', 'Key evidence')}` : ''}
                                    </span>
                                    <span className="listening-turn-text">
                                      <Japanese text={turn.text} />
                                    </span>
                                    {turn.translation && <span className="listening-turn-tr">{turn.translation}</span>}
                                  </div>
                                  <button
                                    type="button"
                                    className="listening-turn-play"
                                    aria-label={t('Putar bagian ini', 'Play this turn')}
                                    onClick={() => playTurns(currentQuestion, [turn])}
                                  >
                                    <Play size={13} aria-hidden="true" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Collapsible Glossary */}
                  {canRevealAids && session.glossary.length > 0 && (
                    <GlossaryPanel
                      course={course}
                      sourceLabel={`JLPT ${courseLevel(course)} · ${session.title}`}
                      entries={session.glossary}
                      open={glossaryOpen}
                      onToggle={() => setGlossaryOpen((v) => !v)}
                    />
                  )}

                  {/* Collapsible Grammar Links */}
                  {canRevealAids && session.grammarLinks.length > 0 && (
                    <div className="skill-aid-card">
                      <button
                        type="button"
                        className="skill-aid-toggle"
                        aria-expanded={grammarOpen}
                        onClick={() => setGrammarOpen((v) => !v)}
                      >
                        <span>
                          {t('Pola Grammar Terkait', 'Related Grammar Patterns')} ({session.grammarLinks.length})
                        </span>
                        {grammarOpen ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
                      </button>
                      {grammarOpen && (
                        <div className="skill-aid-body">
                          <div className="skill-grammar-list">
                            {session.grammarLinks.map((link) => (
                              <button
                                key={link.objectiveId}
                                type="button"
                                className="skill-grammar-btn"
                                onClick={() => {
                                  playerRef.current?.stop();
                                  onOpenGrammar(link.objectiveId);
                                }}
                              >
                                <div className="skill-grammar-info">
                                  <span className="skill-grammar-pattern">{link.pattern}</span>
                                  {link.note && <span className="skill-grammar-note">{link.note}</span>}
                                </div>
                                <span className="skill-grammar-cta">
                                  {t('Buka', 'Open')} <ArrowRight size={13} aria-hidden="true" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="learn-page" ref={pageRef}>
      <div className="learn-shell">
        <div className="skill-shell">
          <header className="skill-catalog-head">
            <div>
              <h1>
                {t('Mendengarkan', 'Listening')} {courseLevel(course)}
              </h1>
              <p className="skill-catalog-sub">
                {t(
                  `${catalog?.completed ?? 0} dari ${catalog?.total ?? 0} set selesai`,
                  `${catalog?.completed ?? 0} of ${catalog?.total ?? 0} sets completed`
                )}
              </p>
            </div>

            {availableMondai.length > 1 && (
              <div className="skill-filter-bar" role="group" aria-label={t('Filter Mondai', 'Filter Mondai')}>
                <button
                  type="button"
                  className="skill-filter-btn"
                  aria-pressed={mondaiFilter === 'all'}
                  onClick={() => setMondaiFilter('all')}
                >
                  {t('Semua', 'All')}
                  <span className="skill-filter-count">{catalog?.sets.length ?? 0}</span>
                </button>
                {availableMondai.map((mondai) => {
                  const count = (catalog?.sets ?? []).filter((s) => s.mondai === mondai).length;
                  return (
                    <button
                      key={mondai}
                      type="button"
                      className="skill-filter-btn"
                      aria-pressed={mondaiFilter === mondai}
                      onClick={() => setMondaiFilter(mondai)}
                    >
                      {listeningMondaiLabel(mondai, language, true)}
                      <span className="skill-filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </header>

          {error && (
            <p className="learn-error" role="alert">
              {error}
            </p>
          )}

          <div className="skill-catalog-grid">
            {filteredSets.map((set) => {
              const best = bestProgressScore(set.progress);
              const meta = [
                listeningMondaiLabel(set.mondai, language, true),
                set.unitRange?.label ?? `${set.unitRange.from}–${set.unitRange.to}`,
              ]
                .filter(Boolean)
                .join(' · ');

              return (
                <article key={set.id} className="skill-card">
                  <div className="skill-card-top">
                    <div className="skill-card-meta-row">
                      <span>{meta}</span>
                      {set.progress.completed && (
                        <span className="skill-card-done">
                          <Check size={13} aria-hidden="true" />
                          {best !== null ? `${best}%` : t('Selesai', 'Done')}
                        </span>
                      )}
                    </div>
                    <h2 className="skill-card-title">{set.title}</h2>
                    {set.subtitle && <p className="skill-card-desc">{set.subtitle}</p>}
                  </div>

                  <div className="skill-card-footer">
                    <span className="skill-card-stats">
                      {set.questionCount} {t('soal', 'questions')} · ~{set.estimatedMinutes} {t('mnt', 'min')}
                    </span>
                    <div className="skill-card-actions">
                      <button
                        type="button"
                        className="primary-button skill-btn-sm"
                        disabled={loading}
                        onClick={() => void openSet(set.id, 'practice', true)}
                      >
                        {t('Latihan', 'Practice')}
                      </button>
                      <button
                        type="button"
                        className="secondary-button skill-btn-sm"
                        disabled={loading}
                        onClick={() => void openSet(set.id, 'exam', true)}
                      >
                        {t('Ujian', 'Exam')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
