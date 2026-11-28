import {validateLessonV2Shape} from './grammar-v2-validate.mjs';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadAuthoredLessons,authoredFiles as baseFiles} from './learn-sources.mjs';
import {compileCourse,validateAnnotated,validateTeaching} from './learn-content.mjs';
import {lessonFiles,authoredFiles} from '../content/learn/grammar-v2/index.mjs';
export const GRAMMAR_CONTENT_VERSION='1.2.0';
export {visualKinds} from './grammar-v2-validate.mjs';
const skills=['context','nuance','correction','exam','application','form'];
const digest=value=>createHash('sha256').update(value).digest('hex');
const requireText=(value,label)=>{if(typeof value!=='string'||!value.trim()||/TODO|PLACEHOLDER|lorem ipsum|\uFFFD|\?{2,}|<[^>]+>/iu.test(value))throw Error(label+' tidak lengkap.');};
const texts=(object,keys,label)=>{for(const key of keys)requireText(object?.[key],label+' '+key);};
const list=(value,min,max,label)=>{if(!Array.isArray(value)||value.length<min||value.length>max)throw Error(label+' jumlah tidak valid.');return value;};

export async function compileFullGrammarV2(inventory,lessons,editorial){
 const {unitReviews}=await import('../content/learn/grammar-v2/unit-reviews.mjs');
 return compileCourse(inventory,lessons,editorial,{version:GRAMMAR_CONTENT_VERSION,reviewQuestionCount:25,unitReviews});
}

/** Compose authored additions over explicit unchanged reviewed dependencies, without mutation. */
export function composeLessonV2(base,patch){
 if(!base||base.id!==patch?.id)throw Error('Grammar revision identity / identitas tidak sesuai.');
 for(const key of ['unitId','pattern','strand','track','prerequisite'])if(Object.hasOwn(patch,key)&&patch[key]!==base[key])throw Error('Canonical identity cannot change: '+key);
 const prior=structuredClone(base.teaching),data=structuredClone(patch);
 const teaching={...prior,version:2,meaning:data.meaning,
  meaningSpotlight:{heading:data.heading,interpretation:data.indonesianContrast},
  concept:{heading:data.heading,definition:data.definition,indonesianContrast:data.indonesianContrast,visual:data.visual},
  decisions:data.decisions,comparison:data.comparison,examples:data.examples,
  production:data.production,
 };
 if(Object.hasOwn(data,'meaningPage'))teaching.meaningPage=data.meaningPage;
 if(Object.hasOwn(data,'demonstrativePages'))teaching.demonstrativePages=data.demonstrativePages;
 if(Object.hasOwn(data,'particlePages'))teaching.particlePages=data.particlePages;
 if(Object.hasOwn(data,'verbPages'))teaching.verbPages=data.verbPages;
 if(Object.hasOwn(data,'sentencePages'))teaching.sentencePages=data.sentencePages;
 if(Object.hasOwn(data,'adjectivePages'))teaching.adjectivePages=data.adjectivePages;
 if(Object.hasOwn(data,'timeCounterPages'))teaching.timeCounterPages=data.timeCounterPages;
 for(const key of ['goal','situation','formation','mistakes','summary'])if(Object.hasOwn(data,key))teaching[key]=data[key];
 const questions=list(data.questions,4,6,base.id+' questions').map((question,index)=>{
  const kind=question.kind??'mcq';
  const id=`${base.id}-Q${index+4}`,skill=question.skill??skills[index]??'application';
  if(kind==='production'){
   return {id,kind,prompt:question.prompt,stem:question.stem??'',skill,options:[],correctOptionId:'',explanation:question.explanation,productionKey:question.productionKey};
  }
  list(question.options,4,4,base.id+' options');list(question.feedback,4,4,base.id+' feedback');
  if(!Number.isInteger(question.answer)||question.answer<0||question.answer>3)throw Error(base.id+' answer key tidak valid.');
  const correctOrder=kind==='star-order'&&Array.isArray(question.correctOrder)?question.correctOrder.map(item=>typeof item==='number'?String.fromCharCode(97+item):item):undefined;
  return {id,...(kind!=='mcq'?{kind}:{}),prompt:question.prompt,stem:question.stem??'',skill,
   ...(question.targetText?{targetText:question.targetText}:{}),
   ...(question.starOrder?{starOrder:question.starOrder}:{}),
   ...(correctOrder?{correctOrder}:{}),
   ...(question.cloze?{cloze:question.cloze}:{}),
   options:question.options.map((text,i)=>({id:String.fromCharCode(97+i),text})),
   correctOptionId:String.fromCharCode(97+question.answer),explanation:question.feedback[question.answer],
   optionFeedback:Object.fromEntries(question.feedback.map((text,i)=>[String.fromCharCode(97+i),text]))};
 });
 if(Object.hasOwn(data,'title'))requireText(data.title,base.id+' title');
 const result={...structuredClone(base),title:data.title??base.title,teaching,questions,formation:data.formationPattern??base.formation,
  explanation:teaching.meaning,examples:teaching.examples.map(({ja,translation})=>({ja,translation}))};
 validateLessonV2(result);return result;
}

export function validateLessonV2(lesson){validateTeaching(lesson.teaching,lesson.id);validateLessonV2Shape(lesson,validateAnnotated);}

export async function loadGrammarLessons(){
 const base=await loadAuthoredLessons(),seen=new Set();
 const revisions=await Promise.all(lessonFiles.map(async file=>{
  if(!/^G\d{3}\.mjs$/u.test(file)||seen.has(file))throw Error('Repeated or invalid grammar revision identity.');seen.add(file);
  const name=file.slice(0,-4),patch=(await import(`../content/learn/grammar-v2/${name}.mjs`)).default;
  if(patch?.id!==file.slice(0,-4))throw Error('Grammar file identity mismatch.');
  return [patch.id,composeLessonV2(base.find(lesson=>lesson.id===patch.id),patch)];
 }));
 const byId=new Map(revisions);return base.map(lesson=>byId.get(lesson.id)??structuredClone(lesson));
}

/** Semantic identity includes inherited reviewed fields; raw identity includes every source. */
export async function grammarSourceIdentity(){
 const baseHash=createHash('sha256');for(const file of baseFiles)baseHash.update(await readFile(file));
 const current=await loadGrammarLessons(),legacy=await loadAuthoredLessons(),sources={};
 for(const file of authoredFiles)sources[file]=digest(await readFile(file));
 const lessons=Object.fromEntries(current.filter(lesson=>lesson.teaching.version===2).map(lesson=>[lesson.id,digest(JSON.stringify(lesson))]));
 const baseLessons=Object.fromEntries(Object.keys(lessons).map(id=>[id,digest(JSON.stringify(legacy.find(lesson=>lesson.id===id)))]));
 const base=baseHash.digest('hex'),pipeline=digest(Buffer.concat(await Promise.all(['scripts/grammar-v2.mjs','scripts/grammar-v2-validate.mjs','scripts/learn-content.mjs','scripts/grammar-v2-publication.mjs','scripts/build-learn.mjs'].map(file=>readFile(file)))));
 return {base,pipeline,sources,lessons,baseLessons,contentSha256:digest(JSON.stringify({base,sources,lessons}))};
}
