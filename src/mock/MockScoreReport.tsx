import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Japanese } from '../LearnJapanese';
import { courseLevel } from '../learn-shared';
import { ListeningAudioPlayer, type AudioPlaybackState } from '../listening/audio-engine';
import type { MockExamData, MockQuestion, MockSessionState } from '../mock-shared';
import { useLanguage } from '../language';
import { MockOptionVisual, MockSituationIllustration } from './mock-visuals';

type Props = {
  session: MockSessionState;
  exam: MockExamData;
  onBackCatalog: () => void;
  onRetake: () => void;
  onOpenGrammar: (objectiveId: string) => void;
};

type ReviewFilter = 'all' | 'wrong' | 'flagged';
const OPTION_LABELS = ['1', '2', '3', '4'];

function renderPromptWithUnderline(prompt: string, underlinedTarget?: string) {
  if (!underlinedTarget) return <Japanese text={prompt} />;
  const idx = prompt.indexOf(underlinedTarget);
  if (idx < 0) return <Japanese text={prompt} />;
  const before = prompt.slice(0, idx);
  const after = prompt.slice(idx + underlinedTarget.length);
  return (
    <>
      {before && <Japanese text={before} />}
      <span className="mock-underlined">
        <Japanese text={underlinedTarget} />
      </span>
      {after && <Japanese text={after} />}
    </>
  );
}

