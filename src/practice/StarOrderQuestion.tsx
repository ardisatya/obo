import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { LearnFeedback, LearnQuestion } from '../learn-shared';
import { Japanese } from '../LearnJapanese';
import { useLanguage } from '../language';

type Props = {
  question: LearnQuestion;
  objectiveId?: string;
  submitted?: LearnFeedback;
  busy?: boolean;
  onSubmit: (orderedOptionIds: string[]) => void;
};

export default function StarOrderQuestion({ question, objectiveId, submitted, busy, onSubmit }: Props) {
  const { t } = useLanguage();
  const [slots, setSlots] = useState<(string | null)[]>(() =>
    submitted?.orderedOptionIds ? [...submitted.orderedOptionIds] : [null, null, null, null]
  );

  const starOrder = question.starOrder;
  const activeSlots = submitted?.orderedOptionIds ?? slots;
  const used = new Set(activeSlots.filter(Boolean) as string[]);
  const optionMap = new Map(question.options.map((o) => [o.id, o]));
  const complete = activeSlots.every((id) => id !== null);

  function pickOption(id: string) {
    if (submitted || busy) return;
    if (used.has(id)) {
      setSlots((prev) => prev.map((item) => (item === id ? null : item)));
      return;
    }
    const nextIdx = slots.findIndex((item) => item === null);
    if (nextIdx < 0) return;
    setSlots((prev) => prev.map((item, idx) => (idx === nextIdx ? id : item)));
  }

  function clearSlot(idx: number) {
    if (submitted || busy) return;
    setSlots((prev) => prev.map((item, i) => (i === idx ? null : item)));
  }

  return (
    <div className="star-order-question">
      <div className="star-order-sentence" lang="ja">
        {starOrder?.before && <Japanese text={starOrder.before} objectiveId={objectiveId} />}
        <span className="star-order-slots">
          {[0, 1, 2, 3].map((idx) => {
            const id = activeSlots[idx];
            const opt = id ? optionMap.get(id) : undefined;
            const isStar = starOrder?.starSlot === idx;
            return (
              <button
                key={idx}
                type="button"
                className={`star-order-slot${isStar ? ' is-star' : ''}${opt ? ' is-filled' : ''}`}
                disabled={Boolean(submitted) || busy || !opt}
                onClick={() => clearSlot(idx)}
              >
                {opt ? <Japanese text={opt.text} objectiveId={objectiveId} /> : isStar ? '★' : '___'}
              </button>
            );
          })}
        </span>
        {starOrder?.after && <Japanese text={starOrder.after} objectiveId={objectiveId} />}
      </div>

      {starOrder?.translation && <p className="star-order-translation">{starOrder.translation}</p>}

      <div className="star-order-bank">
        {question.options.map((opt) => {
          const picked = used.has(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              className={`secondary-button star-order-chip${picked ? ' is-used' : ''}`}
              disabled={Boolean(submitted) || busy}
              onClick={() => pickOption(opt.id)}
            >
              <span className="star-order-key">{opt.id.toUpperCase()}</span>
              <Japanese text={opt.text} objectiveId={objectiveId} />
            </button>
          );
        })}
      </div>

      {!submitted && (
        <div className="star-order-actions">
          <button
            type="button"
            className="text-button"
            disabled={busy || used.size === 0}
            onClick={() => setSlots([null, null, null, null])}
          >
            <RotateCcw size={15} /> {t('Ulangi susunan', 'Reset order')}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={busy || !complete}
            onClick={() => complete && onSubmit(activeSlots as string[])}
          >
            {t('Periksa susunan', 'Check order')}
          </button>
        </div>
      )}
    </div>
  );
}
