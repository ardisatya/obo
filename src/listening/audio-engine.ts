import type { LearnCourseId } from '../learn-shared';
import type { ListeningAudioResult, ListeningSpeakerRole, ListeningTurn } from '../listening-shared';
import { stripFuriganaMarkup } from '../reading/skill-helpers';

export type AudioPlaybackSource = 'bundled' | 'cache' | 'voicevox' | 'elevenlabs' | 'openai' | 'browser' | null;

export type AudioPlaybackState = {
  status: 'idle' | 'loading' | 'playing' | 'paused';
  activeTurnId: string | null;
  activeRole: ListeningSpeakerRole | null;
  turnIndex: number;
  totalTurns: number;
  source: AudioPlaybackSource;
  notice: string;
};

type PlayOptions = {
  sessionId: string;
  courseId: LearnCourseId;
  questionId: string;
  turns: ListeningTurn[];
  speed: number;
  fetchAudio?: (req: {
    sessionId: string;
    courseId: LearnCourseId;
    questionId: string;
    turnId: string;
    speed: number;
  }) => Promise<ListeningAudioResult>;
  onState: (state: AudioPlaybackState) => void;
  onComplete?: () => void;
};

const ROLE_PITCH_SINGLE_VOICE: Record<ListeningSpeakerRole, number> = {
  narrator: 1.0,
  male: 0.85,
  female: 1.14,
};

const ROLE_RATE_OFFSET_SINGLE_VOICE: Record<ListeningSpeakerRole, number> = {
  narrator: 0,
  male: -0.02,
  female: 0.02,
};

const ROLE_PITCH_MULTI_VOICE: Record<ListeningSpeakerRole, number> = {
  narrator: 1.0,
  male: 0.96,
  female: 1.04,
};

const MALE_VOICE_RE = /otoya|keita|ichiro|naoki|hattori|daichi|kenji|takumi|male/i;
const FEMALE_VOICE_RE = /kyoko|nanami|haruka|ayumi|o-ren|mizuki|mayu|shiori|female|google 日本語/i;

type ResolvedVoiceMap = {
  voices: Record<ListeningSpeakerRole, SpeechSynthesisVoice | null>;
  hasDistinctSpeakers: boolean;
};

let cachedVoices: SpeechSynthesisVoice[] = [];
let voiceListenerBound = false;

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  if (!voiceListenerBound) {
    voiceListenerBound = true;
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        cachedVoices = window.speechSynthesis.getVoices();
      });
    } catch {
      // ignore older speechSynthesis implementations
    }
  }
  const latest = window.speechSynthesis.getVoices();
  if (latest.length > 0) cachedVoices = latest;
  return cachedVoices;
}

function resolveJapaneseVoiceMap(): ResolvedVoiceMap {
  const all = getAvailableVoices();
  const jaVoices = all.filter((v) => /^ja(-JP)?$/i.test(v.lang) || v.lang.toLowerCase().startsWith('ja'));
  if (!jaVoices.length) {
    return {
      voices: { narrator: null, male: null, female: null },
      hasDistinctSpeakers: false,
    };
  }

  const femaleVoice =
    jaVoices.find((v) => FEMALE_VOICE_RE.test(v.name)) ??
    jaVoices.find((v) => !MALE_VOICE_RE.test(v.name)) ??
    jaVoices[0];

  const maleVoice =
    jaVoices.find((v) => MALE_VOICE_RE.test(v.name)) ??
    jaVoices.find((v) => v !== femaleVoice) ??
    jaVoices[0];

  const narratorVoice =
    jaVoices.find((v) => v !== femaleVoice && v !== maleVoice) ??
    jaVoices.find((v) => /google 日本語|kyoko|nanami/i.test(v.name)) ??
    femaleVoice;

  const hasDistinctSpeakers = Boolean(maleVoice && femaleVoice && maleVoice.voiceURI !== femaleVoice.voiceURI);

  return {
    voices: {
      narrator: narratorVoice ?? null,
      male: maleVoice ?? null,
      female: femaleVoice ?? null,
    },
    hasDistinctSpeakers,
  };
}

