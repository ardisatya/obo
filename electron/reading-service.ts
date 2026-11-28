import {readFileSync} from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import type {Store} from './store';
import type {LearnCourseId,LearnLanguage} from '../src/learn-shared';
import type {ReadingResource} from '../src/reading-shared';
import {ReadingStore} from './reading-store';
import {courseIdSchema,defaultCourseId,otherLanguage,preferredLanguage,type Register} from './learn-service';

const passageIdSchema=z.string().regex(/^N[1-5]-R\d{2}$/);
const questionIdSchema=z.string().regex(/^N[1-5]-R\d{2}-Q\d{1,2}$/);
const optionIdSchema=z.string().min(1).max(20);
const modeSchema=z.enum(['practice','exam']);
const uuidSchema=z.uuid();

const answerInputSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 questionId:questionIdSchema,
 optionId:optionIdSchema,
 submissionId:uuidSchema,
}).strict();

const examSubmitSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 answers:z.array(z.object({
  questionId:questionIdSchema,
  optionId:optionIdSchema,
  submissionId:uuidSchema,
 }).strict()).min(1).max(20),
}).strict();

function readingFilename(courseId:LearnCourseId,language:LearnLanguage){
 const level=courseId==='jlpt-n4'?'n4':'n5';
 return language==='en'?`reading-${level}-en.json`:`reading-${level}.json`;
}

export function loadReadingResource(resourcePath:string,courseId:LearnCourseId,language:LearnLanguage):ReadingResource|undefined{
 const filename=path.join(resourcePath,'learn',readingFilename(courseId,language));
 try{
  return JSON.parse(readFileSync(filename,'utf8')) as ReadingResource;
 }catch{
  return undefined;
 }
}

function emptyReadingResource(courseId:LearnCourseId,language:LearnLanguage):ReadingResource{
 return {version:'0.0.0',courseId,language,passages:[]};
}

export function registerReading(register:Register,store:Store,resourcePath:string){
 const cache=new Map<string,ReadingResource|null>();
 const read=(courseId:LearnCourseId,language:LearnLanguage):ReadingResource|undefined=>{
  const key=`${courseId}:${language}`;
  if(!cache.has(key))cache.set(key,loadReadingResource(resourcePath,courseId,language)??null);
  return cache.get(key)??undefined;
 };
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const courseId=defaultCourseId.parse(value);
  const altLang=otherLanguage(language);
  const primary=read(courseId,language);
  const alt=read(courseId,altLang);
  if(primary)return new ReadingStore(store.db,primary,language,alt?{language:altLang,resource:alt}:undefined);
  if(alt)return new ReadingStore(store.db,alt,altLang);
  return new ReadingStore(store.db,emptyReadingResource(courseId,language),language);
 };

 register('reading:catalog',course=>get(course).catalog());
 register('reading:start',(course,passageId,mode,fresh)=>{
  const language=preferredLanguage(store);
  return get(course,language).start(passageIdSchema.parse(passageId),modeSchema.parse(mode),z.boolean().optional().parse(fresh),language);
 });
 register('reading:session',(sessionId,course)=>{
  const language=preferredLanguage(store);
  return get(course,language).session(uuidSchema.parse(sessionId),language);
 });
 register('reading:answer',raw=>{
  const input=answerInputSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).answer(input,language);
 });
 register('reading:submitExam',raw=>{
  const input=examSubmitSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).submitExam(input,language);
 });
}
