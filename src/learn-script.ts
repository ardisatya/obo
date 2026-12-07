export type FuriganaPart = {
  text: string;
  reading?: string;
};

const HAN_RE = /\p{Script=Han}/u;

/** Parse inline bracketed furigana like 日本[にほん] or pair a plain word with its kana reading. */
export function learnFuriganaParts(text: string, reading?: string): FuriganaPart[] {
  if (!text) return [];
  if (text.includes('[') && text.includes(']')) {
    const parts: FuriganaPart[] = [];
    const re = /([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) {
        parts.push({ text: text.slice(last, m.index) });
      }
      parts.push({ text: m[1], reading: m[2] });
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      parts.push({ text: text.slice(last) });
    }
    return parts;
  }

  if (reading && HAN_RE.test(text) && reading !== text) {
    return [{ text, reading }];
  }

  return [{ text }];
}
