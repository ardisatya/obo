import { displayLearnText, type LearnScript } from './learn-script';

export function readableLearnText(
  text: string,
  script: LearnScript,
  contextId?: string,
  words?: string[] | null
): string {
  if (script === 'kana' && words && words.length > 0) {
    return words.join(' ');
  }
  return displayLearnText(text, script, contextId);
}

export function learnTextLength(text: string): number {
  return [...String(text ?? '').replace(/\[[^\]]+\]/g, '')].length;
}
