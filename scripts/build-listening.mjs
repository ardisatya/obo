import {mkdir,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const LISTENING_CONTENT_VERSION='1.1.0';

const MONDAIS=new Set(['task','point','utterance','response']);
const DIFFICULTIES=new Set(['foundation','intermediate','advanced']);
const ROLES=new Set(['narrator','male','female']);
const SECTIONS=new Set(['intro','dialogue','question','choice']);

function assertText(value,label){
 if(typeof value!=='string'||!value.trim())throw Error(`${label} must be a non-empty string`);
}

function validateFurigana(text,label){
 assertText(text,label);
 let depth=0;
 for(let i=0;i<text.length;i++){
  if(text[i]==='[')depth++;
  else if(text[i]===']')depth--;
  if(depth<0||depth>1)throw Error(`${label} has unbalanced furigana brackets: ${text}`);
 }
 if(depth!==0)throw Error(`${label} has unclosed furigana bracket: ${text}`);
 if(/\[\s*\]/.test(text))throw Error(`${label} has empty furigana bracket: ${text}`);
 if(/(?:^|[^\p{Script=Han}々〆ヵヶ])\[[^\]]+\]/u.test(text))throw Error(`${label} has furigana bracket not immediately preceded by Kanji: ${text}`);
}

function pickBi(value,lang,label){
 if(!value||typeof value!=='object')throw Error(`${label} must be a bilingual {id,en} object`);
 assertText(value.id,`${label}.id`);
 assertText(value.en,`${label}.en`);
 return value[lang];
}

