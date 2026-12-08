import fs from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import type {Store} from './store';
import type {LearnCourse,LearnCourseId,LearnLanguage} from '../src/learn-shared';
import type {LexiconResource} from '../src/lexicon-shared';
import {LearnStore} from './learn-store';
import type {Localized} from './learn-store';
import {createGrammarExplanations} from './grammar-explanations';
import {ListeningAudioResolver} from './listening-audio';
import type {VoiceConfig} from './voice-service';

export type Register=(name:string,handler:(...args:any[])=>unknown)=>void;
export const courseIdSchema=z.enum(['jlpt-n5','jlpt-n4','jlpt-n3']);
export const defaultCourseId=courseIdSchema.default('jlpt-n5');
export const unitId=z.string().regex(/^U\d{2}$/);
const objectiveId=z.string().regex(/^G\d{3}$/),reviewId=z.string().regex(/^R\d{2}$/),unitReviewId=z.string().regex(/^U\d{2}-MR$/);
const grammarQuestionId=z.string().regex(/^G\d{3}-Q[1-9]\d*$/),unitReviewQuestionId=z.string().regex(/^U\d{2}-MR-Q[1-9]\d*$/);
export const track=z.enum(['vocabulary','kanji']);
export const itemId=z.string().regex(/^[VK]\d{3,4}$/);
export const lexiconQuestionId=z.string().regex(/^(?:[VK]\d{3,4}|U\d{2}-(?:VR|WEAK))-Q[1-9]\d*$/);
const optionId=z.enum(['a','b','c','d']);
export const answerFields={sessionId:z.uuid(),optionId,submissionId:z.uuid(),courseId:courseIdSchema.optional()};

