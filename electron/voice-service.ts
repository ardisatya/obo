import type { AppLanguage } from '../src/shared';
import type { ListeningSpeakerRole } from '../src/listening-shared';
import type { SttProvider, TtsProvider } from '../src/speaking-shared';

export type VoiceConfig = {
  ttsProvider: TtsProvider;
  sttProvider: SttProvider;
  voiceSpeed: number;
  voicevoxUrl: string;
  voicevoxSpeaker: number;
  voicevoxSpeakerNarrator?: number;
  voicevoxSpeakerMale?: number;
  voicevoxSpeakerFemale?: number;
  elevenlabsApiKey: string;
  elevenlabsBaseUrl: string;
  elevenlabsModel?: string;
  elevenlabsVoiceNarrator?: string;
  elevenlabsVoiceMale?: string;
  elevenlabsVoiceFemale?: string;
  ttsApiKey: string;
  ttsBaseUrl: string;
  ttsModel: string;
  ttsVoice: string;
  sttApiKey: string;
  sttBaseUrl: string;
  sttModel: string;
  whisperUrl: string;
};

export type SynthesizeInput = {
  text: string;
  speed: number;
  speakerRole: ListeningSpeakerRole;
  config: VoiceConfig;
  language?: AppLanguage;
};

export type SynthesizeResult = {
  mimeType: string;
  dataBase64: string;
  provider: 'voicevox' | 'elevenlabs' | 'openai';
};

export class VoiceService {
  async synthesize(
    input: SynthesizeInput,
    signal?: AbortSignal,
    fetcher: typeof fetch = fetch
  ): Promise<SynthesizeResult> {
    const { config, text, speed } = input;
    if (config.ttsProvider === 'voicevox') {
      const speaker = Number.isFinite(config.voicevoxSpeaker) ? config.voicevoxSpeaker : 3;
      const queryRes = await fetcher(
        `${config.voicevoxUrl}/audio_query?text=${encodeURIComponent(text)}&speaker=${speaker}`,
        { method: 'POST', signal }
      );
      if (!queryRes.ok) throw new Error(`VOICEVOX audio_query failed (${queryRes.status})`);
      const queryJson = (await queryRes.json()) as Record<string, unknown>;
      queryJson.speedScale = speed;
      const synthRes = await fetcher(`${config.voicevoxUrl}/synthesis?speaker=${speaker}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(queryJson),
        signal,
      });
      if (!synthRes.ok) throw new Error(`VOICEVOX synthesis failed (${synthRes.status})`);
      const buf = Buffer.from(await synthRes.arrayBuffer());
      return { mimeType: 'audio/wav', dataBase64: buf.toString('base64'), provider: 'voicevox' };
    }

    if (config.ttsProvider === 'openai' && config.ttsApiKey) {
      const res = await fetcher(`${config.ttsBaseUrl.replace(/\/$/, '')}/audio/speech`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.ttsApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: config.ttsModel || 'gpt-4o-mini-tts',
          voice: config.ttsVoice || 'coral',
          input: text,
          speed,
        }),
        signal,
      });
      if (!res.ok) throw new Error(`TTS request failed (${res.status})`);
      const buf = Buffer.from(await res.arrayBuffer());
      return { mimeType: 'audio/mpeg', dataBase64: buf.toString('base64'), provider: 'openai' };
    }

    throw new Error('TTS belum dikonfigurasi.');
  }
}
