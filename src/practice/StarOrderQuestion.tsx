import { useState } from 'react';
import { Check, RotateCcw, Star } from 'lucide-react';
import type { LearnFeedback, LearnQuestion } from '../learn-shared';
import { Japanese } from '../LearnJapanese';
import { useLanguage } from '../language';

type Props = {
  question: LearnQuestion;
  objectiveId: string;
  submitted?: LearnFeedback;
  busy: boolean;
  onSubmit: (orderedOptionIds: string[]) => void;
};

export default function StarOrderQuestion({ question, objectiveId, submitted, busy, onSubmit }: Props) {
  const { t } = useLanguage();
  const star = question.starOrder!;
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);

  const displayedSlots: (string | null)[] = submitted?.orderedOptionIds
    ? submitted.orderedOptionIds
    : slots;

  const optionById = new Map(question.options.map(option => [option.id, option]));
  const usedIds = new Set(displayedSlots.filter((id): id is string => Boolean(id)));
  const filledCount = displayedSlots.filter(Boolean).length;
  const targetSlot = activeSlot !== null ? activeSlot : slots.findIndex(slot => slot === null);

  function placeOption(optionId: string) {
    if (submitted || busy) return;
    if (slots.includes(optionId)) {
      setSlots(prev => prev.map(id => (id === optionId ? null : id)));
      return;
    }
    const index = activeSlot !== null ? activeSlot : slots.findIndex(slot => slot === null);
    if (index < 0) return;
    const next = slots.slice();
    next[index] = optionId;
    setSlots(next);
    setActiveSlot(null);
  }

  function clickSlot(index: number) {
    if (submitted || busy) return;
    if (slots[index]) {
      const next = slots.slice();
      next[index] = null;
      setSlots(next);
      setActiveSlot(index);
    } else {
      setActiveSlot(index);
    }
  }

  function reset() {
    if (submitted || busy) return;
    setSlots([null, null, null, null]);
    setActiveSlot(null);
  }

  function handleSubmit() {
    if (submitted || busy || slots.some(id => !id)) return;
    onSubmit(slots as string[]);
  }

  const shortAfter = Boolean(star.after && star.after.replace(/\[[^\]]+\]/gu, '').trim().length <= 3);

  return (
    <div className="star-order">
      <div className="star-order-frame" role="group" aria-label={t('Susunan kalimat empat bagian', 'Four-slot sentence order')}>
        {star.before && (
          <span className="star-order-context">
            <Japanese text={star.before} objectiveId={objectiveId} />
          </span>
        )}
        <div className="star-order-slots">
          {[0, 1, 2, 3].map(slotIndex => {
            const optionId = displayedSlots[slotIndex];
            const option = optionId ? optionById.get(optionId) : undefined;
            const isStar = slotIndex === star.starSlot;
            const isTarget = !submitted && targetSlot === slotIndex;
            const slotCorrect = submitted?.correctOrder ? submitted.correctOrder[slotIndex] === optionId : undefined;
            const slotButton = (
              <button
                key={slotIndex}
                type="button"
                className={`star-slot${isStar ? ' is-star' : ''}${option ? ' is-filled' : ''}${isTarget ? ' is-target' : ''}${slotCorrect === true ? ' correct' : slotCorrect === false ? ' incorrect' : ''}`}
                disabled={busy || Boolean(submitted)}
                aria-label={
                  isStar
                    ? t(`Slot ${slotIndex + 1} (posisi bintang ★)`, `Slot ${slotIndex + 1} (star ★ position)`)
                    : t(`Slot ${slotIndex + 1}`, `Slot ${slotIndex + 1}`)
                }
                onClick={() => clickSlot(slotIndex)}
              >
                <span className="star-slot-badge" aria-hidden="true">
                  {isStar ? <Star size={13} fill="currentColor" /> : slotIndex + 1}
                </span>
                <span className="star-slot-text">
                  {option ? <Japanese text={option.text} objectiveId={objectiveId} /> : '＿＿'}
                </span>
              </button>
            );
            if (slotIndex === 3 && shortAfter && star.after) {
              return (
                <span key={slotIndex} className="star-slot-tail">
                  {slotButton}
                  <span className="star-order-context">
                    <Japanese text={star.after} objectiveId={objectiveId} />
                  </span>
                </span>
              );
            }
            return slotButton;
          })}
        </div>
        {star.after && !shortAfter && (
          <span className="star-order-context">
            <Japanese text={star.after} objectiveId={objectiveId} />
          </span>
        )}
      </div>

      {!submitted && (
        <>
          <p className="star-order-hint">
            {t(
              'Klik potongan di bawah secara berurutan untuk menyusun kalimat lengkap. Posisi ★ adalah bagian yang dinilai di JLPT.',
              'Click the pieces below in order to build the complete sentence. The ★ slot is the JLPT target position.'
            )}
          </p>
          <div className="star-order-tray" role="group" aria-label={t('Potongan kalimat', 'Sentence pieces')}>
            {question.options.map((option, i) => {
              const placedIndex = slots.indexOf(option.id);
              const used = usedIds.has(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  data-option-id={option.id}
                  className={`star-chip${used ? ' is-used' : ''}`}
                  aria-pressed={used}
                  disabled={busy}
                  onClick={() => placeOption(option.id)}
                >
                  <span className="star-chip-letter">{String.fromCharCode(65 + i)}</span>
                  <Japanese text={option.text} objectiveId={objectiveId} />
                  {placedIndex >= 0 && (
                    <span className="star-chip-order" aria-hidden="true">
                      {placedIndex === star.starSlot ? '★' : placedIndex + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="star-order-actions">
            <button type="button" className="secondary-button" disabled={busy || filledCount === 0} onClick={reset}>
              <RotateCcw size={15} />
              {t('Reset urutan', 'Reset order')}
            </button>
            <button type="button" className="primary-button" disabled={busy || filledCount < 4} onClick={handleSubmit}>
              <Check size={16} />
              {t('Kirim jawaban', 'Submit answer')}
            </button>
          </div>
        </>
      )}

      {submitted && submitted.correctOrder && (
        <div className="star-order-solution">
          <span className="star-order-solution-label">{t('Urutan kalimat yang tepat', 'Correct sentence order')}</span>
          <p className="star-order-solution-sentence">
            {star.before && <Japanese text={star.before} objectiveId={objectiveId} />}
            {submitted.correctOrder.map((id, i) => {
              const opt = optionById.get(id);
              if (!opt) return null;
              return (
                <span key={id} className={`star-solution-piece${i === star.starSlot ? ' is-star' : ''}`}>
                  {i === star.starSlot && <Star size={12} fill="currentColor" aria-hidden="true" />}
                  <Japanese text={opt.text} objectiveId={objectiveId} />
                </span>
              );
            })}
            {star.after && <Japanese text={star.after} objectiveId={objectiveId} />}
          </p>
          {(submitted.starOrderTranslation ?? star.translation) && (
            <p className="star-order-solution-translation">
              <strong>{t('Arti:', 'Meaning:')}</strong> {submitted.starOrderTranslation ?? star.translation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
