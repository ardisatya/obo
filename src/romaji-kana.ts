/** Offline Romaji -> Hiragana converter for Windows learners without an active Japanese IME. */

const MULTI: Record<string, string> = {
  // 4-letter & small kana
  ltsu: 'っ', xtsu: 'っ',
  // 3-letter combinations
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sha: 'しゃ', shi: 'し', shu: 'しゅ', sho: 'しょ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  cha: 'ちゃ', chi: 'ち', chu: 'ちゅ', cho: 'ちょ',
  tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ',
  dya: 'ぢゃ', dyu: 'ぢゅ', dyo: 'ぢょ',
  tsu: 'つ', dzu: 'づ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
  xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ',
  ltu: 'っ', xtu: 'っ',
  // 2-letter combinations
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  za: 'ざ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ja: 'じゃ', ji: 'じ', ju: 'じゅ', je: 'じぇ', jo: 'じょ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', he: 'へ', ho: 'ほ',
  fu: 'ふ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wi: 'うぃ', we: 'うぇ', wo: 'を',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ',
  nn: 'ん', "n'": 'ん',
  // 1-letter vowels & punctuation
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  '-': 'ー', ',': '、', '.': '。',
};

const VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);
const SOKUON_CONSONANTS = new Set(['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'm', 'p', 'r', 's', 't', 'v', 'w', 'y', 'z']);

// Prefixes of valid multi-char romaji sequences so incomplete trailing input stays editable.
const PREFIXES = new Set<string>();
for (const key of Object.keys(MULTI)) {
  for (let len = 1; len < key.length; len++) PREFIXES.add(key.slice(0, len));
}

export function convertRomajiToHiragana(input: string, options: { flush?: boolean } = {}): string {
  const { flush = false } = options;
  let out = '';
  let i = 0;

  while (i < input.length) {
    const remaining = input.length - i;
    const ch = input[i];
    const lower = ch.toLowerCase();

    // Non-ASCII characters (already Kana, Kanji, Japanese punctuation) pass through untouched.
    if (ch.charCodeAt(0) > 0x7f) {
      out += ch;
      i += 1;
      continue;
    }

    // Handle "tch" -> っ + ch (e.g. matchi -> まっち)
    if (remaining >= 3 && input.slice(i, i + 3).toLowerCase() === 'tch') {
      out += 'っ';
      i += 1;
      continue;
    }

    // Handle double consonants for sokuon (kk, tt, ss, pp, etc., excluding nn)
    if (remaining >= 2 && SOKUON_CONSONANTS.has(lower) && input[i + 1].toLowerCase() === lower) {
      out += 'っ';
      i += 1;
      continue;
    }

    // Try longest romaji match (4 -> 1)
    let matched = false;
    for (let len = Math.min(4, remaining); len >= 1; len--) {
      const slice = input.slice(i, i + len).toLowerCase();
      if (Object.hasOwn(MULTI, slice)) {
        out += MULTI[slice];
        i += len;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Handle standalone 'n'
    if (lower === 'n') {
      if (remaining === 1) {
        out += flush ? 'ん' : ch;
        i += 1;
        continue;
      }
      const next = input[i + 1].toLowerCase();
      // If followed by vowel, 'y', 'n', or apostrophe, wait or let multi-match handle it.
      if (VOWELS.has(next) || next === 'y' || next === 'n' || next === "'") {
        // Pending sequence like "ny" at end of string
        if (remaining === 2 && PREFIXES.has(lower + next)) {
          out += input.slice(i);
          break;
        }
        out += ch;
        i += 1;
        continue;
      }
      // Followed by another consonant, space, punctuation, or Japanese char -> ん
      out += 'ん';
      i += 1;
      continue;
    }

    // Keep incomplete valid prefixes intact at the end of the string while typing.
    if (!flush && remaining <= 3 && PREFIXES.has(input.slice(i).toLowerCase())) {
      out += input.slice(i);
      break;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/** Flush any trailing single 'n' to 'ん' before grading/submission. */
export function flushRomajiToHiragana(input: string): string {
  return convertRomajiToHiragana(input, { flush: true });
}

/** Convert text around the caret while keeping the caret position stable. */
export function convertRomajiAtCursor(value: string, cursor: number): { value: string; cursor: number } {
  const safeCursor = Math.max(0, Math.min(value.length, cursor));
  const before = convertRomajiToHiragana(value.slice(0, safeCursor), { flush: false });
  const after = value.slice(safeCursor);
  return { value: before + after, cursor: before.length };
}
