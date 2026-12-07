import { useEffect, useRef, useState, type FormEvent, type Ref } from 'react';
import { ArrowLeft, ArrowRight, Check, Plus, RotateCcw, X } from 'lucide-react';
import type { LearnPractice, LearnQuestion } from './learn-shared';
import { useLanguage } from './language';
import { Japanese, LearnScriptContext } from './LearnJapanese';

type SpotlightConfig = {
  context: string;
  headingRef: Ref<HTMLHeadingElement>;
  onExit: () => void;
  onImport: () => void;
  missedCount?: number;
  onImportMissed?: () => void;
};

type RecapConfig = {
  backLabel: string;
  onBack: () => void;
  bestScore: number | null;
  missedCount: number;
  onImportMissed?: () => void;
  onImportAll?: () => void;
};

export default function LearnPracticeView({
  practice,
  spotlight,
  recap,
  label,
  busy,
  onRestart,
  onAnswer,
  onOpenObjective,
}: {
  practice: LearnPractice;
  spotlight?: SpotlightConfig;
  recap?: RecapConfig;
  label: string;
  active: boolean;
  busy: boolean;
  focusRequest?: number;
  stemReading?: (q: LearnQuestion) => string | undefined;
  onRestart: () => void;
  onAnswer: (questionId: string, payload: { optionId?: string; inputs?: string[] }) => void;
  onOpenObjective?: (objectiveId: string) => void;
}) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(() => {
    const firstUnanswered = practice.questions.findIndex(
      q => !practice.answers.some(a => a.questionId === q.id),
    );
    return firstUnanswered === -1 ? Math.max(0, practice.questions.length - 1) : firstUnanswered;
  });
  const [typed, setTyped] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const currentQuestion = practice.questions[index] ?? practice.questions[0];
  const answerById = new Map(practice.answers.map(a => [a.questionId, a]));
  const currentAnswer = currentQuestion ? answerById.get(currentQuestion.id) : undefined;
  const allAnswered =
    practice.completed || practice.answers.length >= practice.questions.length;

  useEffect(() => {
    setTyped('');
    if (currentQuestion?.type === 'cloze' && !currentAnswer) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [currentQuestion?.id, currentAnswer]);

  function handleClozeSubmit(e: FormEvent) {
    e.preventDefault();
    if (!currentQuestion || currentAnswer || busy || !typed.trim()) return;
    onAnswer(currentQuestion.id, { inputs: [typed.trim()] });
  }

  const correctCount = practice.answers.filter(a => a.correct).length;
  const score =
    practice.score ??
    (practice.questions.length > 0
      ? Math.round((correctCount / practice.questions.length) * 100)
      : 0);

  if (allAnswered) {
    return (
      <article className="practice-spotlight is-recap">
        {spotlight && (
          <header className="practice-spotlight-header">
            <button type="button" className="text-button" disabled={busy} onClick={spotlight.onExit}>
              <ArrowLeft size={16} aria-hidden="true" />
              {recap?.backLabel ?? t('Kembali ke unit', 'Back to unit')}
            </button>
            <h1 ref={spotlight.headingRef} tabIndex={-1}>
              {spotlight.context}
            </h1>
            <span className="practice-spotlight-badge">{label}</span>
          </header>
        )}

        <section className="kanji-drill-recap-hero">
          <div className="kanji-drill-recap-score">
            <strong>{score}%</strong>
            <span>{t(`${correctCount} / ${practice.questions.length} benar`, `${correctCount} / ${practice.questions.length} correct`)}</span>
          </div>
          <div className="kanji-drill-recap-copy">
            <h2>{score === 100 ? t('Sempurna!', 'Perfect score!') : t('Latihan selesai', 'Practice complete')}</h2>
            <p>
              {recap?.bestScore != null
                ? t(`Nilai terbaikmu di unit ini: ${recap.bestScore}%.`, `Your best score in this unit: ${recap.bestScore}%.`)
                : t('Tinjau jawaban di bawah atau tambahkan kanji yang meleset ke Hafalan.', 'Review your answers below or add missed items to Flashcards.')}
            </p>
            <div className="kanji-drill-recap-actions">
              <button type="button" className="primary-button" disabled={busy} onClick={onRestart}>
                <RotateCcw size={15} aria-hidden="true" />
                {t('Ulangi latihan', 'Practice again')}
              </button>
              {(recap?.onImportMissed || spotlight?.onImportMissed) && (
                <button
                  type="button"
                  className="secondary-button"
                  disabled={busy}
                  onClick={recap?.onImportMissed ?? spotlight?.onImportMissed}
                >
                  <Plus size={15} aria-hidden="true" />
                  {t(
                    `Tambah ${recap?.missedCount ?? spotlight?.missedCount ?? 0} yang salah ke Hafalan`,
                    `Add ${recap?.missedCount ?? spotlight?.missedCount ?? 0} missed to Flashcards`,
                  )}
                </button>
              )}
              <button
                type="button"
                className="text-button"
                disabled={busy}
                onClick={recap?.onBack ?? spotlight?.onExit}
              >
                {recap?.backLabel ?? t('Kembali ke unit', 'Back to unit')}
              </button>
            </div>
          </div>
        </section>

        <ul className="practice-recap-list">
          {practice.questions.map((q, idx) => {
            const ans = answerById.get(q.id);
            const ok = ans?.correct ?? false;
            return (
              <li key={q.id} className={`practice-recap-item ${ok ? 'is-ok' : 'is-miss'}`}>
                <span className="practice-recap-icon" aria-hidden="true">
                  {ok ? <Check size={15} /> : <X size={15} />}
                </span>
                <div className="practice-recap-copy">
                  <div className="practice-recap-top">
                    <strong>
                      {idx + 1}. {q.prompt}
                    </strong>
                    {q.skill === 'form' && (
                      <span className="vocabulary-review-pill">
                        {t('Sering tertukar', 'Look-alike')}
                      </span>
                    )}
                  </div>
                  <p className="practice-recap-stem" lang="ja">
                    <Japanese text={q.stem} />
                  </p>
                  {ans?.feedback && <small>{ans.feedback}</small>}
                </div>
                {onOpenObjective && q.objectiveId && (
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => onOpenObjective(q.objectiveId!)}
                  >
                    {t('Materi', 'Lesson')}
                    <ArrowRight size={14} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </article>
    );
  }

  const isLast = index >= practice.questions.length - 1;
  const questionScript = currentQuestion?.hideFurigana && !currentAnswer ? 'kanji' : 'furigana';

  return (
    <article className="practice-spotlight">
      {spotlight && (
        <header className="practice-spotlight-header">
          <button type="button" className="text-button" disabled={busy} onClick={spotlight.onExit}>
            <ArrowLeft size={16} aria-hidden="true" />
            {t('Kembali ke unit', 'Back to unit')}
          </button>
          <h1 ref={spotlight.headingRef} tabIndex={-1}>
            {spotlight.context}
          </h1>
          <span className="kanji-drill-counter">
            {t(`Soal ${index + 1} dari ${practice.questions.length}`, `Question ${index + 1} of ${practice.questions.length}`)}
          </span>
        </header>
      )}

      <div className="kanji-drill-segments" role="presentation">
        {practice.questions.map((q, idx) => {
          const ans = answerById.get(q.id);
          const cls = ans
            ? ans.correct
              ? 'is-clean'
              : 'is-hesitant'
            : idx === index
              ? 'is-current'
              : '';
          return <span key={q.id} className={`kanji-drill-segment ${cls}`} />;
        })}
      </div>

      {currentQuestion && (
        <LearnScriptContext.Provider value={questionScript}>
          <section className="practice-card">
            <div className="practice-card-head">
              <span className="kanji-drill-kicker">
                {currentQuestion.skill === 'form'
                  ? t('Beda bentuk · Sering tertukar', 'Visual form · Look-alikes')
                  : currentQuestion.skill === 'reading'
                    ? t('Bacaan dalam konteks', 'Reading in context')
                    : t('Makna & penggunaan', 'Meaning & usage')}
              </span>
            </div>
            <h2 className="practice-prompt">{currentQuestion.prompt}</h2>
            <p className="practice-stem" lang="ja">
              <Japanese text={currentQuestion.stem} />
            </p>

            {currentQuestion.type === 'mcq' && currentQuestion.options ? (
              <div className="practice-options" role="group" aria-label={t('Pilihan jawaban', 'Answer choices')}>
                {currentQuestion.options.map(opt => {
                  const chosen = currentAnswer?.optionId === opt.id;
                  const isCorrectOpt = currentAnswer?.correctOptionId === opt.id;
                  const stateClass = currentAnswer
                    ? isCorrectOpt
                      ? 'is-correct'
                      : chosen
                        ? 'is-wrong'
                        : 'is-muted'
                    : '';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`practice-option ${stateClass}`}
                      disabled={busy || Boolean(currentAnswer)}
                      onClick={() => onAnswer(currentQuestion.id, { optionId: opt.id })}
                    >
                      <span lang="ja">
                        <Japanese text={opt.text} />
                      </span>
                      {currentAnswer && isCorrectOpt && <Check size={16} aria-hidden="true" />}
                      {currentAnswer && chosen && !isCorrectOpt && <X size={16} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form className="practice-cloze-form" onSubmit={handleClozeSubmit}>
                <input
                  ref={inputRef}
                  type="text"
                  className="practice-cloze-input"
                  value={currentAnswer ? (currentAnswer.inputs?.[0] ?? typed) : typed}
                  disabled={busy || Boolean(currentAnswer)}
                  onChange={e => setTyped(e.target.value)}
                  placeholder={t('Ketik bacaan hiragana (mis. にほん atau nihon)…', 'Type hiragana reading…')}
                  aria-label={t('Jawaban bacaan', 'Reading answer')}
                />
                {!currentAnswer && (
                  <button type="submit" className="primary-button" disabled={busy || !typed.trim()}>
                    {t('Periksa jawaban', 'Check answer')}
                  </button>
                )}
              </form>
            )}

            {currentAnswer && (
              <div
                className={`practice-feedback ${currentAnswer.correct ? 'is-ok' : 'is-miss'}`}
                role="status"
                aria-live="polite"
              >
                <strong>
                  {currentAnswer.correct
                    ? t('Benar!', 'Correct!')
                    : t('Belum tepat', 'Not quite')}
                </strong>
                {currentAnswer.feedback && <p>{currentAnswer.feedback}</p>}
                {!currentAnswer.correct && currentAnswer.acceptedAnswers?.length ? (
                  <p>
                    {t('Jawaban benar:', 'Accepted answer:')}{' '}
                    <strong lang="ja">{currentAnswer.acceptedAnswers.join(' / ')}</strong>
                  </p>
                ) : null}
              </div>
            )}
          </section>
        </LearnScriptContext.Provider>
      )}

      <footer className="kanji-drill-footer">
        <span className="practice-footer-note">
          {t(`${practice.answers.length} dari ${practice.questions.length} dijawab`, `${practice.answers.length} of ${practice.questions.length} answered`)}
        </span>
        <button
          type="button"
          className="primary-button"
          disabled={busy || !currentAnswer}
          onClick={() => {
            if (!isLast) setIndex(i => i + 1);
          }}
        >
          {isLast ? t('Lihat ringkasan', 'View summary') : t('Soal berikutnya', 'Next question')}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
