import {readFileSync} from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import type {Store} from './store';
import type {LearnCourseId,LearnLanguage} from '../src/learn-shared';
import type {ListeningResource} from '../src/listening-shared';
import {ListeningStore} from './listening-store';
import {ListeningAudioResolver} from './listening-audio';
import type {VoiceConfig} from './voice-service';
import {courseIdSchema,defaultCourseId,otherLanguage,preferredLanguage,type Register} from './learn-service';

const setIdSchema=z.string().regex(/^N[1-5]-L\d{2}$/);
const questionIdSchema=z.string().regex(/^N[1-5]-L\d{2}-Q\d{1,2}$/);
const turnIdSchema=z.string().min(1).max(40).regex(/^[a-zA-Z0-9_-]+$/);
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

const audioInputSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 questionId:questionIdSchema,
 turnId:turnIdSchema,
 speed:z.number().min(0.7).max(1.3).optional(),
}).strict();

function listeningFilename(courseId:LearnCourseId,language:LearnLanguage){
 const level=courseId==='jlpt-n4'?'n4':'n5';
 return language==='en'?`listening-${level}-en.json`:`listening-${level}.json`;
}

export function loadListeningResource(resourcePath:string,courseId:LearnCourseId,language:LearnLanguage):ListeningResource|undefined{
 const filename=path.join(resourcePath,'learn',listeningFilename(courseId,language));
 try{
  return JSON.parse(readFileSync(filename,'utf8')) as ListeningResource;
 }catch{
  return undefined;
 }
}

function emptyListeningResource(courseId:LearnCourseId,language:LearnLanguage):ListeningResource{
 return {version:'0.0.0',courseId,language,sets:[]};
}

export function registerListening(
 register:Register,
 store:Store,
 resourcePath:string,
 dataPath:string,
 voiceConfig:()=>Promise<VoiceConfig>,
 fallbackResourcePaths?:string[],
){
 const cache=new Map<string,ListeningResource|null>();
 const read=(courseId:LearnCourseId,language:LearnLanguage):ListeningResource|undefined=>{
  const key=`${courseId}:${language}`;
  if(!cache.has(key))cache.set(key,loadListeningResource(resourcePath,courseId,language)??null);
  return cache.get(key)??undefined;
 };
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const courseId=defaultCourseId.parse(value);
  const altLang=otherLanguage(language);
  const primary=read(courseId,language);
  const alt=read(courseId,altLang);
  if(primary)return new ListeningStore(store.db,primary,language,alt?{language:altLang,resource:alt}:undefined);
  if(alt)return new ListeningStore(store.db,alt,altLang);
  return new ListeningStore(store.db,emptyListeningResource(courseId,language),language);
 };
 const audioResolver=new ListeningAudioResolver({
  resourcePath,
  fallbackResourcePaths,
  dataPath,
  voiceConfig,
  language:()=>preferredLanguage(store),
 });

 register('listening:catalog',course=>get(course).catalog());
 register('listening:start',(course,setId,mode,fresh)=>{
  const language=preferredLanguage(store);
  return get(course,language).start(setIdSchema.parse(setId),modeSchema.parse(mode),z.boolean().optional().parse(fresh),language);
 });
 register('listening:session',(sessionId,course)=>{
  const language=preferredLanguage(store);
  return get(course,language).session(uuidSchema.parse(sessionId),language);
 });
 register('listening:answer',raw=>{
  const input=answerInputSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).answer(input,language);
 });
 register('listening:submitExam',raw=>{
  const input=examSubmitSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).submitExam(input,language);
 });
 register('listening:audio',async raw=>{
  const input=audioInputSchema.parse(raw),language=preferredLanguage(store);
  const courseId=defaultCourseId.parse(input.courseId);
  const turn=get(courseId,language).turnForAudio(input.sessionId,input.questionId,input.turnId);
  return audioResolver.resolve({
   courseId,
   setId:turn.setId,
   turnId:`${input.questionId}-${input.turnId}`,
   role:turn.role,
   text:turn.text,
   speed:input.speed,
  });
 });
}
