import { useEffect, useMemo, useState, type Ref } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  PenTool,
  Plus,
  Repeat,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import strokeData from './data/kanji-strokes.json';
import type { LearnCourseId } from './learn-shared';
import type { LexiconItem } from './lexicon-shared';
import { useLanguage } from './language';
import KanjiWritingCanvas, { type KanjiWriteAttemptTelemetry } from './KanjiWritingCanvas';
import LexiconAudioButton, { stopAllLexiconAudio } from './LexiconAudioButton';
import {
  buildKanjiWritePrompts,
  classifyWriteAttempt,
  KANJI_BLANK_TOKEN,
  summarizeWriteDrill,
  type KanjiWriteAttempt,
  type KanjiWritePrompt,
} from './utils/kanji-write-drill';
import { recordKanjiWriteOutcome } from './utils/kanji-mastery';

const strokeCharacters = (strokeData as { characters: Record<string, string[]> }).characters;

type Props = {
  course: LearnCourseId;
  unitId: string;
  unitTitle: string;
  customTitle?: string;
  items: LexiconItem[];
  busy: boolean;
  active: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  onBack: () => void;
  onImport: (ids: string[]) => void;
  onOpenKanjiItem?: (itemId: string) => void;
};

export default function KanjiWriteDrill({
  course,
  unitId,
  unitTitle,
  customTitle,
  items,
  busy,
  active,
  headingRef,
  onBack,
  onImport,
  onOpenKanjiItem,
}: Props) {
  const { t, language } = useLanguage();
  const [roundItems, setRoundItems] = useState<LexiconItem[]>(items);
  const [roundKey, setRoundKey] = useState(0);
  const [index, setIndex] = useState(0);
  const [attempts, setAttempts] = useState<KanjiWriteAttempt[]>([]);
  const [currentAttempt, setCurrentAttempt] = useState<KanjiWriteAttempt | null>(null);
  const [finished, setFinished] = useState(false);

  const prompts = useMemo<KanjiWritePrompt[]>(
    () => buildKanjiWritePrompts(roundItems, { shuffle: true }),
    [roundItems, roundKey],
  );

  // Stop any playing audio when moving between prompts or unmounting
  useEffect(() => {
    stopAllLexiconAudio();
    return () => stopAllLexiconAudio();
  }, [index, roundKey, finished]);

  const currentPrompt = !finished ? prompts[index] ?? null : null;
  const currentStrokes = currentPrompt ? strokeCharacters[currentPrompt.character] ?? [] : [];
  const solved = currentAttempt !== null;
  const isLastPrompt = index >= prompts.length - 1;

  // Enter key advances once current kanji is solved
  useEffect(() => {
    if (!active || finished || !solved) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Enter') return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      event.preventDefault();
      handleAdvance();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function startRound(nextItems: LexiconItem[]) {
    setRoundItems(nextItems);
    setRoundKey(k => k + 1);
    setIndex(0);
    setAttempts([]);
    setCurrentAttempt(null);
    setFinished(false);
  }

  function handleAttemptComplete(stats: KanjiWriteAttemptTelemetry) {
    if (!currentPrompt || currentAttempt) return;
    const status = classifyWriteAttempt(stats);
    recordKanjiWriteOutcome(currentPrompt.character, status);
    const attempt: KanjiWriteAttempt = {
      itemId: currentPrompt.itemId,
      character: currentPrompt.character,
      meaning: currentPrompt.meaning,
      status,
      hintsUsed: stats.hintsUsed,
      wrongStrokes: stats.wrongStrokes,
      guidance: stats.guidance,
      available: currentPrompt.available,
    };
    setCurrentAttempt(attempt);
    setAttempts(prev => [...prev, attempt]);
  }

  function handleSkip() {
    if (!currentPrompt || currentAttempt) return;
    recordKanjiWriteOutcome(currentPrompt.character, 'skipped');
    const skippedAttempt: KanjiWriteAttempt = {
      itemId: currentPrompt.itemId,
      character: currentPrompt.character,
      meaning: currentPrompt.meaning,
      status: 'skipped',
      hintsUsed: 0,
      wrongStrokes: 0,
      guidance: 'recall',
      available: currentPrompt.available,
    };
    setAttempts(prev => [...prev, skippedAttempt]);
    setCurrentAttempt(null);
    if (isLastPrompt) {
      setFinished(true);
    } else {
      setIndex(i => i + 1);
    }
  }

  function handleAdvance() {
    if (!solved) return;
    setCurrentAttempt(null);
    if (isLastPrompt) {
      setFinished(true);
    } else {
      setIndex(i => i + 1);
    }
  }

  const summary = useMemo(() => summarizeWriteDrill(attempts), [attempts]);
  const attemptById = useMemo(() => new Map(attempts.map(a => [a.itemId, a])), [attempts]);

  const sentenceParts = currentPrompt
    ? currentPrompt.maskedSentence.split(KANJI_BLANK_TOKEN)
    : [];

  if (prompts.length === 0) {
    return (
      <article className="kanji-write-drill">
        <header className="kanji-drill-header">
          <button type="button" className="text-button" disabled={busy} onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            {t('Kembali ke unit', 'Back to unit')}
          </button>
          <h1 ref={headingRef} tabIndex={-1}>
            {t(`Latih tulis Unit ${unitId.slice(1)}`, `Unit ${unitId.slice(1)} write drill`)}
          </h1>
        </header>
        <div className="kanji-drill-empty">
          <p>
            {t(
              'Data goresan untuk kanji di unit ini belum tersedia.',
              'Stroke data is not available for the kanji in this unit yet.',
            )}
          </p>
          <button type="button" className="secondary-button" onClick={onBack}>
            {t('Kembali ke unit', 'Back to unit')}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="kanji-write-drill" data-drill-state={finished ? 'recap' : solved ? 'solved' : 'prompt'}>
      <header className="kanji-drill-header">
        <button type="button" className="text-button" disabled={busy} onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t('Kembali ke unit', 'Back to unit')}
        </button>
        <div className="kanji-drill-title-group">
          <h1 ref={headingRef} tabIndex={-1}>
            <PenTool size={18} aria-hidden="true" />
            <span>
              {customTitle ?? t(`Latih tulis Unit ${unitId.slice(1)}`, `Unit ${unitId.slice(1)} write drill`)}
            </span>
          </h1>
          <p>{unitTitle}</p>
        </div>
        <span className="kanji-drill-counter">
          {finished
            ? t(`${prompts.length} / ${prompts.length} selesai`, `${prompts.length} / ${prompts.length} done`)
            : t(`Kanji ${index + 1} dari ${prompts.length}`, `Kanji ${index + 1} of ${prompts.length}`)}
        </span>
      </header>

      {/* Segmented progress bar */}
      <div className="kanji-drill-progress" aria-label={t('Progres latihan tulis', 'Write drill progress')}>
        <div className="kanji-drill-segments" role="presentation">
          {prompts.map((p, idx) => {
            const record = attemptById.get(p.itemId);
            const stateClass = record
              ? `is-${record.status}`
              : !finished && idx === index
                ? 'is-current'
                : '';
            return <span key={p.itemId} className={`kanji-drill-segment ${stateClass}`} />;
          })}
        </div>
        <p className="kanji-drill-stats">
          <span>{t(`${summary.cleanCount} lancar`, `${summary.cleanCount} clean`)}</span>
          <span aria-hidden="true">·</span>
          <span>
            {t(
              `${summary.hesitantCount + summary.skippedCount} perlu dilatih`,
              `${summary.hesitantCount + summary.skippedCount} to reinforce`,
            )}
          </span>
        </p>
      </div>

      {!finished && currentPrompt ? (
        <>
          <div className="kanji-drill-body">
            {/* Left spotlight: Context sentence with masked blank + reading & meaning clues */}
            <section className="kanji-drill-prompt-card" aria-label={t('Konteks kalimat kanji', 'Kanji sentence context')}>
              <span className="kanji-drill-kicker">
                {solved
                  ? t('Kanji terisi ke dalam kalimat', 'Kanji revealed in context')
                  : t('Lengkapi kanji dari ingatan', 'Write the missing kanji from recall')}
              </span>

              <div className="kanji-drill-sentence-row">
                <p className="kanji-drill-sentence" lang="ja" data-testid="kanji-drill-sentence">
                  {sentenceParts.map((part, partIdx) => (
                    <span key={partIdx}>
                      {part}
                      {partIdx < sentenceParts.length - 1 && (
                        <span
                          className={`kanji-drill-blank${solved ? ' is-revealed' : ''}`}
                          data-revealed={solved ? 'true' : 'false'}
                          aria-label={
                            solved
                              ? currentPrompt.character
                              : t('Kanji yang harus ditulis', 'Missing kanji')
                          }
                        >
                          {solved ? currentPrompt.character : '？'}
                        </span>
                      )}
                    </span>
                  ))}
                </p>
                {currentPrompt.fullSentence && (
                  <LexiconAudioButton
                    courseId={course}
                    itemId={currentPrompt.itemId}
                    slotId="drill-sentence"
                    text={currentPrompt.fullSentence}
                    role="female"
                    label={t('Dengarkan kalimat contoh', 'Listen to example sentence')}
                  />
                )}
              </div>

              {currentPrompt.translation && (
                <p
                  className="kanji-drill-translation"
                  lang={currentPrompt.available ? language : 'en'}
                >
                  {currentPrompt.translation}
                </p>
              )}

              <div className="kanji-drill-clues">
                <div className="kanji-drill-clue-item">
                  <span className="kanji-drill-clue-label">{t('Kata konteks', 'Context word')}</span>
                  <div className="kanji-drill-clue-word-row">
                    <strong className="kanji-drill-clue-word" lang="ja" data-testid="kanji-drill-word">
                      {solved ? currentPrompt.contextWord : currentPrompt.maskedWord}
                    </strong>
                    {currentPrompt.contextReading && (
                      <span className="kanji-drill-clue-reading" lang="ja">
                        {currentPrompt.contextReading}
                      </span>
                    )}
                    <LexiconAudioButton
                      courseId={course}
                      itemId={currentPrompt.itemId}
                      slotId="drill-word"
                      text={currentPrompt.contextReading || currentPrompt.contextWord}
                      role="narrator"
                      label={t('Dengarkan bacaan kata', 'Listen to word reading')}
                    />
                  </div>
                </div>

                <div className="kanji-drill-clue-grid">
                  <div className="kanji-drill-clue-item">
                    <span className="kanji-drill-clue-label">{t('Arti kanji', 'Kanji meaning')}</span>
                    <strong className="kanji-drill-clue-value" lang={currentPrompt.available ? language : 'en'}>
                      {currentPrompt.meaning}
                    </strong>
                  </div>
                  <div className="kanji-drill-clue-item">
                    <span className="kanji-drill-clue-label">{t('Jumlah goresan', 'Stroke count')}</span>
                    <strong className="kanji-drill-clue-value">
                      {t(`${currentPrompt.strokeCount} goresan`, `${currentPrompt.strokeCount} strokes`)}
                    </strong>
                  </div>
                </div>

                {(currentPrompt.on || currentPrompt.kun) && (
                  <div className="kanji-drill-readings">
                    {currentPrompt.on && (
                      <span>
                        <em>On</em> <b lang="ja">{currentPrompt.on}</b>
                      </span>
                    )}
                    {currentPrompt.kun && (
                      <span>
                        <em>Kun</em> <b lang="ja">{currentPrompt.kun}</b>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {solved && currentAttempt && (
                <div
                  className={`kanji-drill-verdict is-${currentAttempt.status}`}
                  role="status"
                  aria-live="polite"
                >
                  {currentAttempt.status === 'clean' ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>
                        {t(
                          'Lancar dari ingatan! Goresan tepat tanpa petunjuk.',
                          'Clean recall! Accurate strokes with no hints.',
                        )}
                      </span>
                    </>
                  ) : (
                    <>
                      <Repeat size={16} aria-hidden="true" />
                      <span>
                        {t(
                          'Terselesaikan dengan bantuan — kami tandai untuk diulang di akhir.',
                          'Completed with assistance — marked to reinforce at the end.',
                        )}
                      </span>
                    </>
                  )}
                </div>
              )}
            </section>

            {/* Right spotlight: Interactive recall writing canvas */}
            <aside className="kanji-identity kanji-drill-canvas-panel" aria-label={t('Kanvas tulis aktif', 'Active writing canvas')}>
              <p className="kanji-studio-label">{t('Tulis di sini', 'Write here')}</p>
              <KanjiWritingCanvas
                key={`${roundKey}-${currentPrompt.itemId}`}
                character={currentPrompt.character}
                strokes={currentStrokes}
                active={active}
                initialGuidance="recall"
                hideProgressionAction={true}
                hidePracticedBadge={true}
                onAttemptComplete={handleAttemptComplete}
              />
            </aside>
          </div>

          <footer className="kanji-drill-footer">
            <button
              type="button"
              className="text-button"
              disabled={busy || solved}
              onClick={handleSkip}
            >
              <SkipForward size={15} aria-hidden="true" />
              {t('Lewati kanji ini', 'Skip this kanji')}
            </button>

            <button
              type="button"
              className="primary-button"
              disabled={busy || !solved}
              onClick={handleAdvance}
            >
              {isLastPrompt
                ? t('Lihat ringkasan', 'View summary')
                : t('Kanji berikutnya', 'Next kanji')}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </footer>
        </>
      ) : (
        /* End-of-drill recap */
        <section className="kanji-drill-recap" aria-label={t('Ringkasan latihan tulis', 'Write drill summary')}>
          <div className="kanji-drill-recap-hero">
            <div className="kanji-drill-recap-score">
              <strong data-testid="kanji-drill-fluency">{summary.fluencyPercent}%</strong>
              <span>{t('Lancar dari ingatan', 'Clean recall fluency')}</span>
            </div>
            <div className="kanji-drill-recap-copy">
              <h2>
                {summary.fluencyPercent === 100
                  ? t('Semua kanji ditulis lancar!', 'Every kanji written cleanly!')
                  : summary.cleanCount > 0
                    ? t('Latihan tulis selesai', 'Write drill complete')
                    : t('Bagus, terus biasakan tanganmu', 'Good start — keep practicing')}
              </h2>
              <p>
                {t(
                  `${summary.cleanCount} lancar · ${summary.hesitantCount} butuh bantuan · ${summary.skippedCount} dilewati dari ${summary.total} kanji.`,
                  `${summary.cleanCount} clean · ${summary.hesitantCount} assisted · ${summary.skippedCount} skipped out of ${summary.total} kanji.`,
                )}
              </p>
              <div className="kanji-drill-recap-actions">
                {summary.needsPracticeIds.length > 0 && (
                  <button
                    type="button"
                    className="primary-button"
                    disabled={busy}
                    onClick={() => {
                      const targetSet = new Set(summary.needsPracticeIds);
                      const subset = items.filter(it => targetSet.has(it.id));
                      if (subset.length > 0) startRound(subset);
                    }}
                  >
                    <Repeat size={15} aria-hidden="true" />
                    {t(
                      `Latih ulang ${summary.needsPracticeIds.length} kanji yang ragu`,
                      `Retry ${summary.needsPracticeIds.length} hesitant kanji`,
                    )}
                  </button>
                )}

                {summary.importableMissedIds.length > 0 && (
                  <button
                    type="button"
                    className="secondary-button"
                    disabled={busy}
                    onClick={() => onImport(summary.importableMissedIds)}
                  >
                    <Plus size={15} aria-hidden="true" />
                    {t(
                      `Tambah ${summary.importableMissedIds.length} yang ragu ke Hafalan`,
                      `Add ${summary.importableMissedIds.length} missed to Flashcards`,
                    )}
                  </button>
                )}

                <button
                  type="button"
                  className={summary.needsPracticeIds.length === 0 ? 'primary-button' : 'secondary-button'}
                  disabled={busy}
                  onClick={() => startRound(items)}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  {t('Latih ulang semua', 'Practice all again')}
                </button>

                <button type="button" className="text-button" disabled={busy} onClick={onBack}>
                  {t('Kembali ke unit', 'Back to unit')}
                </button>
              </div>
            </div>
          </div>

          <ul className="kanji-drill-recap-list" aria-label={t('Hasil per kanji', 'Per-kanji results')}>
            {attempts.map(attempt => {
              const statusLabel =
                attempt.status === 'clean'
                  ? t('Lancar', 'Clean')
                  : attempt.status === 'hesitant'
                    ? t('Ragu', 'Hesitant')
                    : t('Dilewati', 'Skipped');
              const detailText =
                attempt.status === 'skipped'
                  ? t('Belum ditulis', 'Skipped')
                  : attempt.status === 'clean'
                    ? t('Tanpa petunjuk · mode Ingatan/Bayangan', 'No hints · Recall/Ghost')
                    : t(
                        `${attempt.hintsUsed} petunjuk · ${attempt.wrongStrokes} goresan meleset`,
                        `${attempt.hintsUsed} hints · ${attempt.wrongStrokes} off-target strokes`,
                      );

              return (
                <li key={attempt.itemId} className={`kanji-drill-recap-row is-${attempt.status}`}>
                  <span className="kanji-drill-recap-glyph" lang="ja">
                    {attempt.character}
                  </span>
                  <div className="kanji-drill-recap-meta">
                    <strong>{attempt.meaning}</strong>
                    <small>{detailText}</small>
                  </div>
                  <span className={`kanji-drill-status-pill is-${attempt.status}`}>
                    {attempt.status === 'clean' && <Check size={12} aria-hidden="true" />}
                    {statusLabel}
                  </span>
                  {onOpenKanjiItem && (
                    <button
                      type="button"
                      className="text-button kanji-drill-inspect-btn"
                      disabled={busy}
                      onClick={() => onOpenKanjiItem(attempt.itemId)}
                      aria-label={t(`Buka materi kanji ${attempt.character}`, `Open lesson for ${attempt.character}`)}
                    >
                      {t('Materi', 'Lesson')}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </article>
  );
}
