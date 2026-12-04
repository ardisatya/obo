import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, Square, Volume2 } from 'lucide-react';
import type { GrammarAudioRole, LearnCourseId } from './learn-shared';
import { useLanguage } from './language';

let stopCurrentPlayback: (() => void) | null = null;

export function stopAllGrammarAudio() {
  if (stopCurrentPlayback) {
    const fn = stopCurrentPlayback;
    stopCurrentPlayback = null;
    fn();
  }
}

function stripHighlightMarkup(text: string): string {
  return text.replace(/==|\*\*/gu, '').trim();
}

function playDataUrl(mimeType: string, dataBase64: string, playbackRate: number, onCancel: (cancel: () => void) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const audio = new Audio(`data:${mimeType};base64,${dataBase64}`);
    audio.playbackRate = Math.max(0.7, Math.min(1.3, playbackRate));
    let settled = false;
    const cleanup = () => {
      audio.onended = null;
      audio.onerror = null;
    };
    const cancel = () => {
      if (settled) return;
      settled = true;
      cleanup();
      audio.pause();
      audio.currentTime = 0;
      resolve();
    };
    onCancel(cancel);
    audio.onended = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };
    audio.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Gagal memutar audio.'));
    };
    void audio.play().catch(err => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    });
  });
}

function speakBrowserFallback(plainText: string, speed: number, onCancel: (cancel: () => void) => void): Promise<boolean> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve(false);
  return new Promise(resolve => {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.lang = 'ja-JP';
      utterance.rate = Math.max(0.7, Math.min(1.2, speed));
      const jaVoice = window.speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang));
      if (jaVoice) utterance.voice = jaVoice;
      let settled = false;
      onCancel(() => {
        if (settled) return;
        settled = true;
        window.speechSynthesis.cancel();
        resolve(true);
      });
      utterance.onend = () => {
        if (settled) return;
        settled = true;
        resolve(true);
      };
      utterance.onerror = () => {
        if (settled) return;
        settled = true;
        resolve(false);
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      resolve(false);
    }
  });
}

export type GrammarAudioTurn = {
  slotId: string;
  role: GrammarAudioRole;
  text: string;
};

type Props = {
  courseId: LearnCourseId;
  objectiveId: string;
  turns: GrammarAudioTurn[];
  speed?: number;
  label?: string;
  compact?: boolean;
};

export default function GrammarAudioButton({ courseId, objectiveId, turns, speed = 1.0, label, compact = false }: Props) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [notice, setNotice] = useState('');
  const canceledRef = useRef(false);
  const cancelActiveRef = useRef<(() => void) | null>(null);

  function stopSelf() {
    canceledRef.current = true;
    cancelActiveRef.current?.();
    cancelActiveRef.current = null;
    setStatus('idle');
  }

  useEffect(() => () => stopSelf(), [objectiveId]);

  async function handleClick() {
    if (status !== 'idle') {
      stopAllGrammarAudio();
      stopSelf();
      return;
    }
    stopAllGrammarAudio();
    canceledRef.current = false;
    setNotice('');
    stopCurrentPlayback = () => stopSelf();

    try {
      for (let i = 0; i < turns.length; i++) {
        if (canceledRef.current) break;
        const turn = turns[i];
        setStatus('loading');
        const res = await window.obo.learn.grammarAudio({
          courseId,
          objectiveId,
          slotId: turn.slotId,
          role: turn.role,
          text: stripHighlightMarkup(turn.text),
          speed,
        });
        if (canceledRef.current) break;
        if (res.available) {
          setStatus('playing');
          await playDataUrl(res.mimeType, res.dataBase64, speed, cancel => {
            cancelActiveRef.current = cancel;
          });
          cancelActiveRef.current = null;
        } else {
          if (res.reason) setNotice(res.reason);
          setStatus('playing');
          const spoke = await speakBrowserFallback(res.plainText, speed, cancel => {
            cancelActiveRef.current = cancel;
          });
          cancelActiveRef.current = null;
          if (!spoke && !canceledRef.current) {
            setNotice(res.reason || t('Suara sistem Jepang belum tersedia.', 'Japanese system voice unavailable.'));
            break;
          }
        }
        if (i < turns.length - 1 && !canceledRef.current) {
          await new Promise<void>(resolve => {
            const timer = setTimeout(resolve, 260);
            cancelActiveRef.current = () => {
              clearTimeout(timer);
              resolve();
            };
          });
          cancelActiveRef.current = null;
        }
      }
    } catch (error) {
      if (!canceledRef.current) {
        const message = String(error instanceof Error ? error.message : error).replace(
          /^Error invoking remote method '[^']+': Error: /,
          ''
        );
        setNotice(message || t('Audio tidak dapat diputar.', 'Audio could not be played.'));
      }
    } finally {
      if (!canceledRef.current) {
        setStatus('idle');
        if (stopCurrentPlayback) stopCurrentPlayback = null;
      }
    }
  }

  const ariaLabel =
    status === 'playing'
      ? t('Hentikan audio', 'Stop audio')
      : status === 'loading'
        ? t('Menyiapkan audio…', 'Preparing audio…')
        : label ?? t('Dengarkan kalimat Jepang', 'Listen to Japanese sentence');

  return (
    <span className="grammar-audio-wrap">
      <button
        type="button"
        className={`grammar-audio-btn${compact ? ' is-compact' : ''}${status !== 'idle' ? ' is-active' : ''}`}
        aria-label={ariaLabel}
        aria-pressed={status !== 'idle'}
        title={ariaLabel}
        onClick={() => void handleClick()}
      >
        {status === 'loading' ? (
          <LoaderCircle size={14} className="spin" aria-hidden="true" />
        ) : status === 'playing' ? (
          <Square size={12} fill="currentColor" aria-hidden="true" />
        ) : (
          <Volume2 size={14} aria-hidden="true" />
        )}
        {!compact && <span>{status === 'playing' ? t('Hentikan', 'Stop') : status === 'loading' ? t('Memuat…', 'Loading…') : label ?? t('Dengarkan', 'Listen')}</span>}
      </button>
      {notice && (
        <span className="grammar-audio-notice" role="status">
          {notice}
        </span>
      )}
    </span>
  );
}
