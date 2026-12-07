import { useEffect, useMemo, useRef, useState, type PointerEvent, type Ref } from 'react';
import { Check, Hash, Lightbulb, RotateCcw } from 'lucide-react';
import { useLanguage } from './language';
import { prefersReducedMotion } from './motion';
import {
  evaluateUserStroke,
  parseKanjiStroke,
  pointsToSvgPath,
  type StrokeFailReason,
  type StrokePoint,
  type WritingGuidance,
} from './utils/kanji-stroke-eval';
import { recordKanjiWriteOutcome } from './utils/kanji-mastery';

const WRITTEN_STORAGE_KEY = 'obo:kanji-written:v1';

function readWrittenSet(): Set<string> {
  try {
    const raw = localStorage.getItem(WRITTEN_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((v): v is string => typeof v === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function isKanjiPracticedWriting(character: string): boolean {
  return readWrittenSet().has(character);
}

function markKanjiPracticedWriting(character: string): void {
  try {
    const set = readWrittenSet();
    set.add(character);
    localStorage.setItem(WRITTEN_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage quota/availability errors
  }
}

export type KanjiWriteAttemptTelemetry = {
  hintsUsed: number;
  wrongStrokes: number;
  guidance: WritingGuidance;
};

type Props = {
  character: string;
  strokes: string[];
  active: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
  highlightedStrokes?: number[] | null;
  initialGuidance?: WritingGuidance;
  hideProgressionAction?: boolean;
  hidePracticedBadge?: boolean;
  onPracticed?: () => void;
  onAttemptComplete?: (stats: KanjiWriteAttemptTelemetry) => void;
};

type FeedbackState = {
  tone: 'idle' | 'error' | 'hint' | 'done';
  message: string;
};

export default function KanjiWritingCanvas({
  character,
  strokes,
  active,
  headingRef,
  highlightedStrokes = null,
  initialGuidance = 'trace',
  hideProgressionAction = false,
  hidePracticedBadge = false,
  onPracticed,
  onAttemptComplete,
}: Props) {
  const { t } = useLanguage();
  const parsed = useMemo(() => strokes.map(parseKanjiStroke), [strokes]);

  const [guidance, setGuidance] = useState<WritingGuidance>(initialGuidance);
  const [showNumbers, setShowNumbers] = useState(false);
  const [step, setStep] = useState(0);
  const [draftPoints, setDraftPoints] = useState<StrokePoint[]>([]);
  const [rejectedPath, setRejectedPath] = useState<string>('');
  const [feedback, setFeedback] = useState<FeedbackState>({ tone: 'idle', message: '' });
  const [hintPulse, setHintPulse] = useState(0);
  const [showingHint, setShowingHint] = useState(false);
  const [practicedBefore, setPracticedBefore] = useState(() => isKanjiPracticedWriting(character));

  const svgRef = useRef<SVGSVGElement | null>(null);
  const hintPathRef = useRef<SVGPathElement | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const pointsRef = useRef<StrokePoint[]>([]);
  const consecutiveMissesRef = useRef(0);
  const wrongStrokesRef = useRef(0);
  const hintsUsedRef = useRef(0);
  const offsetSumRef = useRef<{ x: number; y: number; count: number }>({ x: 0, y: 0, count: 0 });
  const rejectTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const completed = step >= strokes.length;
  const activeGeometry = !completed ? parsed[step] : null;

  // Reset when character or initial guidance changes
  useEffect(() => {
    setGuidance(initialGuidance);
    setStep(0);
    setDraftPoints([]);
    setRejectedPath('');
    setFeedback({ tone: 'idle', message: '' });
    setShowingHint(false);
    setPracticedBefore(isKanjiPracticedWriting(character));
    consecutiveMissesRef.current = 0;
    wrongStrokesRef.current = 0;
    hintsUsedRef.current = 0;
    offsetSumRef.current = { x: 0, y: 0, count: 0 };
    pointerIdRef.current = null;
    pointsRef.current = [];
  }, [character, initialGuidance]);

  useEffect(() => {
    return () => {
      clearTimeout(rejectTimerRef.current);
      clearTimeout(hintTimerRef.current);
    };
  }, []);

  // Animate 1-stroke hint using Web Animations API (or static flash under reduced motion)
  useEffect(() => {
    if (!showingHint || completed) return;
    const pathEl = hintPathRef.current;
    if (!pathEl) return;
    if (prefersReducedMotion()) {
      hintTimerRef.current = setTimeout(() => setShowingHint(false), 1100);
      return () => clearTimeout(hintTimerRef.current);
    }
    const anim = pathEl.animate(
      [
        { strokeDashoffset: 1, opacity: 0.2 },
        { offset: 0.12, opacity: 1 },
        { strokeDashoffset: 0, opacity: 1 },
        { offset: 0.85, strokeDashoffset: 0, opacity: 1 },
        { strokeDashoffset: 0, opacity: 0 },
      ],
      { duration: 920, easing: 'cubic-bezier(.35, .15, .55, 1)', fill: 'forwards' },
    );
    anim.onfinish = () => setShowingHint(false);
    return () => {
      anim.onfinish = null;
      anim.cancel();
    };
  }, [showingHint, hintPulse, completed]);

  function resetCanvas(nextGuidance?: WritingGuidance) {
    if (nextGuidance) setGuidance(nextGuidance);
    setStep(0);
    setDraftPoints([]);
    setRejectedPath('');
    setFeedback({ tone: 'idle', message: '' });
    setShowingHint(false);
    consecutiveMissesRef.current = 0;
    wrongStrokesRef.current = 0;
    hintsUsedRef.current = 0;
    offsetSumRef.current = { x: 0, y: 0, count: 0 };
    pointerIdRef.current = null;
    pointsRef.current = [];
  }

  function triggerHint(auto = false) {
    if (completed || !active) return;
    hintsUsedRef.current += 1;
    setShowingHint(true);
    setHintPulse(v => v + 1);
    if (!auto) {
      setFeedback({
        tone: 'hint',
        message: t(
          `Perhatikan arah goresan ke-${step + 1}.`,
          `Follow the direction of stroke ${step + 1}.`,
        ),
      });
    }
  }

  function reasonMessage(reason: StrokeFailReason): string {
    switch (reason) {
      case 'short':
        return t('Tarik garis lebih penuh mengikuti panjang goresan.', 'Draw a fuller stroke along the guide.');
      case 'reverse':
        return t('Arah goresan terbalik — mulai dari titik awal.', 'Stroke direction is reversed — begin at the start point.');
      case 'start':
        return t('Mulai lebih dekat ke titik awal goresan.', 'Start closer to the beginning of this stroke.');
      case 'corner':
        return t('Goresan ini berbelok sudut — ikuti belokannya.', 'This stroke turns a corner — follow the bend.');
      case 'shape':
        return t('Bentuk goresan masih meleset — coba lagi perlahan.', 'Stroke shape is off — try again slowly.');
    }
  }

  function toCanvasPoint(event: PointerEvent<SVGSVGElement>): StrokePoint | null {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((event.clientX - rect.left) / rect.width) * 109;
    const y = ((event.clientY - rect.top) / rect.height) * 109;
    return {
      x: Math.max(0, Math.min(109, x)),
      y: Math.max(0, Math.min(109, y)),
    };
  }

  function handlePointerDown(event: PointerEvent<SVGSVGElement>) {
    if (!active || completed || event.button > 0) return;
    const pt = toCanvasPoint(event);
    if (!pt) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }
    pointerIdRef.current = event.pointerId;
    pointsRef.current = [pt];
    setDraftPoints([pt]);
    setRejectedPath('');
    setShowingHint(false);
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    if (pointerIdRef.current !== event.pointerId) return;
    const pt = toCanvasPoint(event);
    if (!pt) return;
    const list = pointsRef.current;
    const last = list[list.length - 1];
    if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.1) {
      list.push(pt);
      setDraftPoints([...list]);
    }
  }

  function finishStroke(event: PointerEvent<SVGSVGElement>) {
    if (pointerIdRef.current !== event.pointerId) return;
    pointerIdRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    const drawn = pointsRef.current;
    pointsRef.current = [];
    setDraftPoints([]);

    if (!activeGeometry || drawn.length < 2) return;

    const avgOffset =
      offsetSumRef.current.count > 0
        ? {
            x: offsetSumRef.current.x / offsetSumRef.current.count,
            y: offsetSumRef.current.y / offsetSumRef.current.count,
          }
        : undefined;

    const result = evaluateUserStroke(drawn, activeGeometry, {
      guidance,
      recallOffset: avgOffset,
    });

    if (result.accepted) {
      consecutiveMissesRef.current = 0;
      offsetSumRef.current = {
        x: offsetSumRef.current.x + result.offset.x,
        y: offsetSumRef.current.y + result.offset.y,
        count: offsetSumRef.current.count + 1,
      };
      const nextStep = step + 1;
      setStep(nextStep);
      if (nextStep >= strokes.length) {
        const usedHints = hintsUsedRef.current;
        markKanjiPracticedWriting(character);
        setPracticedBefore(true);
        onPracticed?.();
        if (onAttemptComplete) {
          onAttemptComplete({
            hintsUsed: usedHints,
            wrongStrokes: wrongStrokesRef.current,
            guidance,
          });
        } else {
          recordKanjiWriteOutcome(
            character,
            guidance === 'recall' && usedHints === 0 && wrongStrokesRef.current <= 1
              ? 'clean'
              : 'practiced',
          );
        }
        setFeedback({
          tone: 'done',
          message:
            usedHints === 0
              ? t('Selesai · tanpa petunjuk!', 'Completed · no hints needed!')
              : t(
                  `Selesai · ${usedHints} petunjuk dipakai.`,
                  `Completed · ${usedHints} ${usedHints === 1 ? 'hint' : 'hints'} used.`,
                ),
        });
      } else {
        setFeedback({ tone: 'idle', message: '' });
      }
    } else {
      wrongStrokesRef.current += 1;
      consecutiveMissesRef.current += 1;
      setRejectedPath(pointsToSvgPath(drawn));
      clearTimeout(rejectTimerRef.current);
      rejectTimerRef.current = setTimeout(() => setRejectedPath(''), 480);

      const autoHint = consecutiveMissesRef.current >= 2;
      setFeedback({
        tone: 'error',
        message: autoHint
          ? `${reasonMessage(result.reason)} ${t('Lihat panduan goresan.', 'Watch the guide.')}`
          : reasonMessage(result.reason),
      });
      if (autoHint) {
        consecutiveMissesRef.current = 0;
        triggerHint(true);
      }
    }
  }

  // Direction indicator vector from start point (10 units long along initial tangent)
  const arrowCoords = useMemo(() => {
    if (!activeGeometry) return null;
    const rad = (activeGeometry.startAngleDeg * Math.PI) / 180;
    const len = Math.min(13, Math.max(7, activeGeometry.length * 0.25));
    const x2 = activeGeometry.start.x + Math.cos(rad) * len;
    const y2 = activeGeometry.start.y + Math.sin(rad) * len;
    return { x1: activeGeometry.start.x, y1: activeGeometry.start.y, x2, y2 };
  }, [activeGeometry]);

  const strokeNumberBadges = useMemo(() => {
    const placed: Array<{ x: number; y: number; idx: number }> = [];
    for (let idx = 0; idx < parsed.length; idx++) {
      const geo = parsed[idx];
      const nextPt = geo.samples[Math.min(3, geo.samples.length - 1)] ?? geo.end;
      const dx = nextPt.x - geo.start.x;
      const dy = nextPt.y - geo.start.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      // Candidate positions: start point, slightly forward along stroke, then perpendicular offsets
      const candidates = [
        { x: geo.start.x, y: geo.start.y },
        { x: geo.start.x + ux * 11, y: geo.start.y + uy * 11 },
        { x: geo.start.x - uy * 11, y: geo.start.y + ux * 11 },
        { x: geo.start.x + uy * 11, y: geo.start.y - ux * 11 },
        { x: geo.start.x + ux * 18, y: geo.start.y + uy * 18 },
      ];
      let chosen = candidates[0];
      for (const c of candidates) {
        const cx = Math.max(7, Math.min(102, c.x));
        const cy = Math.max(7, Math.min(102, c.y));
        const collides = placed.some(p => Math.hypot(p.x - cx, p.y - cy) < 10.5);
        if (!collides) {
          chosen = { x: cx, y: cy };
          break;
        }
      }
      placed.push({
        x: Math.max(7, Math.min(102, chosen.x)),
        y: Math.max(7, Math.min(102, chosen.y)),
        idx,
      });
    }
    return placed;
  }, [parsed]);

  const nextLevel: WritingGuidance | null =
    guidance === 'trace' ? 'ghost' : guidance === 'ghost' ? 'recall' : null;

  return (
    <div
      className="kanji-writing-studio"
      data-guidance={guidance}
      data-stroke-step={step}
      data-stroke-total={strokes.length}
      data-completed={completed ? 'true' : 'false'}
    >
      <div className="kanji-guidance-bar" role="group" aria-label={t('Tingkat panduan menulis', 'Writing guidance level')}>
        {([
          ['trace', t('Jiplak', 'Trace')],
          ['ghost', t('Bayangan', 'Ghost')],
          ['recall', t('Ingatan', 'Recall')],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="kanji-guidance-pill"
            aria-pressed={guidance === id}
            onClick={() => resetCanvas(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={`kanji-stroke-glyph is-writing${completed ? ' is-complete' : ''}`} data-vector="true">
        {headingRef !== undefined && (
          <h1 ref={headingRef} tabIndex={-1} lang="ja">
            <span>{character}</span>
          </h1>
        )}
        <svg
          ref={svgRef}
          viewBox="0 0 109 109"
          className="kanji-writing-svg"
          data-testid="kanji-writing-svg"
          role="img"
          aria-label={t(
            `Kanvas latihan menulis kanji ${character}, goresan ${Math.min(step + 1, strokes.length)} dari ${strokes.length}`,
            `Interactive writing canvas for kanji ${character}, stroke ${Math.min(step + 1, strokes.length)} of ${strokes.length}`,
          )}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        >
          {/* Full character guide: visible in Trace & Ghost, hidden in Recall until completed */}
          {(guidance !== 'recall' || completed) && (
            <g className={`kanji-writing-guide is-${guidance}`}>
              {strokes.map((d, index) => (
                <path key={index} d={d} />
              ))}
            </g>
          )}

          {/* Active stroke highlight in Trace mode */}
          {!completed && guidance === 'trace' && (
            <path d={strokes[step]} className="kanji-writing-active-guide" />
          )}

          {/* Component highlight overlay when inspecting a radical/component */}
          {highlightedStrokes && highlightedStrokes.length > 0 && (
            <g className="kanji-writing-component-highlight" aria-hidden="true">
              {highlightedStrokes.map(idx =>
                strokes[idx] ? <path key={idx} d={strokes[idx]} data-highlighted="true" /> : null,
              )}
            </g>
          )}

          {/* Completed strokes snapped neatly to canonical KanjiVG geometry */}
          <g className="kanji-writing-ink">
            {strokes.slice(0, step).map((d, index) => (
              <path key={index} d={d} data-completed-stroke={index + 1} />
            ))}
          </g>

          {/* Animated 1-stroke hint */}
          {showingHint && !completed && (
            <path
              ref={hintPathRef}
              key={`hint-${step}-${hintPulse}`}
              d={strokes[step]}
              pathLength={1}
              className="kanji-writing-hint"
              style={{ strokeDasharray: '1 2', strokeDashoffset: prefersReducedMotion() ? 0 : 1 }}
            />
          )}

          {/* Rejected stroke brief feedback */}
          {rejectedPath && <path d={rejectedPath} className="kanji-writing-rejected" />}

          {/* Live ink while dragging */}
          {draftPoints.length > 0 && <path d={pointsToSvgPath(draftPoints)} className="kanji-writing-live" />}

          {/* Start anchor & direction arrow for Trace mode */}
          {!completed && guidance === 'trace' && arrowCoords && activeGeometry && (
            <g className="kanji-writing-cue" aria-hidden="true">
              <line
                x1={arrowCoords.x1}
                y1={arrowCoords.y1}
                x2={arrowCoords.x2}
                y2={arrowCoords.y2}
                className="kanji-writing-arrow"
              />
              <circle cx={activeGeometry.start.x} cy={activeGeometry.start.y} r="3.6" className="kanji-writing-dot" />
            </g>
          )}

          {/* Optional stroke numbers (de-collided, active stroke rendered on top) */}
          {showNumbers && (
            <g className="kanji-stroke-numbers" aria-hidden="true">
              {[...strokeNumberBadges]
                .sort((a, b) => (a.idx === step ? 1 : b.idx === step ? -1 : a.idx - b.idx))
                .map(({ x, y, idx }) => (
                  <g key={idx} className={idx === step && !completed ? 'is-current' : idx < step ? 'is-done' : ''}>
                    <circle cx={x} cy={y} r="5.5" />
                    <text x={x} y={y + 0.4} textAnchor="middle" dominantBaseline="central">
                      {idx + 1}
                    </text>
                  </g>
                ))}
            </g>
          )}
        </svg>
      </div>

      <p className={`kanji-writing-status is-${feedback.tone}`} role="status" aria-live="polite">
        {feedback.message ||
          (completed
            ? t('Selesai menulis!', 'Writing complete!')
            : t(
                `Goresan ${step + 1} dari ${strokes.length} — tarik di kanvas`,
                `Stroke ${step + 1} of ${strokes.length} — draw on canvas`,
              ))}
      </p>

      <div className="kanji-stroke-controls">
        {!completed ? (
          <button
            type="button"
            className="secondary-button"
            disabled={!active}
            onClick={() => triggerHint(false)}
          >
            <Lightbulb size={15} aria-hidden="true" />
            <span>{t('Petunjuk', 'Hint')}</span>
          </button>
        ) : nextLevel && !hideProgressionAction ? (
          <button
            type="button"
            className="primary-button kanji-writing-next-btn"
            disabled={!active}
            onClick={() => resetCanvas(nextLevel)}
          >
            <span>
              {nextLevel === 'ghost'
                ? t('Coba Bayangan', 'Try Ghost')
                : t('Coba Ingatan', 'Try Recall')}
            </span>
          </button>
        ) : (
          <button
            type="button"
            className="secondary-button"
            disabled={!active}
            onClick={() => resetCanvas()}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>{t('Tulis lagi', 'Write again')}</span>
          </button>
        )}

        <button
          type="button"
          className="secondary-button kanji-stroke-icon"
          disabled={!active || (step === 0 && !completed)}
          aria-label={t('Ulangi latihan tulis', 'Reset writing canvas')}
          title={t('Ulangi', 'Reset')}
          onClick={() => resetCanvas()}
        >
          <RotateCcw size={16} />
        </button>

        <button
          type="button"
          className={`secondary-button kanji-stroke-icon${showNumbers ? ' is-selected' : ''}`}
          disabled={!active}
          aria-pressed={showNumbers}
          aria-label={t('Tampilkan nomor urutan goresan', 'Toggle stroke order numbers')}
          title={t('Nomor goresan', 'Stroke numbers')}
          onClick={() => setShowNumbers(v => !v)}
        >
          <Hash size={16} />
        </button>
      </div>

      {practicedBefore && !hidePracticedBadge && (
        <p className="kanji-written-badge">
          <Check size={13} aria-hidden="true" />
          <span>{t('Pernah ditulis', 'Practiced writing')}</span>
        </p>
      )}
    </div>
  );
}
