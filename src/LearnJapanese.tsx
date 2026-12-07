import { createContext, useContext } from 'react';
import type { LearnScriptMode } from './learn-shared';
import { learnFuriganaParts } from './learn-script';

export const LearnScriptContext = createContext<LearnScriptMode>('furigana');

export function Japanese({ text, reading }: { text: string; reading?: string }) {
  const script = useContext(LearnScriptContext);
  const parts = learnFuriganaParts(text, reading);
  const showRuby = script === 'furigana';

  return (
    <span lang="ja">
      {parts.map((part, idx) =>
        part.reading && showRuby ? (
          <ruby key={idx}>
            {part.text}
            <rp>(</rp>
            <rt>{part.reading}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </span>
  );
}

export function LessonText({ text }: { text: string }) {
  const script = useContext(LearnScriptContext);
  const parts = learnFuriganaParts(text);
  const showRuby = script === 'furigana';

  return (
    <>
      {parts.map((part, idx) =>
        part.reading && showRuby ? (
          <ruby key={idx} lang="ja">
            {part.text}
            <rp>(</rp>
            <rt>{part.reading}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </>
  );
}
