import { useRef, useState } from 'react';
import type { LearnFeedback, LearnQuestion } from '../learn-shared';
import { Japanese } from '../LearnJapanese';
import { convertRomajiAtCursor } from '../romaji-kana';
import { useLanguage } from '../language';

const ROMAJI_KEY = 'obo.romajiInput';

export function readRomajiPref(): boolean {
  try {
    return window.localStorage.getItem(ROMAJI_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function writeRomajiPref(enabled: boolean): void {
  try {
    window.localStorage.setItem(ROMAJI_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore storage failures
  }
}

type Props = {
  question: LearnQuestion;
  objectiveId?: string;
  submitted?: LearnFeedback;
  busy?: boolean;
  onSubmit: (inputs: string[]) => void;
};

export default function ProductionQuestion({ question, objectiveId, submitted, busy, onSubmit }: Props) {
  const { t } = useLanguage();
  const prod = question.production;
  const blankCount = prod?.template.length ?? 1;
  const [values, setValues] = useState<string[]>(() =>
    submitted?.submittedInputs ? [...submitted.submittedInputs] : Array.from({ length: blankCount }, () => '')
  );
  const [romaji, setRomaji] = useState<boolean>(() => readRomajiPref());
  const composing = useRef(false);
  const activeValues: string[] = submitted?.submittedInputs ?? values;

  function update(idx: number, raw: string, caret: number, target: HTMLInputElement) {
    if (romaji && !composing.current) {
      const converted = convertRomajiAtCursor(raw, caret);
      setValues((prev) => prev.map((v, i) => (i === idx ? converted.value : v)));
      requestAnimationFrame(() => {
        if (document.activeElement === target) {
          target.setSelectionRange(converted.cursor, converted.cursor);
        }
      });
      return;
    }
    setValues((prev) => prev.map((v, i) => (i === idx ? raw : v)));
  }

  function toggleRomaji() {
    const next = !romaji;
    setRomaji(next);
    writeRomajiPref(next);
  }

  const canSubmit = activeValues.every((v) => v.trim().length > 0);

  return (
    <div className="production-question">
      {prod?.dialogue && prod.dialogue.length > 0 && (
        <div className="production-dialogue" lang="ja">
          {prod.dialogue.map((turn, i) => (
            <p key={i}>
              <strong>{turn.speaker}:</strong> <Japanese text={turn.text} objectiveId={objectiveId} />
            </p>
          ))}
        </div>
      )}

      {prod?.cues && prod.cues.length > 0 && (
        <div className="production-cues">
          <span className="production-cues-label">{t('Petunjuk kata:', 'Word cues:')}</span>
          {prod.cues.map((cue, i) => (
            <span key={i} className="production-cue-chip" lang="ja">
              <Japanese text={cue} objectiveId={objectiveId} />
            </span>
          ))}
        </div>
      )}

      <div className="production-template" lang="ja">
        {(prod?.template ?? [{ before: '', after: '' }]).map((seg, idx) => (
          <span key={idx} className="production-segment">
            {seg.before && <Japanese text={seg.before} objectiveId={objectiveId} />}
            <input
              type="text"
              className="production-input"
              lang="ja"
              value={activeValues[idx] ?? ''}
              disabled={Boolean(submitted) || busy}
              placeholder={t('Ketik jawaban Jepang…', 'Type Japanese answer…')}
              onCompositionStart={() => {
                composing.current = true;
              }}
              onCompositionEnd={(e) => {
                composing.current = false;
                update(idx, e.currentTarget.value, e.currentTarget.selectionStart ?? e.currentTarget.value.length, e.currentTarget);
              }}
              onChange={(e) =>
                update(idx, e.currentTarget.value, e.currentTarget.selectionStart ?? e.currentTarget.value.length, e.currentTarget)
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !submitted && !busy && canSubmit) {
                  e.preventDefault();
                  onSubmit(activeValues.map((v) => v.trim()));
                }
              }}
            />
            {seg.after && <Japanese text={seg.after} objectiveId={objectiveId} />}
          </span>
        ))}
      </div>

      {prod?.hint && <p className="production-hint">{prod.hint}</p>}

      {!submitted && (
        <div className="production-actions">
          <button type="button" className="text-button" onClick={toggleRomaji}>
            {romaji ? t('Romaji → Kana: Aktif', 'Romaji → Kana: On') : t('Romaji → Kana: Nonaktif', 'Romaji → Kana: Off')}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={busy || !canSubmit}
            onClick={() => canSubmit && onSubmit(activeValues.map((v) => v.trim()))}
          >
            {t('Periksa jawaban', 'Check answer')}
          </button>
        </div>
      )}
    </div>
  );
}
