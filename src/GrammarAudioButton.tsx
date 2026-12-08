import { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import { useLanguage } from './language';

let activeAudio: HTMLAudioElement | null = null;

export function stopAllGrammarAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

type Turn = { slotId: string; role: 'narrator' | 'male' | 'female'; text: string };

type Props = {
  courseId: LearnCourseId;
  objectiveId: string;
  turns: Turn[];
  speed?: number;
  compact?: boolean;
  label?: string;
};

export default function GrammarAudioButton({ courseId, objectiveId, turns, speed = 1, compact, label }: Props) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);

  async function toggle() {
    if (playing) {
      stopAllGrammarAudio();
      setPlaying(false);
      return;
    }
    stopAllGrammarAudio();
    setPlaying(true);
    try {
      for (const turn of turns) {
        const plain = turn.text.replace(/\[[^\]]+\]/g, '').replace(/==/g, '').trim();
        const res = await window.obo.learn
          .grammarAudio({ courseId, objectiveId, slotId: turn.slotId, role: turn.role, text: plain, speed })
          .catch(() => ({ available: false as const }));
        if (res && 'available' in res && res.available && 'dataBase64' in res) {
          await new Promise<void>((resolve) => {
            const audio = new Audio(`data:${res.mimeType};base64,${res.dataBase64}`);
            activeAudio = audio;
            audio.onended = () => resolve();
            audio.onerror = () => resolve();
            audio.play().catch(() => resolve());
          });
        } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          await new Promise<void>((resolve) => {
            const u = new SpeechSynthesisUtterance(plain);
            u.lang = 'ja-JP';
            u.rate = speed;
            u.onend = () => resolve();
            u.onerror = () => resolve();
            window.speechSynthesis.speak(u);
          });
        }
      }
    } finally {
      activeAudio = null;
      setPlaying(false);
    }
  }

  const text = label ?? (turns.length > 1 ? t('Putar dialog', 'Play dialogue') : t('Dengarkan', 'Listen'));
  return (
    <button
      type="button"
      className={`secondary-button grammar-audio-btn${compact ? ' is-compact' : ''}`}
      aria-label={text}
      onClick={() => void toggle()}
    >
      {playing ? <Square size={14} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
      {!compact && <span>{playing ? t('Hentikan', 'Stop') : text}</span>}
    </button>
  );
}
