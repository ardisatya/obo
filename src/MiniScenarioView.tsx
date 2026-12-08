import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Eye, EyeOff, Keyboard, LoaderCircle, MessageSquare, Mail, FileText, Settings, Sparkles, Trash2 } from 'lucide-react';
import type { LearnCourseId, LearnUnitDetail, MiniScenario, ScenarioEvalResult } from './learn-shared';
import { Japanese, LessonText } from './LearnJapanese';
import GrammarAudioButton, { stopAllGrammarAudio } from './GrammarAudioButton';
import { readRomajiPref, writeRomajiPref } from './practice/ProductionQuestion';
import { convertRomajiAtCursor } from './romaji-kana';
import { useLanguage } from './language';
import './unit-labs.css';

type Props = {
  courseId: LearnCourseId;
  level: 'N5' | 'N4' | 'N3';
  detail: LearnUnitDetail;
  scenario: MiniScenario;
  ai?: { active: boolean; configured: boolean; onOpenSettings: () => void };
  onOpenLesson: (objectiveId: string) => void;
  onBack: () => void;
};

type SavedScenarioState = { reply: string; missions: boolean[] };

function scenarioStorageKey(level: string, unitId: string) {
  return `obo.learn.scenario.${level}.${unitId}`;
}

function readSavedScenario(level: string, unitId: string, missionCount: number): SavedScenarioState {
  try {
    const raw = window.localStorage.getItem(scenarioStorageKey(level, unitId));
    if (!raw) return { reply: '', missions: Array.from({ length: missionCount }, () => false) };
    const parsed = JSON.parse(raw) as Partial<SavedScenarioState>;
    return {
      reply: typeof parsed.reply === 'string' ? parsed.reply : '',
      missions: Array.from({ length: missionCount }, (_, i) => Boolean(Array.isArray(parsed.missions) && parsed.missions[i])),
    };
  } catch {
    return { reply: '', missions: Array.from({ length: missionCount }, () => false) };
  }
}

