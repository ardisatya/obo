import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Keyboard, Lightbulb, Mic, RotateCcw, Sparkles } from 'lucide-react';
import type { LearnCourseId, ShunkanCard, ShunkanDeck } from './learn-shared';
import { Japanese } from './LearnJapanese';
import GrammarAudioButton, { stopAllGrammarAudio } from './GrammarAudioButton';
import { readRomajiPref, writeRomajiPref } from './practice/ProductionQuestion';
import { convertRomajiAtCursor } from './romaji-kana';
import { useLanguage } from './language';
import './unit-labs.css';

type Props = {
  courseId: LearnCourseId;
  level: 'N5' | 'N4' | 'N3';
  deck: ShunkanDeck;
  hasScenario?: boolean;
  onOpenScenario?: () => void;
  onOpenLesson: (objectiveId: string) => void;
  onBack: () => void;
};

function HighlightJa({ text, objectiveId }: { text: string; objectiveId: string }) {
  const parts = text.split(/(==[^=]+==)/u);
  if (parts.length === 1) return <Japanese text={text} objectiveId={objectiveId} />;
  return (
    <>
      {parts.map((part, i) =>
        !part ? null : part.startsWith('==') && part.endsWith('==') ? (
          <mark className="grammar-guide-hl" key={i}>
            <Japanese text={part.slice(2, -2)} objectiveId={objectiveId} />
          </mark>
        ) : (
          <Japanese key={i} text={part} objectiveId={objectiveId} />
        )
      )}
    </>
  );
}

