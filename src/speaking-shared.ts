export type TtsProvider = 'off' | 'voicevox' | 'elevenlabs' | 'openai';
export type SttProvider = 'off' | 'openai' | 'whisper-local';

export type SpeakingApi = {
  [key: string]: (...args: any[]) => Promise<any>;
};