function saveScenarioState(level: string, unitId: string, state: SavedScenarioState) {
  try {
    if (!state.reply && state.missions.every(v => !v)) {
      window.localStorage.removeItem(scenarioStorageKey(level, unitId));
    } else {
      window.localStorage.setItem(scenarioStorageKey(level, unitId), JSON.stringify(state));
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

function HighlightJa({ text }: { text: string }) {
  const parts = text.split(/(==[^=]+==)/u);
  if (parts.length === 1) return <Japanese text={text} />;
  return (
    <>
      {parts.map((part, i) =>
        !part ? null : part.startsWith('==') && part.endsWith('==') ? (
          <mark className="grammar-guide-hl" key={i}>
            <Japanese text={part.slice(2, -2)} />
          </mark>
        ) : (
          <Japanese key={i} text={part} />
        )
      )}
    </>
  );
}

export default function MiniScenarioView({ courseId, level, detail, scenario, ai, onOpenLesson, onBack }: Props) {
  const { t } = useLanguage();
  const initial = readSavedScenario(level, scenario.unitId, scenario.missions.length);
  const [reply, setReply] = useState(initial.reply);
  const [missionChecks, setMissionChecks] = useState<boolean[]>(initial.missions);
  const [romajiMode, setRomajiMode] = useState<boolean>(readRomajiPref);
  const [hideIncomingTrans, setHideIncomingTrans] = useState(false);
  const [showStarter, setShowStarter] = useState(false);
  const [showPatterns, setShowPatterns] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<ScenarioEvalResult | null>(null);
  const [evalError, setEvalError] = useState('');
  const reqRef = useRef<{ id: string; canceled: boolean } | null>(null);
  const composingRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const firstObjId = detail.objectives[0]?.id ?? 'G001';

  useEffect(() => {
    stopAllGrammarAudio();
    const saved = readSavedScenario(level, scenario.unitId, scenario.missions.length);
    setReply(saved.reply);
    setMissionChecks(saved.missions);
    setShowStarter(false);
    setShowPatterns(false);
    setShowModel(false);
    setEvalResult(null);
    setEvalError('');
    return () => {
      stopAllGrammarAudio();
      if (reqRef.current) {
        const prev = reqRef.current;
        prev.canceled = true;
        reqRef.current = null;
        void window.obo.cancel(prev.id).catch(() => {});
      }
    };
  }, [level, scenario.unitId, scenario.missions.length]);

  function updateReply(next: string) {
    setReply(next);
    setEvalError('');
    saveScenarioState(level, scenario.unitId, { reply: next, missions: missionChecks });
  }

  function toggleMission(idx: number) {
    const next = missionChecks.map((v, i) => (i === idx ? !v : v));
    setMissionChecks(next);
    saveScenarioState(level, scenario.unitId, { reply, missions: next });
  }

  function clearReply() {
    const reset = Array.from({ length: scenario.missions.length }, () => false);
    setReply('');
    setMissionChecks(reset);
    setEvalResult(null);
    setEvalError('');
    saveScenarioState(level, scenario.unitId, { reply: '', missions: reset });
  }

  function toggleRomaji() {
    const next = !romajiMode;
    setRomajiMode(next);
    writeRomajiPref(next);
  }

  function handleChange(raw: string, caret: number) {
    if (romajiMode && !composingRef.current) {
      const converted = convertRomajiAtCursor(raw, caret);
      updateReply(converted.value);
      requestAnimationFrame(() => {
        if (textareaRef.current && document.activeElement === textareaRef.current) {
          textareaRef.current.setSelectionRange(converted.cursor, converted.cursor);
        }
      });
      return;
    }
    updateReply(raw);
  }

  async function runEvaluate() {
    if (!ai?.active || evaluating) return;
    if (!ai.configured) {
      setEvalError(t('Siapkan kunci API OpenRouter di Pengaturan untuk memakai evaluasi Sensei AI.', 'Set up an OpenRouter API key in Settings to use AI Sensei evaluation.'));
      return;
    }
    const text = reply.trim();
    if (text.length < 4) return;
    const req = { id: crypto.randomUUID(), canceled: false };
    reqRef.current = req;
    setEvaluating(true);
    setEvalError('');
    try {
      const res = await window.obo.learn.evaluateScenario({ courseId, unitId: scenario.unitId, reply: text, requestId: req.id });
      if (reqRef.current === req && !req.canceled) setEvalResult(res);
    } catch (err) {
      if (reqRef.current === req && !req.canceled) {
        const msg = String(err instanceof Error ? err.message : err).replace(/^Error invoking remote method '[^']+': Error: /, '');
        setEvalError(msg);
      }
    } finally {
      if (reqRef.current === req) {
        reqRef.current = null;
        setEvaluating(false);
      }
    }
  }

  async function cancelEvaluate() {
    const req = reqRef.current;
    if (!req || req.canceled) return;
    req.canceled = true;
    try { await window.obo.cancel(req.id); } catch {}
  }

  const FormatIcon = scenario.format === 'email' ? Mail : scenario.format === 'memo' ? FileText : MessageSquare;
  const formatLabel = scenario.format === 'email'
    ? t('Email singkat', 'Short email')
    : scenario.format === 'memo'
      ? t('Catatan / Memo', 'Short memo')
      : t('Chat singkat', 'Short chat');

  return (
    <div className="unit-lab-page scenario-page" data-unit-lab="scenario">
      <header className="unit-lab-header">
        <div>
          <span className="unit-lab-eyebrow">JLPT {level} · {t('Skenario Tulis Mini', 'Mini Writing Scenario')} · {scenario.unitId}</span>
          <h1>{scenario.title}</h1>
          <p className="unit-lab-lead">{t('Tulis balasan singkat 2–4 kalimat secara alami memakai grammar yang sudah kamu pelajari di unit ini.', 'Write a short, natural 2–4 sentence reply using the grammar you learned in this unit.')}</p>
        </div>
      </header>

      <div className="scenario-workspace">
        <div className="scenario-main">
          <section className="scenario-incoming-card" aria-label={t('Pesan masuk', 'Incoming message')}>
            <div className="scenario-incoming-head">
              <span className="scenario-format-badge">
                <FormatIcon size={14} aria-hidden="true" />
                {formatLabel} · {scenario.incoming.speaker}
              </span>
              <div className="scenario-incoming-tools">
                <GrammarAudioButton
                  courseId={courseId}
                  objectiveId={firstObjId}
                  turns={[{ slotId: `scenario-in-${scenario.unitId.toLowerCase()}`, role: 'female', text: scenario.incoming.ja }]}
                />
                <button type="button" className="text-button scenario-trans-btn" onClick={() => setHideIncomingTrans(v => !v)}>
                  {hideIncomingTrans ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
                  {hideIncomingTrans ? t('Tampilkan arti', 'Show translation') : t('Sembunyikan arti', 'Hide translation')}
                </button>
              </div>
            </div>
            <p className="scenario-incoming-ja" lang="ja">
              <Japanese text={scenario.incoming.ja} objectiveId={firstObjId} />
            </p>
            {!hideIncomingTrans && <p className="scenario-incoming-trans">{scenario.incoming.translation}</p>}
          </section>

          <section className="scenario-compose-card" aria-label={t('Ruang tulis balasan', 'Compose reply')}>
            <div className="lesson-writing-toolbar">
              <label className="lesson-writing-label" htmlFor={`scenario-reply-${scenario.unitId}`}>{t('Balasanmu', 'Your reply')}</label>
              <div className="grammar-guide-writing-toolbar-right">
                {reply && (
                  <button type="button" className="text-button grammar-guide-clear-btn" onClick={clearReply}>
                    <Trash2 size={14} aria-hidden="true" />
                    {t('Bersihkan', 'Clear')}
                  </button>
                )}
                <button type="button" role="switch" aria-checked={romajiMode} className={`romaji-toggle${romajiMode ? ' is-active' : ''}`} onClick={toggleRomaji}>
                  <Keyboard size={15} aria-hidden="true" />
                  <span>あ Romaji → Hiragana</span>
                  <span className="romaji-toggle-state">{romajiMode ? t('Aktif', 'On') : t('Nonaktif', 'Off')}</span>
                </button>
              </div>
            </div>

            <textarea
              ref={textareaRef}
              id={`scenario-reply-${scenario.unitId}`}
              className="scenario-textarea"
              lang="ja"
              rows={5}
              value={reply}
              spellCheck={false}
              placeholder={romajiMode
                ? t('Tulis balasan 2–4 kalimat dalam romaji atau bahasa Jepang…', 'Write a 2–4 sentence reply in romaji or Japanese…')
                : t('Tulis balasan 2–4 kalimat dalam bahasa Jepang…', 'Write a 2–4 sentence reply in Japanese…')}
              onCompositionStart={() => { composingRef.current = true; }}
              onCompositionEnd={e => { composingRef.current = false; updateReply(e.currentTarget.value); }}
              onChange={e => handleChange(e.target.value, e.target.selectionStart ?? e.target.value.length)}
            />

            <div className="grammar-guide-writing-actions">
              {ai?.active && (evaluating ? (
                <button type="button" className="secondary-button" onClick={() => void cancelEvaluate()}>
                  <LoaderCircle size={15} className="spin" aria-hidden="true" />
                  {t('Batalkan evaluasi AI', 'Cancel AI evaluation')}
                </button>
              ) : (
                <button type="button" className="primary-button" disabled={ai.configured && reply.trim().length < 4} onClick={() => void runEvaluate()}>
                  <Sparkles size={15} aria-hidden="true" />
                  {t('Minta evaluasi Sensei AI', 'Ask AI Sensei for feedback')}
                </button>
              ))}
              <button type="button" className="text-button grammar-guide-sample-toggle" aria-expanded={showModel} onClick={() => setShowModel(v => !v)}>
                <ChevronDown size={15} className={showModel ? 'is-open' : undefined} aria-hidden="true" />
                {showModel ? t('Sembunyikan contoh balasan', 'Hide model reply') : t('Lihat contoh balasan', 'Show model reply')}
              </button>
            </div>

            {evalError && (
              <div className="grammar-guide-ai-check-error" role="alert">
                <p>{evalError}</p>
                {ai && !ai.configured && (
                  <button type="button" className="secondary-button" onClick={ai.onOpenSettings}>
                    <Settings size={14} aria-hidden="true" />
                    {t('Buka Pengaturan', 'Open Settings')}
                  </button>
                )}
              </div>
            )}

            {evalResult && (
              <div className="scenario-eval-card" role="status">
                <div className="scenario-eval-head">
                  <strong>{t('Ulasan Sensei AI', 'AI Sensei review')}</strong>
                  <span>{scenario.register}</span>
                </div>
                <ul className="scenario-eval-missions">
                  {evalResult.missions.map((m, i) => (
                    <li key={i} className={m.met ? 'is-met' : 'is-missed'}>
                      <span className="scenario-eval-dot" aria-hidden="true">{m.met ? <Check size={12} /> : '·'}</span>
                      <span>{m.mission}</span>
                    </li>
                  ))}
                </ul>
                <p className="scenario-eval-register"><strong>{t('Nada & Register:', 'Register & tone:')}</strong> {evalResult.registerNote}</p>
                {evalResult.patternsUsed.length > 0 && (
                  <div className="scenario-eval-patterns">
                    <span>{t('Pola terpakai:', 'Patterns used:')}</span>
                    {evalResult.patternsUsed.map((p, i) => <span key={i} className="scenario-pattern-chip">{p}</span>)}
                  </div>
                )}
                <div className="scenario-eval-revision">
                  <span className="grammar-guide-sample-label">{t('Versi lebih alami', 'More natural revision')}</span>
                  <p className="scenario-model-ja" lang="ja"><Japanese text={evalResult.naturalReplyJa} objectiveId={firstObjId} /></p>
                </div>
                <p className="scenario-eval-feedback"><LessonText text={evalResult.feedback} /></p>
              </div>
            )}

            {showModel && (
              <div className="grammar-guide-sample-card scenario-model-card">
                <div className="grammar-guide-callout-head">
                  <span className="grammar-guide-sample-label">{t('Contoh balasan model', 'Model reply')}</span>
                  <GrammarAudioButton
                    courseId={courseId}
                    objectiveId={firstObjId}
                    turns={[{ slotId: `scenario-model-${scenario.unitId.toLowerCase()}`, role: 'narrator', text: scenario.modelReply.ja }]}
                  />
                </div>
                <p className="scenario-model-ja" lang="ja"><HighlightJa text={scenario.modelReply.ja} /></p>
                <p className="grammar-guide-sample-trans">{scenario.modelReply.translation}</p>
                <div className="scenario-eval-patterns">
                  <span>{t('Pola yang dipakai:', 'Patterns used:')}</span>
                  {scenario.modelReply.patternsUsed.map((p, i) => <span key={i} className="scenario-pattern-chip">{p}</span>)}
                </div>
              </div>
            )}

            <p className="lesson-explanation">{t('Draf tersimpan otomatis di perangkat ini. Bisa dilatih 100% offline dengan rubrik & contoh model.', 'Your draft is saved automatically on this device. Works 100% offline with the rubric and model reply.')}</p>
          </section>
        </div>

        <aside className="scenario-side" aria-label={t('Misi dan panduan skenario', 'Scenario missions and guide')}>
          <div className="grammar-guide-side-card is-plain">
            <p className="grammar-guide-side-title">{t('Konteks komunikasi', 'Communication context')}</p>
            <ul className="grammar-guide-cheat-list">
              <li className="grammar-guide-cheat-row">
                <span className="grammar-guide-cheat-k">{t('Lawan bicara', 'Partner')}</span>
                <span className="grammar-guide-cheat-v">{scenario.partner}</span>
              </li>
              <li className="grammar-guide-cheat-row">
                <span className="grammar-guide-cheat-k">{t('Ragam bahasa', 'Register')}</span>
                <span className="grammar-guide-cheat-v">{scenario.register}</span>
              </li>
            </ul>
          </div>

          <div className="grammar-guide-side-card">
            <p className="grammar-guide-side-title">{t('Misi pesanmu', 'Your message missions')}</p>
            <ul className="grammar-guide-rubric is-checklist scenario-mission-list">
              {scenario.missions.map((mission, idx) => (
                <li key={idx}>
                  <label className={`grammar-guide-rubric-item${missionChecks[idx] ? ' is-checked' : ''}`}>
                    <input type="checkbox" checked={Boolean(missionChecks[idx])} onChange={() => toggleMission(idx)} />
                    <span>{mission}</span>
                  </label>
                </li>
              ))}
            </ul>

            {scenario.starterFrame && (
              <div className="scenario-disclosure">
                <button type="button" className="text-button grammar-guide-sample-toggle" aria-expanded={showStarter} onClick={() => setShowStarter(v => !v)}>
                  <ChevronDown size={14} className={showStarter ? 'is-open' : undefined} aria-hidden="true" />
                  {showStarter ? t('Sembunyikan kerangka kalimat', 'Hide starter frame') : t('Buka kerangka kalimat', 'Show starter frame')}
                </button>
                {showStarter && (
                  <p className="scenario-starter-ja" lang="ja">
                    <Japanese text={scenario.starterFrame} objectiveId={firstObjId} />
                  </p>
                )}
              </div>
            )}

            <div className="scenario-disclosure">
              <button type="button" className="text-button grammar-guide-sample-toggle" aria-expanded={showPatterns} onClick={() => setShowPatterns(v => !v)}>
                <ChevronDown size={14} className={showPatterns ? 'is-open' : undefined} aria-hidden="true" />
                {showPatterns ? t('Sembunyikan inspirasi pola Unit', 'Hide Unit pattern ideas') : t('Inspirasi pola Unit ini', 'Unit pattern ideas')}
              </button>
              {showPatterns && (
                <div className="grammar-guide-related-pills scenario-unit-pills">
                  {detail.objectives.map(obj => (
                    <button type="button" key={obj.id} className="grammar-guide-related-pill is-link" onClick={() => onOpenLesson(obj.id)}>
                      <strong>{obj.id}</strong>
                      <span><Japanese text={obj.pattern} objectiveId={obj.id} /></span>
                      <ArrowUpRight size={12} className="grammar-guide-related-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grammar-guide-side-card is-plain">
            <p className="grammar-guide-side-title">{t('Cek mandiri (offline)', 'Self-check rubric')}</p>
            <ul className="scenario-rubric-plain">
              {scenario.rubric.map((item, idx) => <li key={idx}><LessonText text={item} /></li>)}
            </ul>
          </div>
        </aside>
      </div>

      <footer className="unit-lab-footer">
        <button type="button" className="secondary-button" onClick={onBack}>
          <ArrowLeft size={15} aria-hidden="true" />
          {t('Kembali ke unit', 'Back to unit')}
        </button>
      </footer>
    </div>
  );
}
