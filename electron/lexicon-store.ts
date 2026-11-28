import type Database from 'better-sqlite3';
import {randomUUID} from 'node:crypto';
import type {LearnAnswerInput,LearnCourse,LearnLanguage} from '../src/learn-shared';
import type {ItemTrack,LearnTrack,LexiconResource,LexiconItem,LexiconUnit,LexiconPractice,TrackCatalog,TrackState,TrackPosition,ItemProgress} from '../src/lexicon-shared';
import type {CourseCardDraft} from '../src/study-shared';
import {makePracticeSnapshot,practiceText} from './learn-store';
import type {Localized,PracticeSnapshot,PracticeText} from './learn-store';
type Inventory=Pick<LearnCourse,'courseId'|'units'|'vocabulary'|'kanji'>;
export type LexiconContent={inventory:Inventory;resource:LexiconResource};
type Snapshot=PracticeText & Partial<Pick<PracticeSnapshot,'language'|'translation'>> & {itemIds:string[]};
type Session={id:string;track:ItemTrack;contextId:string;snapshot:string;completedAt:string|null};
type Answer={submissionId:string;sessionId:string;questionId:string;optionId:string;correct:number};
const sessionLabel=(language:LearnLanguage,number:number)=>language==='en'?`Session ${number}`:`Sesi ${number}`;