function base64ToBlobUrl(mimeType: string, dataBase64: string): string {
  const binary = atob(dataBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return URL.createObjectURL(new Blob([bytes], { type: mimeType }));
}

export class ListeningAudioPlayer {
  private epoch = 0;
  private audioEl: HTMLAudioElement | null = null;
  private pauseTimer: ReturnType<typeof setTimeout> | null = null;
  private pauseResolve: (() => void) | null = null;
  private paused = false;
  private blobCache = new Map<string, { url: string; source: AudioPlaybackSource }>();
  private lastState: AudioPlaybackState = {
    status: 'idle',
    activeTurnId: null,
    activeRole: null,
    turnIndex: -1,
    totalTurns: 0,
    source: null,
    notice: '',
  };
  private currentOnState: ((state: AudioPlaybackState) => void) | null = null;

  private emit(patch: Partial<AudioPlaybackState>, onState?: (s: AudioPlaybackState) => void) {
    this.lastState = { ...this.lastState, ...patch };
    (onState ?? this.currentOnState)?.(this.lastState);
  }

  private clearPauseWait() {
    if (this.pauseTimer) {
      clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
    if (this.pauseResolve) {
      const fn = this.pauseResolve;
      this.pauseResolve = null;
      fn();
    }
  }

  stop(): void {
    this.epoch++;
    this.paused = false;
    this.clearPauseWait();
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
      } catch {
        // ignore audio reset error
      }
      this.audioEl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore synthesis cancel error
      }
    }
    this.emit({
      status: 'idle',
      activeTurnId: null,
      activeRole: null,
      turnIndex: -1,
    });
  }

  pause(): void {
    if (this.lastState.status !== 'playing') return;
    this.paused = true;
    if (this.audioEl && !this.audioEl.paused) {
      try {
        this.audioEl.pause();
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // ignore
      }
    }
    this.emit({ status: 'paused' });
  }

  resume(): void {
    if (this.lastState.status !== 'paused') return;
    this.paused = false;
    if (this.audioEl && this.audioEl.paused) {
      void this.audioEl.play().catch(() => {});
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }
    }
    this.emit({ status: 'playing' });
  }

  dispose(): void {
    this.stop();
    for (const entry of this.blobCache.values()) {
      URL.revokeObjectURL(entry.url);
    }
    this.blobCache.clear();
  }

  private waitPause(ms: number, runEpoch: number): Promise<void> {
    if (ms <= 0 || runEpoch !== this.epoch) return Promise.resolve();
    return new Promise((resolve) => {
      this.pauseResolve = resolve;
      this.pauseTimer = setTimeout(() => {
        this.pauseTimer = null;
        this.pauseResolve = null;
        resolve();
      }, ms);
    });
  }

  private playAudioUrl(url: string, speed: number, runEpoch: number): Promise<void> {
    return new Promise((resolve, reject) => {
      if (runEpoch !== this.epoch) {
        resolve();
        return;
      }
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.75, Math.min(1.3, speed));
      this.audioEl = audio;
      const cleanup = () => {
        if (this.audioEl === audio) this.audioEl = null;
      };
      audio.onended = () => {
        cleanup();
        resolve();
      };
      audio.onerror = () => {
        cleanup();
        reject(new Error('Audio element playback failed'));
      };
      void audio.play().catch((err) => {
        cleanup();
        reject(err);
      });
    });
  }

  private speakBrowser(text: string, role: ListeningSpeakerRole, speed: number, runEpoch: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (runEpoch !== this.epoch) {
        resolve(false);
        return;
      }
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        resolve(false);
        return;
      }
      const clean = stripFuriganaMarkup(text);
      if (!clean) {
        resolve(true);
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = 'ja-JP';
        const voiceMap = resolveJapaneseVoiceMap();
        const voice = voiceMap.voices[role] ?? voiceMap.voices.narrator;
        if (voice) utterance.voice = voice;
        const rateOffset = voiceMap.hasDistinctSpeakers ? 0 : ROLE_RATE_OFFSET_SINGLE_VOICE[role] ?? 0;
        utterance.rate = Math.max(0.75, Math.min(1.25, speed + rateOffset));
        utterance.pitch = voiceMap.hasDistinctSpeakers
          ? ROLE_PITCH_MULTI_VOICE[role] ?? 1.0
          : ROLE_PITCH_SINGLE_VOICE[role] ?? 1.0;

        let settled = false;
        const finish = (ok: boolean) => {
          if (settled) return;
          settled = true;
          clearTimeout(watchdog);
          resolve(ok);
        };

        // Safety watchdog in case headless or restricted browsers never fire onend
        const estimatedMs = Math.max(4000, clean.length * 260 + 2500);
        const watchdog = setTimeout(() => finish(true), estimatedMs);

        utterance.onend = () => finish(true);
        utterance.onerror = () => finish(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        resolve(false);
      }
    });
  }

  async playSequence(opts: PlayOptions): Promise<void> {
    this.stop();
    const runEpoch = ++this.epoch;
    this.currentOnState = opts.onState;

    const totalTurns = opts.turns.length;
    if (!totalTurns) {
      this.emit({ status: 'idle', activeTurnId: null, activeRole: null, turnIndex: -1, totalTurns: 0 });
      return;
    }

    for (let idx = 0; idx < totalTurns; idx++) {
      if (runEpoch !== this.epoch) return;
      const turn = opts.turns[idx];
      const cacheKey = `${opts.sessionId}:${opts.questionId}:${turn.id}:${opts.speed.toFixed(2)}`;
      this.emit({
        status: 'loading',
        activeTurnId: turn.id,
        activeRole: turn.role,
        turnIndex: idx,
        totalTurns,
        notice: '',
      });

      let playedViaServer = false;
      const cached = this.blobCache.get(cacheKey);
      if (cached) {
        this.emit({ status: 'playing', source: cached.source });
        try {
          await this.playAudioUrl(cached.url, opts.speed, runEpoch);
          playedViaServer = true;
        } catch {
          playedViaServer = false;
        }
      } else {
        let serverRes: ListeningAudioResult | null = null;
        try {
          const fetcher = opts.fetchAudio ?? ((req) => window.obo.listening.audio(req));
          serverRes = await fetcher({
            sessionId: opts.sessionId,
            courseId: opts.courseId,
            questionId: opts.questionId,
            turnId: turn.id,
            speed: opts.speed,
          });
        } catch {
          serverRes = null;
        }

        if (runEpoch !== this.epoch) return;

        if (serverRes && serverRes.available) {
          const url = base64ToBlobUrl(serverRes.mimeType, serverRes.dataBase64);
          this.blobCache.set(cacheKey, { url, source: serverRes.source });
          this.emit({ status: 'playing', source: serverRes.source, notice: '' });
          try {
            await this.playAudioUrl(url, opts.speed, runEpoch);
            playedViaServer = true;
          } catch {
            playedViaServer = false;
          }
        } else {
          this.emit({
            status: 'playing',
            source: 'browser',
            notice: serverRes && !serverRes.available ? serverRes.reason : '',
          });
        }
      }

      if (runEpoch !== this.epoch) return;

      if (!playedViaServer) {
        await this.speakBrowser(turn.text, turn.role, opts.speed, runEpoch);
      }

      if (runEpoch !== this.epoch) return;

      while (this.paused && runEpoch === this.epoch) {
        await this.waitPause(120, runEpoch);
      }

      if (idx + 1 < totalTurns && turn.pauseAfterMs) {
        await this.waitPause(Math.round(turn.pauseAfterMs / Math.max(0.8, opts.speed)), runEpoch);
      }
    }

    if (runEpoch === this.epoch) {
      this.emit({
        status: 'idle',
        activeTurnId: null,
        activeRole: null,
        turnIndex: -1,
        totalTurns,
      });
      opts.onComplete?.();
    }
  }
}
