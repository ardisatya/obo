export type StrokePoint = { x: number; y: number };

export type WritingGuidance = 'trace' | 'ghost' | 'recall';

export type StrokeFailReason = 'short' | 'reverse' | 'start' | 'shape' | 'corner';

export type StrokeEvalResult =
  | { accepted: true; score: number; offset: StrokePoint }
  | { accepted: false; reason: StrokeFailReason; score: number };

export type ParsedStrokeGeometry = {
  samples: StrokePoint[];
  start: StrokePoint;
  end: StrokePoint;
  length: number;
  startAngleDeg: number;
  hasSharpTurn: boolean;
};

const SAMPLE_COUNT = 24;
const CURVE_SUBDIVISIONS = 14;

/**
 * Tokenize an SVG path `d` string into commands and numeric arguments.
 * Handles compact KanjiVG formatting like `M31.5,24.5c1.12,1.12,1.74,2.75...` and negative signs without spaces.
 */
function tokenizePath(d: string): string[] {
  const tokens: string[] = [];
  const regex = /([MmLlHhVvCcSsQqTtZz])|([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(d)) !== null) {
    tokens.push(match[0]);
  }
  return tokens;
}

function cubicPoint(p0: StrokePoint, p1: StrokePoint, p2: StrokePoint, p3: StrokePoint, t: number): StrokePoint {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function quadPoint(p0: StrokePoint, p1: StrokePoint, p2: StrokePoint, t: number): StrokePoint {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

export function dist(a: StrokePoint, b: StrokePoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function polylineLength(points: StrokePoint[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += dist(points[i - 1], points[i]);
  }
  return total;
}

/**
 * Convert an SVG path string (KanjiVG `0..109` coordinates) into a dense polyline.
 */
export function svgPathToPolyline(d: string): StrokePoint[] {
  const tokens = tokenizePath(d);
  const points: StrokePoint[] = [];
  let i = 0;
  let cmd = '';
  let cur: StrokePoint = { x: 0, y: 0 };
  let start: StrokePoint = { x: 0, y: 0 };
  let lastCubicCtrl: StrokePoint | null = null;
  let lastQuadCtrl: StrokePoint | null = null;

  const isCmd = (tok: string) => /^[MmLlHhVvCcSsQqTtZz]$/.test(tok);
  const nextNum = () => {
    const val = Number(tokens[i++]);
    return Number.isFinite(val) ? val : 0;
  };
  const pushPt = (p: StrokePoint) => {
    const prev = points[points.length - 1];
    if (!prev || dist(prev, p) > 1e-4) points.push(p);
  };

  while (i < tokens.length) {
    if (isCmd(tokens[i])) {
      cmd = tokens[i++];
    } else if (!cmd) {
      break;
    }

    switch (cmd) {
      case 'M':
      case 'm': {
        const rel = cmd === 'm';
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        cur = { x, y };
        start = { x, y };
        pushPt(cur);
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        cmd = rel ? 'l' : 'L';
        break;
      }
      case 'L':
      case 'l': {
        const rel = cmd === 'l';
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        cur = { x, y };
        pushPt(cur);
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'H':
      case 'h': {
        const rel = cmd === 'h';
        const x = nextNum() + (rel ? cur.x : 0);
        cur = { x, y: cur.y };
        pushPt(cur);
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'V':
      case 'v': {
        const rel = cmd === 'v';
        const y = nextNum() + (rel ? cur.y : 0);
        cur = { x: cur.x, y };
        pushPt(cur);
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'C':
      case 'c': {
        const rel = cmd === 'c';
        const x1 = nextNum() + (rel ? cur.x : 0);
        const y1 = nextNum() + (rel ? cur.y : 0);
        const x2 = nextNum() + (rel ? cur.x : 0);
        const y2 = nextNum() + (rel ? cur.y : 0);
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        const p0 = cur;
        const p1 = { x: x1, y: y1 };
        const p2 = { x: x2, y: y2 };
        const p3 = { x, y };
        for (let s = 1; s <= CURVE_SUBDIVISIONS; s++) {
          pushPt(cubicPoint(p0, p1, p2, p3, s / CURVE_SUBDIVISIONS));
        }
        cur = p3;
        lastCubicCtrl = p2;
        lastQuadCtrl = null;
        break;
      }
      case 'S':
      case 's': {
        const rel = cmd === 's';
        const p1 = lastCubicCtrl
          ? { x: 2 * cur.x - lastCubicCtrl.x, y: 2 * cur.y - lastCubicCtrl.y }
          : { ...cur };
        const x2 = nextNum() + (rel ? cur.x : 0);
        const y2 = nextNum() + (rel ? cur.y : 0);
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        const p0 = cur;
        const p2 = { x: x2, y: y2 };
        const p3 = { x, y };
        for (let s = 1; s <= CURVE_SUBDIVISIONS; s++) {
          pushPt(cubicPoint(p0, p1, p2, p3, s / CURVE_SUBDIVISIONS));
        }
        cur = p3;
        lastCubicCtrl = p2;
        lastQuadCtrl = null;
        break;
      }
      case 'Q':
      case 'q': {
        const rel = cmd === 'q';
        const x1 = nextNum() + (rel ? cur.x : 0);
        const y1 = nextNum() + (rel ? cur.y : 0);
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        const p0 = cur;
        const p1 = { x: x1, y: y1 };
        const p2 = { x, y };
        for (let s = 1; s <= CURVE_SUBDIVISIONS; s++) {
          pushPt(quadPoint(p0, p1, p2, s / CURVE_SUBDIVISIONS));
        }
        cur = p2;
        lastQuadCtrl = p1;
        lastCubicCtrl = null;
        break;
      }
      case 'T':
      case 't': {
        const rel = cmd === 't';
        const p1: StrokePoint = lastQuadCtrl
          ? { x: 2 * cur.x - lastQuadCtrl.x, y: 2 * cur.y - lastQuadCtrl.y }
          : { ...cur };
        const x = nextNum() + (rel ? cur.x : 0);
        const y = nextNum() + (rel ? cur.y : 0);
        const p0 = cur;
        const p2 = { x, y };
        for (let s = 1; s <= CURVE_SUBDIVISIONS; s++) {
          pushPt(quadPoint(p0, p1, p2, s / CURVE_SUBDIVISIONS));
        }
        cur = p2;
        lastQuadCtrl = p1;
        lastCubicCtrl = null;
        break;
      }
      case 'Z':
      case 'z': {
        cur = { ...start };
        pushPt(cur);
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        cmd = '';
        break;
      }
      default:
        i++;
        break;
    }
  }

  return points;
}

/**
 * Resample any polyline into `count` uniformly spaced points along its arc length.
 */
export function resamplePolyline(points: StrokePoint[], count = SAMPLE_COUNT): StrokePoint[] {
  if (points.length === 0) return [];
  if (points.length === 1 || count <= 1) return Array.from({ length: Math.max(1, count) }, () => ({ ...points[0] }));

  const totalLen = polylineLength(points);
  if (totalLen < 1e-4) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const step = totalLen / (count - 1);
  const out: StrokePoint[] = [{ ...points[0] }];
  let accumulated = 0;
  let segIndex = 0;
  let prev = points[0];

  while (out.length < count && segIndex < points.length - 1) {
    const next = points[segIndex + 1];
    const segLen = dist(prev, next);
    if (accumulated + segLen >= step - 1e-6) {
      const ratio = segLen > 1e-6 ? (step - accumulated) / segLen : 0;
      const interp: StrokePoint = {
        x: prev.x + (next.x - prev.x) * ratio,
        y: prev.y + (next.y - prev.y) * ratio,
      };
      out.push(interp);
      prev = interp;
      accumulated = 0;
    } else {
      accumulated += segLen;
      prev = next;
      segIndex++;
    }
  }

  while (out.length < count) {
    out.push({ ...points[points.length - 1] });
  }
  return out;
}

/**
 * Detect whether a resampled stroke contains a prominent corner/bend (e.g. the ┐ stroke in 日 or 口).
 */
function maxTurnAngleDeg(samples: StrokePoint[]): number {
  if (samples.length < 7) return 0;
  let maxDeg = 0;
  const span = 3;
  for (let i = span; i < samples.length - span; i++) {
    const v1x = samples[i].x - samples[i - span].x;
    const v1y = samples[i].y - samples[i - span].y;
    const v2x = samples[i + span].x - samples[i].x;
    const v2y = samples[i + span].y - samples[i].y;
    const m1 = Math.hypot(v1x, v1y);
    const m2 = Math.hypot(v2x, v2y);
    if (m1 < 1.5 || m2 < 1.5) continue;
    const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)));
    const deg = (Math.acos(cos) * 180) / Math.PI;
    if (deg > maxDeg) maxDeg = deg;
  }
  return maxDeg;
}

export function parseKanjiStroke(d: string): ParsedStrokeGeometry {
  const raw = svgPathToPolyline(d);
  const samples = resamplePolyline(raw, SAMPLE_COUNT);
  const start = samples[0] ?? { x: 54.5, y: 54.5 };
  const end = samples[samples.length - 1] ?? start;
  const lookAhead = samples[Math.min(4, samples.length - 1)] ?? end;
  const startAngleDeg = (Math.atan2(lookAhead.y - start.y, lookAhead.x - start.x) * 180) / Math.PI;
  return {
    samples,
    start,
    end,
    length: polylineLength(samples),
    startAngleDeg,
    hasSharpTurn: maxTurnAngleDeg(samples) >= 58,
  };
}

/**
 * Compute mean directional cosine similarity between two equal-length resampled strokes.
 */
function directionalAlignment(a: StrokePoint[], b: StrokePoint[]): number {
  let sum = 0;
  let count = 0;
  const step = 2;
  for (let i = 0; i < a.length - step; i += step) {
    const ax = a[i + step].x - a[i].x;
    const ay = a[i + step].y - a[i].y;
    const bx = b[i + step].x - b[i].x;
    const by = b[i + step].y - b[i].y;
    const ma = Math.hypot(ax, ay);
    const mb = Math.hypot(bx, by);
    if (ma < 0.3 || mb < 0.3) continue;
    sum += (ax * bx + ay * by) / (ma * mb);
    count++;
  }
  return count ? sum / count : 1;
}

/**
 * Evaluate a user's drawn stroke against a KanjiVG stroke in `0..109` coordinate space.
 * Supports adaptive tolerances per guidance mode and optional recall offset from prior strokes.
 */
export function evaluateUserStroke(
  userRaw: StrokePoint[],
  target: ParsedStrokeGeometry,
  options: { guidance?: WritingGuidance; recallOffset?: StrokePoint } = {},
): StrokeEvalResult {
  const guidance = options.guidance ?? 'trace';
  const recallOffset = guidance === 'recall' && options.recallOffset ? options.recallOffset : { x: 0, y: 0 };

  const userLen = polylineLength(userRaw);
  const minAcceptedLen = Math.max(4.5, target.length * 0.32);
  if (userRaw.length < 2 || userLen < minAcceptedLen) {
    return { accepted: false, reason: 'short', score: 0 };
  }

  // Shift user points back by estimated recall offset (clamped gently so huge offsets don't cheat)
  const clampedOffset = {
    x: Math.max(-16, Math.min(16, recallOffset.x)),
    y: Math.max(-16, Math.min(16, recallOffset.y)),
  };
  const adjustedRaw =
    clampedOffset.x || clampedOffset.y
      ? userRaw.map(p => ({ x: p.x - clampedOffset.x, y: p.y - clampedOffset.y }))
      : userRaw;

  const userSamples = resamplePolyline(adjustedRaw, target.samples.length);
  const targetSamples = target.samples;

  // 1. Direction check (overall + segment-by-segment)
  const segCos = directionalAlignment(userSamples, targetSamples);
  const uDx = userSamples[userSamples.length - 1].x - userSamples[0].x;
  const uDy = userSamples[userSamples.length - 1].y - userSamples[0].y;
  const tDx = target.end.x - target.start.x;
  const tDy = target.end.y - target.start.y;
  const uMag = Math.hypot(uDx, uDy);
  const tMag = Math.hypot(tDx, tDy);
  const overallCos = uMag > 3 && tMag > 3 ? (uDx * tDx + uDy * tDy) / (uMag * tMag) : segCos;

  // Check if reversing the user's stroke yields dramatically better spatial match
  const forwardMean = meanPointDist(userSamples, targetSamples);
  const reversedSamples = [...userSamples].reverse();
  const reverseMean = meanPointDist(reversedSamples, targetSamples);

  if (segCos < 0.12 || (overallCos < -0.15 && !target.hasSharpTurn) || (reverseMean + 4 < forwardMean && segCos < 0.45)) {
    return { accepted: false, reason: 'reverse', score: 0 };
  }

  // 2. Tolerance thresholds per guidance level (109x109 canvas units)
  const limits =
    guidance === 'trace'
      ? { startDist: 22, endDist: 24, meanDist: 16.5, maxDist: 29, maxLenRatio: 1.95, minSegCos: 0.48 }
      : guidance === 'ghost'
        ? { startDist: 25, endDist: 27, meanDist: 19, maxDist: 33, maxLenRatio: 2.05, minSegCos: 0.42 }
        : { startDist: 30, endDist: 32, meanDist: 23, maxDist: 38, maxLenRatio: 2.15, minSegCos: 0.38 };

  // Short strokes (dots/ticks like top stroke in 言/学) need slightly gentler shape ratio
  const isShortStroke = target.length < 18;
  const startD = dist(userSamples[0], target.start);
  const endD = dist(userSamples[userSamples.length - 1], target.end);
  const maxD = maxPointDist(userSamples, targetSamples);
  const lenRatio = userLen / Math.max(target.length, 6);

  if (startD > limits.startDist) {
    return { accepted: false, reason: 'start', score: Math.max(0, Math.round(100 - startD * 2)) };
  }

  if (target.hasSharpTurn) {
    const userTurn = maxTurnAngleDeg(userSamples);
    if (userTurn < 32 && maxD > limits.meanDist * 0.9) {
      return { accepted: false, reason: 'corner', score: Math.max(0, Math.round(100 - maxD * 2)) };
    }
  }

  const shapeMeanLimit = isShortStroke ? limits.meanDist + 2.5 : limits.meanDist;
  const shapeMaxLimit = isShortStroke ? limits.maxDist + 3 : limits.maxDist;

  if (
    forwardMean > shapeMeanLimit ||
    maxD > shapeMaxLimit ||
    endD > limits.endDist ||
    lenRatio > limits.maxLenRatio ||
    segCos < limits.minSegCos
  ) {
    return {
      accepted: false,
      reason: target.hasSharpTurn && maxTurnAngleDeg(userSamples) < 38 ? 'corner' : 'shape',
      score: Math.max(0, Math.round(100 - forwardMean * 3)),
    };
  }

  // Compute centroid offset from unadjusted user stroke so recall mode adapts naturally
  const rawSamples = resamplePolyline(userRaw, targetSamples.length);
  let ox = 0;
  let oy = 0;
  for (let i = 0; i < rawSamples.length; i++) {
    ox += rawSamples[i].x - targetSamples[i].x;
    oy += rawSamples[i].y - targetSamples[i].y;
  }
  ox /= rawSamples.length;
  oy /= rawSamples.length;

  const accuracy = Math.max(50, Math.min(100, Math.round(100 - (forwardMean / shapeMeanLimit) * 40)));
  return { accepted: true, score: accuracy, offset: { x: ox, y: oy } };
}

function meanPointDist(a: StrokePoint[], b: StrokePoint[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += dist(a[i], b[i]);
  }
  return sum / a.length;
}

function maxPointDist(a: StrokePoint[], b: StrokePoint[]): number {
  let max = 0;
  for (let i = 0; i < a.length; i++) {
    const d = dist(a[i], b[i]);
    if (d > max) max = d;
  }
  return max;
}

/**
 * Convert a polyline to a smooth SVG path `d` attribute string for rendering live ink.
 */
export function pointsToSvgPath(points: StrokePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)} l0.1,0.1`;
  let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    d += ` L${points[i].x.toFixed(1)},${points[i].y.toFixed(1)}`;
  }
  return d;
}
