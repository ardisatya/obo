import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Keyboard, Lightbulb } from 'lucide-react';
import type { LearnFeedback, LearnQuestion } from '../learn-shared';
import { Japanese, LessonText } from '../LearnJapanese';
import { convertRomajiAtCursor, flushRomajiToHiragana } from '../romaji-kana';
import { useLanguage } from '../language';
import { splitDialogueSituation } from './dialogue-situation';
import { matchesAnnotatedInput } from './production-diff';

const ROMAJI_PREF_KEY = 'obo.learn.romajiKana';

export function readRomajiPref(): boolean {
  try {
    const saved = window.localStorage.getItem(ROMAJI_PREF_KEY);
    return saved === null ? true : saved === '1';
  } catch {
    return true;
  }
}

export function writeRomajiPref(enabled: boolean) {
  try {
    window.localStorage.setItem(ROMAJI_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage failures in restricted contexts.
  }
}

type Props = {
  question: LearnQuestion;
  objectiveId: string;
  submitted?: LearnFeedback;
  busy: boolean;
  onSubmit: (inputs: string[]) => void;
};

export default function ProductionQuestion({ question, objectiveId, submitted, busy, onSubmit }: Props) {
  const { t } = useLanguage();
  const prod = question.production!;
  const [values, setValues] = useState<string[]>(() => prod.template.map(() => ''));
  const [romajiMode, setRomajiMode] = useState<boolean>(readRomajiPref);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [retypeValue, setRetypeValue] = useState<string>('');
  const retypeComposingRef = useRef<boolean>(false);
  const retypeInputRef = useRef<HTMLInputElement | null>(null);
  const composingRef = useRef<boolean[]>(prod.template.map(() => false));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const isDialogue = prod.mode === 'dialogue-response';
  const parsedCue = useMemo(() => splitDialogueSituation(prod.cues), [prod.cues]);

  const displayedValues = submitted?.submittedInputs ?? values;
  const canSubmit = !submitted && !busy && values.every(value => value.trim().length > 0);

  function toggleRomaji() {
    const next = !romajiMode;
    setRomajiMode(next);
    writeRomajiPref(next);
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    if (submitted || busy) return;
    const raw = event.target.value;
    if (romajiMode && !composingRef.current[index]) {
      const caret = event.target.selectionStart ?? raw.length;
      const converted = convertRomajiAtCursor(raw, caret);
      setValues(prev => prev.map((item, i) => (i === index ? converted.value : item)));
      requestAnimationFrame(() => {
        const el = inputRefs.current[index];
        if (el && document.activeElement === el) {
          el.setSelectionRange(converted.cursor, converted.cursor);
        }
      });
      return;
    }
    setValues(prev => prev.map((item, i) => (i === index ? raw : item)));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit) return;
    const prepared = values.map(value => (romajiMode ? flushRomajiToHiragana(value).trim() : value.trim()));
    if (prepared.some(value => !value)) return;
    setValues(prepared);
    onSubmit(prepared);
  }

  const templateNodes = (
    <div className="production-template-line">
      {prod.template.map((part, index) => (
        <span key={index} className="production-template-chunk">
          {part.before && <Japanese text={part.before} objectiveId={objectiveId} />}
          <input
            ref={el => {
              inputRefs.current[index] = el;
            }}
            type="text"
            lang="ja"
            spellCheck={false}
            autoComplete="off"
            aria-label={
              prod.template.length > 1
                ? t(`Isian bagian ${index + 1}`, `Blank ${index + 1}`)
                : t('Jawaban bahasa Jepang', 'Japanese answer')
            }
            className={`production-input${submitted ? (submitted.correct ? ' correct' : ' incorrect') : ''}`}
            value={displayedValues[index] ?? ''}
            readOnly={Boolean(submitted)}
            disabled={busy}
            placeholder={
              romajiMode
                ? t('Ketik romaji / kana…', 'Type romaji / kana…')
                : t('Ketik bahasa Jepang…', 'Type Japanese…')
            }
            onCompositionStart={() => {
              composingRef.current[index] = true;
            }}
            onCompositionEnd={event => {
              composingRef.current[index] = false;
              const raw = event.currentTarget.value;
              setValues(prev => prev.map((item, i) => (i === index ? raw : item)));
            }}
            onChange={event => handleChange(index, event)}
          />
          {part.after && <Japanese text={part.after} objectiveId={objectiveId} />}
        </span>
      ))}
    </div>
  );

  const firstDiff = submitted && !submitted.correct ? submitted.productionDiffs?.[0] : undefined;
  const retypeMatched = Boolean(
    firstDiff && retypeValue.trim() && matchesAnnotatedInput(firstDiff.expectedPattern, romajiMode ? flushRomajiToHiragana(retypeValue) : retypeValue)
  );

  function handleRetypeChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    if (romajiMode && !retypeComposingRef.current) {
      const caret = event.target.selectionStart ?? raw.length;
      const converted = convertRomajiAtCursor(raw, caret);
      setRetypeValue(converted.value);
      requestAnimationFrame(() => {
        const el = retypeInputRef.current;
        if (el && document.activeElement === el) el.setSelectionRange(converted.cursor, converted.cursor);
      });
      return;
    }
    setRetypeValue(raw);
  }

  return (
    <form className="production-question" onSubmit={handleSubmit}>
      <div className="production-card">
        <div className="production-card-body">
          {prod.mode === 'dialogue-response' && prod.dialogue?.length ? (
            <div className="production-dialogue">
              {prod.dialogue.map((turn, idx) => (
                <div key={idx} className="production-turn">
                  <span className="production-speaker">{turn.speaker}</span>
                  <p className="production-turn-text">
                    <Japanese text={turn.text} objectiveId={objectiveId} />
                  </p>
                </div>
              ))}
              <div className="production-turn is-response">
                <span className="production-speaker">B</span>
                <div className="production-turn-input">{templateNodes}</div>
              </div>
            </div>
          ) : (
            <div className="production-sentence">{templateNodes}</div>
          )}
        </div>

        <div className="production-cue-strip" aria-label={t('Petunjuk situasi', 'Situation cues')}>
          <div className="production-cue-row">
            <span className="production-cues-label">
              {isDialogue ? t('Situasi', 'Situation') : t('Bahan', 'Cue')}
            </span>
            <div className="production-cue-list">
              <span className="production-cue-item">{parsedCue.situation}</span>
            </div>
            {parsedCue.hints.length > 0 && (
              <button
                type="button"
                className={`production-hint-toggle${showHint ? ' is-open' : ''}`}
                aria-expanded={showHint}
                onClick={() => setShowHint(prev => !prev)}
              >
                <Lightbulb size={14} aria-hidden="true" />
                <span>{showHint ? t('Sembunyikan petunjuk', 'Hide hint') : t('Petunjuk kata', 'Word hint')}</span>
              </button>
            )}
          </div>
          {showHint && parsedCue.hints.length > 0 && (
            <div className="production-hint-reveal" role="note" aria-label={t('Petunjuk kata bahasa Jepang', 'Japanese word hint')}>
              <span className="production-hint-reveal-label">{t('Kata Jepang', 'Japanese')}</span>
              <div className="production-hint-chips">
                {parsedCue.hints.map((word, idx) => (
                  <span key={idx} className="production-hint-chip">
                    <Japanese text={word} objectiveId={objectiveId} />
                  </span>
                ))}
              </div>
            </div>
          )}
          {prod.hint && (
            <p className="production-hint">
              <LessonText text={prod.hint} objectiveId={objectiveId} />
            </p>
          )}
        </div>
      </div>

      {!submitted && (
        <div className="production-controls">
          <div className="production-ime-bar">
            <button
              type="button"
              role="switch"
              aria-checked={romajiMode}
              className={`romaji-toggle${romajiMode ? ' is-active' : ''}`}
              onClick={toggleRomaji}
            >
              <Keyboard size={15} aria-hidden="true" />
              <span>{t('あ Romaji → Hiragana', 'あ Romaji → Hiragana')}</span>
              <span className="romaji-toggle-state">{romajiMode ? t('Aktif', 'On') : t('Nonaktif', 'Off')}</span>
            </button>
            <span className="production-ime-note">
              {romajiMode
                ? t('Ketik romaji (mis. shizukananode → しずかなので). Kanji & Hiragana sama-sama diterima.', 'Type romaji (e.g. shizukananode → しずかなので). Both Kanji and Hiragana are accepted.')
                : t('Mode IME aktif. Ketik langsung dengan keyboard Jepangmu.', 'IME mode active. Type directly with your Japanese keyboard.')}
            </span>
          </div>
          <button type="submit" className="primary-button" disabled={!canSubmit}>
            <Check size={16} />
            {t('Kirim jawaban', 'Submit answer')}
          </button>
        </div>
      )}

      {submitted && !submitted.correct && submitted.productionDiffs && submitted.productionDiffs.length > 0 && (
        <div className="production-diff-card" aria-label={t('Perbandingan jawaban', 'Answer comparison')}>
          <span className="production-diff-label">{t('Letak perbedaan dari jawaban tepat', 'Where your answer differed')}</span>
          <div className="production-diff-lines">
            {submitted.productionDiffs.map((diff, idx) => (
              <p key={idx} className="production-diff-line" lang="ja">
                {diff.segments.map((seg, si) => {
                  if (seg.state === 'match') return <span key={si} className="production-diff-seg is-match">{seg.text}</span>;
                  if (seg.state === 'wrong') return (
                    <span key={si} className="production-diff-seg is-wrong">
                      <del>{seg.text}</del>
                      {seg.expected && <ins>{seg.expected}</ins>}
                    </span>
                  );
                  if (seg.state === 'extra') return <del key={si} className="production-diff-seg is-extra">{seg.text}</del>;
                  return <ins key={si} className="production-diff-seg is-missing">{seg.text}</ins>;
                })}
              </p>
            ))}
          </div>

          {firstDiff && (
            <div className="production-retype">
              <label className="production-retype-label" htmlFor={`retype-${question.id}`}>
                {t('Latih ketik ulang sekali agar bentuknya menempel (opsional · tidak mengubah skor):', 'Retype the right form once to build memory (optional · does not change score):')}
              </label>
              <div className="production-retype-row">
                <input
                  ref={retypeInputRef}
                  id={`retype-${question.id}`}
                  type="text"
                  lang="ja"
                  spellCheck={false}
                  autoComplete="off"
                  className={`production-input production-retype-input${retypeMatched ? ' correct' : ''}`}
                  value={retypeValue}
                  placeholder={firstDiff.expectedSurface}
                  onCompositionStart={() => { retypeComposingRef.current = true; }}
                  onCompositionEnd={event => { retypeComposingRef.current = false; setRetypeValue(event.currentTarget.value); }}
                  onChange={handleRetypeChange}
                />
                {retypeMatched && (
                  <span className="production-retype-ok" role="status">
                    <Check size={14} aria-hidden="true" />
                    {t('Tepat! Bentuknya sudah menempel.', 'Spot on!')}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
