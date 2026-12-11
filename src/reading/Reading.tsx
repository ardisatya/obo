import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Languages,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { courseLevel, type LearnCourseId } from '../learn-shared';
import type {
  ReadingBlock,
  ReadingCatalog,
  ReadingMode,
  ReadingOptionId,
  ReadingQuestionState,
  ReadingSession,
  ReadingTextSpan,
} from '../reading-shared';
import { Japanese, LessonText } from '../LearnJapanese';
import { useLanguage } from '../language';
import {
  READING_GENRE_ORDER,
  bestProgressScore,
  findNextItemId,
  formatCountdown,
  formatOptionNumber,
  readingFormatLabel,
  readingGenreLabel,
  type ReadingGenreFilter,
} from './skill-helpers';
import GlossaryPanel from './GlossaryPanel';
import './skill-tracks.css';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: ReadingCatalog | null;
  onOpenGrammar: (objectiveId: string) => void;
  onExamLockChange?: (locked: boolean) => void;
};

function renderSpans(spans: ReadingTextSpan[], underlineIds: Set<string>, evidenceIds: Set<string>) {
  return spans.map((span, idx) => {
    const isUnderline = Boolean(span.id && underlineIds.has(span.id));
    const isEvidence = Boolean(span.id && evidenceIds.has(span.id));
    const classes = [
      isUnderline ? 'reading-span-underline' : '',
      isEvidence ? 'reading-span-evidence' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <span key={span.id ?? idx} className={classes || undefined}>
        <Japanese text={span.text} />
      </span>
    );
  });
}

function rowHasEvidence(cells: ReadingTextSpan[][], evidenceIds: Set<string>): boolean {
  if (!evidenceIds.size) return false;
  return cells.some((cell) => cell.some((s) => Boolean(s.id && evidenceIds.has(s.id))));
}

