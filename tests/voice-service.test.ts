import { expect, it } from 'vitest';
import { VoiceService, type VoiceConfig } from '../electron/voice-service';

const baseConfig = (overrides: Partial<VoiceConfig> = {}): VoiceConfig => ({
  ttsProvider: 'voicevox',
  sttProvider: 'openai',
  voiceSpeed: 1.0,
  voicevoxUrl: 'http://127.0.0.1:50021',
  voicevoxSpeaker: 3,
  ttsApiKey: 'tts-key',
  ttsBaseUrl: 'https://api.openai.com/v1',
  ttsModel: 'gpt-4o-mini-tts',
  ttsVoice: 'coral',
  sttApiKey: 'stt-key',
  sttBaseUrl: 'https://api.openai.com/v1',
  sttModel: 'gpt-4o-mini-transcribe',
  whisperUrl: 'http://127.0.0.1:8178',
  ...overrides,
});

it('synthesizes expressive Japanese via local VOICEVOX and caches repeated requests', async () => {
  const service = new VoiceService();
  let calls = 0;
  const fetcher: typeof fetch = async (url) => {
    calls++;
    const target = String(url);
    if (target.includes('/audio_query')) {
      return new Response(JSON.stringify({ speedScale: 1.0 }), { status: 200 });
    }
    if (target.includes('/synthesis')) {
      return new Response(new Uint8Array([82, 73, 70, 70]), { status: 200 });
    }
    throw new Error('Unexpected URL: ' + target);
  };

  const first = await service.synthesize(
    { text: 'いらっしゃいませ！', speed: 0.9, config: baseConfig(), language: 'id' },
    new AbortController().signal,
    fetcher
  );
  expect(first.provider).toBe('voicevox');
  expect(first.mimeType).toBe('audio/wav');
  expect(first.cached).toBe(false);
  expect(calls).toBe(2);

  const second = await service.synthesize(
    { text: 'いらっしゃいませ！', speed: 0.9, config: baseConfig(), language: 'id' },
    new AbortController().signal,
    fetcher
  );
  expect(second.cached).toBe(true);
  expect(calls).toBe(2);
});

it('synthesizes expressive Japanese via OpenAI-compatible TTS with persona style instructions', async () => {
  const service = new VoiceService();
  let body: any;
  const fetcher: typeof fetch = async (_url, init) => {
    body = JSON.parse(init!.body as string);
    return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
  };
  const res = await service.synthesize(
    { text: 'こんにちは！', style: 'Ramah seperti staf toko', config: baseConfig({ ttsProvider: 'openai' }), language: 'id' },
    new AbortController().signal,
    fetcher
  );
  expect(res.provider).toBe('openai');
  expect(res.mimeType).toBe('audio/mpeg');
  expect(body.instructions).toContain('Ramah seperti staf toko');
});

it('transcribes Japanese audio and rejects oversized buffers', async () => {
  const service = new VoiceService();
  const fetcher: typeof fetch = async () =>
    new Response(JSON.stringify({ text: '黒いかばんと青いかばん' }), { status: 200 });

  const out = await service.transcribe(
    { audio: new Uint8Array([1, 2, 3, 4]), mimeType: 'audio/webm', config: baseConfig(), language: 'id' },
    new AbortController().signal,
    fetcher
  );
  expect(out).toEqual({ text: '黒いかばんと青いかばん', provider: 'openai' });

  await expect(
    service.transcribe(
      { audio: new Uint8Array(10 * 1024 * 1024 + 1), mimeType: 'audio/webm', config: baseConfig(), language: 'id' },
      new AbortController().signal,
      fetcher
    )
  ).rejects.toThrow(/10 MB/);
});

it('tests VOICEVOX speakers connection cleanly', async () => {
  const service = new VoiceService();
  const fetcher: typeof fetch = async () =>
    new Response(JSON.stringify([{ name: 'ずんだもん', styles: [{ id: 3, name: 'ノーマル' }] }]), { status: 200 });

  const res = await service.testConnection('tts', baseConfig({ ttsProvider: 'voicevox' }), 'id', fetcher);
  expect(res.ok).toBe(true);
  expect(res.speakers).toEqual([{ id: 3, name: 'ずんだもん (ノーマル)' }]);
});
