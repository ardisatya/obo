import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import type { LearnFeedback, LearnPractice, LearnQuestion } from '../learn-shared';
import { Japanese, LessonText } from '../LearnJapanese';
import { useLanguage } from '../language';

type Props = {
  practice: LearnPractice;
  question: LearnQuestion;
  objectiveId: string;
  submitted?: LearnFeedback;
  busy: boolean;
  promptHeader: ReactNode;
  feedbackNode: ReactNode;
  onChoose: (optionId: string) => void;
};

export default function ClozePassageView({
  practice,
  question,
  objectiveId,
  submitted,
  busy,
  promptHeader,
  feedbackNode,
  onChoose,
}: Props) {
  const { t } = useLanguage();
  const cloze = question.cloze!;
  const passage = cloze.passage;

  // Map blank numbers in this passage to their corresponding questions and submitted answers.
  const blankState = new Map<number, { text?: string; correct?: boolean }>();
  for (const item of practice.questions) {
    if (item.cloze?.passage.id !== passage.id) continue;
    const ans = practice.answers.find(a => a.questionId === item.id);
    if (!ans) continue;
    const chosen = item.options.find(opt => opt.id === (ans.correct ? ans.optionId : ans.correctOptionId));
    blankState.set(item.cloze.blank, { text: chosen?.text, correct: ans.correct });
  }

  return (
    <div className="cloze-layout">
      <article className="cloze-passage-card" aria-label={t('Bacaan rumpang', 'Cloze passage')}>
        <header className="cloze-passage-header">
          <span className="cloze-passage-badge">{t('Bacaan', 'Passage')}</span>
          {passage.title && <h3><LessonText text={passage.title} objectiveId={objectiveId} /></h3>}
        </header>
        <p className="cloze-passage-body">
          {passage.segments.map((segment, index) => {
            if (typeof segment === 'string') {
              return <Japanese key={index} text={segment} objectiveId={objectiveId} />;
            }
            const isActive = segment.blank === cloze.blank;
            const state = blankState.get(segment.blank);
            return (
              <span
                key={`blank-${segment.blank}-${index}`}
                className={`cloze-blank${isActive ? ' is-active' : ''}${state ? (state.correct ? ' is-correct' : ' is-filled') : ''}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="cloze-blank-num">{segment.blank}</span>
                {state?.text ? (
                  <Japanese text={state.text} objectiveId={objectiveId} />
                ) : (
                  <span className="cloze-blank-placeholder">＿＿</span>
                )}
              </span>
            );
          })}
        </p>
      </article>

      <div className="cloze-question-pane">
        {promptHeader}
        <div className="learn-options cloze-options">
          {question.options.map((option, i) => (
            <button
              key={option.id}
              type="button"
              data-option-id={option.id}
              aria-pressed={submitted ? submitted.optionId === option.id : undefined}
              disabled={busy || Boolean(submitted)}
              className={`${submitted?.correctOptionId === option.id ? 'correct' : ''} ${submitted?.optionId === option.id && !submitted.correct ? 'incorrect' : ''}`}
              onClick={() => onChoose(option.id)}
            >
              <span>{String.fromCharCode(65 + i)}</span>
              <Japanese text={option.text} objectiveId={objectiveId} />
              {submitted?.correctOptionId === option.id && <Check size={17} />}
            </button>
          ))}
        </div>
        {feedbackNode}
      </div>
    </div>
  );
}
