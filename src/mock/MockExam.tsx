import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Coffee, Send } from 'lucide-react';
import type { LearnCourseId } from '../learn-shared';
import type {
  MockCatalog,
  MockExamData,
  MockExamSummary,
  MockHistoryItem,
  MockMode,
  MockPracticeCheckFeedback,
  MockSessionState,
} from '../mock-shared';
import { useLanguage } from '../language';
import MockCatalogView from './MockCatalogView';
import MockQuestionRenderer from './MockQuestionRenderer';
import MockScoreReport from './MockScoreReport';
import './mock-exam.css';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: MockCatalog | null;
  initialHistory?: MockHistoryItem[];
  onOpenGrammar: (objectiveId: string) => void;
  onOpenSettings: () => void;
  onExamLockChange?: (locked: boolean) => void;
};

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function MockExam({
  course,
  active,
  initialCatalog,
  initialHistory,
  onOpenGrammar,
  onExamLockChange,
}: Props) {
  const { t } = useLanguage();
  const [selectedCourse, setSelectedCourse] = useState<LearnCourseId>(course);
  const [mode, setMode] = useState<MockMode>('exam');
  const [catalog, setCatalog] = useState<MockCatalog | null>(initialCatalog ?? null);
  const [history, setHistory] = useState<MockHistoryItem[]>(initialHistory ?? []);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [startingExamId, setStartingExamId] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Active session state
  const [session, setSession] = useState<MockSessionState | null>(null);
  const [exam, setExam] = useState<MockExamData | null>(null);
  const [qIdxInSection, setQIdxInSection] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [practiceFeedbacks, setPracticeFeedbacks] = useState<Record<string, MockPracticeCheckFeedback>>({});
  const [confirmExit, setConfirmExit] = useState(false);

  const sessionRef = useRef<MockSessionState | null>(null);
  sessionRef.current = session;
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSubmittedSecRef = useRef<string | null>(null);

  // Sync top-bar course switch when not inside an active exam
  useEffect(() => {
    setSelectedCourse(course);
    if (course === initialCatalog?.courseId) {
      setCatalog(initialCatalog);
    }
    if (initialHistory) {
      setHistory(initialHistory);
    }
    setSession(null);
    setExam(null);
  }, [course, initialCatalog, initialHistory]);

  const refreshCatalog = useCallback(async (targetCourse: LearnCourseId) => {
    setLoadingCatalog(true);
    setError('');
    try {
      const [cat, hist] = await Promise.all([
        window.obo.mock.catalog(targetCourse),
        window.obo.mock.history('*', targetCourse),
      ]);
      setCatalog(cat);
      setHistory(hist);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    if (!catalog || catalog.courseId !== selectedCourse) {
      void refreshCatalog(selectedCourse);
    }
  }, [active, selectedCourse, catalog, refreshCatalog]);

  // Lock furigana in parent shell strictly while in active Strict Exam runner
  const shouldLockFurigana = Boolean(active && session && session.status === 'in_progress' && session.mode === 'exam');
  useEffect(() => {
    onExamLockChange?.(shouldLockFurigana);
  }, [shouldLockFurigana, onExamLockChange]);

  useEffect(() => {
    return () => {
      onExamLockChange?.(false);
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [onExamLockChange]);

  // Schedule debounced persistence of answers / flags / timer / audio plays
  const queueDraftSave = useCallback((nextSession: MockSessionState) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void window.obo.mock
        .saveDraft({
          sessionId: nextSession.id,
          answers: nextSession.answers,
          starDrafts: nextSession.starDrafts,
          flagged: nextSession.flagged,
          remainingSec: nextSession.remainingSec,
          audioPlays: nextSession.audioPlays,
        })
        .catch(() => {});
    }, 450);
  }, []);

  const handleSubmitSection = useCallback(
    async (forceFinish = false) => {
      const cur = sessionRef.current;
      if (!cur || submitting) return;
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      setSubmitting(true);
      setError('');
      try {
        const updated = await window.obo.mock.submitSection({
          sessionId: cur.id,
          sectionIndex: cur.sectionIndex,
          answers: cur.answers,
          starDrafts: cur.starDrafts,
          flagged: cur.flagged,
          remainingSec: cur.remainingSec,
          audioPlays: cur.audioPlays,
          forceFinish,
        });
        setSession(updated.session);
        setExam(updated.exam);
        setQIdxInSection(0);
        if (updated.session.status === 'completed') {
          void refreshCatalog(updated.session.courseId);
        }
      } catch (e) {
        setError(String(e));
      } finally {
        setSubmitting(false);
      }
    },
    [submitting, refreshCatalog]
  );

  // Live 1-second countdown timer in Strict Exam mode
  useEffect(() => {
    if (!active || !session || session.status !== 'in_progress' || session.mode !== 'exam') return;
    const secIdx = session.sectionIndex;
    const tick = setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.status !== 'in_progress' || prev.sectionIndex !== secIdx) return prev;
        const currentRem = prev.remainingSec[secIdx] ?? 0;
        if (currentRem <= 1) {
          const autoKey = `${prev.id}:${secIdx}`;
          if (autoSubmittedSecRef.current !== autoKey) {
            autoSubmittedSecRef.current = autoKey;
            setTimeout(() => void handleSubmitSection(false), 0);
          }
          return { ...prev, remainingSec: { ...prev.remainingSec, [secIdx]: 0 } };
        }
        const nextRem = currentRem - 1;
        const next = { ...prev, remainingSec: { ...prev.remainingSec, [secIdx]: nextRem } };
        if (nextRem % 15 === 0) {
          void window.obo.mock
            .saveDraft({ sessionId: prev.id, remainingSec: next.remainingSec })
            .catch(() => {});
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(tick);
  }, [active, session?.id, session?.status, session?.mode, session?.sectionIndex, handleSubmitSection]);

  const sectionQuestions = useMemo(() => {
    if (!exam || !session) return [];
    return exam.questions.filter((q) => q.sectionIndex === session.sectionIndex);
  }, [exam, session?.sectionIndex]);

  const currentQuestion = sectionQuestions[qIdxInSection] ?? sectionQuestions[0] ?? null;

  // Keyboard shortcuts during runner (1-4 select, Left/Right navigate, F flag)
  useEffect(() => {
    if (!active || !session || session.status !== 'in_progress' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setQIdxInSection((i) => Math.min(sectionQuestions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setQIdxInSection((i) => Math.max(0, i - 1));
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const opt = currentQuestion.options[Number(e.key) - 1];
        if (opt) {
          e.preventDefault();
          setSession((prev) => {
            if (!prev) return prev;
            const next = { ...prev, answers: { ...prev.answers, [currentQuestion.id]: opt.id } };
            queueDraftSave(next);
            return next;
          });
        }
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setSession((prev) => {
          if (!prev) return prev;
          const set = new Set(prev.flagged);
          if (set.has(currentQuestion.id)) set.delete(currentQuestion.id);
          else set.add(currentQuestion.id);
          const next = { ...prev, flagged: [...set] };
          queueDraftSave(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, session?.status, currentQuestion, sectionQuestions.length, queueDraftSave]);

  async function handleStartExam(summary: MockExamSummary, opts: { resume: boolean; fresh: boolean }) {
    setStartingExamId(summary.id);
    setError('');
    setPracticeFeedbacks({});
    setConfirmExit(false);
    autoSubmittedSecRef.current = null;
    try {
      const payload = await window.obo.mock.start({
        courseId: selectedCourse,
        examId: summary.id,
        mode,
        resume: opts.resume,
        fresh: opts.fresh,
      });
      setSession(payload.session);
      setExam(payload.exam);
      setQIdxInSection(0);
    } catch (e) {
      setError(String(e));
    } finally {
      setStartingExamId(null);
    }
  }

  async function handleOpenHistory(item: MockHistoryItem) {
    setError('');
    setPracticeFeedbacks({});
    try {
      const payload = await window.obo.mock.session(item.id, item.courseId);
      if (payload) {
        setSession(payload.session);
        setExam(payload.exam);
        setQIdxInSection(0);
      }
    } catch (e) {
      setError(String(e));
    }
  }

  async function handleAdvanceBreak() {
    if (!session) return;
    setSubmitting(true);
    setError('');
    try {
      const updated = await window.obo.mock.advanceBreak(session.id, session.courseId);
      setSession(updated.session);
      setExam(updated.exam);
      setQIdxInSection(0);
    } catch (e) {
      setError(String(e));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCheckPractice(questionId: string) {
    const cur = sessionRef.current;
    if (!cur || cur.mode !== 'practice') return;
    setCheckingId(questionId);
    try {
      const res = await window.obo.mock.saveDraft({
        sessionId: cur.id,
        answers: cur.answers,
        starDrafts: cur.starDrafts,
        flagged: cur.flagged,
        checkQuestionId: questionId,
      });
      setSession((prev) => (prev ? { ...prev, checkedIds: res.checkedIds } : prev));
      if (res.feedback) {
        setPracticeFeedbacks((prev) => ({ ...prev, [questionId]: res.feedback! }));
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setCheckingId(null);
    }
  }

  function handleBackToCatalog() {
    if (session && session.status === 'in_progress') {
      void window.obo.mock
        .saveDraft({
          sessionId: session.id,
          answers: session.answers,
          starDrafts: session.starDrafts,
          flagged: session.flagged,
          remainingSec: session.remainingSec,
          audioPlays: session.audioPlays,
        })
        .catch(() => {});
    }
    setSession(null);
    setExam(null);
    setConfirmExit(false);
    void refreshCatalog(selectedCourse);
  }

  // 1. Score Report View (completed session)
  if (session && exam && session.status === 'completed') {
    const matchingSummary = catalog?.exams.find((e) => e.id === exam.id);
    return (
      <section className="learn-page">
        <div className="learn-shell">
          <MockScoreReport
            session={session}
            exam={exam}
            onBackCatalog={handleBackToCatalog}
            onRetake={() => {
              if (matchingSummary) {
                void handleStartExam(matchingSummary, { resume: false, fresh: true });
              } else {
                handleBackToCatalog();
              }
            }}
            onOpenGrammar={onOpenGrammar}
          />
        </div>
      </section>
    );
  }

  // 2. Inter-Section Break View
  if (session && exam && session.status === 'break') {
    const prevSec = exam.sections[Math.max(0, session.sectionIndex - 1)];
    const nextSec = exam.sections[session.sectionIndex];
    return (
      <section className="learn-page">
        <div className="learn-shell">
          <div className="mock-break-card">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--mint-ink)', fontWeight: 700, fontSize: 13 }}>
              <Coffee size={16} aria-hidden="true" />
              {t('Jeda Antarseksi', 'Inter-Section Break')}
            </div>
            <h2>{t(`${prevSec?.title ?? 'Seksi Sebelumnya'} Selesai`, `${prevSec?.title ?? 'Previous Section'} Submitted`)}</h2>
            <p>
              {t(
                'Jawaban Anda pada seksi sebelumnya telah tersimpan. Tarik napas sejenak sebelum memulai seksi berikutnya.',
                'Your answers from the previous section have been saved. Take a brief breather before starting the next section.'
              )}
            </p>
            {nextSec && (
              <div className="mock-break-next">
                <strong style={{ color: 'var(--ink)', fontSize: 15 }}>{nextSec.title}</strong>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                  {nextSec.titleJa} · {Math.round(nextSec.durationSec / 60)} {t('menit', 'min')} ·{' '}
                  {nextSec.questionCount} {t('soal', 'questions')}
                </span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{nextSec.description}</span>
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="primary-button"
                disabled={submitting}
                onClick={() => void handleAdvanceBreak()}
              >
                {t('Mulai Seksi Berikutnya', 'Start Next Section')}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button type="button" className="secondary-button" onClick={handleBackToCatalog}>
                {t('Simpan & Keluar Sementara', 'Save & Exit for Now')}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 3. Active Runner View
  if (session && exam && currentQuestion) {
    const activeSec = exam.sections[session.sectionIndex];
    const remaining = session.remainingSec[session.sectionIndex] ?? activeSec?.durationSec ?? 0;
    const isWarning = session.mode === 'exam' && remaining > 0 && remaining <= 300;
    const answeredInSection = sectionQuestions.filter((q) => Boolean(session.answers[q.id])).length;
    const isLastSection = session.sectionIndex >= exam.sections.length - 1;

    const clozePassage = currentQuestion.clozePassageId
      ? exam.clozePassages.find((p) => p.id === currentQuestion.clozePassageId)
      : undefined;
    const readingPassage = currentQuestion.readingPassageId
      ? exam.readingPassages.find((p) => p.id === currentQuestion.readingPassageId)
      : undefined;
    const sectionClozeQuestions = clozePassage
      ? sectionQuestions.filter((q) => q.clozePassageId === clozePassage.id)
      : undefined;

    return (
      <section className="learn-page">
        <div className="learn-shell">
          <div className="mock-shell">
            {error && (
              <div className="learn-error" role="alert">
                {error}
              </div>
            )}

            {/* Floating Runner Toolbar */}
            <header className="mock-runner-bar">
              <div className="mock-runner-left">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setConfirmExit((v) => !v)}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  {t('Keluar', 'Exit')}
                </button>
                <div className="mock-runner-title">
                  <strong>{activeSec?.title ?? exam.title}</strong>
                  <span>
                    {exam.title} ·{' '}
                    {session.mode === 'exam' ? t('Mode Ujian Ketat', 'Strict Exam') : t('Mode Latihan', 'Practice')} ·{' '}
                    {t(`Terjawab ${answeredInSection}/${sectionQuestions.length}`, `Answered ${answeredInSection}/${sectionQuestions.length}`)}
                  </span>
                </div>
              </div>

              <div className="mock-runner-right">
                {session.mode === 'exam' && (
                  <div className={`mock-timer${isWarning ? ' is-warning' : ''}`} role="timer" aria-live="off">
                    <Clock size={15} aria-hidden="true" />
                    <span>{formatClock(remaining)}</span>
                  </div>
                )}
                <button
                  type="button"
                  className="primary-button"
                  disabled={submitting}
                  onClick={() => void handleSubmitSection(false)}
                >
                  {isLastSection ? <CheckCircle2 size={15} aria-hidden="true" /> : <Send size={15} aria-hidden="true" />}
                  {submitting
                    ? t('Menyimpan…', 'Submitting…')
                    : isLastSection
                      ? t('Selesaikan & Nilai', 'Finish & Grade')
                      : t('Kumpulkan Seksi', 'Submit Section')}
                </button>
              </div>
            </header>

            {confirmExit && (
              <div className="mock-feedback-box" role="region" aria-label={t('Konfirmasi keluar', 'Exit confirmation')}>
                <div className="mock-feedback-head">
                  <span>
                    {t(
                      'Progres Anda sudah tersimpan otomatis. Ingin keluar ke katalog dan melanjutkannya nanti?',
                      'Your progress is auto-saved. Return to the catalog and resume later?'
                    )}
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="secondary-button" onClick={() => setConfirmExit(false)}>
                      {t('Tetap di Ujian', 'Stay in Exam')}
                    </button>
                    <button type="button" className="primary-button" onClick={handleBackToCatalog}>
                      {t('Keluar ke Katalog', 'Exit to Catalog')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Question Navigator Strip */}
            <nav className="mock-nav-strip" aria-label={t('Navigasi nomor soal', 'Question navigator')}>
              <div className="mock-q-dots">
                {sectionQuestions.map((q, idx) => {
                  const answered = Boolean(session.answers[q.id]);
                  const flagged = session.flagged.includes(q.id);
                  const activeDot = idx === qIdxInSection;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`mock-q-dot${activeDot ? ' is-active' : answered ? ' is-answered' : ''}${flagged ? ' is-flagged' : ''}`}
                      aria-current={activeDot ? 'step' : undefined}
                      onClick={() => setQIdxInSection(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <span className="mock-card-meta">
                {t(`Seksi ${session.sectionIndex + 1} / ${exam.sections.length}`, `Section ${session.sectionIndex + 1} / ${exam.sections.length}`)}
              </span>
            </nav>

            {/* Active Question Renderer */}
            <MockQuestionRenderer
              sessionId={session.id}
              courseId={session.courseId}
              examId={exam.id}
              mode={session.mode}
              question={currentQuestion}
              questionNumber={qIdxInSection + 1}
              totalInSection={sectionQuestions.length}
              clozePassage={clozePassage}
              readingPassage={readingPassage}
              allAnswers={session.answers}
              sectionClozeQuestions={sectionClozeQuestions}
              selectedOptionId={session.answers[currentQuestion.id]}
              starDraft={session.starDrafts[currentQuestion.id]}
              isFlagged={session.flagged.includes(currentQuestion.id)}
              audioPlayCount={session.audioPlays[currentQuestion.id] ?? 0}
              isChecked={session.checkedIds.includes(currentQuestion.id)}
              checkFeedback={practiceFeedbacks[currentQuestion.id] ?? null}
              checking={checkingId === currentQuestion.id}
              onSelectAnswer={(optionId) => {
                setSession((prev) => {
                  if (!prev) return prev;
                  const next = {
                    ...prev,
                    answers: { ...prev.answers, [currentQuestion.id]: optionId },
                  };
                  queueDraftSave(next);
                  return next;
                });
              }}
              onStarDraftChange={(slots) => {
                setSession((prev) => {
                  if (!prev) return prev;
                  const next = {
                    ...prev,
                    starDrafts: { ...prev.starDrafts, [currentQuestion.id]: slots },
                  };
                  queueDraftSave(next);
                  return next;
                });
              }}
              onToggleFlag={() => {
                setSession((prev) => {
                  if (!prev) return prev;
                  const set = new Set(prev.flagged);
                  if (set.has(currentQuestion.id)) set.delete(currentQuestion.id);
                  else set.add(currentQuestion.id);
                  const next = { ...prev, flagged: [...set] };
                  queueDraftSave(next);
                  return next;
                });
              }}
              onAudioPlayStarted={() => {
                setSession((prev) => {
                  if (!prev) return prev;
                  const count = (prev.audioPlays[currentQuestion.id] ?? 0) + 1;
                  const next = {
                    ...prev,
                    audioPlays: { ...prev.audioPlays, [currentQuestion.id]: count },
                  };
                  queueDraftSave(next);
                  return next;
                });
              }}
              onCheckPractice={() => void handleCheckPractice(currentQuestion.id)}
              onOpenGrammar={onOpenGrammar}
            />

            {/* Bottom Prev / Next Controls */}
            <div className="mock-q-footer">
              <button
                type="button"
                className="secondary-button"
                disabled={qIdxInSection <= 0}
                onClick={() => setQIdxInSection((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                {t('Soal Sebelumnya', 'Previous')}
              </button>

              {qIdxInSection < sectionQuestions.length - 1 ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setQIdxInSection((i) => Math.min(sectionQuestions.length - 1, i + 1))}
                >
                  {t('Soal Berikutnya', 'Next')}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  className="primary-button"
                  disabled={submitting}
                  onClick={() => void handleSubmitSection(false)}
                >
                  {isLastSection ? t('Selesaikan & Nilai', 'Finish & Grade') : t('Kumpulkan Seksi Ini', 'Submit Section')}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 4. Default Catalog View
  return (
    <section className="learn-page">
      <div className="learn-shell">
        {error && (
          <div className="learn-error" role="alert" style={{ marginBottom: 16 }}>
            {error}
          </div>
        )}
        <MockCatalogView
          course={selectedCourse}
          onCourseChange={(nextCourse) => {
            setSelectedCourse(nextCourse);
            void refreshCatalog(nextCourse);
          }}
          mode={mode}
          onModeChange={setMode}
          exams={catalog?.exams ?? []}
          history={history}
          loading={loadingCatalog}
          startingExamId={startingExamId}
          onStartExam={(summary, opts) => void handleStartExam(summary, opts)}
          onOpenHistory={(item) => void handleOpenHistory(item)}
        />
      </div>
    </section>
  );
}
