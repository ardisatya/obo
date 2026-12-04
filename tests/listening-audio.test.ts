import {afterEach,describe,expect,it,vi} from 'vitest';
import {mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {ListeningAudioResolver} from '../electron/listening-audio';
import type {VoiceConfig} from '../electron/voice-service';

const temps:string[]=[];
afterEach(async()=>{
 for(const dir of temps.splice(0))await rm(dir,{recursive:true,force:true});
});

function baseConfig(overrides:Partial<VoiceConfig>={}):VoiceConfig{
 return {
  ttsProvider:'off',
  sttProvider:'off',
  voiceSpeed:1,
  voicevoxUrl:'http://127.0.0.1:50021',
  voicevoxSpeaker:3,
  elevenlabsApiKey:'test-el-key',
  elevenlabsModel:'eleven_flash_v2_5',
  ttsApiKey:'',
  ttsBaseUrl:'https://api.openai.com/v1',
  ttsModel:'gpt-4o-mini-tts',
  ttsVoice:'coral',
  sttApiKey:'',
  sttBaseUrl:'https://api.openai.com/v1',
  sttModel:'gpt-4o-mini-transcribe',
  whisperUrl:'http://127.0.0.1:8178',
  ...overrides,
 };
}

describe('ListeningAudioResolver (bundled -> disk cache -> ElevenLabs/VOICEVOX -> fallback)',()=>{
 it('prefers bundled offline MP3 before touching any TTS provider',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'obo-listening-audio-'));
  temps.push(root);
  const bundledDir=path.join(root,'resources','learn','listening','audio','n5','N5-L01');
  await mkdir(bundledDir,{recursive:true});
  await writeFile(path.join(bundledDir,'N5-L01-Q1-t1.mp3'),Buffer.from('FAKE_MP3'));
  const fetcher=vi.fn();

  const resolver=new ListeningAudioResolver({
   resourcePath:path.join(root,'resources'),
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'elevenlabs'}),
   language:()=>'id',
   fetcher:fetcher as unknown as typeof fetch,
  });

  const res=await resolver.resolve({courseId:'jlpt-n5',setId:'N5-L01',turnId:'N5-L01-Q1-t1',role:'narrator',text:'図書館[としょかん]です。'});
  expect(res.available).toBe(true);
  if(res.available)expect(res.source).toBe('bundled');
  expect(fetcher).not.toHaveBeenCalled();
 });

 it('synthesizes via ElevenLabs with distinct role voices and persists permanent disk cache',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'obo-listening-audio-'));
  temps.push(root);
  const fetcher=vi.fn<typeof fetch>(async()=>new Response(Buffer.from('EL_MP3_BYTES'),{status:200,headers:{'Content-Type':'audio/mpeg'}}));

  const resolver=new ListeningAudioResolver({
   resourcePath:path.join(root,'resources'),
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'elevenlabs'}),
   language:()=>'id',
   fetcher:fetcher as unknown as typeof fetch,
  });

  const first=await resolver.resolve({courseId:'jlpt-n4',setId:'N4-L01',turnId:'N4-L01-Q1-t2',role:'male',text:'資料[しりょう]をコピーしましょうか。'});
  expect(first.available).toBe(true);
  if(first.available)expect(first.source).toBe('elevenlabs');
  expect(fetcher).toHaveBeenCalledTimes(1);
  // Stripped furigana and Japanese language_code should be sent to ElevenLabs flash TTS.
  const sentBody=JSON.parse(String((fetcher.mock.calls[0][1] as RequestInit).body));
  expect(sentBody.text).toBe('資料をコピーしましょうか。');
  expect(sentBody.language_code).toBe('ja');

  // Second call hits permanent disk cache without hitting network.
  const second=await resolver.resolve({courseId:'jlpt-n4',setId:'N4-L01',turnId:'N4-L01-Q1-t2',role:'male',text:'資料[しりょう]をコピーしましょうか。'});
  expect(second.available).toBe(true);
  if(second.available)expect(second.source).toBe('cache');
  expect(fetcher).toHaveBeenCalledTimes(1);
 });

 it('returns a clean fallback payload with plain Japanese text when TTS is off',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'obo-listening-audio-'));
  temps.push(root);
  const resolver=new ListeningAudioResolver({
   resourcePath:path.join(root,'resources'),
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'off'}),
   language:()=>'id',
  });

  const res=await resolver.resolve({courseId:'jlpt-n5',setId:'N5-L04',turnId:'N5-L04-Q1-t1',role:'male',text:'重[おも]そうな荷物[にもつ]ですね。'});
  expect(res.available).toBe(false);
  if(!res.available){
   expect(res.plainText).toBe('重そうな荷物ですね。');
   expect(res.role).toBe('male');
  }
 });

 it('resolves grammar namespace audio via ElevenLabs automatically when ELEVENLABS_API_KEY is present even if ttsProvider is off, and caches on disk',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-audio-'));
  temps.push(root);
  const fetcher=vi.fn<typeof fetch>(async()=>new Response(Buffer.from('GRAMMAR_MP3'),{status:200,headers:{'Content-Type':'audio/mpeg'}}));

  const resolver=new ListeningAudioResolver({
   resourcePath:path.join(root,'resources'),
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'off',elevenlabsApiKey:'el-key-grammar',elevenlabsModel:undefined}),
   language:()=>'id',
   fetcher:fetcher as unknown as typeof fetch,
  });

  const first=await resolver.resolve({courseId:'jlpt-n4',setId:'G001',turnId:'sentence',role:'narrator',text:'日本語[にほんご]が話[はな]せるようになりました。',namespace:'grammar'});
  expect(first.available).toBe(true);
  if(first.available)expect(first.source).toBe('elevenlabs');
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(String(fetcher.mock.calls[0][0])).toContain('/T7yYq3WpB94yAuOXraRi?');
  const grammarBody=JSON.parse(String((fetcher.mock.calls[0][1] as RequestInit).body));
  expect(grammarBody.model_id).toBe('eleven_v4');
  expect(grammarBody.language_code).toBeUndefined();
  expect(grammarBody.voice_settings.speed).toBeUndefined();

  const vocab=await resolver.resolve({courseId:'jlpt-n5',setId:'V001',turnId:'ex-0',role:'female',text:'毎日[まいにち]勉強[べんきょう]します。',namespace:'vocabulary'});
  expect(vocab.available).toBe(true);
  expect(String(fetcher.mock.calls[1][0])).toContain('/Raa94hHxcH2itBN60mKp?');
  const vocabBody=JSON.parse(String((fetcher.mock.calls[1][1] as RequestInit).body));
  expect(vocabBody.model_id).toBe('eleven_v4');

  const second=await resolver.resolve({courseId:'jlpt-n4',setId:'G001',turnId:'sentence',role:'narrator',text:'日本語[にほんご]が話[はな]せるようになりました。',namespace:'grammar'});
  expect(second.available).toBe(true);
  if(second.available)expect(second.source).toBe('cache');
  expect(fetcher).toHaveBeenCalledTimes(2);

  const noKeyResolver=new ListeningAudioResolver({
   resourcePath:path.join(root,'resources'),
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'off',elevenlabsApiKey:''}),
   language:()=>'id',
   fetcher:fetcher as unknown as typeof fetch,
  });
  const missing=await noKeyResolver.resolve({courseId:'jlpt-n4',setId:'G001',turnId:'reading',role:'narrator',text:'毎日[まいにち]練習[れんしゅう]しています。',namespace:'grammar'});
  expect(missing.available).toBe(false);
  if(!missing.available)expect(missing.reason).toMatch(/ELEVENLABS_API_KEY/);
 });

 it('resolves bundled offline grammar & vocabulary MP3s from fallbackResourcePaths in preview mode with zero network calls',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'obo-preview-audio-fallback-'));
  temps.push(root);
  const previewDir=path.join(root,'.obo-preview');
  const resourcesDir=path.join(root,'resources');
  await mkdir(path.join(resourcesDir,'learn','grammar','audio','n5','G001'),{recursive:true});
  await mkdir(path.join(resourcesDir,'learn','vocabulary','audio','n5','V001'),{recursive:true});
  await writeFile(path.join(resourcesDir,'learn','grammar','audio','n5','G001','sentence.mp3'),Buffer.from('ID3_GRAMMAR_OFFLINE'));
  await writeFile(path.join(resourcesDir,'learn','vocabulary','audio','n5','V001','term.mp3'),Buffer.from('ID3_VOCAB_OFFLINE'));

  const fetcher=vi.fn();
  const resolver=new ListeningAudioResolver({
   resourcePath:previewDir,
   fallbackResourcePaths:[resourcesDir],
   dataPath:path.join(root,'data'),
   voiceConfig:async()=>baseConfig({ttsProvider:'off',elevenlabsApiKey:''}),
   language:()=>'id',
   fetcher:fetcher as unknown as typeof fetch,
  });

  const grammarRes=await resolver.resolve({courseId:'jlpt-n5',setId:'G001',turnId:'sentence',role:'narrator',text:'わたしは学生[がくせい]です。',namespace:'grammar'});
  expect(grammarRes.available).toBe(true);
  if(grammarRes.available)expect(grammarRes.source).toBe('bundled');

  const vocabRes=await resolver.resolve({courseId:'jlpt-n5',setId:'V001',turnId:'term',role:'narrator',text:'がくせい',namespace:'vocabulary'});
  expect(vocabRes.available).toBe(true);
  if(vocabRes.available)expect(vocabRes.source).toBe('bundled');
  expect(fetcher).not.toHaveBeenCalled();
 });
});