export default function MockScoreReport({ session, exam, onBackCatalog, onRetake, onOpenGrammar }: Props) {
  const { language, t } = useLanguage();
  const [tab, setTab] = useState<'summary' | 'review'>('summary');
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sectionFilter, setSectionFilter] = useState<number | 'all'>('all');
  const [playingQuestionId, setPlayingQuestionId] = useState<string | null>(null);
  const [audioState, setAudioState] = useState<AudioPlaybackState | null>(null);
  const playerRef = useRef<ListeningAudioPlayer | null>(null);

  useEffect(() => {
    const player = new ListeningAudioPlayer();
    playerRef.current = player;
    return () => {
      player.dispose();
      playerRef.current = null;
    };
  }, []);

  const result = session.result;
  const flaggedSet = useMemo(() => new Set(session.flagged), [session.flagged]);
  const clozeMap = useMemo(() => new Map(exam.clozePassages.map((p) => [p.id, p])), [exam.clozePassages]);
  const readingMap = useMemo(() => new Map(exam.readingPassages.map((p) => [p.id, p])), [exam.readingPassages]);

  const counts = useMemo(() => {
    let wrong = 0;
    let flagged = 0;
    for (const q of exam.questions) {
      const chosen = session.answers[q.id];
      if (!chosen || chosen !== q.answerId) wrong++;
      if (flaggedSet.has(q.id)) flagged++;
    }
    return { all: exam.questions.length, wrong, flagged };
  }, [exam.questions, session.answers, flaggedSet]);

  const filteredQuestions = useMemo(() => {
    return exam.questions.filter((q) => {
      if (sectionFilter !== 'all' && q.sectionIndex !== sectionFilter) return false;
      if (filter === 'wrong') return session.answers[q.id] !== q.answerId;
      if (filter === 'flagged') return flaggedSet.has(q.id);
      return true;
    });
  }, [exam.questions, sectionFilter, filter, session.answers, flaggedSet]);

  function handlePlayReviewAudio(q: MockQuestion) {
    if (!q.listening || !playerRef.current) return;
    if (playingQuestionId === q.id && audioState?.status === 'playing') {
      playerRef.current.stop();
      setPlayingQuestionId(null);
      return;
    }
    setPlayingQuestionId(q.id);
    void playerRef.current.playSequence({
      sessionId: session.id,
      courseId: session.courseId,
      questionId: q.id,
      turns: q.listening.turns.map((turn) => ({
        id: turn.id,
        role: turn.role,
        speaker: turn.speaker ?? turn.role,
        section: turn.choiceOptionId ? ('choice' as const) : ('dialogue' as const),
        text: turn.text,
        translation: turn.translation ?? '',
        pauseAfterMs: turn.pauseAfterMs,
        choiceOptionId: turn.choiceOptionId,
      })),
      speed: 1.0,
      fetchAudio: (req) => window.obo.mock.audio({ ...req, examId: exam.id }),
      onState: setAudioState,
      onComplete: () => setPlayingQuestionId(null),
    });
  }

  if (!result) {
    return (
      <div className="mock-shell">
        <div className="mock-card">
          <p>{t('Laporan skor belum tersedia.', 'Score report is not available yet.')}</p>
          <button type="button" className="secondary-button" onClick={onBackCatalog}>
            <ArrowLeft size={15} aria-hidden="true" />
            {t('Kembali ke Katalog', 'Back to Catalog')}
          </button>
        </div>
      </div>
    );
  }

  const levelLabel = courseLevel(session.courseId);

  return (
    <div className="mock-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <button type="button" className="secondary-button" onClick={onBackCatalog}>
          <ArrowLeft size={15} aria-hidden="true" />
          {t('Katalog Simulasi', 'Mock Catalog')}
        </button>

        <div className="mock-report-tabs" role="tablist" aria-label={t('Tab laporan', 'Report tabs')}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'summary'}
            className="mock-level-btn"
            aria-pressed={tab === 'summary'}
            onClick={() => setTab('summary')}
          >
            {t('Ringkasan Skor (0–180)', 'Score Summary (0–180)')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'review'}
            className="mock-level-btn"
            aria-pressed={tab === 'review'}
            onClick={() => setTab('review')}
          >
            {t(`Tinjauan Soal (${counts.wrong} Salah)`, `Deep Review (${counts.wrong} Wrong)`)}
          </button>
        </div>
      </div>

      {tab === 'summary' ? (
        <>
          <section className="mock-cert-card" aria-label={t('Sertifikat hasil simulasi JLPT', 'JLPT mock score report')}>
            <div className="mock-cert-top">
              <div>
                <div className={`mock-cert-verdict${result.passed ? ' is-pass' : ' is-fail'}`}>
                  {result.passed ? (
                    <>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      {t(`LULUS · JLPT ${levelLabel}`, `PASSED · JLPT ${levelLabel}`)}
                    </>
                  ) : (
                    <>
                      <XCircle size={18} aria-hidden="true" />
                      {t(`BELUM LULUS · JLPT ${levelLabel}`, `NOT PASSED · JLPT ${levelLabel}`)}
                    </>
                  )}
                </div>
                <h2 style={{ margin: '0 0 4px', fontSize: 22, color: 'var(--ink)' }}>{exam.title}</h2>
                <div className="mock-card-meta">
                  {session.mode === 'exam' ? t('Mode Ujian Ketat', 'Strict Exam Mode') : t('Mode Latihan', 'Practice Mode')}
                  {' · '}
                  {t(`Benar ${result.correctCount} dari ${result.totalCount} soal`, `${result.correctCount} of ${result.totalCount} correct`)}
                  {' · '}
                  {t(`Ambang Lulus ${result.passThreshold}/180`, `Pass Threshold ${result.passThreshold}/180`)}
                </div>
              </div>

              <div className="mock-cert-score">
                <strong>{result.totalScore}</strong>
                <span>/ {result.maxScore}</span>
              </div>
            </div>

            {result.totalPassed && !result.allComponentsPassed && (
              <div className="mock-cutoff-alert" role="alert">
                <AlertTriangle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{t('Belum Memenuhi Ambang Batas Komponen:', 'Sectional Cutoff Not Met:')}</strong>{' '}
                  {t(
                    `Skor total Anda (${result.totalScore}/180) telah mencapai batas kelulusan (${result.passThreshold}), namun sesuai aturan resmi JLPT setiap komponen wajib mencapai skor minimal.`,
                    `Your total score (${result.totalScore}/180) meets the overall pass mark (${result.passThreshold}), but official JLPT rules require passing every component's minimum cutoff.`
                  )}
                </div>
              </div>
            )}

            <div className="mock-components-grid">
              {result.components.map((comp) => {
                const pct = Math.min(100, Math.round((comp.score / comp.maxScore) * 100));
                const cutoffPct = Math.round((comp.minPass / comp.maxScore) * 100);
                return (
                  <div key={comp.id} className="mock-comp-card">
                    <div className="mock-comp-head">
                      <span className="mock-comp-label">{language === 'en' ? comp.labelEn : comp.labelId}</span>
                      <span className="mock-comp-score">
                        {comp.score}/{comp.maxScore}
                      </span>
                    </div>
                    <div className="mock-comp-bar-wrap" aria-hidden="true">
                      <div
                        className={`mock-comp-bar-fill${comp.passed ? '' : ' is-fail'}`}
                        style={{ width: `${pct}%` }}
                      />
                      <div
                        className="mock-comp-cutoff-line"
                        style={{ left: `${cutoffPct}%` }}
                        title={t(`Ambang minimal ${comp.minPass}`, `Minimum cutoff ${comp.minPass}`)}
                      />
                    </div>
                    <div className="mock-comp-foot">
                      <span>
                        {t(`Benar ${comp.correct}/${comp.total}`, `Correct ${comp.correct}/${comp.total}`)}
                      </span>
                      <span style={{ color: comp.passed ? 'var(--mint-ink)' : 'var(--danger)', fontWeight: 600 }}>
                        {comp.passed
                          ? t(`Memenuhi (≥ ${comp.minPass})`, `Passed (≥ ${comp.minPass})`)
                          : t(`Di bawah ambang (${comp.minPass})`, `Below cutoff (${comp.minPass})`)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="primary-button" onClick={() => setTab('review')}>
                <ClipboardCheck size={15} aria-hidden="true" />
                {t('Tinjau Pembahasan Soal', 'Review Explanations')}
              </button>
              <button type="button" className="secondary-button" onClick={onRetake}>
                <RotateCcw size={15} aria-hidden="true" />
                {t('Ulangi Paket Ini', 'Retake This Exam')}
              </button>
            </div>
          </section>

          <div className="mock-section-heading">
            <h2>{t('Akurasi per Mondai Resmi', 'Accuracy by Official Mondai')}</h2>
            <span>{t('Gunakan daftar ini untuk memprioritaskan latihan', 'Use this breakdown to focus your next study session')}</span>
          </div>

          <div className="mock-mondai-list">
            {result.mondaiStats.map((m) => {
              const pct = m.total > 0 ? Math.round((m.correct / m.total) * 100) : 0;
              return (
                <div key={`${m.sectionIndex}-${m.subSkill}`} className="mock-mondai-row">
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{m.mondaiLabel}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {exam.sections[m.sectionIndex]?.title ?? t(`Seksi ${m.sectionIndex + 1}`, `Section ${m.sectionIndex + 1}`)}
                    </div>
                  </div>
                  <div className={`mock-mondai-bar${pct < 60 ? ' is-low' : ''}`} aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mock-mondai-stat">
                    {m.correct}/{m.total} ({pct}%)
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="mock-review-filters">
            <div className="mock-level-switcher" role="group" aria-label={t('Filter tinjauan', 'Review filter')}>
              <button
                type="button"
                className="mock-level-btn"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                {t(`Semua (${counts.all})`, `All (${counts.all})`)}
              </button>
              <button
                type="button"
                className="mock-level-btn"
                aria-pressed={filter === 'wrong'}
                onClick={() => setFilter('wrong')}
              >
                {t(`Salah / Kosong (${counts.wrong})`, `Wrong / Blank (${counts.wrong})`)}
              </button>
              <button
                type="button"
                className="mock-level-btn"
                aria-pressed={filter === 'flagged'}
                onClick={() => setFilter('flagged')}
              >
                {t(`Ditandai (${counts.flagged})`, `Flagged (${counts.flagged})`)}
              </button>
            </div>

            <div className="mock-level-switcher" role="group" aria-label={t('Filter seksi', 'Section filter')}>
              <button
                type="button"
                className="mock-level-btn"
                aria-pressed={sectionFilter === 'all'}
                onClick={() => setSectionFilter('all')}
              >
                {t('Semua Seksi', 'All Sections')}
              </button>
              {exam.sections.map((sec) => (
                <button
                  key={sec.index}
                  type="button"
                  className="mock-level-btn"
                  aria-pressed={sectionFilter === sec.index}
                  onClick={() => setSectionFilter(sec.index)}
                >
                  {t(`Seksi ${sec.index + 1}`, `Sec ${sec.index + 1}`)}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="mock-card">
              <p className="mock-card-sub">
                {t('Tidak ada soal yang cocok dengan filter ini.', 'No questions match this filter.')}
              </p>
            </div>
          ) : (
            <div className="mock-review-list">
              {filteredQuestions.map((q) => {
                const chosen = session.answers[q.id];
                const isCorrect = Boolean(chosen && chosen === q.answerId);
                const isBlank = !chosen;
                const qIndex = exam.questions.findIndex((item) => item.id === q.id) + 1;
                const readingP = q.readingPassageId ? readingMap.get(q.readingPassageId) : undefined;
                const clozeP = q.clozePassageId ? clozeMap.get(q.clozePassageId) : undefined;
                const evTurnSet = new Set(q.evidenceTurnIds ?? []);
                const evSentSet = new Set(q.evidenceSentenceIds ?? []);
                const hasVisuals = q.options.some((o) => Boolean(o.visualId));

                return (
                  <article key={q.id} className="mock-review-card">
                    <div className="mock-review-head">
                      <span className="mock-q-mondai">
                        #{qIndex} · {q.mondaiLabel}
                        {flaggedSet.has(q.id) && (
                          <Flag
                            size={12}
                            aria-label={t('Ditandai', 'Flagged')}
                            style={{ marginLeft: 6, verticalAlign: '-1px', color: 'var(--danger)' }}
                          />
                        )}
                      </span>
                      <span
                        className={`mock-review-status${
                          isCorrect ? ' is-correct' : isBlank ? ' is-blank' : ' is-wrong'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 size={15} aria-hidden="true" />
                            {t('Benar', 'Correct')}
                          </>
                        ) : isBlank ? (
                          t('Tidak Dijawab', 'Unanswered')
                        ) : (
                          <>
                            <XCircle size={15} aria-hidden="true" />
                            {t('Salah', 'Incorrect')}
                          </>
                        )}
                      </span>
                    </div>

                    {(readingP || clozeP) && (
                      <details className="mock-doc-notice">
                        <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
                          {t('Lihat Wacana:', 'View Passage:')}{' '}
                          <Japanese text={readingP?.title ?? clozeP?.title ?? ''} />
                        </summary>
                        <div className="mock-doc-body" style={{ marginTop: 10, fontSize: 15 }}>
                          {clozeP &&
                            clozeP.paragraphs.map((p, idx) => (
                              <p key={idx}>
                                <Japanese text={p} />
                              </p>
                            ))}
                          {readingP &&
                            readingP.blocks.map((b, bIdx) => {
                              if (b.type === 'table') {
                                return (
                                  <div key={bIdx} className="mock-doc-table-wrap">
                                    <table className="mock-doc-table">
                                      <thead>
                                        <tr>
                                          {b.headers.map((h, i) => (
                                            <th key={i}>
                                              <Japanese text={h} />
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {b.rows.map((r) => (
                                          <tr key={r.id} className={evSentSet.has(r.id) ? 'mock-evidence-hit' : undefined}>
                                            {r.cells.map((c, i) => (
                                              <td key={i}>
                                                <Japanese text={c} />
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                );
                              }
                              return (
                                <p key={bIdx}>
                                  {b.sentences.map((s) => (
                                    <span key={s.id} className={evSentSet.has(s.id) ? 'mock-evidence-hit' : undefined}>
                                      <Japanese text={s.ja} />
                                    </span>
                                  ))}
                                </p>
                              );
                            })}
                          {(readingP?.fullTranslation || clozeP?.fullTranslation) && (
                            <p className="mock-card-sub" style={{ fontFamily: 'var(--font-ui)', fontSize: 13 }}>
                              {readingP?.fullTranslation ?? clozeP?.fullTranslation}
                            </p>
                          )}
                        </div>
                      </details>
                    )}

                    {q.listening && (
                      <div className="mock-audio-box">
                        {q.listening.situationCard && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                            <MockSituationIllustration illustration={q.listening.situationCard.illustration} />
                            <div className="mock-situation-info">
                              <span className="mock-situation-roles">{q.listening.situationCard.place}</span>
                              <p className="mock-situation-desc" style={{ fontSize: 14 }}>
                                <Japanese text={q.listening.situationCard.description} />
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="mock-audio-controls">
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => handlePlayReviewAudio(q)}
                          >
                            <Volume2 size={14} aria-hidden="true" />
                            {playingQuestionId === q.id && audioState?.status === 'playing'
                              ? t('Hentikan Audio', 'Stop Audio')
                              : t('Putar Audio', 'Play Audio')}
                          </button>
                        </div>
                        <div className="mock-transcript-list">
                          {q.listening.turns.map((turn) => (
                            <div
                              key={turn.id}
                              className={`mock-turn-row${evTurnSet.has(turn.id) ? ' is-evidence' : ''}`}
                            >
                              <span className="mock-turn-speaker">{turn.speaker ?? turn.role}</span>
                              <span className="mock-turn-ja">
                                <Japanese text={turn.text} />
                              </span>
                              {turn.translation && <span className="mock-turn-tr">{turn.translation}</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="mock-prompt" style={{ fontSize: 17 }}>
                      {renderPromptWithUnderline(q.prompt, q.underlinedTarget)}
                    </p>

                    <div className={`mock-options${hasVisuals ? ' is-visual-grid' : ''}`}>
                      {q.options.map((opt, idx) => {
                        const isKey = opt.id === q.answerId;
                        const isPicked = opt.id === chosen;
                        return (
                          <div
                            key={opt.id}
                            className={`mock-option-btn${isKey ? ' is-correct' : isPicked ? ' is-wrong' : ''}`}
                            style={{ cursor: 'default' }}
                          >
                            {hasVisuals && opt.visualId ? (
                              <>
                                <div className="mock-option-head">
                                  <span className="mock-option-key">{OPTION_LABELS[idx] ?? opt.id}</span>
                                  <span className="mock-option-text">
                                    <Japanese text={opt.text} />
                                  </span>
                                </div>
                                <MockOptionVisual visualId={opt.visualId} />
                              </>
                            ) : (
                              <>
                                <span className="mock-option-key">{OPTION_LABELS[idx] ?? opt.id}</span>
                                <span className="mock-option-text">
                                  <Japanese text={opt.text} />
                                </span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="mock-feedback-box">
                        <div className="mock-feedback-head">
                          <span>{t('Pembahasan', 'Explanation')}</span>
                          {q.grammarObjectiveId && (session.courseId === 'jlpt-n5' || session.courseId === 'jlpt-n3') && (
                            <button
                              type="button"
                              className="secondary-button"
                              onClick={() => onOpenGrammar(q.grammarObjectiveId!)}
                            >
                              <BookOpen size={14} aria-hidden="true" />
                              {t(`Buka Grammar ${q.grammarObjectiveId}`, `Open Grammar ${q.grammarObjectiveId}`)}
                            </button>
                          )}
                        </div>
                        <p className="mock-feedback-body">{q.explanation}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
