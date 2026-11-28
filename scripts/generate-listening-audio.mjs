import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {parse as parseEnv} from 'dotenv';
import {compileListeningLevel} from './build-listening.mjs';

const plainJapanese=text=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1').trim();

const DEFAULT_ELEVENLABS_VOICES={
 narrator:'EXAVITQu4vr4xnSDxMaL', // Sarah (premade, Free API compatible)
 female:'cgSgspJ2msm6clMCkdW9',   // Jessica (premade, Free API compatible)
 male:'iP95p4xoKVk53GoZ742B',     // Chris (premade, Free API compatible)
};

const DEFAULT_VOICEVOX_SPEAKERS={
 narrator:2,
 female:8,
 male:11,
};

async function loadLocalEnv(){
 try{
  const raw=await readFile(path.resolve('.env'),'utf8');
  return parseEnv(raw);
 }catch{
  return {};
 }
}

async function synthElevenLabs(text,role,env){
 const apiKey=env.ELEVENLABS_API_KEY||process.env.ELEVENLABS_API_KEY||'';
 if(!apiKey)throw Error('ELEVENLABS_API_KEY tidak ditemukan di .env atau environment.');
 const base=(env.ELEVENLABS_BASE_URL||process.env.ELEVENLABS_BASE_URL||'https://api.elevenlabs.io').replace(/\/+$/,'');
 const model=env.ELEVENLABS_MODEL||process.env.ELEVENLABS_MODEL||'eleven_flash_v2_5';
 const voice=role==='narrator'
  ?(env.ELEVENLABS_VOICE_NARRATOR||env.ELEVENLABS_VOICE_ID||DEFAULT_ELEVENLABS_VOICES.narrator)
  :role==='male'
   ?(env.ELEVENLABS_VOICE_MALE||DEFAULT_ELEVENLABS_VOICES.male)
   :(env.ELEVENLABS_VOICE_FEMALE||DEFAULT_ELEVENLABS_VOICES.female);
 const payload={text,model_id:model,voice_settings:{stability:0.52,similarity_boost:0.75,speed:0.95}};
 if(/flash|turbo/i.test(model))payload.language_code='ja';
 const res=await fetch(`${base}/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`,{
  method:'POST',
  headers:{'xi-api-key':apiKey,'Content-Type':'application/json',Accept:'audio/mpeg'},
  body:JSON.stringify(payload),
 });
 if(!res.ok)throw Error(`ElevenLabs HTTP ${res.status} untuk "${text.slice(0,24)}..."`);
 return {ext:'mp3',bytes:Buffer.from(await res.arrayBuffer())};
}

async function synthVoicevox(text,role,env){
 const base=(env.VOICEVOX_URL||process.env.VOICEVOX_URL||'http://127.0.0.1:50021').replace(/\/+$/,'');
 const fallbackSpeaker=Number(env.VOICEVOX_SPEAKER||3);
 const speaker=role==='narrator'
  ?Number(env.VOICEVOX_SPEAKER_NARRATOR||DEFAULT_VOICEVOX_SPEAKERS.narrator)
  :role==='male'
   ?Number(env.VOICEVOX_SPEAKER_MALE||DEFAULT_VOICEVOX_SPEAKERS.male)
   :Number(env.VOICEVOX_SPEAKER_FEMALE||DEFAULT_VOICEVOX_SPEAKERS.female);

 const run=async id=>{
  const qRes=await fetch(`${base}/audio_query?text=${encodeURIComponent(text)}&speaker=${id}`,{method:'POST'});
  if(!qRes.ok)return null;
  const query=await qRes.json();
  query.speedScale=0.96;
  const sRes=await fetch(`${base}/synthesis?speaker=${id}`,{
   method:'POST',
   headers:{'Content-Type':'application/json',Accept:'audio/wav'},
   body:JSON.stringify(query),
  });
  if(!sRes.ok)return null;
  return Buffer.from(await sRes.arrayBuffer());
 };
 let wav=await run(speaker);
 if(!wav&&speaker!==fallbackSpeaker)wav=await run(fallbackSpeaker);
 if(!wav)throw Error(`VOICEVOX tidak merespons di ${base}. Pastikan VOICEVOX lokal sedang berjalan.`);
 return {ext:'wav',bytes:wav};
}

const providerArg=process.argv.find(a=>a.startsWith('--provider='))?.slice(11)||'elevenlabs';
const levelArg=process.argv.find(a=>a.startsWith('--level='))?.slice(8);
const dryRun=process.argv.includes('--dry-run');
const levels=levelArg?levelArg.split(','):['n5','n4'];
const env=await loadLocalEnv();
const roots=['resources','.obo-preview'];
const manifestPath=path.resolve('resources/learn/listening/audio/manifest.json');
let manifest={};
try{manifest=JSON.parse(await readFile(manifestPath,'utf8'));}catch{}

let generated=0,skipped=0,totalChars=0;
for(const level of levels){
 const {id:resource}=await compileListeningLevel(level);
 for(const set of resource.sets){
  for(const q of set.questions){
   for(const turn of q.turns){
    const plain=plainJapanese(turn.text);
    totalChars+=plain.length;
    const turnKey=`${level}/${set.id}/${q.id}-${turn.id}`;
    const voiceTag=providerArg==='voicevox'
     ?(turn.role==='narrator'?Number(env.VOICEVOX_SPEAKER_NARRATOR||DEFAULT_VOICEVOX_SPEAKERS.narrator):turn.role==='male'?Number(env.VOICEVOX_SPEAKER_MALE||DEFAULT_VOICEVOX_SPEAKERS.male):Number(env.VOICEVOX_SPEAKER_FEMALE||DEFAULT_VOICEVOX_SPEAKERS.female))
     :`${env.ELEVENLABS_MODEL||process.env.ELEVENLABS_MODEL||'eleven_flash_v2_5'}:${turn.role==='narrator'?(env.ELEVENLABS_VOICE_NARRATOR||env.ELEVENLABS_VOICE_ID||DEFAULT_ELEVENLABS_VOICES.narrator):turn.role==='male'?(env.ELEVENLABS_VOICE_MALE||DEFAULT_ELEVENLABS_VOICES.male):(env.ELEVENLABS_VOICE_FEMALE||DEFAULT_ELEVENLABS_VOICES.female)}`;
    const hash=createHash('sha256').update(JSON.stringify([providerArg,turn.role,voiceTag,plain])).digest('hex');
    if(manifest[turnKey]===hash){skipped++;continue;}
    if(dryRun){generated++;continue;}
    const audio=providerArg==='voicevox'
     ?await synthVoicevox(plain,turn.role,env)
     :await synthElevenLabs(plain,turn.role,env);
    for(const root of roots){
     const dir=path.resolve(root,'learn','listening','audio',level,set.id);
     await mkdir(dir,{recursive:true});
     await writeFile(path.join(dir,`${q.id}-${turn.id}.${audio.ext}`),audio.bytes);
    }
    manifest[turnKey]=hash;
    generated++;
   }
  }
 }
}

if(!dryRun){
 await mkdir(path.dirname(manifestPath),{recursive:true});
 await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
console.log(`Listening audio (${providerArg}${dryRun?' dry-run':''}): ${generated} generated, ${skipped} cached, ${totalChars} total Japanese chars.`);