const text=z.string();
const required=text.min(1);
const questionKind=z.enum(['mcq','star-order','cloze','production']);
const starOrderSchema=z.object({before:text,after:text,starSlot:z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)]),translation:text.optional()});
const clozeSegmentSchema=z.union([text,z.object({blank:z.number().int().min(1)})]);
const clozeSchema=z.object({passage:z.object({id:required,title:text.optional(),segments:z.array(clozeSegmentSchema).min(2)}),blank:z.number().int().min(1)});
const productionKeySchema=z.object({
 mode:z.enum(['cued-completion','dialogue-response']),
 dialogue:z.array(z.object({speaker:required,text:required})).min(1).optional(),
 template:z.array(z.object({before:text,after:text})).min(1).max(2),
 cues:z.array(required).min(1),
 hint:text.optional(),
 accepted:z.array(z.array(required).min(1).max(2)).min(1),
 sample:required,
 traps:z.array(z.object({patterns:z.array(required).min(1),feedback:required})).optional(),
});
function validateQuestionShape(value:any,ctx:z.RefinementCtx){
 const kind=value.kind??'mcq';
 if(kind==='production'){
  if(value.options.length!==0||value.correctOptionId!=='')ctx.addIssue({code:'custom',message:'Production question must have empty options'});
  if(!value.productionKey)ctx.addIssue({code:'custom',message:'Production question requires productionKey'});
  else if(value.productionKey.accepted.some((tuple:string[])=>tuple.length!==value.productionKey.template.length))ctx.addIssue({code:'custom',message:'Production accepted tuple length mismatch'});
  return;
 }
 if(value.options.length!==4||new Set(value.options.map((o:{id:string})=>o.id)).size!==4||!optionId.safeParse(value.correctOptionId).success){
  ctx.addIssue({code:'custom',message:'Choice question requires 4 unique options and valid correctOptionId'});
 }
 if(kind==='star-order'){
  if(!value.starOrder||!value.correctOrder||value.correctOrder.length!==4||new Set(value.correctOrder).size!==4||value.correctOrder[value.starOrder.starSlot]!==value.correctOptionId){
   ctx.addIssue({code:'custom',message:'Star-order question requires valid starOrder and correctOrder'});
  }
 }
 if(kind==='cloze'&&!value.cloze){
  ctx.addIssue({code:'custom',message:'Cloze question requires cloze passage metadata'});
 }
}
const baseQuestionFields={
 prompt:required,stem:text,
 kind:questionKind.optional(),
 targetText:required.optional(),
 starOrder:starOrderSchema.optional(),
 cloze:clozeSchema.optional(),
 correctOrder:z.array(optionId).length(4).optional(),
 productionKey:productionKeySchema.optional(),
 options:z.array(z.object({id:optionId,text:required})),
 correctOptionId:z.union([optionId,z.literal('')]),
 explanation:required,optionFeedback:z.partialRecord(optionId,text).optional(),
 skill:z.enum(['form','meaning','application','context','nuance','correction','exam']).optional(),hideFurigana:z.boolean().optional(),
};
const question=z.object({id:required,...baseQuestionFields}).superRefine(validateQuestionShape);
const unitReviewQuestion=z.object({id:unitReviewQuestionId,objectiveId,...baseQuestionFields}).superRefine(validateQuestionShape);
const unitReviewSchema=z.object({id:unitReviewId,unitId,title:required,questions:z.array(unitReviewQuestion).min(1)});
const shunkanCardSchema=z.object({
 id:required,objectiveId,pattern:required,context:required,prompt:required,
 wordHints:z.array(required),answerJa:required,alternatives:z.array(required).optional(),
});
const shunkanDeckSchema=z.object({unitId,title:required,subtitle:required,cards:z.array(shunkanCardSchema).min(1)});
const miniScenarioSchema=z.object({
 unitId,title:required,format:z.enum(['chat','email','memo']),partner:required,register:required,
 incoming:z.object({speaker:required,ja:required,translation:required}),
 missions:z.array(required).min(1),
 starterFrame:text.optional(),
 modelReply:z.object({ja:required,translation:required,patternsUsed:z.array(required)}),
 rubric:z.array(required).min(1),
});
const inventoryItem=z.object({id:itemId,unitId,meaningEn:text});
const grammarResource=z.object({
 courseId:courseIdSchema,version:required,
 source:z.object({file:required,sha256:required,note:text}),
 editorial:z.object({method:text,nativeHumanReviewed:z.boolean()}),
 englishPracticePrompts:z.record(z.string().regex(/^[a-f0-9]{64}$/u),required).optional(),
 units:z.array(z.object({
  id:unitId,titleJa:text,title:required,scenarioEn:text,grammarTarget:z.number(),
  objectiveIds:z.array(objectiveId),vocabularyIds:z.array(itemId),kanjiIds:z.array(itemId),
 })).min(1),
 objectives:z.array(z.object({
  id:objectiveId,unitId,title:required,pattern:text,track:z.enum(['core','bridge']),prerequisite:text,
  objectiveEn:text,strand:text,formation:text,explanation:text,pitfalls:z.array(text),
  examples:z.array(z.object({ja:text,translation:text})),teaching:z.object({}),
  questions:z.array(question).min(1),
 })).min(1),
 vocabulary:z.array(inventoryItem.extend({term:text,reading:text,readingPolicy:text,otherKanji:text})),
 kanji:z.array(inventoryItem.extend({character:text,reading:text,on:text,kun:text,example:text,reference:text,note:text})),
 reviews:z.array(z.object({id:reviewId,title:required,unitIds:z.array(unitId),questionIds:z.array(grammarQuestionId).min(1)})),
 unitReviews:z.array(unitReviewSchema).optional(),
 shunkan:z.record(unitId,shunkanDeckSchema).optional(),
 scenarios:z.record(unitId,miniScenarioSchema).optional(),
}).refine(course=>{
 if(course.courseId==='jlpt-n5'&&(course.units.length!==20||course.objectives.length!==132||course.reviews.length!==4))return false;
 const units=new Set(course.units.map(unit=>unit.id));
 const objectives=new Map(course.objectives.map(objective=>[objective.id,objective.unitId]));
 const questions=course.objectives.flatMap(objective=>objective.questions);
 const questionIds=new Set(questions.map(question=>question.id));
 const unitReviews=course.unitReviews??[];
 const unitReviewIds=new Set(unitReviews.map(review=>review.id));
 const unitReviewQuestionIds=new Set(unitReviews.flatMap(review=>review.questions.map(q=>q.id)));
 const totalUnitReviewQuestions=unitReviews.reduce((sum,review)=>sum+review.questions.length,0);
 return units.size===course.units.length&&objectives.size===course.objectives.length&&questionIds.size===questions.length
  &&course.units.every(unit=>unit.objectiveIds.every(id=>objectives.get(id)===unit.id))
  &&course.objectives.every(objective=>units.has(objective.unitId)&&objective.questions.every(q=>grammarQuestionId.safeParse(q.id).success&&q.id.startsWith(objective.id+'-')))
  &&course.reviews.every(review=>review.unitIds.every(id=>units.has(id))
   &&(course.courseId==='jlpt-n5'||review.questionIds.every(id=>questionIds.has(id))))
  &&unitReviewIds.size===unitReviews.length&&unitReviewQuestionIds.size===totalUnitReviewQuestions
  &&unitReviews.every(review=>units.has(review.unitId)&&review.id===`${review.unitId}-MR`
   &&review.questions.every(q=>q.id.startsWith(review.id+'-Q')&&objectives.get(q.objectiveId)===review.unitId));
});
const vocabPos=z.enum(['noun','verb-1','verb-2','verb-3','i-adj','na-adj','adverb','pronoun','counter','conjunction','particle','expression']);
const vocabGuideSchema=z.object({
 pos:vocabPos,
 posLabel:text.optional(),
 transitivity:z.enum(['intransitive','transitive','both']).optional(),
 pair:z.object({itemId:itemId.optional(),term:required,reading:text,role:z.enum(['intransitive','transitive']),note:text.optional()}).optional(),
 pitch:z.object({pattern:required,downstep:z.number().int().min(0).nullable(),label:text.optional()}).optional(),
 conjugations:z.object({masu:text.optional(),te:text.optional(),nai:text.optional(),plainPast:text.optional()}).optional(),
 register:z.enum(['polite','neutral','casual','formal']).optional(),
 collocations:z.array(z.object({ja:required,translation:required})).optional(),
 trap:z.object({wrong:text.optional(),right:text.optional(),note:required}).optional(),
 nuance:z.array(z.object({compareTerm:required,compareReading:text.optional(),diff:required})).optional(),
 kanjiLinks:z.array(z.object({character:required,kanjiId:itemId.optional(),meaning:required})).optional(),
});
const lexiconResource=z.object({
 courseId:courseIdSchema,version:required,sourceSha256:required,readyUnits:z.array(unitId).min(1),
 items:z.array(z.object({
  id:itemId,track,unitId,term:required,reading:text,meaning:required,sourceMeaningEn:text,usage:text,on:text.optional(),kun:text.optional(),
  guide:vocabGuideSchema.optional(),
  examples:z.array(z.object({ja:text,translation:text,word:text.optional(),reading:text.optional(),context:text.optional()})),
  questions:z.array(question).min(2),
 })).min(1),
}).refine(resource=>new Set(resource.items.map(item=>item.id)).size===resource.items.length&&resource.items.every(item=>
 item.id.startsWith(item.track==='vocabulary'?'V':'K')&&resource.readyUnits.includes(item.unitId)
 &&['Q1','Q2'].every(suffix=>item.questions.some(q=>q.id===item.id+'-'+suffix)),
));

