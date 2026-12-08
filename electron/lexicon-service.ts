import {z} from 'zod';
import type {Store} from './store';
import type {StudyStore} from './study-store';
import type {LearnLanguage} from '../src/learn-shared';
import {LexiconStore} from './lexicon-store';
import {ListeningAudioResolver} from './listening-audio';
import type {VoiceConfig} from './voice-service';
import {answerFields,courseIdSchema,createLearnResources,defaultCourseId,itemId,lexiconQuestionId,localizedResource,otherLanguage,preferredLanguage,track,unitId} from './learn-service';
import type {Register} from './learn-service';

const context=z.union([itemId,z.string().regex(/^U\d{2}-(?:B\d{2}|VR|WEAK)$/)]);
const trackChoice=z.enum(['grammar','vocabulary','kanji','reading','listening','mock']);
const position=z.object({view:z.enum(['unit','item','batch','practice']),unitId,itemId:itemId.optional(),contextId:context.optional()}).strict();
const itemIds=z.array(itemId).min(1).max(40);
const freshFlag=z.boolean().optional();
const optionChoice=z.enum(['a','b','c','d']);
const answer=z.object({
 sessionId:z.uuid(),
 submissionId:z.uuid(),
 courseId:courseIdSchema.optional(),
 questionId:lexiconQuestionId,
 optionId:optionChoice.optional(),
 inputs:z.array(z.string().max(300)).min(1).max(2).optional(),
}).strict();
const saveInput=z.object({track,itemIds,deckId:z.uuid().optional(),courseId:courseIdSchema.optional()}).strict();
const searchQuery=z.string().max(120);
const audioInput=z.strictObject({
 courseId:courseIdSchema,
 itemId,
 slotId:z.string().regex(/^[a-z0-9_-]{1,40}$/i),
 role:z.enum(['narrator','male','female']).default('narrator'),
 text:z.string().trim().min(1).max(600),
 speed:z.number().min(0.7).max(1.3).optional(),
});

export function registerLexicon(
 register:Register,
 store:Store,
 resourcePath:string,
 saveCards:StudyStore['saveCourseCards'],
 audio?:{dataPath:string;voiceConfig:()=>Promise<VoiceConfig>;fallbackResourcePaths?:string[]},
){
 const resources=createLearnResources(resourcePath);
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const id=defaultCourseId.parse(value),read=(locale:LearnLanguage)=>resources.lexicon(id,locale);
  const primary=localizedResource(read,language)??localizedResource(read,otherLanguage(language));
  if(!primary)throw Error('Materi Kosakata/Kanji tidak lengkap. Instal ulang aplikasi.');
  return new LexiconStore(store.db,primary.resource.inventory,primary.resource.resource,primary.language,localizedResource(read,otherLanguage(primary.language)));
 };
 const fallbackTrack=new Map<string,'grammar'|'vocabulary'|'kanji'|'reading'|'listening'|'mock'>();
 register('lexicon:state',id=>{
  const courseId=defaultCourseId.parse(id);
  try{return get(courseId).state();}
  catch{return {selected:fallbackTrack.get(courseId)??'grammar',positions:{}};}
 });
 register('lexicon:select',(value,id)=>{
  const courseId=defaultCourseId.parse(id),next=trackChoice.parse(value);
  try{return get(courseId).select(next);}
  catch{fallbackTrack.set(courseId,next);}
 });
 register('lexicon:position',(value,raw,courseId)=>get(courseId).position(track.parse(value),position.parse(raw)));
 register('lexicon:catalog',(value,id)=>get(id).catalog(track.parse(value)));
 register('lexicon:unit',(value,id,courseId)=>get(courseId).unit(track.parse(value),unitId.parse(id)));
 register('lexicon:item',(value,id,courseId)=>get(courseId).item(track.parse(value),itemId.parse(id)));
 register('lexicon:search',(value,query,courseId)=>get(courseId).search(track.parse(value),searchQuery.parse(query)));
 const audioResolver=audio&&new ListeningAudioResolver({
  resourcePath,
  fallbackResourcePaths:audio.fallbackResourcePaths,
  dataPath:audio.dataPath,
  voiceConfig:audio.voiceConfig,
  language:()=>preferredLanguage(store),
 });
 register('lexicon:audio',raw=>{
  const parsed=audioInput.parse(raw);
  if(!audioResolver){
   const plainText=parsed.text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1').trim();
   return {available:false as const,reason:'TTS nonaktif; memutar dengan suara Jepang bawaan sistem.',plainText,role:parsed.role};
  }
  return audioResolver.resolve({
   courseId:parsed.courseId,
   setId:parsed.itemId,
   turnId:parsed.slotId,
   role:parsed.role,
   text:parsed.text,
   speed:parsed.speed,
   namespace:'vocabulary',
  });
 });
 register('lexicon:markRead',(value,ids,courseId)=>get(courseId).markRead(track.parse(value),itemIds.parse(ids)));
 register('lexicon:start',(value,id,fresh,courseId)=>{
  const language=preferredLanguage(store);
  return get(courseId,language).start(track.parse(value),context.parse(id),freshFlag.parse(fresh),language);
 });
 register('lexicon:practice',(sessionId,courseId)=>{
  const language=preferredLanguage(store);
  return get(courseId,language).practice(answerFields.sessionId.parse(sessionId),language);
 });
 register('lexicon:answer',raw=>{
  const input=answer.parse(raw),language=preferredLanguage(store);
  return get(input.courseId,language).answer(input,language);
 });
 register('lexicon:saveCards',raw=>{
  const input=saveInput.parse(raw);
  return saveCards({deckId:input.deckId,cards:get(input.courseId).courseCards(input.track,input.itemIds)});
 });
}
