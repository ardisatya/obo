import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type {AppLanguage} from '../src/shared';
import type {LearnCourseId} from '../src/learn-shared';
import type {ListeningAudioResult,ListeningSpeakerRole} from '../src/listening-shared';
import {VoiceService,type VoiceConfig} from './voice-service';

const plainJapanese=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1').trim();

export type ListeningAudioResolverDeps={
 resourcePath:string;
 fallbackResourcePaths?:string[];
 dataPath:string;
 voiceConfig:()=>Promise<VoiceConfig>;
 language:()=>AppLanguage;
 voiceService?:VoiceService;
 fetcher?:typeof fetch;
};

async function readIfExists(filename:string):Promise<Buffer|null>{
 try{return await fs.readFile(filename);}catch{return null;}
}

const DEFAULT_GRAMMAR_ELEVENLABS_VOICES:Record<ListeningSpeakerRole,string>={
 narrator:'T7yYq3WpB94yAuOXraRi', // Konoha - Professional JP Explainer
 male:'3JDquces8E8bkmvbh6Bc',     // Otani - Japanese Male
 female:'Raa94hHxcH2itBN60mKp',   // Mei - Friendly Japanese Female
};

export class ListeningAudioResolver{
 private readonly voice:VoiceService;
 constructor(private readonly deps:ListeningAudioResolverDeps){
  this.voice=deps.voiceService??new VoiceService();
 }

 private bundledCandidates(courseId:LearnCourseId,setId:string,turnId:string,namespace:'listening'|'mock'|'grammar'|'vocabulary'='listening'){
  const level=courseId==='jlpt-n3'?'n3':courseId==='jlpt-n4'?'n4':'n5';
  const roots=[this.deps.resourcePath,...(this.deps.fallbackResourcePaths??[])]
   .filter((root,index,arr)=>Boolean(root)&&arr.indexOf(root)===index);
  return roots.flatMap(root=>{
   const dir=path.join(root,'learn',namespace,'audio',level,setId);
   return [
    {file:path.join(dir,`${turnId}.mp3`),mimeType:'audio/mpeg'},
    {file:path.join(dir,`${turnId}.wav`),mimeType:'audio/wav'},
   ];
  });
 }

 private cachePath(hash:string,ext:'mp3'|'wav'){
  return path.join(this.deps.dataPath,'listening-cache',`${hash}.${ext}`);
 }

 async resolve(input:{
  courseId:LearnCourseId;
  setId:string;
  turnId:string;
  role:ListeningSpeakerRole;
  text:string;
  speed?:number;
  namespace?:'listening'|'mock'|'grammar'|'vocabulary';
 }):Promise<ListeningAudioResult>{
  const plainText=plainJapanese(input.text);
  const namespace=input.namespace??'listening';
  // 1. Pre-rendered bundled audio (100% offline, studio quality).
  for(const candidate of this.bundledCandidates(input.courseId,input.setId,input.turnId,namespace)){
   const bytes=await readIfExists(candidate.file);
   if(bytes&&bytes.length>0){
    return {available:true,mimeType:candidate.mimeType,dataBase64:bytes.toString('base64'),source:'bundled'};
   }
  }

  const rawConfig=await this.deps.voiceConfig();
  const useDirectElevenLabs=(namespace==='grammar'||namespace==='vocabulary')&&Boolean(rawConfig.elevenlabsApiKey?.trim());
  const config:VoiceConfig=useDirectElevenLabs?{
   ...rawConfig,
   ttsProvider:'elevenlabs',
   elevenlabsModel:rawConfig.elevenlabsModel||'eleven_v4',
   elevenlabsVoiceNarrator:rawConfig.elevenlabsVoiceNarrator||DEFAULT_GRAMMAR_ELEVENLABS_VOICES.narrator,
   elevenlabsVoiceMale:rawConfig.elevenlabsVoiceMale||DEFAULT_GRAMMAR_ELEVENLABS_VOICES.male,
   elevenlabsVoiceFemale:rawConfig.elevenlabsVoiceFemale||DEFAULT_GRAMMAR_ELEVENLABS_VOICES.female,
  }:rawConfig;
  const isElevenV4=config.ttsProvider==='elevenlabs'&&/^eleven_v4/i.test(config.elevenlabsModel||'');
  const speed=isElevenV4?1.0:Math.max(0.7,Math.min(1.3,input.speed??1.0));
  const language=this.deps.language();

  if(config.ttsProvider==='off'){
   const isDirectElevenLabsTrack=namespace==='grammar'||namespace==='vocabulary';
   return {
    available:false,
    reason:language==='en'
     ?(isDirectElevenLabsTrack?'Add ELEVENLABS_API_KEY in your .env file to play ElevenLabs audio.':'TTS is off; playing with built-in system Japanese voice.')
     :(isDirectElevenLabsTrack?'Tambahkan ELEVENLABS_API_KEY di file .env untuk memutar audio ElevenLabs.':'TTS nonaktif; memutar dengan suara Jepang bawaan Windows.'),
    plainText,
    role:input.role,
   };
  }

  // 2. Permanent disk cache keyed by cache format version + provider + role + voice settings + text + speed.
  const hash=createHash('sha256').update(JSON.stringify([
   'v4',
   config.ttsProvider,
   input.role,
   plainText,
   Number(speed.toFixed(2)),
   config.ttsProvider==='elevenlabs'?[config.elevenlabsModel,config.elevenlabsVoiceNarrator,config.elevenlabsVoiceMale,config.elevenlabsVoiceFemale]:
    config.ttsProvider==='voicevox'?[config.voicevoxSpeaker,config.voicevoxSpeakerNarrator,config.voicevoxSpeakerMale,config.voicevoxSpeakerFemale]:
     [config.ttsModel,config.ttsVoice],
  ])).digest('hex');

  const ext=config.ttsProvider==='voicevox'?'wav':'mp3';
  const mimeType=ext==='wav'?'audio/wav':'audio/mpeg';
  const cachedFile=this.cachePath(hash,ext);
  const cachedBytes=await readIfExists(cachedFile);
  if(cachedBytes&&cachedBytes.length>0){
   return {available:true,mimeType,dataBase64:cachedBytes.toString('base64'),source:'cache'};
  }

  // 3. Synthesize via configured TTS provider (ElevenLabs / VOICEVOX / OpenAI) and persist to disk cache.
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),30000);
  try{
   const result=await this.voice.synthesize(
    {text:plainText,speed,speakerRole:input.role,config,language},
    controller.signal,
    this.deps.fetcher,
   );
   const raw=Buffer.from(result.dataBase64,'base64');
   await fs.mkdir(path.dirname(cachedFile),{recursive:true});
   await fs.writeFile(cachedFile,raw).catch(()=>{});
   return {available:true,mimeType:result.mimeType,dataBase64:result.dataBase64,source:result.provider};
  }catch(error){
   return {
    available:false,
    reason:error instanceof Error?error.message:String(error),
    plainText,
    role:input.role,
   };
  }finally{
   clearTimeout(timer);
  }
 }
}
