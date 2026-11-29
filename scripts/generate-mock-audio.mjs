import {createHash} from 'node:crypto';
import {access,mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {parse as parseEnv} from 'dotenv';
import {compileMockLevel} from './build-mock-exam.mjs';

const plainJapanese=text=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1').trim();

const DEFAULT_ELEVENLABS_VOICES={
 narrator:{id:'T7yYq3WpB94yAuOXraRi',label:'Konoha - Professional JP Explainer'},
 male:{id:'3JDquces8E8bkmvbh6Bc',label:'Otani - Japanese Male'},
 female:{id:'Raa94hHxcH2itBN60mKp',label:'Mei - Friendly Japanese Female'},
};

async function loadLocalEnv(){
 try{
  return parseEnv(await readFile(path.resolve('.env'),'utf8'));
 }catch{
  return {};
 }
}

async function fileExists(p){
 try{await access(p);return true;}catch{return false;}
}

function resolveVoice(role,env){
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
 const voice=resolveVoice(role,env);
 const payload={text,model_id:model,voice_settings:{stability:0.5,similarity_boost:0.75,speed}};
 if(/flash|turbo/i.test(model))payload.language_code='ja';
 for(let attempt=1;attempt<=3;attempt++){
  const res=await fetch(`${base}/v1/text-to-speech/${encodeURIComponent(voice.id)}?output_format=mp3_44100_128`,{
   method:'POST',
   headers:{'xi-api-key':apiKey,'Content-Type':'application/json',Accept:'audio/mpeg'},
   body:JSON.stringify(payload),
  });
  if(res.ok){
   const cost=Number(res.headers.get('character-cost')||0);
   return {bytes:Buffer.from(await res.arrayBuffer()),model,voiceLabel:voice.label,cost};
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

const levelArg=process.argv.find(a=>a.startsWith('--level='))?.slice(8);
const examArg=process.argv.find(a=>a.startsWith('--exam='))?.slice(7);
const dryRun=process.argv.includes('--dry-run');
const force=process.argv.includes('--force');
const levels=levelArg?levelArg.split(','):['n5','n4'];
const onlyExams=examArg?new Set(examArg.split(',')):null;
const env=await loadLocalEnv();
const roots=['resources','.obo-preview'];
const manifestPath=path.resolve('resources/learn/mock/audio/manifest.json');

let manifest={version:'1.1.0',provider:'elevenlabs',model:'eleven_v3',voices:{},totalFiles:0,totalBytes:0,entries:[]};
try{
 const parsed=JSON.parse(await readFile(manifestPath,'utf8'));
 if(Array.isArray(parsed.entries))manifest=parsed;
}catch{}

const entryByFile=new Map(manifest.entries.map(e=>[e.file,e]));

async function saveManifest(){
 const entries=[...entryByFile.values()].sort((a,b)=>a.file.localeCompare(b.file));
 const totalBytes=entries.reduce((s,e)=>s+(e.bytes||0),0);
 const out={
  ...manifest,
  version:'1.1.0',
  totalFiles:entries.length,
  totalBytes,
  entries,
 };
 await mkdir(path.dirname(manifestPath),{recursive:true});
 await writeFile(manifestPath,JSON.stringify(out,null,2));
}

let generated=0,skipped=0,totalChars=0,genChars=0,reportedCost=0;
for(const level of levels){
 const {id:resource}=await compileMockLevel(level);
 for(const exam of resource.exams){
  if(onlyExams&&!onlyExams.has(exam.id))continue;
  const speed=level==='n4'?1.02:0.97;
  for(const q of exam.questions){
   if(q.kind!=='listening'||!q.listening)continue;
   for(const turn of q.listening.turns){
    const plain=plainJapanese(turn.text);
    totalChars+=plain.length;
    const relFile=`${level}/${exam.id}/${q.id}-${turn.id}.mp3`;
    const primaryFile=path.resolve('resources','learn','mock','audio',level,exam.id,`${q.id}-${turn.id}.mp3`);
    const existing=entryByFile.get(relFile);
    const hasFile=await fileExists(primaryFile);
    if(!force&&hasFile&&existing){
     skipped++;
     continue;
    }
    genChars+=plain.length;
    if(dryRun){
     generated++;
     continue;
    }
    const audio=await synthElevenLabs(plain,turn.role,speed,env);
    for(const root of roots){
     const dir=path.resolve(root,'learn','mock','audio',level,exam.id);
     await mkdir(dir,{recursive:true});
     await writeFile(path.join(dir,`${q.id}-${turn.id}.mp3`),audio.bytes);
    }
    const sha256=createHash('sha256').update(audio.bytes).digest('hex');
    entryByFile.set(relFile,{
     file:relFile,
     level,
     examId:exam.id,
     questionId:q.id,
     turnId:turn.id,
     role:turn.role,
     model:audio.model,
     voice:audio.voiceLabel,
     speed,
     bytes:audio.bytes.length,
     sha256,
    });
    reportedCost+=audio.cost;
    generated++;
    if(generated%15===0){
     await saveManifest();
     console.log(`Progress: ${generated} generated (${genChars} chars, cost=${reportedCost})...`);
    }
   }
  }
 }
}

if(!dryRun&&generated>0)await saveManifest();
console.log(`Mock audio (elevenlabs${dryRun?' dry-run':''}): ${generated} generated (${genChars} chars${reportedCost?`, cost=${reportedCost}`:''}), ${skipped} skipped, ${totalChars} total chars.`);
