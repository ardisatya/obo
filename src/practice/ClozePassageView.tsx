import type { ReactNode } from 'react';
import type { LearnFeedback, LearnPractice, LearnQuestion } from '../learn-shared';
import { Japanese } from '../LearnJapanese';

type Props = {
  practice: LearnPractice;
  question: LearnQuestion;
  objectiveId?: string;
  submitted?: LearnFeedback;
  busy?: boolean;
  promptHeader?: ReactNode;
  feedbackNode?: ReactNode;
  onChoose: (optionId: string) => void;
};

export default function ClozePassageView({
  question,
  objectiveId,
  submitted,
  busy,
  promptHeader,
  feedbackNode,
  onChoose,
}: Props) {
  const passage = question.cloze?.passage;
  const activeBlank = question.cloze?.blank;

  return (
    <div className="cloze-passage-view">
      {promptHeader}
      {passage && (
        <article className="cloze-passage-card" lang="ja">
          {passage.title && <h3>{passage.title}</h3>}
          <p className="cloze-passage-body">
            {passage.segments.map((seg, i) =>
              typeof seg === 'string' ? (
                <Japanese key={i} text={seg} objectiveId={objectiveId} />
              ) : (
                <span key={i} className={`cloze-blank${seg.blank === activeBlank ? ' is-active' : ''}`}>
                  （{seg.blank}）
                </span>
              )
            )}
          </p>
        </article>
      )}
      <div className="practice-options" role="radiogroup">
        {question.options.map((opt) => {
          const isChosen = submitted?.optionId === opt.id;
          const isCorrect = submitted?.correctOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`practice-option${isChosen ? ' is-selected' : ''}${submitted && isCorrect ? ' is-correct' : ''}${submitted && isChosen && !isCorrect ? ' is-wrong' : ''}`}
              disabled={Boolean(submitted) || busy}
              onClick={() => onChoose(opt.id)}
            >
              <span className="practice-option-letter">{opt.id.toUpperCase()}</span>
              <span className="practice-option-text">
                <Japanese text={opt.text} objectiveId={objectiveId} />
              </span>
            </button>
          );
        })}
      </div>
      {feedbackNode}
    </div>
  );
}
