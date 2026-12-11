import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Japanese, LearnScriptContext } from '../LearnJapanese';
import type { LearnCourseId } from '../learn-shared';
import { ListeningAudioPlayer, type AudioPlaybackState } from '../listening/audio-engine';
import type {
  MockClozePassage,
  MockMode,
  MockPracticeCheckFeedback,
  MockQuestion,
  MockReadingPassage,
} from '../mock-shared';
import { useLanguage } from '../language';
import { MockOptionVisual, MockSituationIllustration } from './mock-visuals';

type Props = {
  sessionId: string;
  courseId: LearnCourseId;
  examId: string;
  mode: MockMode;
  question: MockQuestion;
  questionNumber: number;
  totalInSection: number;
  clozePassage?: MockClozePassage;
  readingPassage?: MockReadingPassage;
  allAnswers: Record<string, string>;
  sectionClozeQuestions?: MockQuestion[];
  selectedOptionId?: string;
  starDraft?: (string | null)[];
  isFlagged: boolean;
  audioPlayCount: number;
  isChecked: boolean;
  checkFeedback?: MockPracticeCheckFeedback | null;
  checking: boolean;
  onSelectAnswer: (optionId: string) => void;
  onStarDraftChange: (slots: (string | null)[]) => void;
  onToggleFlag: () => void;
  onAudioPlayStarted: () => void;
  onCheckPractice: () => void;
  onOpenGrammar?: (objectiveId: string) => void;
};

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

