import {mkdir,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const READING_CONTENT_VERSION='1.2.0';

const GENRES=new Set(['short','medium','info']);
const FORMATS=new Set(['memo','email','notice','essay','story','flyer','schedule','article','column','letter','chat','guide']);
const SKILLS=new Set(['detail','reference','inference','match','info-search']);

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

function collectSpanIds(blocks,passageId){
 const ids=new Set();
 const visitSpans=(spans,context)=>{
  if(!Array.isArray(spans)||!spans.length)throw Error(`${passageId} ${context} must have at least one span`);
  for(const span of spans){
   validateFurigana(span.text,`${passageId} ${context}`);
   if(span.id!==undefined){
    assertText(span.id,`${passageId} ${context}.span.id`);
    if(ids.has(span.id))throw Error(`${passageId} duplicate span id "${span.id}"`);
    ids.add(span.id);
   }
  }
 };
 if(!Array.isArray(blocks)||!blocks.length)throw Error(`${passageId} must have at least one block`);
 const blockIds=new Set();
 for(const block of blocks){
  assertText(block.id,`${passageId} block.id`);
  if(blockIds.has(block.id))throw Error(`${passageId} duplicate block id "${block.id}"`);
  blockIds.add(block.id);
  if(block.type==='paragraph'){
   visitSpans(block.spans,`paragraph:${block.id}`);
   pickBi(block.translation,'id',`${passageId} paragraph:${block.id}.translation`);
  }else if(block.type==='table'){
   if(block.caption)validateFurigana(block.caption,`${passageId} table:${block.id}.caption`);
   if(!Array.isArray(block.headers)||block.headers.length<2)throw Error(`${passageId} table:${block.id} needs >=2 headers`);
   block.headers.forEach((header,idx)=>validateFurigana(header,`${passageId} table:${block.id}.header[${idx}]`));
   if(!Array.isArray(block.rows)||!block.rows.length)throw Error(`${passageId} table:${block.id} needs rows`);
   for(const row of block.rows){
    assertText(row.id,`${passageId} table:${block.id}.row.id`);
    if(!Array.isArray(row.cells)||row.cells.length!==block.headers.length)throw Error(`${passageId} table:${block.id}.row:${row.id} cell count mismatch`);
    row.cells.forEach((cell,idx)=>visitSpans(cell,`table:${block.id}.row:${row.id}.cell[${idx}]`));
    if(row.translation)pickBi(row.translation,'id',`${passageId} table:${block.id}.row:${row.id}.translation`);
   }
  }else if(block.type==='notes'){
   if(block.title)validateFurigana(block.title,`${passageId} notes:${block.id}.title`);
   if(!Array.isArray(block.items)||!block.items.length)throw Error(`${passageId} notes:${block.id} needs items`);
   for(const item of block.items){
    assertText(item.id,`${passageId} notes:${block.id}.item.id`);
    visitSpans(item.spans,`notes:${block.id}.item:${item.id}`);
    pickBi(item.translation,'id',`${passageId} notes:${block.id}.item:${item.id}.translation`);
   }
  }else{
   throw Error(`${passageId} unknown block type "${block.type}"`);
  }
 }
 return ids;
}

function projectBlock(block,lang,passageId){
 if(block.type==='paragraph'){
  return {
   type:'paragraph',
   id:block.id,
   spans:block.spans.map(s=>s.id?{id:s.id,text:s.text}:{text:s.text}),
   translation:pickBi(block.translation,lang,`${passageId} paragraph:${block.id}.translation`),
  };
 }
 if(block.type==='table'){
  return {
   type:'table',
   id:block.id,
   ...(block.caption?{caption:block.caption}:{}),
   headers:[...block.headers],
   rows:block.rows.map(row=>({
    id:row.id,
    cells:row.cells.map(cell=>cell.map(s=>s.id?{id:s.id,text:s.text}:{text:s.text})),
    ...(row.translation?{translation:pickBi(row.translation,lang,`${passageId} table:${block.id}.row:${row.id}.translation`)}:{}),
   })),
  };
 }
 return {
  type:'notes',
  id:block.id,
  ...(block.title?{title:block.title}:{}),
  items:block.items.map(item=>({
   id:item.id,
   spans:item.spans.map(s=>s.id?{id:s.id,text:s.text}:{text:s.text}),
   translation:pickBi(item.translation,lang,`${passageId} notes:${block.id}.item:${item.id}.translation`),
  })),
 };
}

function projectHeader(header){
 if(!header)return undefined;
 return {
  ...(header.badge?{badge:header.badge}:{}),
  ...(header.title?{title:header.title}:{}),
  ...(header.from?{from:header.from}:{}),
  ...(header.to?{to:header.to}:{}),
  ...(header.date?{date:header.date}:{}),
  ...(header.subject?{subject:header.subject}:{}),
 };
}

function validateAndProjectPassage(raw,courseId,maxObjective,lang){
 const expectedPrefix=courseId==='jlpt-n4'?'N4-R':'N5-R';
 assertText(raw.id,'passage.id');
 if(!raw.id.startsWith(expectedPrefix)||!/^N[45]-R\d{2}$/.test(raw.id))throw Error(`Invalid passage id "${raw.id}" for ${courseId}`);
 if(!GENRES.has(raw.genre))throw Error(`${raw.id} invalid genre "${raw.genre}"`);
 if(!FORMATS.has(raw.format))throw Error(`${raw.id} invalid format "${raw.format}"`);
 if(!raw.unitRange||!/^U\d{2}$/.test(raw.unitRange.from)||!/^U\d{2}$/.test(raw.unitRange.to))throw Error(`${raw.id} invalid unitRange`);
 if(!Number.isInteger(raw.estimatedMinutes)||raw.estimatedMinutes<1||raw.estimatedMinutes>20)throw Error(`${raw.id} invalid estimatedMinutes`);

 const spanIds=collectSpanIds(raw.blocks,raw.id);

 if(raw.documentHeader){
  for(const key of ['badge','title','from','to','date','subject']){
   if(raw.documentHeader[key])validateFurigana(raw.documentHeader[key],`${raw.id} header.${key}`);
  }
 }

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
  if(!SKILLS.has(q.skill))throw Error(`${q.id} invalid skill "${q.skill}"`);
  validateFurigana(q.prompt,`${q.id}.prompt`);
  const prompt=q.prompt;
  const promptTranslation=courseId==='jlpt-n5'
   ?pickBi(q.promptTranslation,lang,`${q.id}.promptTranslation`)
   :(q.promptTranslation?pickBi(q.promptTranslation,lang,`${q.id}.promptTranslation`):undefined);
  const stem=q.stem?pickBi(q.stem,lang,`${q.id}.stem`):undefined;
  if(stem)validateFurigana(stem,`${q.id}.stem`);

  if(!Array.isArray(q.options)||q.options.length!==4)throw Error(`${q.id} must have exactly 4 options`);
  const optionIds=new Set();
  const options=q.options.map((opt,optIdx)=>{
   assertText(opt.id,`${q.id}.options[${optIdx}].id`);
   if(optionIds.has(opt.id))throw Error(`${q.id} duplicate option id "${opt.id}"`);
   optionIds.add(opt.id);
   const text=typeof opt.text==='string'?opt.text:pickBi(opt.text,lang,`${q.id}.options[${optIdx}].text`);
   validateFurigana(text,`${q.id}.options[${optIdx}].text`);
   return {id:opt.id,text};
  });
  if(!optionIds.has(q.correctOptionId))throw Error(`${q.id} correctOptionId "${q.correctOptionId}" not in options`);

  if(q.underlineSpanIds){
   if(!Array.isArray(q.underlineSpanIds))throw Error(`${q.id} underlineSpanIds must be an array`);
   for(const sid of q.underlineSpanIds)if(!spanIds.has(sid))throw Error(`${q.id} underlineSpanId "${sid}" does not exist in passage`);
  }
  if(!Array.isArray(q.evidenceSpanIds)||!q.evidenceSpanIds.length)throw Error(`${q.id} must include at least one evidenceSpanId`);
  for(const sid of q.evidenceSpanIds)if(!spanIds.has(sid))throw Error(`${q.id} evidenceSpanId "${sid}" does not exist in passage`);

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
   skill:q.skill,
   prompt,
   ...(promptTranslation?{promptTranslation}:{}),
   ...(stem?{stem}:{}),
   options,
   ...(q.underlineSpanIds?.length?{underlineSpanIds:[...q.underlineSpanIds]}:{}),
   correctOptionId:q.correctOptionId,
   evidenceSpanIds:[...q.evidenceSpanIds],
   explanation,
   optionFeedback,
  };
 });

 return {
  id:raw.id,
  courseId,
  genre:raw.genre,
  format:raw.format,
  unitRange:{
   from:raw.unitRange.from,
   to:raw.unitRange.to,
   label:pickBi(raw.unitRange.label,lang,`${raw.id}.unitRange.label`),
  },
  title:pickBi(raw.title,lang,`${raw.id}.title`),
  subtitle:pickBi(raw.subtitle,lang,`${raw.id}.subtitle`),
  estimatedMinutes:raw.estimatedMinutes,
  ...(raw.documentHeader?{documentHeader:projectHeader(raw.documentHeader)}:{}),
  blocks:raw.blocks.map(block=>projectBlock(block,lang,raw.id)),
  glossary,
  grammarLinks,
  questions,
 };
}