function validateAndProjectSet(raw,courseId,maxObjective,lang){
 const prefix=courseId==='jlpt-n4'?'N4-L':'N5-L';
 assertText(raw.id,'set.id');
 if(!raw.id.startsWith(prefix)||!/^N[45]-L\d{2}$/.test(raw.id))throw Error(`Invalid listening set id "${raw.id}" for ${courseId}`);
 if(!MONDAIS.has(raw.mondai))throw Error(`${raw.id} invalid mondai "${raw.mondai}"`);
 if(!raw.unitRange||!/^U\d{2}$/.test(raw.unitRange.from)||!/^U\d{2}$/.test(raw.unitRange.to))throw Error(`${raw.id} invalid unitRange`);
 const toUnit=Number(raw.unitRange.to.slice(1));
 const difficulty=raw.difficulty??(courseId==='jlpt-n5'?(toUnit<=10?'foundation':toUnit<=15?'intermediate':'advanced'):(toUnit<=15?'intermediate':'advanced'));
 if(!DIFFICULTIES.has(difficulty))throw Error(`${raw.id} invalid difficulty "${difficulty}"`);
 if(raw.audioSpeed!==undefined&&(typeof raw.audioSpeed!=='number'||raw.audioSpeed<0.75||raw.audioSpeed>1.2))throw Error(`${raw.id} invalid audioSpeed "${raw.audioSpeed}"`);
 if(!Number.isInteger(raw.estimatedMinutes)||raw.estimatedMinutes<1||raw.estimatedMinutes>20)throw Error(`${raw.id} invalid estimatedMinutes`);

 if(!Array.isArray(raw.glossary)||!raw.glossary.length)throw Error(`${raw.id} must include glossary entries`);
 const glossary=raw.glossary.map((entry,idx)=>{
  assertText(entry.term,`${raw.id} glossary[${idx}].term`);
  assertText(entry.reading,`${raw.id} glossary[${idx}].reading`);
  return {
   term:entry.term,
   reading:entry.reading,
   meaning:pickBi(entry.meaning,lang,`${raw.id} glossary[${idx}].meaning`),
  };
 });

 if(!Array.isArray(raw.grammarLinks)||!raw.grammarLinks.length)throw Error(`${raw.id} must include grammarLinks`);
 const grammarLinks=raw.grammarLinks.map((link,idx)=>{
  const match=/^G(\d{3})$/.exec(link.objectiveId||'');
  if(!match||Number(match[1])<1||Number(match[1])>maxObjective)throw Error(`${raw.id} grammarLinks[${idx}] invalid objectiveId "${link.objectiveId}"`);
  assertText(link.pattern,`${raw.id} grammarLinks[${idx}].pattern`);
  return {
   objectiveId:link.objectiveId,
   pattern:link.pattern,
   note:pickBi(link.note,lang,`${raw.id} grammarLinks[${idx}].note`),
  };
 });

 if(!Array.isArray(raw.questions)||raw.questions.length<2||raw.questions.length>6)throw Error(`${raw.id} must have 2-6 questions`);
 const qIds=new Set();
 const questions=raw.questions.map((q,idx)=>{
  const expectedQ=`${raw.id}-Q${idx+1}`;
  if(q.id!==expectedQ)throw Error(`${raw.id} question[${idx}] id "${q.id}" must be "${expectedQ}"`);
  if(qIds.has(q.id))throw Error(`${raw.id} duplicate question id "${q.id}"`);
  qIds.add(q.id);
  const mondai=q.mondai??raw.mondai;
  if(!MONDAIS.has(mondai))throw Error(`${q.id} invalid mondai "${mondai}"`);
  const audioOnlyOptions=mondai==='utterance'||mondai==='response';

  validateFurigana(q.prompt,`${q.id}.prompt`);
  const promptTranslation=courseId==='jlpt-n5'
   ?pickBi(q.promptTranslation,lang,`${q.id}.promptTranslation`)
   :(q.promptTranslation?pickBi(q.promptTranslation,lang,`${q.id}.promptTranslation`):undefined);

  let situation;
  if(mondai==='utterance'){
   if(!q.situation)throw Error(`${q.id} utterance question must include situation card`);
   validateFurigana(q.situation.place,`${q.id}.situation.place`);
   validateFurigana(q.situation.speakerRole,`${q.id}.situation.speakerRole`);
   validateFurigana(q.situation.listenerRole,`${q.id}.situation.listenerRole`);
   validateFurigana(q.situation.description,`${q.id}.situation.description`);
   const descTrans=courseId==='jlpt-n5'
    ?pickBi(q.situation.descriptionTranslation,lang,`${q.id}.situation.descriptionTranslation`)
    :(q.situation.descriptionTranslation?pickBi(q.situation.descriptionTranslation,lang,`${q.id}.situation.descriptionTranslation`):undefined);
   situation={
    place:q.situation.place,
    speakerRole:q.situation.speakerRole,
    listenerRole:q.situation.listenerRole,
    description:q.situation.description,
    ...(descTrans?{descriptionTranslation:descTrans}:{}),
    ...(q.situation.illustration?{illustration:q.situation.illustration}:{}),
   };
  }

  if(!Array.isArray(q.turns)||q.turns.length<2)throw Error(`${q.id} must have at least 2 turns`);
  const turnIds=new Set();
  const turns=q.turns.map((turn,tIdx)=>{
   assertText(turn.id,`${q.id}.turns[${tIdx}].id`);
   if(!/^[a-zA-Z0-9_-]+$/.test(turn.id))throw Error(`${q.id} invalid turn id "${turn.id}"`);
   if(turnIds.has(turn.id))throw Error(`${q.id} duplicate turn id "${turn.id}"`);
   turnIds.add(turn.id);
   if(!ROLES.has(turn.role))throw Error(`${q.id}.${turn.id} invalid role "${turn.role}"`);
   if(!SECTIONS.has(turn.section))throw Error(`${q.id}.${turn.id} invalid section "${turn.section}"`);
   validateFurigana(turn.text,`${q.id}.${turn.id}.text`);
   const translation=pickBi(turn.translation,lang,`${q.id}.${turn.id}.translation`);
   return {
    id:turn.id,
    role:turn.role,
    section:turn.section,
    ...(turn.choiceOptionId?{choiceOptionId:turn.choiceOptionId}:{}),
    text:turn.text,
    translation,
    ...(turn.pauseAfterMs!==undefined?{pauseAfterMs:turn.pauseAfterMs}:{}),
   };
  });

  const expectedOptCount=audioOnlyOptions?3:4;
  if(!Array.isArray(q.options)||q.options.length!==expectedOptCount)throw Error(`${q.id} must have exactly ${expectedOptCount} options`);
  const optionIds=new Set();
  const options=q.options.map((opt,oIdx)=>{
   assertText(opt.id,`${q.id}.options[${oIdx}].id`);
   if(optionIds.has(opt.id))throw Error(`${q.id} duplicate option id "${opt.id}"`);
   optionIds.add(opt.id);
   validateFurigana(opt.text,`${q.id}.options[${oIdx}].text`);
   if(audioOnlyOptions){
    if(!opt.audioTurnId||!turnIds.has(opt.audioTurnId))throw Error(`${q.id}.options[${oIdx}] must reference valid audioTurnId`);
   }
   return {
    id:opt.id,
    text:opt.text,
    ...(opt.audioTurnId?{audioTurnId:opt.audioTurnId}:{}),
    ...(opt.visualId?{visualId:opt.visualId}:{}),
   };
  });
  if(!optionIds.has(q.correctOptionId))throw Error(`${q.id} correctOptionId "${q.correctOptionId}" not in options`);

  if(!Array.isArray(q.evidenceTurnIds)||!q.evidenceTurnIds.length)throw Error(`${q.id} must have >=1 evidenceTurnIds`);
  for(const tid of q.evidenceTurnIds)if(!turnIds.has(tid))throw Error(`${q.id} evidenceTurnId "${tid}" not found in turns`);

  const explanation=pickBi(q.explanation,lang,`${q.id}.explanation`);
  validateFurigana(explanation,`${q.id}.explanation`);
  const optionFeedback={};
  for(const opt of options){
   if(!q.optionFeedback?.[opt.id])throw Error(`${q.id} missing optionFeedback for "${opt.id}"`);
   const fb=pickBi(q.optionFeedback[opt.id],lang,`${q.id}.optionFeedback.${opt.id}`);
   validateFurigana(fb,`${q.id}.optionFeedback.${opt.id}`);
   optionFeedback[opt.id]=fb;
  }

  return {
   id:q.id,
   mondai,
   prompt:q.prompt,
   ...(promptTranslation?{promptTranslation}:{}),
   ...(situation?{situation}:{}),
   turns,
   options,
   audioOnlyOptions,
   correctOptionId:q.correctOptionId,
   evidenceTurnIds:[...q.evidenceTurnIds],
   explanation,
   optionFeedback,
  };
 });

 return {
  id:raw.id,
  courseId,
  mondai:raw.mondai,
  difficulty,
  ...(raw.audioSpeed!==undefined?{audioSpeed:raw.audioSpeed}:{}),
  unitRange:{
   from:raw.unitRange.from,
   to:raw.unitRange.to,
   label:pickBi(raw.unitRange.label,lang,`${raw.id}.unitRange.label`),
  },
  title:pickBi(raw.title,lang,`${raw.id}.title`),
  subtitle:pickBi(raw.subtitle,lang,`${raw.id}.subtitle`),
  estimatedMinutes:raw.estimatedMinutes,
  glossary,
  grammarLinks,
  questions,
 };
}

