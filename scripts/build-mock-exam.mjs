import {mkdir,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const MOCK_CONTENT_VERSION='1.1.0';

const VALID_SUBSKILLS=new Set([
 'kanji-reading','orthography','context-vocab','paraphrase','word-usage',
 'grammar-mcq','star-order','cloze',
 'reading-short','reading-medium','reading-info',
 'listening-task','listening-point','listening-utterance','listening-response',
]);
const VALID_KINDS=new Set(['mcq','star-order','cloze','reading','listening']);
const VALID_MONDAI=new Set(['task','point','utterance','response']);
const VALID_ROLES=new Set(['narrator','male','female']);
const VALID_SECTIONS=new Set(['intro','dialogue','question','choice']);
const STRICT_FURIGANA=/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu;

function assertFuriganaSafe(text,where){
 if(typeof text!=='string')throw Error(`Teks Jepang tidak valid di ${where}`);
 const stripped=text.replace(STRICT_FURIGANA,'$1');
 if(stripped.includes('[')||stripped.includes(']')){
  throw Error(`Anotasi furigana tidak valid (kurung di luar kanji) pada ${where}: ${text}`);
 }
}

function pick(value,lang,where){
 if(typeof value==='string')return value;
 if(value&&typeof value==='object'&&typeof value[lang]==='string')return value[lang];
 throw Error(`Teks terjemahan (${lang}) tidak ditemukan pada ${where}`);
}

function collectSentenceIds(passage){
 const ids=new Set();
 for(const block of passage.blocks){
  if(block.type==='paragraph'||block.type==='bullet-list'||block.type==='notice-box'){
   for(const s of block.sentences||[])ids.add(s.id);
  }else if(block.type==='table'){
   for(const row of block.rows||[]){
    if(row.id)ids.add(row.id);
   }
  }
 }
 return ids;
}

function projectBlock(block,lang,where){
 if(block.type==='paragraph'||block.type==='bullet-list'||block.type==='notice-box'){
  return {
   type:block.type,
   ...(block.heading?{heading:block.heading}:{}),
   sentences:block.sentences.map(s=>{
    assertFuriganaSafe(s.ja,`${where}.${s.id}`);
    return {id:s.id,ja:s.ja,translation:pick(s.translation,lang,`${where}.${s.id}`)};
   }),
  };
 }
 if(block.type==='table'){
  return {
   type:'table',
   ...(block.caption?{caption:block.caption}:{}),
   headers:block.headers,
   rows:block.rows.map(r=>{
    for(const cell of r.cells)assertFuriganaSafe(cell,`${where}.${r.id}`);
    return {id:r.id,cells:r.cells,translation:pick(r.translation,lang,`${where}.${r.id}`)};
   }),
  };
 }
 throw Error(`Jenis blok bacaan tidak dikenal pada ${where}: ${block.type}`);
}

function projectExam(raw,level,lang){
 const courseId=level==='n4'?'jlpt-n4':'jlpt-n5';
 if(!/^N[1-5]-(MINI|FULL)-\d{2}$/.test(raw.id))throw Error(`ID simulasi tidak valid: ${raw.id}`);
 if(raw.format!=='mini'&&raw.format!=='full')throw Error(`Format simulasi tidak valid pada ${raw.id}`);
 if(!Array.isArray(raw.sections)||raw.sections.length!==3)throw Error(`${raw.id} harus memiliki tepat 3 seksi.`);

 const clozePassages=(raw.clozePassages||[]).map(p=>{
  for(const para of p.paragraphs)assertFuriganaSafe(para,`${raw.id}.cloze.${p.id}`);
  return {
   id:p.id,
   title:pick(p.title,lang,`${raw.id}.cloze.${p.id}.title`),
   ...(p.intro?{intro:pick(p.intro,lang,`${raw.id}.cloze.${p.id}.intro`)}:{}),
   paragraphs:p.paragraphs,
   fullTranslation:pick(p.fullTranslation,lang,`${raw.id}.cloze.${p.id}.fullTranslation`),
  };
 });
 const clozeById=new Map(clozePassages.map(p=>[p.id,p]));

 const readingPassages=(raw.readingPassages||[]).map(p=>{
  assertFuriganaSafe(p.title,`${raw.id}.reading.${p.id}.title`);
  return {
   id:p.id,
   kind:p.kind,
   title:p.title,
   documentLabel:pick(p.documentLabel,lang,`${raw.id}.reading.${p.id}.documentLabel`),
   ...(p.header?{header:p.header}:{}),
   blocks:p.blocks.map((b,i)=>projectBlock(b,lang,`${raw.id}.reading.${p.id}.blocks[${i}]`)),
   glossary:(p.glossary||[]).map((g,i)=>({
    term:g.term,
    reading:g.reading,
    meaning:pick(g.meaning,lang,`${raw.id}.reading.${p.id}.glossary[${i}]`),
   })),
   fullTranslation:pick(p.fullTranslation,lang,`${raw.id}.reading.${p.id}.fullTranslation`),
  };
 });
 const readingSentenceIds=new Map(readingPassages.map(p=>[p.id,collectSentenceIds(p)]));

 const seenQ=new Set();
 const sectionCounts=[0,0,0];

 const questions=raw.questions.map(q=>{
  if(seenQ.has(q.id))throw Error(`ID soal duplikat di ${raw.id}: ${q.id}`);
  seenQ.add(q.id);
  if(![0,1,2].includes(q.sectionIndex))throw Error(`sectionIndex tidak valid pada ${q.id}`);
  if(!VALID_KINDS.has(q.kind))throw Error(`kind tidak valid pada ${q.id}: ${q.kind}`);
  if(!VALID_SUBSKILLS.has(q.subSkill))throw Error(`subSkill tidak valid pada ${q.id}: ${q.subSkill}`);
  sectionCounts[q.sectionIndex]++;

  assertFuriganaSafe(q.prompt,`${q.id}.prompt`);
  if(q.noFurigana&&q.underlinedTarget&&(q.underlinedTarget.includes('[')||q.underlinedTarget.includes(']'))){
   throw Error(`Target kanji-reading ${q.id} tidak boleh memakai furigana.`);
  }
  if(!Array.isArray(q.options)||q.options.length<3||q.options.length>4){
   throw Error(`Jumlah opsi tidak valid pada ${q.id}`);
  }
  const optIds=new Set();
  const options=q.options.map(o=>{
   if(optIds.has(o.id))throw Error(`Opsi duplikat ${o.id} pada ${q.id}`);
   optIds.add(o.id);
   assertFuriganaSafe(o.text,`${q.id}.option.${o.id}`);
   return {id:o.id,text:o.text,...(o.visualId?{visualId:o.visualId}:{})};
  });
  if(!optIds.has(q.answerId))throw Error(`answerId ${q.answerId} tidak ada di opsi ${q.id}`);

  if(q.kind==='star-order'){
   if(!q.starOrder||!Array.isArray(q.correctOrder)||q.correctOrder.length!==4){
    throw Error(`star-order ${q.id} wajib memiliki starOrder & correctOrder 4 elemen.`);
   }
   assertFuriganaSafe(q.starOrder.before,`${q.id}.starOrder.before`);
   assertFuriganaSafe(q.starOrder.after,`${q.id}.starOrder.after`);
   if(q.correctOrder[q.starOrder.starSlot]!==q.answerId){
    throw Error(`star-order ${q.id}: correctOrder[starSlot] harus sama dengan answerId.`);
   }
  }

  if(q.kind==='cloze'){
   const cp=clozeById.get(q.clozePassageId);
   if(!cp)throw Error(`clozePassageId tidak ditemukan pada ${q.id}`);
   const marker=`【${q.blankNumber}】`;
   if(!cp.paragraphs.some(p=>p.includes(marker))){
    throw Error(`Marker ${marker} tidak ditemukan pada bacaan cloze ${cp.id} untuk ${q.id}`);
   }
  }

  if(q.kind==='reading'){
   const validSids=readingSentenceIds.get(q.readingPassageId);
   if(!validSids)throw Error(`readingPassageId tidak ditemukan pada ${q.id}`);
   for(const sid of q.evidenceSentenceIds||[]){
    if(!validSids.has(sid))throw Error(`evidenceSentenceId ${sid} tidak ada di bacaan ${q.readingPassageId}`);
   }
  }

  let listening;
  if(q.kind==='listening'){
   if(!q.listening||!VALID_MONDAI.has(q.listening.mondai))throw Error(`listening.mondai tidak valid pada ${q.id}`);
   if(!Array.isArray(q.listening.turns)||q.listening.turns.length<2)throw Error(`listening.turns minimal 2 pada ${q.id}`);
   const turnIds=new Set();
   const turns=q.listening.turns.map(t=>{
    if(turnIds.has(t.id))throw Error(`turnId duplikat ${t.id} pada ${q.id}`);
    turnIds.add(t.id);
    if(!VALID_ROLES.has(t.role))throw Error(`role tidak valid ${t.role} pada ${q.id}.${t.id}`);
    if(!VALID_SECTIONS.has(t.section))throw Error(`section tidak valid ${t.section} pada ${q.id}.${t.id}`);
    assertFuriganaSafe(t.text,`${q.id}.${t.id}.text`);
    return {
     id:t.id,
     role:t.role,
     section:t.section,
     ...(t.choiceOptionId?{choiceOptionId:t.choiceOptionId}:{}),
     text:t.text,
     translation:pick(t.translation,lang,`${q.id}.${t.id}.translation`),
     ...(t.pauseAfterMs!==undefined?{pauseAfterMs:t.pauseAfterMs}:{}),
    };
   });
   for(const tid of q.evidenceTurnIds||[]){
    if(!turnIds.has(tid))throw Error(`evidenceTurnId ${tid} tidak ada di ${q.id}`);
   }
   listening={
    mondai:q.listening.mondai,
    ...(q.listening.audioOnlyOptions?{audioOnlyOptions:true}:{}),
    ...(q.listening.situationCard?{
     situationCard:{
      place:q.listening.situationCard.place,
      speakerRole:q.listening.situationCard.speakerRole,
      listenerRole:q.listening.situationCard.listenerRole,
      description:q.listening.situationCard.description,
      descriptionTranslation:pick(q.listening.situationCard.descriptionTranslation,lang,`${q.id}.situationCard`),
      ...(q.listening.situationCard.illustration?{illustration:q.listening.situationCard.illustration}:{}),
     },
    }:{}),
    turns,
    glossary:(q.listening.glossary||[]).map((g,i)=>({
     term:g.term,
     reading:g.reading,
     meaning:pick(g.meaning,lang,`${q.id}.glossary[${i}]`),
    })),
   };
  }

  return {
   id:q.id,
   sectionIndex:q.sectionIndex,
   kind:q.kind,
   subSkill:q.subSkill,
   number:sectionCounts[q.sectionIndex],
   prompt:q.prompt,
   ...(q.mondaiLabel?{mondaiLabel:pick(q.mondaiLabel,lang,`${q.id}.mondaiLabel`)}:{}),
   ...(q.underlinedTarget?{underlinedTarget:q.underlinedTarget}:{}),
   ...(q.noFurigana?{noFurigana:true}:{}),
   options,
   answerId:q.answerId,
   ...(q.correctOrder?{correctOrder:q.correctOrder}:{}),
   explanation:pick(q.explanation,lang,`${q.id}.explanation`),
   ...(q.grammarObjectiveId?{grammarObjectiveId:q.grammarObjectiveId}:{}),
   ...(q.starOrder?{starOrder:q.starOrder}:{}),
   ...(q.clozePassageId?{clozePassageId:q.clozePassageId}:{}),
   ...(q.blankNumber!==undefined?{blankNumber:q.blankNumber}:{}),
   ...(q.readingPassageId?{readingPassageId:q.readingPassageId}:{}),
   ...(q.evidenceSentenceIds?{evidenceSentenceIds:q.evidenceSentenceIds}:{}),
   ...(q.evidenceTurnIds?{evidenceTurnIds:q.evidenceTurnIds}:{}),
   ...(listening?{listening}:{}),
  };
 });

 const sections=raw.sections.map((s,idx)=>({
  index:idx,
  code:s.code,
  titleJa:s.titleJa,
  title:pick(s.title,lang,`${raw.id}.sections[${idx}].title`),
  description:pick(s.description,lang,`${raw.id}.sections[${idx}].description`),
  durationSec:s.durationSec,
  questionCount:sectionCounts[idx],
 }));

 if(sections.some(s=>s.questionCount===0)){
  throw Error(`${raw.id} memiliki seksi kosong (${sectionCounts.join(',')}).`);
 }

 return {
  id:raw.id,
  courseId,
  format:raw.format,
  title:pick(raw.title,lang,`${raw.id}.title`),
  subtitle:pick(raw.subtitle,lang,`${raw.id}.subtitle`),
  summary:pick(raw.summary,lang,`${raw.id}.summary`),
  totalDurationSec:sections.reduce((acc,s)=>acc+s.durationSec,0),
  passThreshold:level==='n4'?90:80,
  langReadThreshold:38,
  listeningThreshold:19,
  sections,
  clozePassages,
  readingPassages,
  questions,
 };
}

export async function compileMockLevel(level){
 const dir=path.resolve('content','learn','mock',level);
 const files=(await readdir(dir)).filter(f=>f.endsWith('.mjs')).sort((a,b)=>{
  // Ensure mini comes before full cleanly.
  const rank=x=>x.startsWith('mini')?0:1;
  return rank(a)-rank(b)||a.localeCompare(b);
 });
 const rawExams=[];
 for(const file of files){
  const mod=await import(pathToFileURL(path.join(dir,file)).href);
  rawExams.push(mod.default);
 }
 const courseId=level==='n4'?'jlpt-n4':'jlpt-n5';
 const id={version:MOCK_CONTENT_VERSION,courseId,language:'id',exams:rawExams.map(e=>projectExam(e,level,'id'))};
 const en={version:MOCK_CONTENT_VERSION,courseId,language:'en',exams:rawExams.map(e=>projectExam(e,level,'en'))};
 return {id,en};
}

export async function buildMock(outputRoot='resources'){
 const dir=path.join(outputRoot,'learn');
 await mkdir(dir,{recursive:true});
 const stats=[];
 for(const level of ['n5','n4']){
  const {id,en}=await compileMockLevel(level);
  await writeFile(path.join(dir,`mock-${level}.json`),JSON.stringify(id));
  await writeFile(path.join(dir,`mock-${level}-en.json`),JSON.stringify(en));
  const qTotal=id.exams.reduce((s,e)=>s+e.questions.length,0);
  stats.push(`${level.toUpperCase()}: ${id.exams.length} exams (${qTotal} questions)`);
 }
 console.log(`Learn Mock Exam (Simulasi) -> ${dir}: ${stats.join(' | ')}`);
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const outArg=process.argv.find(a=>a.startsWith('--output='));
 await buildMock(outArg?outArg.slice(9):'resources');
}
