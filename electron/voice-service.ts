import { createHash } from 'node:crypto';
import type { AppLanguage } from '../src/shared';
import type { SpeakingAudioResult, SpeakingVoiceTestResult, SttProvider, TtsProvider } from '../src/speaking-shared';

export type VoiceConfig = {
  ttsProvider: TtsProvider;
  sttProvider: SttProvider;
  voiceSpeed: number;
  voicevoxUrl: string;
  voicevoxSpeaker: number;
  voicevoxSpeakerNarrator?: number;
  voicevoxSpeakerMale?: number;
  voicevoxSpeakerFemale?: number;
  elevenlabsApiKey?: string;
  elevenlabsBaseUrl?: string;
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

export type SpeakerRole = 'narrator' | 'male' | 'female';

const DEFAULT_ELEVENLABS_VOICES: Record<SpeakerRole, string> = {
  narrator: 'EXAVITQu4vr4xnSDxMaL', // Sarah (premade, Free API compatible)
  female: 'cgSgspJ2msm6clMCkdW9',   // Jessica (premade, Free API compatible)
  male: 'iP95p4xoKVk53GoZ742B',     // Chris (premade, Free API compatible)
};

const DEFAULT_VOICEVOX_ROLES: Record<SpeakerRole, number> = {
  narrator: 2,
  female: 8,
  male: 11,
};

const DEFAULT_OPENAI_VOICES: Record<SpeakerRole, string> = {
  narrator: 'alloy',
  female: 'nova',
  male: 'onyx',
};

const MAX_CACHE_ENTRIES = 48;
const MAX_STT_BYTES = 10 * 1024 * 1024; // 10 MB

export class VoiceService {
  private readonly cache = new Map<string, { mimeType: string; dataBase64: string; provider: Exclude<TtsProvider, 'off'> }>();

  private cacheKey(parts: unknown[]): string {
    return createHash('sha256').update(JSON.stringify(parts)).digest('hex');
  }

  private setCache(key: string, value: { mimeType: string; dataBase64: string; provider: Exclude<TtsProvider, 'off'> }) {
    if (this.cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }
    this.cache.set(key, value);
  }

  async synthesize(
    input: { text: string; style?: string; speed?: number; speakerRole?: SpeakerRole; config: VoiceConfig; language: AppLanguage },
    signal: AbortSignal,
    fetcher: typeof fetch = fetch
  ): Promise<SpeakingAudioResult> {
    const english = input.language === 'en';
    const text = input.text.trim();
    if (!text) throw new Error(english ? 'Text for speech is empty.' : 'Teks suara tidak boleh kosong.');
    const provider = input.config.ttsProvider;
    if (provider === 'off') {
      throw new Error(
        english
          ? 'Voice playback is turned off. Choose VOICEVOX, ElevenLabs, or Cloud TTS in Settings.'
          : 'Suara sedang nonaktif. Pilih VOICEVOX lokal, ElevenLabs, atau Cloud TTS di Pengaturan.'
      );
    }

    const role = input.speakerRole;
    const speed = Math.max(0.65, Math.min(1.4, input.speed ?? input.config.voiceSpeed ?? 1.0));
    const voicevoxSpeaker = role === 'narrator'
      ? (input.config.voicevoxSpeakerNarrator ?? DEFAULT_VOICEVOX_ROLES.narrator)
      : role === 'male'
        ? (input.config.voicevoxSpeakerMale ?? DEFAULT_VOICEVOX_ROLES.male)
        : role === 'female'
          ? (input.config.voicevoxSpeakerFemale ?? DEFAULT_VOICEVOX_ROLES.female)
          : input.config.voicevoxSpeaker;
    const elevenVoice = role === 'narrator'
      ? (input.config.elevenlabsVoiceNarrator || DEFAULT_ELEVENLABS_VOICES.narrator)
      : role === 'male'
        ? (input.config.elevenlabsVoiceMale || DEFAULT_ELEVENLABS_VOICES.male)
        : (input.config.elevenlabsVoiceFemale || DEFAULT_ELEVENLABS_VOICES.female);
    const elevenModel = input.config.elevenlabsModel || 'eleven_flash_v2_5';
    const openaiVoice = role ? DEFAULT_OPENAI_VOICES[role] : input.config.ttsVoice;

    const key = this.cacheKey([provider, text, input.style ?? '', speed, role ?? 'default', voicevoxSpeaker, elevenVoice, elevenModel, input.config.ttsModel, openaiVoice]);
    const hit = this.cache.get(key);
    if (hit) {
      return { ...hit, cached: true };
    }

    if (provider === 'voicevox') {
      const base = input.config.voicevoxUrl.replace(/\/+$/, '');
      const trySpeaker = async (speakerId: number) => {
        const queryRes = await fetcher(`${base}/audio_query?text=${encodeURIComponent(text)}&speaker=${speakerId}`, {
          method: 'POST',
          signal,
        });
        if (!queryRes.ok) return null;
        const query = (await queryRes.json()) as Record<string, unknown>;
        query.speedScale = speed;
        const synthRes = await fetcher(`${base}/synthesis?speaker=${speakerId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'audio/wav' },
          body: JSON.stringify(query),
          signal,
        });
        if (!synthRes.ok) return null;
        return Buffer.from(await synthRes.arrayBuffer());
      };
      let wav = await trySpeaker(voicevoxSpeaker);
      if (!wav && voicevoxSpeaker !== input.config.voicevoxSpeaker) {
        wav = await trySpeaker(input.config.voicevoxSpeaker);
      }
      if (!wav) {
        throw new Error(
          english
            ? 'VOICEVOX/AivisSpeech did not respond. Make sure the local engine is running.'
            : 'VOICEVOX/AivisSpeech tidak merespons. Pastikan aplikasi VOICEVOX lokal sedang berjalan.'
        );
      }
      const result = { mimeType: 'audio/wav', dataBase64: wav.toString('base64'), provider: 'voicevox' as const };
      this.setCache(key, result);
      return { ...result, cached: false };
    }

    if (provider === 'elevenlabs') {
      if (!input.config.elevenlabsApiKey) {
        throw new Error(
          english
            ? 'ElevenLabs API key is missing. Add ELEVENLABS_API_KEY in your .env file.'
            : 'Kunci API ElevenLabs belum tersedia. Tambahkan ELEVENLABS_API_KEY di file .env.'
        );
      }
      const base = (input.config.elevenlabsBaseUrl || 'https://api.elevenlabs.io').replace(/\/+$/, '');
      const callElevenLabs = async (modelId: string) => {
        const isV4 = /^eleven_v4/i.test(modelId);
        const voiceSettings: Record<string, number> = {
          stability: 0.5,
          similarity_boost: 0.75,
        };
        if (!isV4) voiceSettings.speed = Math.max(0.7, Math.min(1.2, speed));
        const payload: Record<string, unknown> = {
          text,
          model_id: modelId,
          voice_settings: voiceSettings,
        };
        if (!isV4 && /flash|turbo/i.test(modelId)) payload.language_code = 'ja';
        return fetcher(`${base}/v1/text-to-speech/${encodeURIComponent(elevenVoice)}?output_format=mp3_44100_128`, {
          method: 'POST',
          headers: {
            'xi-api-key': input.config.elevenlabsApiKey!,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify(payload),
          signal,
        });
      };
      let res = await callElevenLabs(elevenModel);
      if (!res.ok && /^eleven_v4/i.test(elevenModel) && (res.status === 400 || res.status === 404 || res.status === 422)) {
        res = await callElevenLabs('eleven_v3');
      }
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        const paidRequired = res.status === 402 || /paid_plan_required|free_users_not_allowed/i.test(errBody);
        throw new Error(
          res.status === 401
            ? english
              ? 'Invalid ElevenLabs API key.'
              : 'Kunci API ElevenLabs tidak valid.'
            : paidRequired
              ? english
                ? 'This ElevenLabs voice requires a paid plan for API access. Use default premade voices or local VOICEVOX.'
                : 'Suara ElevenLabs ini membutuhkan paket berbayar untuk akses API. Gunakan suara bawaan (premade) atau VOICEVOX lokal.'
              : english
                ? 'ElevenLabs failed to synthesize audio. Try again.'
                : 'ElevenLabs gagal menghasilkan audio. Coba lagi.'
        );
      }
      const mp3 = Buffer.from(await res.arrayBuffer());
      const result = { mimeType: 'audio/mpeg', dataBase64: mp3.toString('base64'), provider: 'elevenlabs' as const };
      this.setCache(key, result);
      return { ...result, cached: false };
    }

    // OpenAI-compatible expressive TTS (e.g. gpt-4o-mini-tts)
    if (!input.config.ttsApiKey) {
      throw new Error(
        english
          ? 'Cloud TTS API key is missing. Add OPENAI_API_KEY or OBO_TTS_API_KEY in your .env file.'
          : 'Kunci API Cloud TTS belum tersedia. Tambahkan OPENAI_API_KEY atau OBO_TTS_API_KEY di file .env.'
      );
    }
    const base = input.config.ttsBaseUrl.replace(/\/+$/, '');
    const body: Record<string, unknown> = {
      model: input.config.ttsModel,
      input: text,
      voice: openaiVoice,
      speed,
      response_format: 'mp3',
    };
    if (input.style?.trim()) {
      body.instructions = `Speak natural Japanese with expressive intonation. Style: ${input.style.trim()}`;
    }
    const res = await fetcher(`${base}/audio/speech`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${input.config.ttsApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal,
    });
    if (!res.ok) {
      throw new Error(
        res.status === 401
          ? english
            ? 'Invalid Cloud TTS API key.'
            : 'Kunci API Cloud TTS tidak valid.'
          : english
            ? 'Cloud TTS could not synthesize audio. Try again.'
            : 'Cloud TTS gagal menghasilkan audio. Coba lagi.'
      );
    }
    const mp3 = Buffer.from(await res.arrayBuffer());
    const result = { mimeType: 'audio/mpeg', dataBase64: mp3.toString('base64'), provider: 'openai' as const };
    this.setCache(key, result);
    return { ...result, cached: false };
  }

  async transcribe(
    input: { audio: Uint8Array; mimeType: string; config: VoiceConfig; language: AppLanguage },
    signal: AbortSignal,
    fetcher: typeof fetch = fetch
  ): Promise<{ text: string; provider: Exclude<SttProvider, 'off'> }> {
    const english = input.language === 'en';
    if (!input.audio.byteLength) {
      throw new Error(english ? 'Audio recording is empty.' : 'Rekaman suara kosong.');
    }
    if (input.audio.byteLength > MAX_STT_BYTES) {
      throw new Error(english ? 'Audio recording exceeds 10 MB.' : 'Rekaman suara melebihi batas 10 MB.');
    }

    const provider = input.config.sttProvider;
    if (provider === 'off') {
      throw new Error(
        english
          ? 'Speech-to-text is turned off. Enable it in Settings or type your reply.'
          : 'Pengenalan suara (STT) sedang nonaktif. Aktifkan di Pengaturan atau ketik balasanmu.'
      );
    }

    const ext = input.mimeType.includes('wav') ? 'wav' : input.mimeType.includes('mp4') ? 'm4a' : 'webm';
    const form = new FormData();
    const bytes = new Uint8Array(input.audio.byteLength);
    bytes.set(input.audio);
    form.append('file', new Blob([bytes], { type: input.mimeType || 'audio/webm' }), `speech.${ext}`);
    form.append('language', 'ja');

    if (provider === 'whisper-local') {
      const base = input.config.whisperUrl.replace(/\/+$/, '');
      form.append('response_format', 'json');
      const res = await fetcher(`${base}/inference`, { method: 'POST', body: form, signal });
      if (!res.ok) {
        throw new Error(
          english
            ? 'Local Whisper server did not respond. Ensure whisper.cpp server is running.'
            : 'Server Whisper lokal tidak merespons. Pastikan server whisper.cpp sedang berjalan.'
        );
      }
      const data = (await res.json()) as { text?: unknown };
      const text = typeof data?.text === 'string' ? data.text.trim() : '';
      if (!text) throw new Error(english ? 'No Japanese speech detected. Try speaking again.' : 'Suara bahasa Jepang tidak terdeteksi. Coba ucapkan lagi.');
      return { text, provider: 'whisper-local' };
    }

    if (!input.config.sttApiKey) {
      throw new Error(
        english
          ? 'Cloud STT API key is missing. Add OPENAI_API_KEY or OBO_STT_API_KEY in your .env file.'
          : 'Kunci API Cloud STT belum tersedia. Tambahkan OPENAI_API_KEY atau OBO_STT_API_KEY di file .env.'
      );
    }
    const base = input.config.sttBaseUrl.replace(/\/+$/, '');
    form.append('model', input.config.sttModel);
    const res = await fetcher(`${base}/audio/transcriptions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${input.config.sttApiKey}` },
      body: form,
      signal,
    });
    if (!res.ok) {
      throw new Error(
        res.status === 401
          ? english
            ? 'Invalid Cloud STT API key.'
            : 'Kunci API Cloud STT tidak valid.'
          : english
            ? 'Could not transcribe audio. Try again.'
            : 'Gagal mengubah suara menjadi teks. Coba lagi.'
      );
    }
    const data = (await res.json()) as { text?: unknown };
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text) {
      throw new Error(english ? 'No speech detected. Try speaking closer to the mic.' : 'Suara tidak terdeteksi. Coba bicara lebih dekat ke mikrofon.');
    }
    return { text, provider: 'openai' };
  }

  async testConnection(
    kind: 'tts' | 'stt',
    config: VoiceConfig,
    language: AppLanguage,
    fetcher: typeof fetch = fetch
  ): Promise<SpeakingVoiceTestResult> {
    const english = language === 'en';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      if (kind === 'tts') {
        if (config.ttsProvider === 'off') {
          return {
            ok: false,
            provider: 'off',
            message: english ? 'TTS is currently turned off.' : 'TTS sedang dinonaktifkan.',
          };
        }
        if (config.ttsProvider === 'voicevox') {
          const base = config.voicevoxUrl.replace(/\/+$/, '');
          const res = await fetcher(`${base}/speakers`, { signal: controller.signal });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const raw = (await res.json()) as { name?: string; styles?: { id: number; name: string }[] }[];
          const speakers: { id: number; name: string }[] = [];
          for (const char of raw.slice(0, 12)) {
            for (const st of (char.styles ?? []).slice(0, 2)) {
              speakers.push({ id: st.id, name: `${char.name ?? 'Speaker'} (${st.name})` });
            }
          }
          return {
            ok: true,
            provider: 'voicevox',
            message: english
              ? `Connected to local VOICEVOX (${speakers.length} styles available).`
              : `Terhubung ke VOICEVOX lokal (${speakers.length} gaya suara tersedia).`,
            speakers,
          };
        }
        if (config.ttsProvider === 'elevenlabs') {
          if (!config.elevenlabsApiKey) {
            return {
              ok: false,
              provider: 'elevenlabs',
              message: english
                ? 'Missing ELEVENLABS_API_KEY in .env file.'
                : 'Tambahkan ELEVENLABS_API_KEY di file .env.',
            };
          }
          const base = (config.elevenlabsBaseUrl || 'https://api.elevenlabs.io').replace(/\/+$/, '');
          const res = await fetcher(`${base}/v1/user/subscription`, {
            headers: { 'xi-api-key': config.elevenlabsApiKey },
            signal: controller.signal,
          });
          if (!res.ok) {
            return {
              ok: false,
              provider: 'elevenlabs',
              message: res.status === 401
                ? english ? 'Invalid ElevenLabs API key.' : 'Kunci API ElevenLabs tidak valid.'
                : english ? `ElevenLabs responded with HTTP ${res.status}.` : `ElevenLabs merespons HTTP ${res.status}.`,
            };
          }
          const data = (await res.json().catch(() => ({}))) as { character_count?: number; character_limit?: number };
          const quota = typeof data.character_count === 'number' && typeof data.character_limit === 'number'
            ? ` (${data.character_count.toLocaleString()}/${data.character_limit.toLocaleString()} chars)`
            : '';
          return {
            ok: true,
            provider: 'elevenlabs',
            message: english
              ? `Connected to ElevenLabs (${config.elevenlabsModel || 'eleven_flash_v2_5'})${quota}.`
              : `Terhubung ke ElevenLabs (${config.elevenlabsModel || 'eleven_flash_v2_5'})${quota}.`,
          };
        }
        if (!config.ttsApiKey) {
          return {
            ok: false,
            provider: 'openai',
            message: english
              ? 'Missing OPENAI_API_KEY / OBO_TTS_API_KEY in .env file.'
              : 'Tambahkan OPENAI_API_KEY atau OBO_TTS_API_KEY di file .env.',
          };
        }
        return {
          ok: true,
          provider: 'openai',
          message: english
            ? `Cloud TTS configured (${config.ttsModel} · ${config.ttsVoice}).`
            : `Cloud TTS siap digunakan (${config.ttsModel} · ${config.ttsVoice}).`,
        };
      }

      // STT test
      if (config.sttProvider === 'off') {
        return {
          ok: false,
          provider: 'off',
          message: english ? 'STT is currently turned off.' : 'STT sedang dinonaktifkan.',
        };
      }
      if (config.sttProvider === 'whisper-local') {
        const base = config.whisperUrl.replace(/\/+$/, '');
        const res = await fetcher(`${base}/`, { signal: controller.signal });
        if (!res.ok && res.status >= 500) throw new Error('HTTP ' + res.status);
        return {
          ok: true,
          provider: 'whisper-local',
          message: english ? `Connected to local Whisper at ${base}.` : `Terhubung ke Whisper lokal di ${base}.`,
        };
      }
      if (!config.sttApiKey) {
        return {
          ok: false,
          provider: 'openai',
          message: english
            ? 'Missing OPENAI_API_KEY / OBO_STT_API_KEY in .env file.'
            : 'Tambahkan OPENAI_API_KEY atau OBO_STT_API_KEY di file .env.',
        };
      }
      return {
        ok: true,
        provider: 'openai',
        message: english
          ? `Cloud STT configured (${config.sttModel}).`
          : `Cloud STT siap digunakan (${config.sttModel}).`,
      };
    } catch {
      return {
        ok: false,
        provider: kind === 'tts' ? config.ttsProvider : config.sttProvider,
        message: english
          ? 'Could not reach the voice engine. Check that it is running or verify your .env settings.'
          : 'Tidak dapat terhubung ke mesin suara. Pastikan engine lokal berjalan atau periksa file .env.',
      };
    } finally {
      clearTimeout(timer);
    }
  }
}
