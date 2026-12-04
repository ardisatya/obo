import {readFileSync} from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import type {Store} from './store';
import type {LearnCourseId,LearnLanguage} from '../src/learn-shared';
import type {MockResource} from '../src/mock-shared';
import {MockStore} from './mock-store';
import {ListeningAudioResolver} from './listening-audio';
import type {VoiceConfig} from './voice-service';
import {courseIdSchema,defaultCourseId,otherLanguage,preferredLanguage,type Register} from './learn-service';

const examIdSchema=z.string().regex(/^N[1-5]-(MINI|FULL)-\d{2}$/);
const questionIdSchema=z.string().min(3).max(60).regex(/^[a-zA-Z0-9_-]+$/);
const turnIdSchema=z.string().min(1).max(40).regex(/^[a-zA-Z0-9_-]+$/);
const timerModeSchema=z.enum(['strict','pauseable']);
const sectionIndexSchema=z.union([z.literal(0),z.literal(1),z.literal(2)]);
const uuidSchema=z.uuid();

const draftEntrySchema=z.object({
 optionId:z.string().max(40),
 orderedOptionIds:z.array(z.string().min(1).max(40)).length(4).optional(),
}).strict();

const startInputSchema=z.object({
 courseId:courseIdSchema.optional(),
 examId:examIdSchema,
 timerMode:timerModeSchema,
 fresh:z.boolean().optional(),
}).strict();

const saveDraftInputSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 sectionIndex:sectionIndexSchema,
 remainingSec:z.number().min(0).max(14400),
 elapsedSec:z.number().min(0).max(14400),
 drafts:z.record(questionIdSchema,draftEntrySchema),
 flaggedIds:z.array(questionIdSchema).max(120),
 listeningPlays:z.record(questionIdSchema,z.number().int().min(0).max(5)),
 paused:z.boolean(),
}).strict();

const submitSectionInputSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 sectionIndex:sectionIndexSchema,
 remainingSec:z.number().min(0).max(14400),
 elapsedSec:z.number().min(0).max(14400),
 drafts:z.record(questionIdSchema,draftEntrySchema),
 listeningPlays:z.record(questionIdSchema,z.number().int().min(0).max(5)).optional(),
}).strict();

const audioInputSchema=z.object({
 sessionId:uuidSchema,
 courseId:courseIdSchema.optional(),
 questionId:questionIdSchema,
 turnId:turnIdSchema,
 speed:z.number().min(0.7).max(1.3).optional(),
}).strict();

function mockFilename(courseId:LearnCourseId,language:LearnLanguage){
 const level=courseId==='jlpt-n4'?'n4':'n5';
 return language==='en'?`mock-${level}-en.json`:`mock-${level}.json`;
}

export function loadMockResource(resourcePath:string,courseId:LearnCourseId,language:LearnLanguage):MockResource|undefined{
 const filename=path.join(resourcePath,'learn',mockFilename(courseId,language));
 try{
  return JSON.parse(readFileSync(filename,'utf8')) as MockResource;
 }catch{
  return undefined;
 }
}

function emptyMockResource(courseId:LearnCourseId,language:LearnLanguage):MockResource{
 return {version:'0.0.0',courseId,language,exams:[]};
}

export function registerMock(
 register:Register,
 store:Store,
 resourcePath:string,
 dataPath:string,
 voiceConfig:()=>Promise<VoiceConfig>,
 fallbackResourcePaths?:string[],
){
 const cache=new Map<string,MockResource|null>();
 const read=(courseId:LearnCourseId,language:LearnLanguage):MockResource|undefined=>{
  const key=`${courseId}:${language}`;
  if(!cache.has(key))cache.set(key,loadMockResource(resourcePath,courseId,language)??null);
  return cache.get(key)??undefined;
 };
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const courseId=defaultCourseId.parse(value);
  const altLang=otherLanguage(language);
  const primary=read(courseId,language);
  const alt=read(courseId,altLang);
  if(primary)return new MockStore(store.db,primary,language,alt?{language:altLang,resource:alt}:undefined);
  if(alt)return new MockStore(store.db,alt,altLang);
  return new MockStore(store.db,emptyMockResource(courseId,language),language);
 };
 const audioResolver=new ListeningAudioResolver({
  resourcePath,
  fallbackResourcePaths,
  dataPath,
  voiceConfig,
  language:()=>preferredLanguage(store),
 });

 register('mock:catalog',course=>get(course).catalog());
 register('mock:start',raw=>{
  const input=startInputSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).start(input.examId,input.timerMode,input.fresh,language);
 });
 register('mock:session',(sessionId,course)=>{
  const language=preferredLanguage(store);
  return get(course,language).session(uuidSchema.parse(sessionId),language);
 });
 register('mock:history',(examId,course)=>{
  const language=preferredLanguage(store);
  return get(course,language).history(examIdSchema.parse(examId));
 });
 register('mock:saveDraft',raw=>{
  const input=saveDraftInputSchema.parse(raw);
  get(input.courseId).saveDraft(input);
 });
 register('mock:submitSection',raw=>{
  const input=submitSectionInputSchema.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).submitSection(input,language);
 });
 register('mock:advanceBreak',(sessionId,course)=>{
  const language=preferredLanguage(store);
  return get(course,language).advanceBreak(uuidSchema.parse(sessionId),language);
 });
 register('mock:audio',async raw=>{
  const input=audioInputSchema.parse(raw),language=preferredLanguage(store);
  const courseId=defaultCourseId.parse(input.courseId);
  const turn=get(courseId,language).turnForAudio(input.sessionId,input.questionId,input.turnId);
  return audioResolver.resolve({
   namespace:'mock',
   courseId,
   setId:turn.examId,
   turnId:`${input.questionId}-${input.turnId}`,
   role:turn.role,
   text:turn.text,
   speed:input.speed,
  });
 });
}