function practiceContent({inventory,resource}:LexiconContent,language:LearnLanguage,track:ItemTrack,context:string) {
 const authored=resource.items.filter(item=>item.track===track);
 const item=authored.find(item=>item.id===context);
 if(item)return {language,title:item.term,itemIds:[item.id],questions:item.questions};
 const match=/^(U\d{2})-B(\d{2})$/.exec(context);
 if(!match||!resource.readyUnits.includes(match[1]))return undefined;
 const unit=inventory.units.find(unit=>unit.id===match[1]),number=Number(match[2]);
 if(!unit||number<1)return undefined;
 const items=inventory[track].filter(item=>item.unitId===unit.id).slice((number-1)*5,number*5);
 const questions=items.map(item=>authored.find(entry=>entry.id===item.id)?.questions);
 if(!items.length||!questions.every(keys=>keys!==undefined))return undefined;
 return {language,title:`${unit.title} · ${sessionLabel(language,number)}`,itemIds:items.map(item=>item.id),questions:questions.flat()};
}
const plain=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');
export class LexiconStore{
 constructor(private db:Database.Database,private inventory:Inventory,private resource:LexiconResource,private language:LearnLanguage='id',private alternate?:Localized<LexiconContent>){}
 private authored(track:ItemTrack,id:string){return this.resource.items.find(x=>x.track===track&&x.id===id);}
 private originals(track:ItemTrack){return this.inventory[track];}
 item(track:ItemTrack,id:string):LexiconItem{
  const original=this.originals(track).find(x=>x.id===id);if(!original)throw Error('Materi tidak ditemukan.');
  const authored=this.authored(track,id);
  if(authored){const {questions,...safe}=authored;return {...safe,available:true,questionCount:questions.length};}
  const word=original as LearnCourse['vocabulary'][number],kanji=original as LearnCourse['kanji'][number];
  return {id,track,unitId:original.unitId,term:track==='kanji'?kanji.character:word.term,reading:track==='kanji'?'':word.reading,meaning:original.meaningEn,sourceMeaningEn:original.meaningEn,available:false,usage:'',examples:track==='kanji'?[{word:kanji.example,reading:kanji.reading,ja:kanji.example,translation:''}]:[],questionCount:0,...(track==='kanji'?{on:kanji.on,kun:kanji.kun}:{})};
 }
 private progress(track:ItemTrack):Record<string,ItemProgress>{
  const marks=this.db.prepare('SELECT * FROM learn_track_items WHERE courseId=? AND track=?').all(this.inventory.courseId,track) as {itemId:string;readAt:string|null;completedAt:string|null}[];
  const sessions=this.db.prepare('SELECT * FROM learn_track_sessions WHERE courseId=? AND track=? ORDER BY rowid DESC').all(this.inventory.courseId,track) as Session[];
  const attempts=sessions.map(s=>({snapshot:JSON.parse(s.snapshot) as Snapshot,answers:this.answers(s.id)}));
  return Object.fromEntries(this.originals(track).map(item=>{
   const mark=marks.find(m=>m.itemId===item.id),scores:number[]=[];
   for(const attempt of attempts){if(!attempt.snapshot.itemIds.includes(item.id))continue;const questions=attempt.snapshot.questions.filter(q=>q.id.startsWith(item.id+'-Q'));
    if(questions.length===2&&questions.every(q=>attempt.answers.some(a=>a.questionId===q.id)))scores.push(Math.round(100*attempt.answers.filter(a=>questions.some(q=>q.id===a.questionId)&&a.correct).length/2));
   }
   return [item.id,{read:!!mark?.readAt,completed:!!mark?.completedAt,latest:scores[0]??null,best:scores.length?Math.max(...scores):null}];
  }));
 }
 catalog(track:ItemTrack):TrackCatalog{
  const progress=this.progress(track),items=this.originals(track);
  return {track,completed:Object.values(progress).filter(x=>x.completed).length,availableTotal:this.resource.items.filter(x=>x.track===track).length,total:items.length,units:this.inventory.units.map(u=>({id:u.id,title:u.title,total:items.filter(x=>x.unitId===u.id).length,completed:items.filter(x=>x.unitId===u.id&&progress[x.id].completed).length,available:this.resource.readyUnits.includes(u.id)}))};
 }
 unit(track:ItemTrack,id:string):LexiconUnit{
  const unit=this.inventory.units.find(u=>u.id===id);if(!unit)throw Error('Unit tidak ditemukan.');
  const items=this.originals(track).filter(x=>x.unitId===id).map(x=>this.item(track,x.id)),batches=[];
  const started=this.db.prepare('SELECT DISTINCT contextId FROM learn_track_sessions WHERE courseId=? AND track=?').all(this.inventory.courseId,track) as {contextId:string}[];
  if(this.resource.readyUnits.includes(id))for(let at=0;at<items.length;at+=5){const batchId=`${id}-B${String(at/5+1).padStart(2,'0')}`;batches.push({id:batchId,title:sessionLabel(this.language,at/5+1),itemIds:items.slice(at,at+5).map(x=>x.id),practiceStarted:started.some(s=>s.contextId===batchId)});}
  return {unit,items,batches,progress:this.progress(track)};
 }
 markRead(track:ItemTrack,ids:string[]){
  if(!ids.length||ids.length>40||new Set(ids).size!==ids.length)throw Error('Pilih materi yang valid.');
  for(const id of ids)if(!this.authored(track,id))throw Error('Materi ini baru tersedia sebagai referensi.');
  this.db.transaction(()=>{for(const id of ids){this.db.prepare('INSERT INTO learn_track_items(courseId,track,itemId,readAt) VALUES(?,?,?,?) ON CONFLICT(courseId,track,itemId) DO UPDATE SET readAt=COALESCE(readAt,excluded.readAt)').run(this.inventory.courseId,track,id,new Date().toISOString());this.sync(track,id);}})();
 }
 private sync(track:ItemTrack,id:string){
  const progress=this.progress(track)[id];if(progress?.read&&progress.latest!==null)this.db.prepare('UPDATE learn_track_items SET completedAt=COALESCE(completedAt,?) WHERE courseId=? AND track=? AND itemId=?').run(new Date().toISOString(),this.inventory.courseId,track,id);
 }
 private answers(id:string):Answer[]{return this.db.prepare('SELECT * FROM learn_track_answers WHERE sessionId=? ORDER BY rowid').all(id) as Answer[];}
 practice(sessionId:string,language=this.language):LexiconPractice{
  const session=this.session(sessionId),stored=JSON.parse(session.snapshot) as Snapshot,answers=this.answers(session.id);
  const snapshot={...stored,language:stored.language??'id'};
  return {id:session.id,contextId:session.contextId,track:session.track,itemIds:snapshot.itemIds,...practiceText(snapshot,language,answers),completed:!!session.completedAt,score:session.completedAt?Math.round(100*answers.filter(a=>a.correct).length/snapshot.questions.length):null};
 }
 start(track:ItemTrack,context:string,fresh=false,language=this.language):LexiconPractice{
  const prior=this.db.prepare('SELECT * FROM learn_track_sessions WHERE courseId=? AND track=? AND contextId=? ORDER BY rowid DESC LIMIT 1').get(this.inventory.courseId,track,context) as Session|undefined;
  // Existing snapshots remain resumable even when a later source revision changes the lesson.
  if(prior&&!fresh)return this.practice(prior.id,language);
  const content=practiceContent({inventory:this.inventory,resource:this.resource},this.language,track,context);
  if(!content)throw Error('Latihan untuk materi referensi belum tersedia.');
  const alternate=this.alternate&&practiceContent(this.alternate.resource,this.alternate.language,track,context);
  const {itemIds,...primary}=content;
  const translation=alternate?{title:alternate.title,language:alternate.language,questions:alternate.questions}:undefined;
  const snapshot:Snapshot={...makePracticeSnapshot(primary,translation),itemIds},id=randomUUID();
  this.db.prepare('INSERT INTO learn_track_sessions(id,courseId,track,contextId,contentVersion,snapshot,createdAt) VALUES(?,?,?,?,?,?,?)').run(id,this.inventory.courseId,track,context,this.resource.version,JSON.stringify(snapshot),new Date().toISOString());
  return this.practice(id,language);
 }
 private session(id:string){const row=this.db.prepare('SELECT * FROM learn_track_sessions WHERE id=? AND courseId=?').get(id,this.inventory.courseId) as Session|undefined;if(!row)throw Error('Sesi tidak ditemukan.');return row;}
 answer(input:LearnAnswerInput,language=this.language):LexiconPractice{
  if(input.courseId!==undefined&&input.courseId!==this.inventory.courseId)throw Error('Sesi tidak ditemukan.');
  return this.db.transaction(()=>{
   const session=this.session(input.sessionId),snapshot=JSON.parse(session.snapshot) as Snapshot;
   const prior=this.db.prepare('SELECT * FROM learn_track_answers WHERE submissionId=?').get(input.submissionId) as Answer|undefined;
   if(prior){if(prior.sessionId!==input.sessionId||prior.questionId!==input.questionId||prior.optionId!==input.optionId)throw Error('Identitas jawaban sudah digunakan.');return this.practice(session.id,language);}
   const question=snapshot.questions.find(q=>q.id===input.questionId);
   if(!question||!question.options.some(o=>o.id===input.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
   if(session.completedAt||this.answers(session.id).some(a=>a.questionId===input.questionId))throw Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');
   this.db.prepare('INSERT INTO learn_track_answers VALUES(?,?,?,?,?,?)').run(input.submissionId,session.id,input.questionId,input.optionId,Number(question.correctOptionId===input.optionId),new Date().toISOString());
   if(this.answers(session.id).length===snapshot.questions.length)this.db.prepare('UPDATE learn_track_sessions SET completedAt=? WHERE id=?').run(new Date().toISOString(),session.id);
   for(const id of snapshot.itemIds)this.sync(session.track,id);
   return this.practice(session.id,language);
  })();
 }
 private trackSetting(){return this.inventory.courseId==='jlpt-n5'?'learn-track':`learn-track:${this.inventory.courseId}`;}
 state():TrackState{
  const selected=(this.db.prepare('SELECT value FROM settings WHERE key=?').get(this.trackSetting()) as {value:LearnTrack}|undefined)?.value??'grammar';
  const rows=this.db.prepare('SELECT track,position FROM learn_track_positions WHERE courseId=?').all(this.inventory.courseId) as {track:ItemTrack;position:string}[];
  return {selected,positions:Object.fromEntries(rows.map(x=>[x.track,JSON.parse(x.position)]))};
 }
 select(track:LearnTrack){this.db.prepare('INSERT OR REPLACE INTO settings VALUES(?,?)').run(this.trackSetting(),track);}
 position(track:ItemTrack,position:TrackPosition){
  const unit=this.unit(track,position.unitId);
  if(position.itemId&&!unit.items.some(x=>x.id===position.itemId))throw Error('Materi bukan bagian unit ini.');
  if(position.view==='item'&&!position.itemId)throw Error('Posisi materi tidak lengkap.');
  if(position.view==='batch'){
   const batch=unit.batches.find(b=>b.id===position.contextId);
   if(!batch||(position.itemId&&!batch.itemIds.includes(position.itemId)))throw Error('Materi bukan bagian sesi ini.');
  }
  if((position.view==='practice'||position.view==='batch')&&(!position.contextId||(!unit.batches.some(b=>b.id===position.contextId)&&!unit.items.some(x=>x.available&&x.id===position.contextId))))throw Error('Posisi latihan tidak valid.');
  this.db.prepare('INSERT OR REPLACE INTO learn_track_positions VALUES(?,?,?)').run(this.inventory.courseId,track,JSON.stringify(position));
 }
 courseCards(track:ItemTrack,ids:string[]):CourseCardDraft[]{
  if(!ids.length||ids.length>40||new Set(ids).size!==ids.length)throw Error('Pilih 1–40 materi berbeda.');
  return ids.map(id=>{const item=this.authored(track,id);if(!item)throw Error('Materi referensi belum dapat ditambahkan dari kurikulum.');
   return {kind:track,term:item.term,reading:item.reading,meaning:item.meaning,source:{courseId:this.inventory.courseId,track,itemId:id,unitId:item.unitId,version:this.resource.version,title:item.term,on:item.on,kun:item.kun,examples:item.examples.map(e=>({text:e.word??plain(e.ja),reading:e.reading??item.reading,translation:e.translation,sentence:plain(e.ja)}))}};
  });
 }
}
