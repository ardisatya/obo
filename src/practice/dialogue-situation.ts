const HAS_JA_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const JA_TOKEN_RE = /「[^」]*」|(?:[〜～]?[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[^\]]+\])?(?:\s*[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[^\]]+\])?)*)/gu;
const DANGLING_REM_RE = /^(?:atau|or|dan|and|dengan|with|dari|from|tanpa|without|with\s+or\s+without|dengan\s+atau\s+tanpa|bentuk|form|V|N)$/iu;

export type DialogueSituation = {
  /** Non-Japanese situation text shown directly in the Situasi strip. */
  situation: string;
  /** Extracted Japanese word/pattern hints (preserving furigana markup). */
  hints: string[];
};

/**
 * Separates Japanese vocabulary/pattern hints from a dialogue-response cue so the
 * Situasi strip shows zero Japanese characters up front while keeping every intended
 * Japanese word available behind an explicit Hint button.
 */
export function splitDialogueSituation(cues: readonly string[]): DialogueSituation {
  const hints: string[] = [];
  const seen = new Set<string>();

  const addHint = (raw: string) => {
    const cleaned = raw.trim().replace(/^[〜～+·・\s]+|[+·・\s]+$/gu, '');
    if (cleaned && HAS_JA_RE.test(cleaned) && !seen.has(cleaned)) {
      seen.add(cleaned);
      hints.push(cleaned);
    }
  };

  const cleanCue = (raw: string): string => {
    let text = raw
      .replace(/\bbentuk\s+た(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/giu, 'bentuk ta')
      .replace(/\bbentuk\s+て(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/giu, 'bentuk te')
      .replace(/\bbentuk\s+ない(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/giu, 'bentuk nai')
      .replace(/\bbentuk\s+ます(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/giu, 'bentuk masu')
      .replace(/(?<![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])た-form\b/giu, 'ta-form')
      .replace(/(?<![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])て-form\b/giu, 'te-form')
      .replace(/(?<![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])ない-form\b/giu, 'nai-form')
      .replace(/(?<![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])ます-form\b/giu, 'masu-form');

    // Process parenthetical groups first: keep non-Japanese groups intact, extract Japanese segments into hints.
    text = text.replace(/\(([^()]*)\)/gu, (full, inner: string) => {
      if (!HAS_JA_RE.test(inner)) return full;
      const segments = inner.split(/\s*[·+]\s*/u).map(s => s.trim()).filter(Boolean);
      const keptSegments: string[] = [];
      for (const seg of segments) {
        const alts = seg.split(/\s*[/／]\s*/u).map(s => s.trim()).filter(Boolean);
        const keptAlts: string[] = [];
        for (const alt of alts) {
          if (HAS_JA_RE.test(alt)) {
            const matches = alt.match(JA_TOKEN_RE);
            if (matches) matches.forEach(addHint);
            const remainder = alt.replace(JA_TOKEN_RE, '').replace(/\s+/g, ' ').trim();
            if (remainder && /[A-Za-z]/u.test(remainder) && !DANGLING_REM_RE.test(remainder)) {
              keptAlts.push(remainder);
            }
          } else {
            keptAlts.push(alt);
          }
        }
        if (keptAlts.length) keptSegments.push(keptAlts.join(' / '));
      }
      return keptSegments.length ? ` · ${keptSegments.join(' · ')} ` : ' ';
    });

    // Handle leading Japanese followed by non-Japanese parenthetical gloss (e.g. "電車が遅れる (kereta terlambat · lampau)").
    const leadingMatch = /^\s*([^()]+?)\s*\(([^()]+)\)\s*$/u.exec(text);
    if (leadingMatch && HAS_JA_RE.test(leadingMatch[1]) && !HAS_JA_RE.test(leadingMatch[2])) {
      const matches = leadingMatch[1].match(JA_TOKEN_RE);
      if (matches) matches.forEach(addHint);
      text = leadingMatch[2];
    }

    // Extract any remaining inline Japanese outside parentheses.
    if (HAS_JA_RE.test(text)) {
      const matches = text.match(JA_TOKEN_RE);
      if (matches) matches.forEach(addHint);
      text = text.replace(
        /\b(dari|sampai|from|to)\s+(?:「[^」]*」|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[^\]]+\])?)/giu,
        '$1 …'
      );
      text = text.replace(JA_TOKEN_RE, ' ');
    }

    return text
      .replace(/\s*·\s*(?:·\s*)+/gu, ' · ')
      .replace(/^\s*[·+/\-:,]\s*|\s*[·+/\-:,]\s*$/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const parts = cues.map(cleanCue).filter(Boolean);
  return { situation: parts.join(' · '), hints };
}
