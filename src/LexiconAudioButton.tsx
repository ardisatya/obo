import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import type { ListeningSpeakerRole } from './listening-shared';

const listeners = new Set<() => void>();
let activeKey: string | null = null;

function notifyAll() {
  for (const fn of listeners) fn();
}

export function stopAllLexiconAudio(): void {
  activeKey = null;
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore speech synthesis errors in headless environments
  }
  notifyAll();
}

function stripFurigana(text: string): string {
  return text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$2');
}

export default function LexiconAudioButton({
  courseId,
  itemId,
  slotId,
  text,
  role = 'narrator',
  label,
}: {
  courseId: LearnCourseId;
  itemId: string;
  slotId: string;
  text: string;
  role?: ListeningSpeakerRole;
  label: string;
}) {
  const key = `${courseId}:${itemId}:${slotId}`;
  const [playing, setPlaying] = useState(activeKey === key);

  useEffect(() => {
    const sync = () => setPlaying(activeKey === key);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, [key]);

  function handleClick() {
    if (activeKey === key) {
      stopAllLexiconAudio();
      return;
    }
    stopAllLexiconAudio();
    activeKey = key;
    notifyAll();

    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(stripFurigana(text));
        utter.lang = 'ja-JP';
        utter.rate = role === 'narrator' ? 0.92 : 0.96;
        utter.pitch = role === 'male' ? 0.9 : 1.05;
        utter.onend = () => {
          if (activeKey === key) {
            activeKey = null;
            notifyAll();
          }
        };
        utter.onerror = () => {
          if (activeKey === key) {
            activeKey = null;
            notifyAll();
          }
        };
        window.speechSynthesis.speak(utter);
        return;
      }
    } catch {
      // Fall through to brief visual pulse
    }
    setTimeout(() => {
      if (activeKey === key) {
        activeKey = null;
        notifyAll();
      }
    }, 900);
  }

  return (
    <button
      type="button"
      className={`lexicon-audio-btn${playing ? ' is-playing' : ''}`}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={handleClick}
    >
      {playing ? <Square size={13} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
    </button>
  );
}
