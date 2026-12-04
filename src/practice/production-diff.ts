export type ProductionDiffState = 'match' | 'wrong' | 'missing' | 'extra';

export type ProductionDiffSegment = {
  text: string;
  state: ProductionDiffState;
  expected?: string;
};

export type ProductionDiff = {
  /** Annotated target pattern closest to what the learner typed (for Active Correction matching). */
  expectedPattern: string;
  /** Plain surface form (kana if the learner typed kana-only, otherwise kanji/mixed) used for visual diff. */
  expectedSurface: string;
  segments: ProductionDiffSegment[];
};

const ANNOTATION_RE = /([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu;
const HAS_KANJI_RE = /[\p{Script=Han}々〆ヵヶ]/u;
const STRIP_PUNCT_RE = /[\s　、。！？,.!?「」『』（）()・〜~]+/gu;
const ESCAPE_RE = /[.*+?^${}()|[\]\\]/g;

const escapeRegex = (text: string) => text.replace(ESCAPE_RE, '\\$&');

export function normalizeProductionInput(text: string): string {
  return text.normalize('NFKC').replace(STRIP_PUNCT_RE, '');
}

export function annotatedToKanji(annotated: string): string {
  return normalizeProductionInput(annotated.replace(ANNOTATION_RE, '$1'));
}

export function annotatedToKana(annotated: string): string {
  return normalizeProductionInput(annotated.replace(ANNOTATION_RE, '$2'));
}

/**
 * Match user input against a single kanji[kana]-annotated pattern,
 * accepting full kanji, full kana, or any mixed kanji/kana combination.
 */
export function matchesAnnotatedInput(annotatedPattern: string, userInput: string): boolean {
  const normalized = normalizeProductionInput(userInput);
  if (!normalized) return false;
  let pattern = '^';
  let cursor = 0;
  for (const match of annotatedPattern.matchAll(ANNOTATION_RE)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      const literal = normalizeProductionInput(annotatedPattern.slice(cursor, start));
      if (literal) pattern += escapeRegex(literal);
    }
    const kanji = normalizeProductionInput(match[1]);
    const reading = normalizeProductionInput(match[2]);
    if (kanji && reading && kanji !== reading) {
      pattern += `(?:${escapeRegex(kanji)}|${escapeRegex(reading)})`;
    } else if (kanji || reading) {
      pattern += escapeRegex(kanji || reading);
    }
    cursor = start + match[0].length;
  }
  if (cursor < annotatedPattern.length) {
    const tail = normalizeProductionInput(annotatedPattern.slice(cursor));
    if (tail) pattern += escapeRegex(tail);
  }
  pattern += '$';
  return new RegExp(pattern, 'u').test(normalized);
}

function levenshteinTable(a: string[], b: string[]): number[][] {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp;
}

function diffChars(actualStr: string, expectedStr: string): { distance: number; segments: ProductionDiffSegment[] } {
  const actual = [...actualStr];
  const expected = [...expectedStr];
  const dp = levenshteinTable(actual, expected);
  const raw: ProductionDiffSegment[] = [];

  let i = actual.length;
  let j = expected.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && actual[i - 1] === expected[j - 1]) {
      raw.push({ text: actual[i - 1], state: 'match' });
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      raw.push({ text: actual[i - 1], state: 'wrong', expected: expected[j - 1] });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      raw.push({ text: expected[j - 1], state: 'missing' });
      j--;
    } else {
      raw.push({ text: actual[i - 1], state: 'extra' });
      i--;
    }
  }
  raw.reverse();

  const merged: ProductionDiffSegment[] = [];
  for (const seg of raw) {
    const prev = merged[merged.length - 1];
    if (prev && prev.state === seg.state) {
      prev.text += seg.text;
      if (seg.state === 'wrong') {
        prev.expected = (prev.expected ?? '') + (seg.expected ?? '');
      }
    } else {
      merged.push({ ...seg });
    }
  }
  return { distance: dp[actual.length][expected.length], segments: merged };
}

/**
 * Compute character-level diff between the learner's submitted answer and the closest
 * accepted pattern. Compares kana-to-kana when the learner typed without kanji so we
 * never penalize kana-only answers visually.
 */
export function computeProductionDiff(userInput: string, acceptedPatterns: readonly string[]): ProductionDiff | undefined {
  const actual = normalizeProductionInput(userInput);
  if (!actual || !acceptedPatterns.length) return undefined;
  const userTypedKanji = HAS_KANJI_RE.test(actual);

  let best: { distance: number; pattern: string; surface: string; segments: ProductionDiffSegment[] } | undefined;

  for (const pattern of acceptedPatterns) {
    const kanjiSurface = annotatedToKanji(pattern);
    const kanaSurface = annotatedToKana(pattern);
    const surfaces = userTypedKanji
      ? (kanjiSurface === kanaSurface ? [kanjiSurface] : [kanjiSurface, kanaSurface])
      : (kanaSurface === kanjiSurface ? [kanaSurface] : [kanaSurface, kanjiSurface]);

    for (const surface of surfaces) {
      if (!surface) continue;
      const res = diffChars(actual, surface);
      if (!best || res.distance < best.distance) {
        best = { distance: res.distance, pattern, surface, segments: res.segments };
      }
    }
  }

  if (!best) return undefined;
  return {
    expectedPattern: best.pattern,
    expectedSurface: best.surface,
    segments: best.segments,
  };
}
