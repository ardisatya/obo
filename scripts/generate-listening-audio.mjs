import {createHash} from 'node:crypto';
import {access,mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {parse as parseEnv} from 'dotenv';
import {compileListeningLevel} from './build-listening.mjs';

const plainJapanese=text=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1').trim();

const DEFAULT_ELEVENLABS_VOICES={
 narrator:{id:'T7yYq3WpB94yAuOXraRi',label:'Konoha - Professional JP Explainer'},
 male:{id:'3JDquces8E8bkmvbh6Bc',label:'Otani - Japanese Male'},
 female:{id:'Raa94hHxcH2itBN60mKp',label:'Mei - Friendly Japanese Female'},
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

async function fileExists(filePath){
 try{
  await access(filePath);
  return true;
 }catch{
  return false;
 }
}

function resolveElevenLabsVoice(role,env){
 if(role==='narrator'){
  const id=env.ELEVENLABS_VOICE_NARRATOR||env.ELEVENLABS_VOICE_ID||DEFAULT_ELEVENLABS_VOICES.narrator.id;
  return {id,label:id===DEFAULT_ELEVENLABS_VOICES.narrator.id?DEFAULT_ELEVENLABS_VOICES.narrator.label:id};
 }
 if(role==='male'){
  const id=env.ELEVENLABS_VOICE_MALE||DEFAULT_ELEVENLABS_VOICES.male.id;
  return {id,label:id===DEFAULT_ELEVENLABS_VOICES.male.id?DEFAULT_ELEVENLABS_VOICES.male.label:id};
 }
 const id=env.ELEVENLABS_VOICE_FEMALE||DEFAULT_ELEVENLABS_VOICES.female.id;
 return {id,label:id===DEFAULT_ELEVENLABS_VOICES.female.id?DEFAULT_ELEVENLABS_VOICES.female.label:id};
}

async function synthElevenLabs(text,role,speed,env){
 const apiKey=env.ELEVENLABS_API_KEY||process.env.ELEVENLABS_API_KEY||'';
 if(!apiKey)throw Error('ELEVENLABS_API_KEY tidak ditemukan di .env atau environment.');
 const base=(env.ELEVENLABS_BASE_URL||process.env.ELEVENLABS_BASE_URL||'https://api.elevenlabs.io').replace(/\/+$/,'');
 const model=env.ELEVENLABS_MODEL||process.env.ELEVENLABS_MODEL||'eleven_v3';
 const voice=resolveElevenLabsVoice(role,env);
 const payload={
  text,
  model_id:model,
  voice_settings:{stability:0.5,similarity_boost:0.75,speed},
 };
 if(/flash|turbo/i.test(model))payload.language_code='ja';
 for(let attempt=1;attempt<=3;attempt++){
  const res=await fetch(`${base}/v1/text-to-speech/${encodeURIComponent(voice.id)}?output_format=mp3_44100_128`,{
   method:'POST',
   headers:{'xi-api-key':apiKey,'Content-Type':'application/json',Accept:'audio/mpeg'},
   body:JSON.stringify(payload),
  });
  if(res.ok){
   const cost=Number(res.headers.get('character-cost')||0);
   return {ext:'mp3',bytes:Buffer.from(await res.arrayBuffer()),model,voiceLabel:voice.label,cost};
  }
  if((res.status===429||res.status>=500)&&attempt<3){
   await new Promise(r=>setTimeout(r,1500*attempt));
   continue;
  }
  const detail=await res.text().catch(()=>'');
  throw Error(`ElevenLabs HTTP ${res.status} untuk "${text.slice(0,24)}...": ${detail.slice(0,180)}`);
 }
 throw Error(`ElevenLabs gagal setelah 3 percobaan untuk "${text.slice(0,24)}..."`);
}

async function synthVoicevox(text,role,speed,env){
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
  query.speedScale=speed;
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
 return {ext:'wav',bytes:wav,model:'voicevox',voiceLabel:`speaker:${speaker}`,cost:0};
}

const providerArg=process.argv.find(a=>a.startsWith('--provider='))?.slice(11)||'elevenlabs';
const levelArg=process.argv.find(a=>a.startsWith('--level='))?.slice(8);
const setArg=process.argv.find(a=>a.startsWith('--set='))?.slice(6);
const dryRun=process.argv.includes('--dry-run');
const force=process.argv.includes('--force');
const levels=levelArg?levelArg.split(','):['n5','n4'];
const onlySets=setArg?new Set(setArg.split(',')):null;
const env=await loadLocalEnv();
const roots=['resources','.obo-preview'];
const manifestPath=path.resolve('resources/learn/listening/audio/manifest.json');
let manifest={};
try{manifest=JSON.parse(await readFile(manifestPath,'utf8'));}catch{}

let generated=0,skipped=0,totalChars=0,genChars=0,reportedCost=0;
for(const level of levels){
 const {id:resource}=await compileListeningLevel(level);
 for(const set of resource.sets){
  if(onlySets&&!onlySets.has(set.id))continue;
  const setSpeed=typeof set.audioSpeed==='number'?set.audioSpeed:(level==='n4'?1.0:0.96);
  for(const q of set.questions){
   for(const turn of q.turns){
    const plain=plainJapanese(turn.text);
    totalChars+=plain.length;
    const turnKey=`${level}/${set.id}/${q.id}-${turn.id}`;
    const ext=providerArg==='voicevox'?'wav':'mp3';
    const primaryFile=path.resolve('resources','learn','listening','audio',level,set.id,`${q.id}-${turn.id}.${ext}`);
    const voice=resolveElevenLabsVoice(turn.role,env);
    const model=env.ELEVENLABS_MODEL||process.env.ELEVENLABS_MODEL||'eleven_v3';
    const voiceTag=providerArg==='voicevox'
     ?(turn.role==='narrator'?Number(env.VOICEVOX_SPEAKER_NARRATOR||DEFAULT_VOICEVOX_SPEAKERS.narrator):turn.role==='male'?Number(env.VOICEVOX_SPEAKER_MALE||DEFAULT_VOICEVOX_SPEAKERS.male):Number(env.VOICEVOX_SPEAKER_FEMALE||DEFAULT_VOICEVOX_SPEAKERS.female))
     :`${model}:${voice.id}:${setSpeed}`;
    const hash=createHash('sha256').update(JSON.stringify([providerArg,turn.role,voiceTag,plain])).digest('hex');

    const existing=manifest[turnKey];
    const hasFile=await fileExists(primaryFile);
    const isPreservedWeb=!force&&hasFile&&existing&&typeof existing==='object'&&existing.source==='elevenlabs-web';
    const isSameApi=!force&&hasFile&&(existing===hash||(existing&&typeof existing==='object'&&existing.sha256===hash));
    if(isPreservedWeb||isSameApi){
     skipped++;
     continue;
    }

    genChars+=plain.length;
    if(dryRun){
     generated++;
     continue;
    }
    const audio=providerArg==='voicevox'
     ?await synthVoicevox(plain,turn.role,setSpeed,env)
     :await synthElevenLabs(plain,turn.role,setSpeed,env);
    for(const root of roots){
     const dir=path.resolve(root,'learn','listening','audio',level,set.id);
     await mkdir(dir,{recursive:true});
     await writeFile(path.join(dir,`${q.id}-${turn.id}.${audio.ext}`),audio.bytes);
    }
    manifest[turnKey]={
     source:providerArg==='voicevox'?'voicevox':'elevenlabs-api',
     model:audio.model,
     voice:`${audio.model}:${audio.voiceLabel}`,
     speed:setSpeed,
     sha256:hash,
    };
    reportedCost+=audio.cost;
    generated++;
    if(generated%10===0){
     await mkdir(path.dirname(manifestPath),{recursive:true});
     await writeFile(manifestPath,JSON.stringify(manifest,null,2));
     console.log(`Progress: ${generated} generated (${genChars} chars, reportedCost=${reportedCost})...`);
    }
   }
  }
 }
}

if(!dryRun){
 await mkdir(path.dirname(manifestPath),{recursive:true});
 await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}

console.log(`Listening audio (${providerArg}${dryRun?' dry-run':''}): ${generated} generated (${genChars} chars${reportedCost?`, cost=${reportedCost}`:''}), ${skipped} skipped, ${totalChars} total chars.`);