async function loadLevelPassages(level){
 const dir=path.resolve('content/learn/reading',level);
 const files=(await readdir(dir)).filter(f=>/^R\d{2}\.mjs$/.test(f)).sort();
 const passages=[];
 for(const file of files){
  const mod=await import(pathToFileURL(path.join(dir,file)).href);
  passages.push(mod.default);
 }
 return passages;
}

export async function compileReadingLevel(level){
 const courseId=level==='n4'?'jlpt-n4':'jlpt-n5';
 const maxObjective=level==='n4'?140:132;
 const rawPassages=await loadLevelPassages(level);
 const idPassages=rawPassages.map(raw=>validateAndProjectPassage(raw,courseId,maxObjective,'id'));
 const enPassages=rawPassages.map(raw=>validateAndProjectPassage(raw,courseId,maxObjective,'en'));
 return {
  id:{version:READING_CONTENT_VERSION,courseId,language:'id',passages:idPassages},
  en:{version:READING_CONTENT_VERSION,courseId,language:'en',passages:enPassages},
 };
}

export async function buildReading(outputRoot='resources'){
 const dir=path.join(outputRoot,'learn');
 await mkdir(dir,{recursive:true});
 const summary=[];
 for(const level of ['n5','n4']){
  const compiled=await compileReadingLevel(level);
  await writeFile(path.join(dir,`reading-${level}.json`),JSON.stringify(compiled.id));
  await writeFile(path.join(dir,`reading-${level}-en.json`),JSON.stringify(compiled.en));
  summary.push(`${level.toUpperCase()}: ${compiled.id.passages.length} passages (${compiled.id.passages.reduce((n,p)=>n+p.questions.length,0)} questions)`);
 }
 console.log(`Learn Reading (Dokkai) -> ${dir}: ${summary.join(' | ')}`);
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const outputArg=process.argv.find(arg=>arg.startsWith('--output='))?.slice(9)||'resources';
 await buildReading(outputArg);
}
