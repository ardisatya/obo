import {z} from 'zod';
import type {Store} from './store';
import type {StudyStore} from './study-store';
import type {LearnLanguage} from '../src/learn-shared';
import {LexiconStore} from './lexicon-store';
import {answerFields,courseIdSchema,createLearnResources,defaultCourseId,itemId,lexiconQuestionId,localizedResource,otherLanguage,preferredLanguage,track,unitId} from './learn-service';
import type {Register} from './learn-service';

const context=z.union([itemId,z.string().regex(/^U\d{2}-B\d{2}$/)]);
const trackChoice=z.enum(['grammar','vocabulary','kanji','reading','listening','mock']);
const position=z.object({view:z.enum(['unit','item','batch','practice']),unitId,itemId:itemId.optional(),contextId:context.optional()}).strict();
const itemIds=z.array(itemId).min(1).max(40);
const freshFlag=z.boolean().optional();
const answer=z.object({...answerFields,questionId:lexiconQuestionId}).strict();
const saveInput=z.object({track,itemIds,deckId:z.uuid().optional(),courseId:courseIdSchema.optional()}).strict();

export function registerLexicon(register:Register,store:Store,resourcePath:string,saveCards:StudyStore['saveCourseCards']){
 const resources=createLearnResources(resourcePath);
 const get=(value:unknown,language=preferredLanguage(store))=>{
  const id=defaultCourseId.parse(value),read=(locale:LearnLanguage)=>resources.lexicon(id,locale);
  const primary=localizedResource(read,language)??localizedResource(read,otherLanguage(language));
  if(!primary)throw Error('Materi Kosakata/Kanji tidak lengkap. Instal ulang aplikasi.');
  return new LexiconStore(store.db,primary.resource.inventory,primary.resource.resource,primary.language,localizedResource(read,otherLanguage(primary.language)));
 };
 register('lexicon:state',id=>get(id).state());
 register('lexicon:select',(value,id)=>get(id).select(trackChoice.parse(value)));
 register('lexicon:position',(value,raw,courseId)=>get(courseId).position(track.parse(value),position.parse(raw)));
 register('lexicon:catalog',(value,id)=>get(id).catalog(track.parse(value)));
 register('lexicon:unit',(value,id,courseId)=>get(courseId).unit(track.parse(value),unitId.parse(id)));
 register('lexicon:item',(value,id,courseId)=>get(courseId).item(track.parse(value),itemId.parse(id)));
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