export default function MockQuestionRenderer({
  sessionId,
  courseId,
  examId,
  mode,
  question,
  questionNumber,
  totalInSection,
  clozePassage,
  readingPassage,
  allAnswers,
  sectionClozeQuestions,
  selectedOptionId,
  starDraft,
  isFlagged,
  audioPlayCount,
  isChecked,
  checkFeedback,
  checking,
  onSelectAnswer,
  onStarDraftChange,
  onToggleFlag,
  onAudioPlayStarted,
  onCheckPractice,
  onOpenGrammar,
}: Props) {
  const { t } = useLanguage();
  const isExam = mode === 'exam';
  const playerRef = useRef<ListeningAudioPlayer | null>(null);
  const [speed, setSpeed] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showPassageHelp, setShowPassageHelp] = useState(false);
  const [audioState, setAudioState] = useState<AudioPlaybackState>({
    status: 'idle',
    activeTurnId: null,
    activeRole: null,
    turnIndex: -1,
    totalTurns: 0,
    source: null,
    notice: '',
  });

  useEffect(() => {
    const player = new ListeningAudioPlayer();
    playerRef.current = player;
    return () => {
      player.dispose();
      playerRef.current = null;
    };
  }, []);

  // Stop audio & reset local disclosure toggles when switching questions
  useEffect(() => {
    playerRef.current?.stop();
    setShowTranscript(false);
    setShowPassageHelp(false);
  }, [question.id]);

  const effectiveAnswerId = checkFeedback?.answerId ?? question.answerId;
  const effectiveExplanation = checkFeedback?.explanation ?? question.explanation;
  const effectiveEvidenceSentences = useMemo(
    () => new Set(checkFeedback?.evidenceSentenceIds ?? question.evidenceSentenceIds ?? []),
    [checkFeedback?.evidenceSentenceIds, question.evidenceSentenceIds]
  );
  const effectiveEvidenceTurns = useMemo(
    () => new Set(checkFeedback?.evidenceTurnIds ?? question.evidenceTurnIds ?? []),
    [checkFeedback?.evidenceTurnIds, question.evidenceTurnIds]
  );
  const revealed = !isExam && isChecked && Boolean(effectiveAnswerId);

  const slots: (string | null)[] = useMemo(() => {
    if (starDraft && starDraft.length === 4) return starDraft;
    return [null, null, null, null];
  }, [starDraft]);

  function handleChipClick(optId: string) {
    if (slots.includes(optId)) return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx < 0) return;
    const next = [...slots];
    next[emptyIdx] = optId;
    onStarDraftChange(next);
    if (question.starOrder && emptyIdx === question.starOrder.starSlot) {
      onSelectAnswer(optId);
    }
  }

  function handleSlotClick(slotIdx: number) {
    if (!slots[slotIdx]) return;
    const next = [...slots];
    next[slotIdx] = null;
    onStarDraftChange(next);
  }

  function handleResetSlots() {
    onStarDraftChange([null, null, null, null]);
  }

  const listening = question.listening;
  const audioLocked = isExam && audioPlayCount >= 1 && audioState.status === 'idle';
  const hideQuestionText = isExam && Boolean(listening?.audioOnlyQuestion);
  const hideOptionText = isExam && Boolean(listening?.audioOnlyOptions);
  const hasVisualOptions = question.options.some((o) => Boolean(o.visualId));

  function handlePlayAudio() {
    if (!listening || !playerRef.current) return;
    if (audioState.status === 'playing') {
      if (!isExam) playerRef.current.pause();
      return;
    }
    if (audioState.status === 'paused') {
      playerRef.current.resume();
      return;
    }
    if (audioLocked) return;
    onAudioPlayStarted();
    void playerRef.current.playSequence({
      sessionId,
      courseId,
      questionId: question.id,
      turns: listening.turns.map((turn) => ({
        id: turn.id,
        role: turn.role,
        speaker: turn.speaker ?? turn.role,
        section: turn.choiceOptionId ? ('choice' as const) : ('dialogue' as const),
        text: turn.text,
        translation: turn.translation ?? '',
        pauseAfterMs: turn.pauseAfterMs,
        choiceOptionId: turn.choiceOptionId,
      })),
      speed: isExam ? 1.0 : speed,
      fetchAudio: (req) => window.obo.mock.audio({ ...req, examId }),
      onState: setAudioState,
    });
  }

  const isSplit = Boolean(clozePassage || readingPassage);

  const clozeAnswersByBlank = useMemo(() => {
    const map = new Map<number, string>();
    if (!sectionClozeQuestions) return map;
    for (const q of sectionClozeQuestions) {
      if (!q.blankNumber) continue;
      const ansId = allAnswers[q.id];
      const opt = q.options.find((o) => o.id === ansId);
      if (opt) map.set(q.blankNumber, opt.text);
    }
    return map;
  }, [sectionClozeQuestions, allAnswers]);

  function renderClozeParagraph(text: string, pIdx: number) {
    const parts = text.split(/(【\d+】)/g);
    return (
      <p key={pIdx}>
        {parts.map((part, idx) => {
          const match = /^【(\d+)】$/.exec(part);
          if (!match) return <Japanese key={idx} text={part} />;
          const num = Number(match[1]);
          const isCurrent = question.blankNumber === num;
          const filledText = clozeAnswersByBlank.get(num);
          return (
            <span key={idx} className={`mock-cloze-blank${isCurrent ? ' is-current' : ''}`}>
              {num}
              {filledText ? (
                <>
                  {' · '}
                  <Japanese text={filledText} />
                </>
              ) : null}
            </span>
          );
        })}
      </p>
    );
  }

  const questionContent = (
    <div className="mock-card">
      <div className="mock-q-header">
        <div className="mock-q-mondai">
          {t(`Soal ${questionNumber} / ${totalInSection}`, `Question ${questionNumber} / ${totalInSection}`)}
          {' · '}
          {question.mondaiLabel}
        </div>
        <button
          type="button"
          className="mock-flag-btn"
          aria-pressed={isFlagged}
          onClick={onToggleFlag}
        >
          <Flag size={13} aria-hidden="true" />
          {isFlagged ? t('Ditandai', 'Flagged') : t('Tandai', 'Flag')}
        </button>
      </div>

      {/* Listening Situation Card (Utterance) */}
      {listening?.situationCard && (
        <div className="mock-situation-card">
          <MockSituationIllustration illustration={listening.situationCard.illustration} />
          <div className="mock-situation-info">
            <div className="mock-situation-roles">
              {listening.situationCard.place} · <Japanese text={listening.situationCard.speakerRole} />{' '}
              <ArrowRight size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} />{' '}
              <Japanese text={listening.situationCard.listenerRole} />
            </div>
            <p className="mock-situation-desc">
              <Japanese text={listening.situationCard.description} />
            </p>
          </div>
        </div>
      )}

      {/* Listening Audio Player */}
      {listening && (
        <div className="mock-audio-box">
          <div className="mock-audio-controls">
            <button
              type="button"
              className="primary-button"
              disabled={audioLocked || (isExam && audioState.status === 'playing')}
              onClick={handlePlayAudio}
            >
              {audioState.status === 'playing' ? (
                <>
                  <Pause size={15} aria-hidden="true" />
                  {isExam ? t('Sedang Memutar…', 'Playing…') : t('Jeda', 'Pause')}
                </>
              ) : audioState.status === 'paused' ? (
                <>
                  <Play size={15} aria-hidden="true" />
                  {t('Lanjutkan', 'Resume')}
                </>
              ) : (
                <>
                  <Volume2 size={15} aria-hidden="true" />
                  {audioLocked
                    ? t('Audio Selesai (1×)', 'Audio Played (1×)')
                    : audioPlayCount > 0
                      ? t('Putar Ulang Audio', 'Replay Audio')
                      : t('Putar Audio Soal', 'Play Question Audio')}
                </>
              )}
            </button>

            <div className="mock-audio-meta">
              <Headphones size={14} aria-hidden="true" />
              <span>
                {audioState.status === 'playing' || audioState.status === 'loading'
                  ? t(
                      `Giliran ${audioState.turnIndex + 1} / ${audioState.totalTurns}`,
                      `Turn ${audioState.turnIndex + 1} / ${audioState.totalTurns}`
                    )
                  : isExam
                    ? t(`Diputar ${Math.min(audioPlayCount, 1)}/1×`, `Played ${Math.min(audioPlayCount, 1)}/1×`)
                    : t(`${listening.turns.length} baris dialog`, `${listening.turns.length} dialogue turns`)}
              </span>
            </div>

            {!isExam && (
              <div className="mock-speed-group" role="group" aria-label={t('Kecepatan audio', 'Audio speed')}>
                {[0.85, 1.0, 1.15].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="mock-speed-btn"
                    aria-pressed={speed === s}
                    onClick={() => setSpeed(s)}
                  >
                    {s}×
                  </button>
                ))}
                <button
                  type="button"
                  className="mock-speed-btn"
                  aria-pressed={showTranscript}
                  onClick={() => setShowTranscript((v) => !v)}
                >
                  {showTranscript ? <EyeOff size={13} aria-hidden="true" /> : <Eye size={13} aria-hidden="true" />}{' '}
                  {t('Transkrip', 'Transcript')}
                </button>
              </div>
            )}
          </div>

          {!isExam && showTranscript && (
            <div className="mock-transcript-list">
              {listening.turns.map((turn) => {
                const speaking = audioState.activeTurnId === turn.id;
                const isEv = revealed && effectiveEvidenceTurns.has(turn.id);
                return (
                  <div
                    key={turn.id}
                    className={`mock-turn-row${speaking ? ' is-speaking' : ''}${isEv ? ' is-evidence' : ''}`}
                  >
                    <span className="mock-turn-speaker">{turn.speaker ?? turn.role}</span>
                    <span className="mock-turn-ja">
                      <Japanese text={turn.text} />
                    </span>
                    {turn.translation && <span className="mock-turn-tr">{turn.translation}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Question Prompt */}
      {hideQuestionText ? (
        <p className="mock-card-sub">
          {t(
            'Pertanyaan disampaikan melalui audio (format resmi JLPT N3 Mondai 3). Dengarkan audio lalu pilih jawaban 1–4.',
            'The question is spoken in audio only (official JLPT N3 Mondai 3 format). Listen carefully and select 1–4.'
          )}
        </p>
      ) : (
        <p className="mock-prompt">{renderPromptWithUnderline(question.prompt, question.underlinedTarget)}</p>
      )}

      {/* Interactive Star-Order Builder */}
      {question.kind === 'star-order' && question.starOrder && (
        <>
          <div className="mock-star-tray" aria-label={t('Susunan kalimat', 'Sentence assembly')}>
            {question.starOrder.before && <Japanese text={question.starOrder.before} />}
            {[0, 1, 2, 3].map((slotIdx) => {
              const placedId = slots[slotIdx];
              const placedOpt = placedId ? question.options.find((o) => o.id === placedId) : null;
              const isStar = slotIdx === question.starOrder!.starSlot;
              return (
                <button
                  key={slotIdx}
                  type="button"
                  className={`mock-star-slot${isStar ? ' is-star' : ''}${placedOpt ? ' is-filled' : ''}`}
                  onClick={() => handleSlotClick(slotIdx)}
                  title={
                    placedOpt
                      ? t('Klik untuk menghapus dari slot', 'Click to remove from slot')
                      : isStar
                        ? t('Slot bintang ★ (jawaban)', 'Star slot ★ (answer)')
                        : t(`Slot ${slotIdx + 1}`, `Slot ${slotIdx + 1}`)
                  }
                >
                  {placedOpt ? <Japanese text={placedOpt.text} /> : isStar ? '★' : `${slotIdx + 1}`}
                </button>
              );
            })}
            {question.starOrder.after && <Japanese text={question.starOrder.after} />}
          </div>

          <div className="mock-star-bank">
            {question.options.map((opt, idx) => {
              const used = slots.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="mock-star-chip"
                  disabled={used}
                  onClick={() => handleChipClick(opt.id)}
                >
                  <span className="mock-option-key">{OPTION_LABELS[idx] ?? opt.id}</span>
                  <Japanese text={opt.text} />
                </button>
              );
            })}
            {slots.some(Boolean) && (
              <button type="button" className="secondary-button" onClick={handleResetSlots}>
                <RotateCcw size={14} aria-hidden="true" />
                {t('Reset', 'Reset')}
              </button>
            )}
          </div>
        </>
      )}

      {/* Answer Options */}
      <div className={`mock-options${hasVisualOptions ? ' is-visual-grid' : ''}`} role="radiogroup">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrectOpt = revealed && effectiveAnswerId === opt.id;
          const isWrongSelected = revealed && isSelected && effectiveAnswerId !== opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`mock-option-btn${isSelected && !revealed ? ' is-selected' : ''}${isCorrectOpt ? ' is-correct' : ''}${isWrongSelected ? ' is-wrong' : ''}`}
              onClick={() => onSelectAnswer(opt.id)}
            >
              {hasVisualOptions && opt.visualId ? (
                <>
                  <div className="mock-option-head">
                    <span className="mock-option-key">{OPTION_LABELS[idx] ?? opt.id}</span>
                    {!hideOptionText && (
                      <span className="mock-option-text">
                        <Japanese text={opt.text} />
                      </span>
                    )}
                  </div>
                  <MockOptionVisual visualId={opt.visualId} />
                </>
              ) : (
                <>
                  <span className="mock-option-key">{OPTION_LABELS[idx] ?? opt.id}</span>
                  <span className="mock-option-text">
                    {hideOptionText ? (
                      t(`Pilihan ${OPTION_LABELS[idx] ?? idx + 1} (dengarkan audio)`, `Option ${OPTION_LABELS[idx] ?? idx + 1} (listen to audio)`)
                    ) : (
                      <Japanese text={opt.text} />
                    )}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Practice Mode Check Button & Instant Feedback */}
      {!isExam && !revealed && (
        <div>
          <button
            type="button"
            className="secondary-button"
            disabled={!selectedOptionId || checking}
            onClick={onCheckPractice}
          >
            <CheckCircle2 size={15} aria-hidden="true" />
            {checking ? t('Memeriksa…', 'Checking…') : t('Periksa Jawaban', 'Check Answer')}
          </button>
        </div>
      )}

      {revealed && (
        <div
          className={`mock-feedback-box${
            selectedOptionId === effectiveAnswerId ? ' is-correct' : ' is-wrong'
          }`}
        >
          <div className="mock-feedback-head">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {selectedOptionId === effectiveAnswerId ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {t('Jawaban Benar!', 'Correct Answer!')}
                </>
              ) : (
                <>
                  <XCircle size={16} aria-hidden="true" />
                  {t('Belum Tepat', 'Not Quite Right')}
                </>
              )}
            </span>
            {question.grammarObjectiveId && onOpenGrammar && (courseId === 'jlpt-n5' || courseId === 'jlpt-n3') && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => onOpenGrammar(question.grammarObjectiveId!)}
              >
                <BookOpen size={14} aria-hidden="true" />
                {t(`Buka Grammar ${question.grammarObjectiveId}`, `Open Grammar ${question.grammarObjectiveId}`)}
              </button>
            )}
          </div>
          {effectiveExplanation && <p className="mock-feedback-body">{effectiveExplanation}</p>}
        </div>
      )}
    </div>
  );

  // Enforce Kanji-only (noFurigana) for Kanji Reading & Orthography questions even in Practice Mode
  const wrappedQuestion = question.noFurigana ? (
    <LearnScriptContext.Provider value="kanji">{questionContent}</LearnScriptContext.Provider>
  ) : (
    questionContent
  );

  if (!isSplit) {
    return <div className="mock-workspace">{wrappedQuestion}</div>;
  }

  return (
    <div className="mock-workspace is-split">
      <aside className="mock-card mock-passage-pane" aria-label={t('Wacana soal', 'Passage')}>
        {clozePassage && (
          <>
            <span className="mock-doc-label">{t('Tata Bahasa Wacana · Cloze', 'Passage Grammar · Cloze')}</span>
            <h3 className="mock-doc-title">
              <Japanese text={clozePassage.title} />
            </h3>
            <p className="mock-card-sub">
              <Japanese text={clozePassage.intro} />
            </p>
            <div className="mock-doc-body">
              {clozePassage.paragraphs.map((p, idx) => renderClozeParagraph(p, idx))}
            </div>
            {!isExam && clozePassage.fullTranslation && (
              <div>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowPassageHelp((v) => !v)}
                >
                  {showPassageHelp ? t('Sembunyikan Terjemahan', 'Hide Translation') : t('Lihat Terjemahan', 'Show Translation')}
                </button>
                {showPassageHelp && (
                  <p className="mock-card-sub" style={{ marginTop: 10 }}>
                    {clozePassage.fullTranslation}
                  </p>
                )}
              </div>
            )}
          </>
        )}

        {readingPassage && (
          <>
            {readingPassage.documentLabel && (
              <span className="mock-doc-label">
                <Japanese text={readingPassage.documentLabel} />
              </span>
            )}
            <h3 className="mock-doc-title">
              <Japanese text={readingPassage.title} />
            </h3>
            {readingPassage.header && (
              <div className="mock-doc-header">
                {readingPassage.header.to && (
                  <span>
                    {t('Kepada:', 'To:')} <Japanese text={readingPassage.header.to} />
                  </span>
                )}
                {readingPassage.header.from && (
                  <span>
                    {t('Dari:', 'From:')} <Japanese text={readingPassage.header.from} />
                  </span>
                )}
                {readingPassage.header.date && (
                  <span>
                    {t('Tanggal:', 'Date:')} <Japanese text={readingPassage.header.date} />
                  </span>
                )}
              </div>
            )}
            <div className="mock-doc-body">
              {readingPassage.blocks.map((block, bIdx) => {
                if (block.type === 'paragraph') {
                  return (
                    <p key={bIdx}>
                      {block.sentences.map((s) => (
                        <span
                          key={s.id}
                          className={revealed && effectiveEvidenceSentences.has(s.id) ? 'mock-evidence-hit' : undefined}
                        >
                          <Japanese text={s.ja} />
                        </span>
                      ))}
                    </p>
                  );
                }
                if (block.type === 'notice-box') {
                  return (
                    <div key={bIdx} className="mock-doc-notice">
                      {block.heading && (
                        <strong>
                          <Japanese text={block.heading} />
                        </strong>
                      )}
                      {block.sentences.map((s) => (
                        <div
                          key={s.id}
                          className={revealed && effectiveEvidenceSentences.has(s.id) ? 'mock-evidence-hit' : undefined}
                        >
                          <Japanese text={s.ja} />
                        </div>
                      ))}
                    </div>
                  );
                }
                if (block.type === 'bullet-list') {
                  return (
                    <ul key={bIdx} className="mock-doc-list">
                      {block.sentences.map((s) => (
                        <li
                          key={s.id}
                          className={revealed && effectiveEvidenceSentences.has(s.id) ? 'mock-evidence-hit' : undefined}
                        >
                          <Japanese text={s.ja} />
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'table') {
                  return (
                    <div key={bIdx} className="mock-doc-table-wrap">
                      <table className="mock-doc-table">
                        {block.caption && (
                          <caption>
                            <Japanese text={block.caption} />
                          </caption>
                        )}
                        <thead>
                          <tr>
                            {block.headers.map((h, hIdx) => (
                              <th key={hIdx}>
                                <Japanese text={h} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row) => (
                            <tr
                              key={row.id}
                              className={revealed && effectiveEvidenceSentences.has(row.id) ? 'mock-evidence-hit' : undefined}
                            >
                              {row.cells.map((cell, cIdx) => (
                                <td key={cIdx}>
                                  <Japanese text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {!isExam && (readingPassage.fullTranslation || (readingPassage.glossary && readingPassage.glossary.length > 0)) && (
              <div>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowPassageHelp((v) => !v)}
                >
                  {showPassageHelp
                    ? t('Sembunyikan Bantuan Wacana', 'Hide Passage Notes')
                    : t('Glosarium & Terjemahan', 'Glossary & Translation')}
                </button>
                {showPassageHelp && (
                  <div className="mock-feedback-box" style={{ marginTop: 10 }}>
                    {readingPassage.glossary && readingPassage.glossary.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {readingPassage.glossary.map((g, idx) => (
                          <span key={idx} style={{ fontSize: 13 }}>
                            <strong>{g.term}</strong>
                            {g.reading ? ` (${g.reading})` : ''} — {g.meaning}
                          </span>
                        ))}
                      </div>
                    )}
                    {readingPassage.fullTranslation && (
                      <p className="mock-feedback-body" style={{ fontSize: 13 }}>
                        {readingPassage.fullTranslation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </aside>
      {wrappedQuestion}
    </div>
  );
}