const stem:Record<LearnCourseId,string>={'jlpt-n5':'n5','jlpt-n4':'n4','jlpt-n3':'n3'};
export const otherLanguage=(language:LearnLanguage):LearnLanguage=>language==='en'?'id':'en';
export const preferredLanguage=(store:Store):LearnLanguage=>store.preferences().language==='en'?'en':'id';
export function localizedResource<T>(read:(language:LearnLanguage)=>T|undefined,language:LearnLanguage):Localized<T>|undefined {
 const resource=read(language);
 return resource===undefined?undefined:{language,resource};
}

export function createLearnResources(resourcePath:string){
 const cache=new Map<string,{mtime:number;ctime:number;size:number;resource:unknown}>();
 function load<T extends {courseId:LearnCourseId}>(courseId:LearnCourseId,language:LearnLanguage,kind:''|'-lexicon',schema:z.ZodType):T|undefined{
  const filename=path.join(resourcePath,'learn',stem[courseId]+kind+(language==='en'?'.en':'')+'.json');
  try{
   const stat=fs.statSync(filename);
   if(!stat.isFile())return undefined;
   const cached=cache.get(filename);
   if(cached&&cached.mtime===stat.mtimeMs&&cached.ctime===stat.ctimeMs&&cached.size===stat.size)return cached.resource as T|undefined;
   const data=JSON.parse(fs.readFileSync(filename,'utf8')) as T|null;
   const resource=data?.courseId===courseId&&schema.safeParse(data).success?data:undefined;
   cache.set(filename,{mtime:stat.mtimeMs,ctime:stat.ctimeMs,size:stat.size,resource});
   return resource;
  }catch{return undefined;}
 }
 const grammar=(id:LearnCourseId,language:LearnLanguage)=>load<LearnCourse>(id,language,'',grammarResource);
 const lexicon=(id:LearnCourseId,language:LearnLanguage)=>{
  const inventory=grammar(id,language)??(id==='jlpt-n5'?grammar(id,'id'):undefined);
  const resource=load<LexiconResource>(id,language,'-lexicon',lexiconResource);
  if(!inventory||!resource||inventory.source.sha256!==resource.sourceSha256)return undefined;
  if(id==='jlpt-n4'&&(!inventory.editorial.contentSha256||inventory.editorial.contentSha256!==resource.editorial?.contentSha256))return undefined;
  const units=new Set(inventory.units.map(unit=>unit.id));
  const items=new Map([...inventory.vocabulary,...inventory.kanji].map(item=>[item.id,item.unitId]));
  if(!resource.readyUnits.every(id=>units.has(id))||!resource.items.every(item=>items.get(item.id)===item.unitId))return undefined;
  return {inventory,resource};
 };
 const course=(id:LearnCourseId,language:LearnLanguage)=>id==='jlpt-n4'?lexicon(id,language)?.inventory:grammar(id,language);
 const courses=():LearnCourseId[]=>courseIdSchema.options.filter(id=>{
  const indonesian=course(id,'id'),english=course(id,'en');
  if(id==='jlpt-n5')return !!(indonesian||english);
  return !!indonesian&&!!english&&indonesian.editorial.contentSha256===english.editorial.contentSha256;
 });
 return {course,courses,lexicon};
}