export default function Reading({ course, active, initialCatalog, onOpenGrammar, onExamLockChange }: Props) {
  const { language, t } = useLanguage();
  const [catalog, setCatalog] = useState<ReadingCatalog | null>(initialCatalog ?? null);
  const [genreFilter, setGenreFilter] = useState<ReadingGenreFilter>('all');
  const [session, setSession] = useState<ReadingSession | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showAllDistractors, setShowAllDistractors] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [grammarOpen, setGrammarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remainingSec, setRemainingSec] = useState<number | null>(null);
  const [timedOutNotice, setTimedOutNotice] = useState(false);
  const autoSubmittedSessionRef = useRef<string | null>(null);
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0 });
  }, [session?.id]);

  useEffect(() => {
    setCatalog(initialCatalog ?? null);
    setSession(null);
    setGenreFilter('all');
    setActiveIndex(0);
    setRemainingSec(null);
    setTimedOutNotice(false);
    autoSubmittedSessionRef.current = null;
    setError('');
  }, [course, initialCatalog]);

  useEffect(() => {
    if (!active || catalog) return;
    void window.obo.reading.catalog(course).then(setCatalog).catch((e) => setError(String(e)));
  }, [active, course, catalog]);

  useEffect(() => {
    const locked = Boolean(session && session.mode === 'exam' && !session.submitted);
    onExamLockChange?.(locked);
  }, [session, onExamLockChange]);

  useEffect(() => () => onExamLockChange?.(false), [onExamLockChange]);

  const refreshCatalog = useCallback(async () => {
    try {
      const next = await window.obo.reading.catalog(course);
      setCatalog(next);
    } catch {
      // ignore background refresh error
    }
  }, [course]);

  async function openPassage(passageId: string, mode: ReadingMode, fresh = true) {
    setLoading(true);
    setError('');
    try {
      const next = await window.obo.reading.start(course, passageId, mode, fresh);
      setSession(next);
      setActiveIndex(0);
      setShowTranslation(false);
      setShowAllDistractors(false);
      setGlossaryOpen(false);
      setGrammarOpen(false);
      setTimedOutNotice(false);
      autoSubmittedSessionRef.current = null;
      setRemainingSec(next.mode === 'exam' && !next.submitted ? Math.max(60, (next.estimatedMinutes || 5) * 60) : null);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  async function chooseOption(questionId: string, optionId: ReadingOptionId) {
    if (!session) return;
    setError('');
    try {
      const next = await window.obo.reading.answer({ sessionId: session.id, questionId, optionId });
      setSession({ ...next });
      setShowAllDistractors(false);
      if (next.completed) {
        void refreshCatalog();
      }
    } catch (e) {
      setError(String(e));
    }
  }

  const submitExam = useCallback(
    async (autoTimedOut = false) => {
      if (!session) return;
      setError('');
      try {
        const next = await window.obo.reading.submitExam({ sessionId: session.id });
        setSession({ ...next });
        setRemainingSec(null);
        if (autoTimedOut) setTimedOutNotice(true);
        void refreshCatalog();
      } catch (e) {
        setError(String(e));
      }
    },
    [session, refreshCatalog],
  );

  // Authentic JLPT Reading Exam countdown timer
  useEffect(() => {
    if (!active || !session || session.mode !== 'exam' || session.submitted || remainingSec === null) return;
    if (remainingSec <= 0) {
      if (autoSubmittedSessionRef.current !== session.id) {
        autoSubmittedSessionRef.current = session.id;
        void submitExam(true);
      }
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [active, session, remainingSec, submitExam]);

  const availableGenres = useMemo(() => {
    const present = new Set((catalog?.passages ?? []).map((p) => p.genre));
    return READING_GENRE_ORDER.filter((g) => present.has(g));
  }, [catalog]);

  const filteredPassages = useMemo(() => {
    const all = catalog?.passages ?? [];
    if (genreFilter === 'all') return all;
    return all.filter((p) => p.genre === genreFilter);
  }, [catalog, genreFilter]);

  if (session) {
    const currentQuestion: ReadingQuestionState | undefined = session.questions[activeIndex] ?? session.questions[0];
    const examLocked = session.mode === 'exam' && !session.submitted;
    const canRevealAids = !examLocked;
    const revealed = Boolean(
      currentQuestion && (session.submitted || (session.mode === 'practice' && currentQuestion.answered))
    );
    const underlineIds = new Set(currentQuestion?.underlineSpanIds ?? []);
    const evidenceIds = new Set(revealed ? currentQuestion?.evidenceSpanIds ?? [] : []);
    const answeredCount = session.questions.filter((q) => Boolean(q.selectedOptionId)).length;
    const nextPassageId = findNextItemId(catalog?.passages ?? [], session.passageId);

    const metaParts = [
      readingGenreLabel(session.genre, language),
      readingFormatLabel(session.format, language),
      session.unitRange?.label ?? (session.unitRange ? `${session.unitRange.from}–${session.unitRange.to}` : ''),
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
                    setSession(null);
                    void refreshCatalog();
                  }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  {t('Semua wacana', 'All passages')}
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
                      if (session.mode !== 'practice') void openPassage(session.passageId, 'practice', true);
                    }}
                  >
                    {t('Latihan', 'Practice')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={session.mode === 'exam'}
                    disabled={loading}
                    onClick={() => {
                      if (session.mode !== 'exam') void openPassage(session.passageId, 'exam', true);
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
                  <div className="skill-exam-status">
                    {remainingSec !== null && (
                      <span
                        className={`skill-exam-timer${remainingSec <= 60 ? ' is-warning' : ''}`}
                        role="timer"
                        aria-live="off"
                      >
                        <Clock size={14} aria-hidden="true" />
                        {formatCountdown(remainingSec)}
                      </span>
                    )}
                    <span className="skill-exam-note">
                      {t('Mode Ujian · Furigana & bantuan dikunci', 'Exam Mode · Furigana & aids locked')}
                    </span>
                  </div>
                )}
              </div>
            </header>

            {error && (
              <p className="learn-error" role="alert">
                {error}
              </p>
            )}

            {session.completed && session.score && (
              <div className="skill-recap-card" role="status">
                <div className="skill-recap-score">
                  <span className="skill-recap-num">
                    {session.score.correct} / {session.score.total} · {session.score.percent}%
                  </span>
                  <span className="skill-recap-label">
                    {timedOutNotice
                      ? t(
                          'Waktu ujian habis — jawaban Anda dikumpulkan otomatis dan bukti kalimat kini ditandai.',
                          'Time is up — your answers were submitted automatically and evidence spans are now highlighted.',
                        )
                      : session.mode === 'exam'
                        ? t('Ujian selesai — bukti kalimat kini ditandai di teks.', 'Exam complete — evidence spans are now highlighted in the text.')
                        : t('Latihan selesai — tinjau bukti kalimat atau lanjut ke wacana berikutnya.', 'Practice complete — review the evidence or move to the next passage.')}
                  </span>
                </div>
                <div className="skill-recap-actions">
                  <button
                    type="button"
                    className="secondary-button skill-btn-sm"
                    onClick={() => void openPassage(session.passageId, session.mode, true)}
                  >
                    <RotateCcw size={13} aria-hidden="true" /> {t('Ulangi', 'Retry')}
                  </button>
                  {session.mode === 'practice' && (
                    <button
                      type="button"
                      className="secondary-button skill-btn-sm"
                      onClick={() => void openPassage(session.passageId, 'exam', true)}
                    >
                      {t('Coba Mode Ujian', 'Try Exam Mode')}
                    </button>
                  )}
                  {nextPassageId && (
                    <button
                      type="button"
                      className="primary-button skill-btn-sm"
                      onClick={() => void openPassage(nextPassageId, session.mode, true)}
                    >
                      {t('Wacana Berikutnya', 'Next Passage')} <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="reading-workspace">
              {/* Document Panel */}
              <article className="reading-document-panel" aria-label={t('Teks bacaan', 'Reading passage')}>
                {session.documentHeader && (
                  <header className="reading-doc-header">
                    {session.documentHeader.badge && (
                      <span className="reading-doc-badge">
                        <Japanese text={session.documentHeader.badge} />
                      </span>
                    )}
                    {session.documentHeader.title && (
                      <h2 className="reading-doc-title">
                        <Japanese text={session.documentHeader.title} />
                      </h2>
                    )}
                    {(session.documentHeader.from ||
                      session.documentHeader.to ||
                      session.documentHeader.date ||
                      session.documentHeader.subject) && (
                      <div className="reading-doc-fields">
                        {session.documentHeader.to && (
                          <div className="reading-doc-field">
                            <strong>{t('Kepada', 'To')}:</strong>
                            <Japanese text={session.documentHeader.to} />
                          </div>
                        )}
                        {session.documentHeader.from && (
                          <div className="reading-doc-field">
                            <strong>{t('Dari', 'From')}:</strong>
                            <Japanese text={session.documentHeader.from} />
                          </div>
                        )}
                        {session.documentHeader.date && (
                          <div className="reading-doc-field">
                            {!/[:：]/.test(session.documentHeader.date) && <strong>{t('Tanggal', 'Date')}:</strong>}
                            <Japanese text={session.documentHeader.date} />
                          </div>
                        )}
                        {session.documentHeader.subject && (
                          <div className="reading-doc-field">
                            <strong>{t('Subjek', 'Subject')}:</strong>
                            <Japanese text={session.documentHeader.subject} />
                          </div>
                        )}
                      </div>
                    )}
                  </header>
                )}

                <div className="reading-doc-body">
                  {session.blocks.length > 0 ? (
                    session.blocks.map((block: ReadingBlock) => {
                      if (block.type === 'paragraph') {
                        return (
                          <div key={block.id} className="reading-block-card">
                            <p className="reading-paragraph">
                              {renderSpans(block.spans, underlineIds, evidenceIds)}
                            </p>
                            {showTranslation && canRevealAids && block.translation && (
                              <p className="reading-translation">{block.translation}</p>
                            )}
                          </div>
                        );
                      }
                      if (block.type === 'table') {
                        return (
                          <div key={block.id} className="reading-block-card">
                            <div className="reading-table-wrap">
                              {block.caption && (
                                <div className="reading-table-caption">
                                  <Japanese text={block.caption} />
                                </div>
                              )}
                              <table className="reading-table">
                                <thead>
                                  <tr>
                                    {block.headers.map((h, i) => (
                                      <th key={i}>
                                        <Japanese text={h} />
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {block.rows.map((row) => (
                                    <tr
                                      key={row.id}
                                      className={rowHasEvidence(row.cells, evidenceIds) ? 'has-evidence' : undefined}
                                    >
                                      {row.cells.map((cell, ci) => (
                                        <td key={ci}>{renderSpans(cell, underlineIds, evidenceIds)}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            {showTranslation && canRevealAids && block.rows.some((r) => r.translation) && (
                              <div className="reading-table-translations">
                                {block.rows.map((row) =>
                                  row.translation ? (
                                    <p key={row.id} className="reading-translation">
                                      {row.translation}
                                    </p>
                                  ) : null
                                )}
                              </div>
                            )}
                          </div>
                        );
                      }
                      return (
                        <div key={block.id} className="reading-block-card">
                          <div className="reading-notes-box">
                            {block.title && (
                              <div className="reading-notes-title">
                                <Japanese text={block.title} />
                              </div>
                            )}
                            <ul className="reading-notes-list">
                              {block.items.map((item) => (
                                <li key={item.id}>
                                  {renderSpans(item.spans, underlineIds, evidenceIds)}
                                  {showTranslation && canRevealAids && item.translation && (
                                    <p className="reading-translation" style={{ marginTop: 6 }}>
                                      {item.translation}
                                    </p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="reading-paragraph">
                      <Japanese text={session.body} />
                    </p>
                  )}
                </div>
              </article>

              {/* Interactive Question & Aids Panel */}
              <div className="skill-question-column">
                <div className="skill-qnav" role="navigation" aria-label={t('Navigasi soal', 'Question navigation')}>
                  {session.questions.map((q, idx) => {
                    const isRev = session.submitted || (session.mode === 'practice' && q.answered);
                    const stateClass =
                      idx === activeIndex
                        ? 'is-current'
                        : isRev
                          ? q.correct
                            ? 'is-correct'
                            : 'is-wrong'
                          : q.selectedOptionId
                            ? 'is-answered'
                            : '';
                    return (
                      <button
                        key={q.id}
                        type="button"
                        className={`skill-qnav-btn ${stateClass}`.trim()}
                        aria-current={idx === activeIndex ? 'step' : undefined}
                        onClick={() => {
                          setActiveIndex(idx);
                          setShowAllDistractors(false);
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {currentQuestion && (
                  <div className="skill-question-card">
                    <div className="skill-question-head">
                      <span>
                        {t('Soal', 'Question')} {activeIndex + 1} / {session.questions.length}
                      </span>
                      {session.mode === 'exam' && !session.submitted && (
                        <span>
                          {answeredCount} / {session.questions.length} {t('terjawab', 'answered')}
                        </span>
                      )}
                    </div>

                    <p className="skill-prompt">
                      <Japanese text={currentQuestion.prompt} />
                    </p>
                    {showTranslation && canRevealAids && currentQuestion.promptTranslation && (
                      <p className="skill-prompt-tr">{currentQuestion.promptTranslation}</p>
                    )}

                    <div className="skill-options">
                      {currentQuestion.options.map((opt, idx) => {
                        const isSelected = currentQuestion.selectedOptionId === opt.id;
                        const isCorrectOpt = revealed && currentQuestion.correctOptionId === opt.id;
                        const isWrongSelected = revealed && isSelected && currentQuestion.correctOptionId !== opt.id;
                        const btnClass = [
                          'skill-option-btn',
                          isCorrectOpt ? 'is-correct' : isWrongSelected ? 'is-wrong' : isSelected ? 'is-selected' : '',
                        ]
                          .filter(Boolean)
                          .join(' ');
                        const locked = session.submitted || (session.mode === 'practice' && Boolean(currentQuestion.answered));
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={btnClass}
                            disabled={locked}
                            onClick={() => void chooseOption(currentQuestion.id, opt.id)}
                          >
                            <span className="skill-option-key">{formatOptionNumber(opt.id, idx)}</span>
                            <span>
                              <Japanese text={opt.text} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {revealed && (
                      <div className={`skill-feedback ${currentQuestion.correct ? 'is-correct' : 'is-wrong'}`}>
                        <div className="skill-feedback-title">
                          {currentQuestion.correct ? (
                            <>
                              <CheckCircle2 size={16} aria-hidden="true" />
                              {t('Jawaban tepat', 'Correct answer')}
                            </>
                          ) : (
                            <>
                              <XCircle size={16} aria-hidden="true" />
                              {t('Belum tepat', 'Not quite')} · {t('Kunci:', 'Answer:')}{' '}
                              {currentQuestion.correctOptionId
                                ? formatOptionNumber(
                                    currentQuestion.correctOptionId,
                                    currentQuestion.options.findIndex((o) => o.id === currentQuestion.correctOptionId)
                                  )
                                : '-'}
                            </>
                          )}
                        </div>
                        {currentQuestion.explanation && (
                          <p className="skill-feedback-body">
                            <LessonText text={currentQuestion.explanation} />
                          </p>
                        )}
                        {currentQuestion.optionFeedback && Object.keys(currentQuestion.optionFeedback).length > 0 && (
                          <div className="skill-option-notes">
                            {currentQuestion.options
                              .filter(
                                (opt) =>
                                  showAllDistractors ||
                                  opt.id === currentQuestion.selectedOptionId ||
                                  opt.id === currentQuestion.correctOptionId
                              )
                              .map((opt, idx) => {
                                const note = currentQuestion.optionFeedback?.[opt.id];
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
                                  : t('Lihat analisis semua pilihan', 'View all 4 option notes')}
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
                          setActiveIndex((i) => Math.max(0, i - 1));
                          setShowAllDistractors(false);
                        }}
                      >
                        <ArrowLeft size={13} aria-hidden="true" /> {t('Sebelumnya', 'Previous')}
                      </button>

                      {session.mode === 'exam' && !session.submitted ? (
                        activeIndex + 1 < session.questions.length ? (
                          <button
                            type="button"
                            className="secondary-button skill-btn-sm"
                            onClick={() => setActiveIndex((i) => Math.min(session.questions.length - 1, i + 1))}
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

                    {session.mode === 'exam' && !session.submitted && activeIndex + 1 < session.questions.length && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="button" className="primary-button skill-btn-sm" onClick={() => void submitExam()}>
                          {t('Kumpulkan Ujian', 'Submit Exam')} ({answeredCount}/{session.questions.length})
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {canRevealAids && session.glossary.length > 0 && (
                  <GlossaryPanel
                    course={course}
                    sourceLabel={`JLPT ${courseLevel(course)} · ${session.title}`}
                    entries={session.glossary}
                    open={glossaryOpen}
                    onToggle={() => setGlossaryOpen((v) => !v)}
                  />
                )}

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
                              onClick={() => onOpenGrammar(link.objectiveId)}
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
              </div>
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
                {t('Membaca', 'Reading')} {courseLevel(course)}
              </h1>
              <p className="skill-catalog-sub">
                {t(
                  `${catalog?.completed ?? 0} dari ${catalog?.total ?? 0} wacana selesai`,
                  `${catalog?.completed ?? 0} of ${catalog?.total ?? 0} passages completed`
                )}
              </p>
            </div>

            {availableGenres.length > 1 && (
              <div className="skill-filter-bar" role="group" aria-label={t('Filter jenis wacana', 'Filter passage format')}>
                <button
                  type="button"
                  className="skill-filter-btn"
                  aria-pressed={genreFilter === 'all'}
                  onClick={() => setGenreFilter('all')}
                >
                  {t('Semua', 'All')}
                  <span className="skill-filter-count">{catalog?.passages.length ?? 0}</span>
                </button>
                {availableGenres.map((genre) => {
                  const count = (catalog?.passages ?? []).filter((p) => p.genre === genre).length;
                  return (
                    <button
                      key={genre}
                      type="button"
                      className="skill-filter-btn"
                      aria-pressed={genreFilter === genre}
                      onClick={() => setGenreFilter(genre)}
                    >
                      {readingGenreLabel(genre, language)}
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
            {filteredPassages.map((p) => {
              const best = bestProgressScore(p.progress);
              const meta = [
                readingGenreLabel(p.genre, language),
                readingFormatLabel(p.format, language),
                p.unitRange?.label ?? (p.unitRange ? `${p.unitRange.from}–${p.unitRange.to}` : ''),
              ]
                .filter(Boolean)
                .join(' · ');

              return (
                <Fragment key={p.id}>
                  <article className="skill-card">
                    <div className="skill-card-top">
                      <div className="skill-card-meta-row">
                        <span>{meta}</span>
                        {p.progress.completed && (
                          <span className="skill-card-done">
                            <Check size={13} aria-hidden="true" />
                            {best !== null ? `${best}%` : t('Selesai', 'Done')}
                          </span>
                        )}
                      </div>
                      <h2 className="skill-card-title">{p.title}</h2>
                      {p.subtitle && <p className="skill-card-desc">{p.subtitle}</p>}
                    </div>

                    <div className="skill-card-footer">
                      <span className="skill-card-stats">
                        {p.questionCount} {t('soal', 'questions')} · ~{p.estimatedMinutes} {t('mnt', 'min')}
                      </span>
                      <div className="skill-card-actions">
                        <button
                          type="button"
                          className="primary-button skill-btn-sm"
                          disabled={loading}
                          onClick={() => void openPassage(p.id, 'practice', true)}
                        >
                          {t('Latihan', 'Practice')}
                        </button>
                        <button
                          type="button"
                          className="secondary-button skill-btn-sm"
                          disabled={loading}
                          onClick={() => void openPassage(p.id, 'exam', true)}
                        >
                          {t('Ujian', 'Exam')}
                        </button>
                      </div>
                    </div>
                  </article>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
