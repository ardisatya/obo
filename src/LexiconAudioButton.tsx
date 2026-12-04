import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, Square, Volume2 } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import type { ListeningSpeakerRole } from './listening-shared';
import { useLanguage } from './language';

let stopCurrentLexiconPlayback: (() => void) | null = null;

export function stopAllLexiconAudio() {
  if (stopCurrentLexiconPlayback) {
    const fn = stopCurrentLexiconPlayback;
    stopCurrentLexiconPlayback = null;
    fn();
  }
}

function stripMarkup(text: string): string {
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

function speakSystemFallback(plainText: string, speed: number, onCancel: (cancel: () => void) => void): Promise<boolean> {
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

type Props = {
  courseId: LearnCourseId;
  itemId: string;
  slotId: string;
  text: string;
  role?: ListeningSpeakerRole;
  speed?: number;
  label?: string;
  compact?: boolean;
};

export default function LexiconAudioButton({
  courseId,
  itemId,
  slotId,
  text,
  role = 'narrator',
  speed = 1.0,
  label,
  compact = true,
}: Props) {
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

  useEffect(() => () => stopSelf(), [itemId, slotId]);

  async function handleClick() {
    if (status !== 'idle') {
      stopAllLexiconAudio();
      stopSelf();
      return;
    }
    stopAllLexiconAudio();
    canceledRef.current = false;
    setNotice('');
    stopCurrentLexiconPlayback = () => stopSelf();

    try {
      setStatus('loading');
      const res = await window.obo.lexicon.audio({
        courseId,
        itemId,
        slotId,
        role,
        text: stripMarkup(text),
        speed,
      });
      if (canceledRef.current) return;
      if (res.available) {
        setStatus('playing');
        await playDataUrl(res.mimeType, res.dataBase64, speed, cancel => {
          cancelActiveRef.current = cancel;
        });
        cancelActiveRef.current = null;
      } else {
        if (res.reason) setNotice(res.reason);
        setStatus('playing');
        const spoke = await speakSystemFallback(res.plainText, speed, cancel => {
          cancelActiveRef.current = cancel;
        });
        cancelActiveRef.current = null;
        if (!spoke && !canceledRef.current) {
          setNotice(res.reason || t('Suara sistem Jepang belum tersedia.', 'Japanese system voice unavailable.'));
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
        if (stopCurrentLexiconPlayback) stopCurrentLexiconPlayback = null;
      }
    }
  }

  const ariaLabel =
    status === 'playing'
      ? t('Hentikan audio', 'Stop audio')
      : status === 'loading'
        ? t('Menyiapkan audio…', 'Preparing audio…')
        : label ?? t('Dengarkan pelafalan', 'Listen to pronunciation');

  return (
    <span className="lexicon-audio-wrap">
      <button
        type="button"
        className={`lexicon-audio-btn${compact ? ' is-compact' : ''}${status !== 'idle' ? ' is-active' : ''}`}
        aria-label={ariaLabel}
        aria-pressed={status !== 'idle'}
        title={ariaLabel}
        onClick={() => void handleClick()}
      >
        {status === 'loading' ? (
          <LoaderCircle size={15} className="spin" aria-hidden="true" />
        ) : status === 'playing' ? (
          <Square size={12} fill="currentColor" aria-hidden="true" />
        ) : (
          <Volume2 size={15} aria-hidden="true" />
        )}
        {!compact && (
          <span>
            {status === 'playing'
              ? t('Hentikan', 'Stop')
              : status === 'loading'
                ? t('Memuat…', 'Loading…')
                : label ?? t('Dengarkan', 'Listen')}
          </span>
        )}
      </button>
      {notice && (
        <span className="lexicon-audio-notice" role="status">
          {notice}
        </span>
      )}
    </span>
  );
}