export function registerLearn(register:Register,store:Store,resourcePath:string,ai?:{
 credentials:()=>Promise<{key:string;model:string}>;
 controllers:Map<string,AbortController>;
},audio?:{
 dataPath:string;
 voiceConfig:()=>Promise<VoiceConfig>;
 fallbackResourcePaths?:string[];
}){
 const resources=createLearnResources(resourcePath);
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const id=defaultCourseId.parse(value),read=(locale:LearnLanguage)=>resources.course(id,locale);
  const primary=localizedResource(read,language)??localizedResource(read,otherLanguage(language));
  if(!primary)throw Error('Materi Learn tidak lengkap. Instal ulang aplikasi.');
  return new LearnStore(store.db,primary.resource,primary.language,localizedResource(read,otherLanguage(primary.language)));
 };
 const context=z.union([objectiveId,reviewId,unitReviewId]),freshFlag=z.boolean().nullish().transform(value=>value??undefined);
 const answer=z.object({
  sessionId:z.uuid(),submissionId:z.uuid(),courseId:courseIdSchema.optional(),
  questionId:z.union([grammarQuestionId,unitReviewQuestionId]),
  optionId:optionId.optional(),
  orderedOptionIds:z.array(optionId).length(4).optional(),
  inputs:z.array(z.string().max(300)).min(1).max(2).optional(),
 }).strict();
 register('learn:courses',resources.courses);
 register('learn:catalog',id=>get(id).catalog(resources.courses()));
 register('learn:unit',(id,key)=>get(id).unit(unitId.parse(key)));
 register('learn:previewUnit',(id,key)=>get(id).previewUnit(unitId.parse(key)));
 register('learn:lesson',(id,key)=>get(id).lesson(objectiveId.parse(key)));
 register('learn:previewLesson',(id,key)=>get(id).previewLesson(objectiveId.parse(key)));
 const grammar=ai&&createGrammarExplanations({...ai,store,getLesson:(course,id,language)=>get(course,language).previewLesson(id),getUnit:(course,id,language)=>get(course,language).unit(id)});
 if(grammar){
  const lessonInput=z.strictObject({courseId:courseIdSchema,objectiveId});
  const generateInput=lessonInput.extend({requestId:z.string().min(1).max(100)});
  const checkWritingInput=generateInput.extend({sentence:z.string().trim().min(1).max(300)});
  const evalScenarioInput=z.strictObject({courseId:courseIdSchema,unitId,reply:z.string().trim().min(1).max(1000),requestId:z.string().min(1).max(100)});
  register('learn:grammarExplanation',raw=>grammar.read(lessonInput.parse(raw)));
  register('learn:generateGrammarExplanation',raw=>grammar.generate(generateInput.parse(raw)));
  register('learn:checkWriting',raw=>grammar.checkWriting(checkWritingInput.parse(raw)));
  register('learn:evaluateScenario',raw=>grammar.evaluateScenario(evalScenarioInput.parse(raw)));
 }
 if(audio){
  const audioResolver=new ListeningAudioResolver({
   resourcePath,
   fallbackResourcePaths:audio.fallbackResourcePaths,
   dataPath:audio.dataPath,
   voiceConfig:audio.voiceConfig,
   language:()=>preferredLanguage(store),
  });
  const grammarAudioInput=z.strictObject({
   courseId:courseIdSchema,
   objectiveId,
   slotId:z.string().regex(/^[a-z0-9_-]{1,40}$/i),
   role:z.enum(['narrator','male','female']),
   text:z.string().trim().min(1).max(600),
   speed:z.number().min(0.7).max(1.3).optional(),
  });
  register('learn:grammarAudio',raw=>{
   const parsed=grammarAudioInput.parse(raw);
   return audioResolver.resolve({
    courseId:parsed.courseId,
    setId:parsed.objectiveId,
    turnId:parsed.slotId,
    role:parsed.role,
    text:parsed.text,
    speed:parsed.speed,
    namespace:'grammar',
   });
  });
 }
 register('learn:progress',id=>get(id).progress());
 register('learn:markRead',(id,key)=>get(id).markRead(objectiveId.parse(key)));
 register('learn:startPractice',(id,key,fresh)=>{
  const language=preferredLanguage(store);
  return get(id,language).startPractice(context.parse(key),freshFlag.parse(fresh),language);
 });
 register('learn:practice',(sessionId,id)=>{
  const language=preferredLanguage(store);
  return get(id,language).practice(answerFields.sessionId.parse(sessionId),language);
 });
 register('learn:answer',raw=>{
  const input=answer.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).answer(input,language);
 });
 return ()=>grammar?.cancelPending();
}
