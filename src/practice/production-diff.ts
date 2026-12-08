import type { ProductionDiff } from '../learn-shared';

const FULLWIDTH_TO_ASCII = (s: string) =>
  s.replace(/[！-～]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));

function normalizeJapanese(input: string): string {
  return FULLWIDTH_TO_ASCII(String(input ?? ''))
    .replace(/[\s\u3000。、,.!?！？「」『』()（）・〜～]/g, '')
    .trim();
}

function stripFurigana(annotated: string): string {
  return annotated.replace(/\[[^\]]+\]/g, '');
}

function toKanaReading(annotated: string): string {
  return annotated.replace(/([\u3400-\u9FFF々ヶ〆〇]+)\[([^\]]+)\]/g, '$2');
}

export function expandAnnotatedVariants(pattern: string): string[] {
  const plain = normalizeJapanese(stripFurigana(pattern));
  const kana = normalizeJapanese(toKanaReading(pattern));
  const set = new Set<string>();
  if (plain) set.add(plain);
  if (kana) set.add(kana);
  return [...set];
}

export function matchesAnnotatedInput(pattern: string, input: string): boolean {
  const norm = normalizeJapanese(input);
  if (!norm) return false;
  return expandAnnotatedVariants(pattern).some((variant) => variant === norm);
}

function levenshtein(a: string, b: string): number {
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
  return dp[m][n];
}

export function computeProductionDiff(input: string, candidates: string[]): ProductionDiff {
  const normInput = normalizeJapanese(input);
  let bestPattern = candidates[0] ?? '';
  let bestTarget = normalizeJapanese(stripFurigana(bestPattern));
  let bestDist = Number.POSITIVE_INFINITY;

  for (const cand of candidates) {
    for (const variant of expandAnnotatedVariants(cand)) {
      const dist = levenshtein(normInput, variant);
      if (dist < bestDist) {
        bestDist = dist;
        bestTarget = variant;
        bestPattern = cand;
      }
    }
  }

  const a = [...normInput];
  const b = [...bestTarget];
  let prefix = 0;
  while (prefix < a.length && prefix < b.length && a[prefix] === b[prefix]) prefix++;
  let suffix = 0;
  while (
    suffix < a.length - prefix &&
    suffix < b.length - prefix &&
    a[a.length - 1 - suffix] === b[b.length - 1 - suffix]
  ) {
    suffix++;
  }

  const segments: ProductionDiff['segments'] = [];
  if (prefix > 0) segments.push({ text: a.slice(0, prefix).join(''), state: 'match' });
  const wrongMid = a.slice(prefix, a.length - suffix).join('');
  const expectedMid = b.slice(prefix, b.length - suffix).join('');
  if (wrongMid && expectedMid) {
    segments.push({ text: wrongMid, state: 'wrong', expected: expectedMid });
  } else if (wrongMid) {
    segments.push({ text: wrongMid, state: 'extra' });
  } else if (expectedMid) {
    segments.push({ text: expectedMid, state: 'missing', expected: expectedMid });
  }
  if (suffix > 0) segments.push({ text: a.slice(a.length - suffix).join(''), state: 'match' });

  return { expectedPattern: bestPattern, expectedSurface: bestTarget, segments };
}
