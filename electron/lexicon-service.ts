import fs from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import type {Store} from './store';
import type {StudyStore} from './study-store';
import {LexiconStore} from './lexicon-store';
import type {LearnCourse} from '../src/learn-shared';
import type {LexiconResource} from '../src/lexicon-shared';
type Register=(name:string,handler:(...args:any[])=>unknown)=>void;
const track=z.enum(['vocabulary','kanji']),item=z.string().regex(/^[VK]\d{3}$/),context=z.string().regex(/^(?:[VK]\d{3}|U\d{2}-B\d{2})$/);
export function registerLexicon(register:Register,store:Store,resourcePath:string,saveCards:StudyStore['saveCourseCards']){
 let lexicon:LexiconStore|undefined;
 const get=()=>{if(!lexicon){const inventory=JSON.parse(fs.readFileSync(path.join(resourcePath,'learn/n5.json'),'utf8')) as LearnCourse,resource=JSON.parse(fs.readFileSync(path.join(resourcePath,'learn/n5-lexicon.json'),'utf8')) as LexiconResource;
  if(resource.courseId!=='jlpt-n5'||resource.sourceSha256!==inventory.source.sha256||!resource.items?.length||!resource.readyUnits?.length)throw Error('Materi Kosakata/Kanji tidak lengkap. Instal ulang aplikasi.');
  lexicon=new LexiconStore(store.db,inventory,resource);}return lexicon;};
 register('lexicon:state',()=>get().state());
 register('lexicon:select',value=>get().select(z.enum(['grammar','vocabulary','kanji']).parse(value)));
 register('lexicon:position',(value,raw)=>get().position(track.parse(value),z.object({view:z.enum(['unit','item','batch','practice']),unitId:z.string().regex(/^U\d{2}$/),itemId:item.optional(),contextId:context.optional()}).strict().parse(raw)));
 register('lexicon:catalog',value=>get().catalog(track.parse(value)));
 register('lexicon:unit',(value,id)=>get().unit(track.parse(value),z.string().regex(/^U\d{2}$/).parse(id)));
 register('lexicon:item',(value,id)=>get().item(track.parse(value),item.parse(id)));
 register('lexicon:markRead',(value,ids)=>get().markRead(track.parse(value),z.array(item).min(1).max(40).parse(ids)));
 register('lexicon:start',(value,id,fresh)=>get().start(track.parse(value),context.parse(id),z.boolean().optional().parse(fresh)));
 register('lexicon:answer',input=>get().answer(z.object({sessionId:z.uuid(),questionId:z.string().regex(/^[VK]\d{3}-Q[12]$/),optionId:z.enum(['a','b','c','d']),submissionId:z.uuid()}).strict().parse(input)));
 register('lexicon:saveCards',raw=>{const input=z.object({track,itemIds:z.array(item).min(1).max(40),deckId:z.uuid().optional()}).strict().parse(raw);return saveCards({deckId:input.deckId,cards:get().courseCards(input.track,input.itemIds)});});
}
