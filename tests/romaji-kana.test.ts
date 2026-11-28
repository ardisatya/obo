import { expect, it } from 'vitest';
import { convertRomajiAtCursor, convertRomajiToHiragana, flushRomajiToHiragana } from '../src/romaji-kana';

it('converts standard Hepburn and Kunrei romaji syllables, dakuten, and yoon to hiragana', () => {
  expect(convertRomajiToHiragana('shizukananode')).toBe('しずかなので');
  expect(convertRomajiToHiragana('toshokanheikimasu')).toBe('としょかんへいきます');
  expect(convertRomajiToHiragana('byouin')).toBe('びょういn');
  expect(flushRomajiToHiragana('byouin')).toBe('びょういん');
  expect(convertRomajiToHiragana('si ti tu hu zi')).toBe('し ち つ ふ じ');
  expect(convertRomajiToHiragana('kya shu cho nyu ryo gya bya pya')).toBe('きゃ しゅ ちょ にゅ りょ ぎゃ びゃ ぴゃ');
});

it('handles sokuon double consonants, tch, and n-rules accurately', () => {
  expect(convertRomajiToHiragana('gakkou')).toBe('がっこう');
  expect(convertRomajiToHiragana('chotto')).toBe('ちょっと');
  expect(convertRomajiToHiragana('matchi')).toBe('まっち');
  expect(convertRomajiToHiragana('benkyoushite')).toBe('べんきょうして');
  expect(convertRomajiToHiragana('konnnichiha')).toBe('こんにちは');
  expect(convertRomajiToHiragana("n'a")).toBe('んあ');
  expect(convertRomajiToHiragana('shizukananode.')).toBe('しずかなので。');
});

it('keeps incomplete trailing sequences editable and preserves existing Japanese IME text', () => {
  expect(convertRomajiToHiragana('sh')).toBe('sh');
  expect(convertRomajiToHiragana('ts')).toBe('ts');
  expect(convertRomajiToHiragana('静かnanode')).toBe('静かなので');
  expect(convertRomajiToHiragana('スーパーhe')).toBe('スーパーへ');
  const mid = convertRomajiAtCursor('駅kara行きます', 5);
  expect(mid.value).toBe('駅から行きます');
  expect(mid.cursor).toBe(3);
});