async function loadLevelSets(level){
 const dir=path.resolve('content/learn/listening',level);
 const files=(await readdir(dir)).filter(f=>/^L\d{2}\.mjs$/.test(f)).sort();
 const sets=[];
 for(const file of files){
  const mod=await import(pathToFileURL(path.join(dir,file)).href);
  sets.push(mod.default);
 }
 return sets;
}

export async function compileListeningLevel(level){
 const courseId=level==='n4'?'jlpt-n4':'jlpt-n5';
 const maxObjective=level==='n4'?140:132;
 const rawSets=await loadLevelSets(level);
 const idSets=rawSets.map(raw=>validateAndProjectSet(raw,courseId,maxObjective,'id'));
 const enSets=rawSets.map(raw=>validateAndProjectSet(raw,courseId,maxObjective,'en'));
 return {
  id:{version:LISTENING_CONTENT_VERSION,courseId,language:'id',sets:idSets},
  en:{version:LISTENING_CONTENT_VERSION,courseId,language:'en',sets:enSets},
 };
}

export async function buildListening(outputRoot='resources'){
 const dir=path.join(outputRoot,'learn');
 await mkdir(dir,{recursive:true});
 const summary=[];
 for(const level of ['n5','n4']){
  const compiled=await compileListeningLevel(level);
  await writeFile(path.join(dir,`listening-${level}.json`),JSON.stringify(compiled.id));
  await writeFile(path.join(dir,`listening-${level}-en.json`),JSON.stringify(compiled.en));
  summary.push(`${level.toUpperCase()}: ${compiled.id.sets.length} sets (${compiled.id.sets.reduce((n,s)=>n+s.questions.length,0)} questions)`);
 }
 console.log(`Learn Listening (Choukai) -> ${dir}: ${summary.join(' | ')}`);
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const outputArg=process.argv.find(arg=>arg.startsWith('--output='))?.slice(9)||'resources';
 await buildListening(outputArg);
}