export default function ShunkanSakubunView({ courseId, level, deck, hasScenario, onOpenScenario, onOpenLesson, onBack }: Props) {
  const { t } = useLanguage();
  const tempos = level === 'N5' ? [0, 10, 6] : [0, 8, 5];
  const [inputMode, setInputMode] = useState<'speak' | 'type'>('speak');
  const [tempo, setTempo] = useState<number>(0);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [queue, setQueue] = useState<ShunkanCard[]>(() => deck.cards.slice());
  const [cursor, setCursor] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [typed, setTyped] = useState('');
  const [romajiMode, setRomajiMode] = useState<boolean>(readRomajiPref);
  const [requeuedIds, setRequeuedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [done, setDone] = useState(false);
  const composingRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const card = queue[cursor];
  const uniqueTotal = deck.cards.length;
  const completedUnique = done ? uniqueTotal : Math.min(uniqueTotal, Math.max(0, cursor - (queue.length - uniqueTotal)));

  useEffect(() => {
    stopAllGrammarAudio();
    setQueue(deck.cards.slice());
    setCursor(0);
    setRevealed(false);
    setShowHints(false);
    setTyped('');
    setRequeuedIds([]);
    setDone(false);
  }, [deck.unitId, deck.cards]);

  useEffect(() => () => stopAllGrammarAudio(), []);

  useEffect(() => {
    if (!done) return;
    try {
      window.localStorage.setItem(`obo.learn.shunkanDone.${level}.${deck.unitId}`, '1');
    } catch { /* ignore storage restrictions */ }
  }, [done, level, deck.unitId]);

  useEffect(() => {
    if (!tempo || revealed || done || !card) {
      setSecondsLeft(0);
      return;
    }
    setSecondsLeft(tempo);
    const id = window.setInterval(() => {
      setSecondsLeft(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [tempo, cursor, revealed, done, card?.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (done || revealed) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON')) return;
      if (event.code === 'Space') {
        event.preventDefault();
        setRevealed(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [done, revealed]);

  function toggleRomaji() {
    const next = !romajiMode;
    setRomajiMode(next);
    writeRomajiPref(next);
  }

  function handleTypedChange(raw: string, caret: number) {
    if (romajiMode && !composingRef.current) {
      const converted = convertRomajiAtCursor(raw, caret);
      setTyped(converted.value);
      requestAnimationFrame(() => {
        if (inputRef.current && document.activeElement === inputRef.current) {
          inputRef.current.setSelectionRange(converted.cursor, converted.cursor);
        }
      });
      return;
    }
    setTyped(raw);
  }

  function advance(smooth: boolean) {
    stopAllGrammarAudio();
    if (!card) return;
    let nextQueue = queue;
    if (!smooth) {
      nextQueue = [...queue, card];
      setQueue(nextQueue);
      setRequeuedIds(prev => (prev.includes(card.id) ? prev : [...prev, card.id]));
    }
    const nextIdx = cursor + 1;
    if (nextIdx >= nextQueue.length) {
      setDone(true);
      setRevealed(false);
    } else {
      setCursor(nextIdx);
      setRevealed(false);
      setShowHints(false);
      setTyped('');
    }
  }

  function restart(cardsToRun: ShunkanCard[]) {
    stopAllGrammarAudio();
    setQueue(cardsToRun.slice());
    setCursor(0);
    setRevealed(false);
    setShowHints(false);
    setTyped('');
    setRequeuedIds([]);
    setDone(false);
  }

  const requeuedCards = deck.cards.filter(c => requeuedIds.includes(c.id));

  return (
    <div className="unit-lab-page shunkan-page" data-unit-lab="shunkan">
      <header className="unit-lab-header">
        <div>
          <span className="unit-lab-eyebrow">JLPT {level} · {t('Shunkan Sakubun · Latihan Refleks', 'Shunkan Sakubun · Reflex Drill')}</span>
          <h1>{deck.title}</h1>
          <p className="unit-lab-lead">{deck.subtitle}</p>
        </div>
        <div className="shunkan-controls">
          <div className="unit-lab-segmented" role="group" aria-label={t('Mode latihan refleks', 'Reflex practice mode')}>
            <button type="button" className={inputMode === 'speak' ? 'is-active' : undefined} aria-pressed={inputMode === 'speak'} onClick={() => setInputMode('speak')}>
              <Mic size={14} aria-hidden="true" />
              {t('Ucapkan', 'Speak')}
            </button>
            <button type="button" className={inputMode === 'type' ? 'is-active' : undefined} aria-pressed={inputMode === 'type'} onClick={() => setInputMode('type')}>
              <Keyboard size={14} aria-hidden="true" />
              {t('Ketik cepat', 'Quick type')}
            </button>
          </div>
          <div className="unit-lab-segmented" role="group" aria-label={t('Tempo kartu', 'Card pace')}>
            {tempos.map(sec => (
              <button key={sec} type="button" className={tempo === sec ? 'is-active' : undefined} aria-pressed={tempo === sec} onClick={() => setTempo(sec)}>
                {sec === 0 ? t('Santai', 'Relaxed') : t(`${sec} dtk`, `${sec}s`)}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="shunkan-progress-bar" aria-label={t('Progres latihan refleks', 'Reflex drill progress')}>
        <div className="shunkan-progress-meta">
          <span>
            {done
              ? t(`Selesai · ${uniqueTotal}/${uniqueTotal} kalimat`, `Complete · ${uniqueTotal}/${uniqueTotal} sentences`)
              : t(`Kartu ${cursor + 1} dari ${queue.length}`, `Card ${cursor + 1} of ${queue.length}`)}
          </span>
          {!done && requeuedIds.length > 0 && (
            <span className="shunkan-requeue-count">{t(`${requeuedIds.length} diantrekan ulang`, `${requeuedIds.length} queued for retry`)}</span>
          )}
        </div>
        <progress max={uniqueTotal} value={completedUnique} />
      </div>

      {done ? (
        <section className="shunkan-done-card" role="status">
          <div className="shunkan-done-head">
            <span className="shunkan-done-badge"><Check size={16} aria-hidden="true" />{t('Sesi refleks selesai', 'Reflex session complete')}</span>
            <h2>{requeuedCards.length === 0
              ? t(`Semua ${uniqueTotal} kalimat keluar lancar!`, `All ${uniqueTotal} sentences came out smoothly!`)
              : t(`${uniqueTotal} kalimat tuntas · ${requeuedCards.length} sempat diulang hingga lancar.`, `${uniqueTotal} sentences completed · ${requeuedCards.length} practiced until smooth.`)}</h2>
            <p>{t('Latihan ini fokus pada kecepatan refleks memilih pola tanpa skor angka. Ulangi kapan saja agar makin spontan.', 'This drill trains spontaneous recall without numeric grading. Replay anytime to build effortless fluency.')}</p>
          </div>

          {requeuedCards.length > 0 && (
            <div className="shunkan-review-patterns">
              <h3>{t('Pola yang sempat kamu ulangi', 'Patterns you revisited')}</h3>
              <ul>
                {requeuedCards.map(item => (
                  <li key={item.id}>
                    <div>
                      <strong>{item.objectiveId} · <Japanese text={item.pattern} objectiveId={item.objectiveId} /></strong>
                      <span>{item.prompt}</span>
                    </div>
                    <button type="button" className="text-button" onClick={() => onOpenLesson(item.objectiveId)}>
                      {t('Tinjau materi', 'Review lesson')}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="shunkan-done-actions">
            {hasScenario && onOpenScenario && (
              <button type="button" className="primary-button" onClick={onOpenScenario}>
                <Sparkles size={16} aria-hidden="true" />
                {t('Lanjut ke Skenario Tulis Mini', 'Continue to Mini Scenario')}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
            {requeuedCards.length > 0 && (
              <button type="button" className="secondary-button" onClick={() => restart(requeuedCards)}>
                <RotateCcw size={15} aria-hidden="true" />
                {t(`Ulangi ${requeuedCards.length} yang belum lancar`, `Retry ${requeuedCards.length} tricky cards`)}
              </button>
            )}
            <button type="button" className="secondary-button" onClick={() => restart(deck.cards)}>
              <RotateCcw size={15} aria-hidden="true" />
              {t('Ulangi semua kartu', 'Replay all cards')}
            </button>
            <button type="button" className="text-button" onClick={onBack}>
              <ArrowLeft size={15} aria-hidden="true" />
              {t('Kembali ke unit', 'Back to unit')}
            </button>
          </div>
        </section>
      ) : card ? (
        <section className="shunkan-card">
          <div className="shunkan-card-top">
            <span className="shunkan-context-pill">{card.context}</span>
            {tempo > 0 && !revealed && (
              <span className={`shunkan-timer${secondsLeft === 0 ? ' is-up' : ''}`} role="timer">
                <Clock size={14} aria-hidden="true" />
                {secondsLeft > 0 ? t(`${secondsLeft} dtk`, `${secondsLeft}s`) : t('Waktunya cek!', 'Check answer!')}
              </span>
            )}
          </div>

          <p className="shunkan-prompt">{card.prompt}</p>

          {inputMode === 'type' && (
            <div className="shunkan-type-box">
              <div className="shunkan-type-head">
                <label htmlFor="shunkan-quick-input">{t('Ketik cepat versimu (opsional)', 'Quickly type your version (optional)')}</label>
                <button type="button" role="switch" aria-checked={romajiMode} className={`romaji-toggle${romajiMode ? ' is-active' : ''}`} onClick={toggleRomaji}>
                  <Keyboard size={14} aria-hidden="true" />
                  <span>あ Romaji → Hiragana</span>
                  <span className="romaji-toggle-state">{romajiMode ? t('Aktif', 'On') : t('Nonaktif', 'Off')}</span>
                </button>
              </div>
              <input
                ref={inputRef}
                id="shunkan-quick-input"
                type="text"
                lang="ja"
                className="production-input shunkan-quick-input"
                value={typed}
                readOnly={revealed}
                spellCheck={false}
                placeholder={romajiMode ? t('Ketik romaji / hiragana…', 'Type romaji / hiragana…') : t('Ketik bahasa Jepang…', 'Type Japanese…')}
                onCompositionStart={() => { composingRef.current = true; }}
                onCompositionEnd={e => { composingRef.current = false; setTyped(e.currentTarget.value); }}
                onChange={e => handleTypedChange(e.target.value, e.target.selectionStart ?? e.target.value.length)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !revealed) {
                    e.preventDefault();
                    setRevealed(true);
                  }
                }}
              />
            </div>
          )}

          {!revealed ? (
            <div className="shunkan-front-actions">
              {card.wordHints.length > 0 && (
                <button type="button" className="secondary-button shunkan-hint-btn" aria-expanded={showHints} onClick={() => setShowHints(v => !v)}>
                  <Lightbulb size={15} aria-hidden="true" />
                  {showHints ? t('Sembunyikan petunjuk kata', 'Hide word hints') : t('Petunjuk kata', 'Word hints')}
                </button>
              )}
              <button type="button" className="primary-button shunkan-reveal-btn" onClick={() => setRevealed(true)}>
                {t('Lihat jawaban', 'Show answer')}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {showHints && !revealed && card.wordHints.length > 0 && (
            <div className="shunkan-hints-strip" role="note">
              <span>{t('Kata bantu:', 'Word hints:')}</span>
              {card.wordHints.map((hint, idx) => (
                <span className="grammar-guide-aid-chip" key={idx}>
                  <Japanese text={hint} objectiveId={card.objectiveId} />
                </span>
              ))}
            </div>
          )}

          {revealed && (
            <div className="shunkan-answer-panel">
              <div className="shunkan-answer-head">
                <span className="shunkan-answer-label">{t('Kalimat natural', 'Natural Japanese')}</span>
                <div className="shunkan-answer-audio">
                  <div className="grammar-audio-speed" role="group" aria-label={t('Kecepatan suara', 'Audio speed')}>
                    <button type="button" className={audioSpeed === 0.8 ? 'is-active' : undefined} aria-pressed={audioSpeed === 0.8} onClick={() => setAudioSpeed(0.8)}>0.8×</button>
                    <button type="button" className={audioSpeed === 1.0 ? 'is-active' : undefined} aria-pressed={audioSpeed === 1.0} onClick={() => setAudioSpeed(1.0)}>1.0×</button>
                  </div>
                  <GrammarAudioButton
                    courseId={courseId}
                    objectiveId={card.objectiveId}
                    speed={audioSpeed}
                    turns={[{ slotId: `shunkan-${card.id.toLowerCase()}`, role: 'narrator', text: card.answerJa }]}
                  />
                </div>
              </div>

              <p className="shunkan-answer-ja" lang="ja">
                <HighlightJa text={card.answerJa} objectiveId={card.objectiveId} />
              </p>

              {card.alternatives && card.alternatives.length > 0 && (
                <p className="shunkan-alt">
                  <span>{t('Variasi alami lain:', 'Also natural:')}</span>{' '}
                  {card.alternatives.map((alt, i) => (
                    <span key={i} className="shunkan-alt-ja" lang="ja">
                      {i > 0 ? ' / ' : ''}
                      <Japanese text={alt} objectiveId={card.objectiveId} />
                    </span>
                  ))}
                </p>
              )}

              <div className="shunkan-source-row">
                <button type="button" className="grammar-guide-related-pill is-link" onClick={() => onOpenLesson(card.objectiveId)}>
                  <strong>{card.objectiveId}</strong>
                  <span><Japanese text={card.pattern} objectiveId={card.objectiveId} /></span>
                  <ArrowUpRight size={12} className="grammar-guide-related-arrow" aria-hidden="true" />
                </button>
              </div>

              <div className="shunkan-rate-row">
                <button type="button" className="secondary-button shunkan-rate-retry" onClick={() => advance(false)}>
                  <RotateCcw size={15} aria-hidden="true" />
                  {t('Masih mikir · ulangi nanti', 'Still thinking · retry later')}
                </button>
                <button type="button" className="primary-button shunkan-rate-smooth" onClick={() => advance(true)}>
                  <Check size={16} aria-hidden="true" />
                  {t('Lancar keluar', 'Came out smoothly')}
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}

      <footer className="unit-lab-footer">
        <button type="button" className="secondary-button" onClick={onBack}>
          <ArrowLeft size={15} aria-hidden="true" />
          {t('Kembali ke unit', 'Back to unit')}
        </button>
        {!done && !revealed && (
          <span className="unit-lab-shortcut-hint">{t('Tip: tekan Spasi untuk membuka jawaban cepat.', 'Tip: press Space to reveal the answer.')}</span>
        )}
      </footer>
    </div>
  );
}
