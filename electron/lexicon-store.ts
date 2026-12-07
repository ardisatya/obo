import type Database from 'better-sqlite3';
import {randomUUID} from 'node:crypto';
import type {LearnAnswerInput,LearnCourse,LearnLanguage,LearnQuestionKey} from '../src/learn-shared';
import type {ItemTrack,KanjiVocabLink,LearnTrack,LexiconAuthored,LexiconResource,LexiconItem,LexiconUnit,LexiconPractice,LexiconSearchHit,TrackCatalog,TrackState,TrackPosition,ItemProgress} from '../src/lexicon-shared';
import type {CourseCardDraft} from '../src/study-shared';
import {gradeProduction} from './learn-grader';
import {makePracticeSnapshot,practiceText} from './learn-store';
import type {Localized,PracticeSnapshot,PracticeText} from './learn-store';
import {resolveKanjiConfusables,resolveKanjiStructure,type CourseKanjiEntry} from '../src/utils/kanji-structure';

type Inventory=Pick<LearnCourse,'courseId'|'units'|'vocabulary'|'kanji'>;
export type LexiconContent={inventory:Inventory;resource:LexiconResource};
type Snapshot=PracticeText & Partial<Pick<PracticeSnapshot,'language'|'translation'>> & {itemIds:string[]};
type Session={id:string;track:ItemTrack;contextId:string;snapshot:string;completedAt:string|null};
type Answer={submissionId:string;sessionId:string;questionId:string;optionId:string;correct:number;response?:string|null};

const sessionLabel=(language:LearnLanguage,number:number)=>language==='en'?`Session ${number}`:`Sesi ${number}`;
const plain=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');

/** Interleaved Fisher-Yates shuffle so vocabulary practice never follows headword order or repeats the same word back-to-back. */
function interleavedShuffleQuestions(questions:LearnQuestionKey[]):LearnQuestionKey[]{
 if(questions.length<=2)return questions;
 const owner=(q:LearnQuestionKey)=>q.objectiveId??q.id.split('-Q')[0];
 const groups=new Map<string,LearnQuestionKey[]>();
 for(const q of questions){
  const key=owner(q);
  const bucket=groups.get(key)??[];
  bucket.push(q);
  groups.set(key,bucket);
 }
 if(groups.size<2)return questions;
 const shuffle=<T,>(arr:T[])=>{
  const copy=[...arr];
  for(let i=copy.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
 };
 const buckets=[...groups.entries()].map(([key,list])=>({key,list:shuffle(list)}));
 const result:LearnQuestionKey[]=[];
 let lastKey='';
 while(result.length<questions.length){
  const active=buckets.filter(b=>b.list.length>0);
  const nonAdjacent=active.filter(b=>b.key!==lastKey);
  const candidates=nonAdjacent.length?nonAdjacent:active;
  const maxRem=Math.max(...candidates.map(b=>b.list.length));
  // Prefer buckets with highest remaining count (with random tie-breaking) so late pairs stay separated
  const top=candidates.filter(b=>b.list.length===maxRem);
  const picked=top[Math.floor(Math.random()*top.length)];
  result.push(picked.list.shift()!);
  lastKey=picked.key;
 }
 // Guarantee the shuffled sequence differs from original headword order when possible
 if(result.every((q,i)=>q.id===questions[i].id)&&result.length>=2){
  const swapIdx=result.findIndex((q,i)=>i>0&&owner(q)!==owner(result[0]));
  if(swapIdx>0)[result[0],result[swapIdx]]=[result[swapIdx],result[0]];
 }
 return result;
}

function buildTypedReadingQuestion(
 id:string,
 item:{id:string;term:string;reading:string;meaning:string},
 language:LearnLanguage,
):LearnQuestionKey{
 const meaning=item.meaning.split(';')[0].trim();
 return {
  id,
  kind:'production',
  objectiveId:item.id,
  prompt:language==='en'
   ?`Type the hiragana reading of 「${item.term}」 (“${meaning}”).`
   :`Ketik bacaan hiragana dari 「${item.term}」 (“${meaning}”).`,
  stem:item.term,
  skill:'form',
  hideFurigana:true,
  options:[],
  correctOptionId:'',
  productionKey:{
   mode:'cued-completion',
   template:[{before:`${item.term} → `,after:''}],
   cues:[language==='en'?`Meaning: ${meaning}`:`Arti: ${meaning}`],
   hint:language==='en'?'Type in hiragana (or use Romaji → Hiragana).':'Ketik dalam hiragana (atau pakai tombol Romaji → Hiragana).',
   accepted:[[item.reading]],
   sample:item.reading,
  },
  explanation:language==='en'
   ?`${item.term} is read ${item.reading} (“${meaning}”).`
   :`${item.term} dibaca ${item.reading} (“${meaning}”).`,
  optionFeedback:{},
 };
}

function buildKanjiTypedReadingQuestion(
 id:string,
 item:LexiconAuthored,
 language:LearnLanguage,
):LearnQuestionKey|null{
 const ex=item.examples.find(e=>e.word&&e.reading&&/\p{Script=Han}/u.test(e.word));
 if(!ex||!ex.word||!ex.reading)return null;
 const meaning=item.meaning.split(';')[0].trim();
 const cleanSentence=plain(ex.ja);
 const cues=[
  language==='en'?`Kanji ${item.term} (${meaning})`:`Kanji ${item.term} (${meaning})`,
  ...(ex.translation?[ex.translation]:[]),
 ];
 return {
  id,
  kind:'production',
  objectiveId:item.id,
  prompt:language==='en'
   ?`Type the hiragana reading of 「${ex.word}」 in this sentence.`
   :`Ketik bacaan hiragana dari 「${ex.word}」 pada kalimat berikut.`,
  stem:cleanSentence,
  skill:'form',
  hideFurigana:true,
  options:[],
  correctOptionId:'',
  productionKey:{
   mode:'cued-completion',
   template:[{before:`${ex.word} → `,after:''}],
   cues,
   hint:language==='en'?'Type in hiragana (or use Romaji → Hiragana).':'Ketik dalam hiragana (atau pakai tombol Romaji → Hiragana).',
   accepted:[[ex.reading]],
   sample:ex.reading,
  },
  explanation:language==='en'
   ?`In 「${cleanSentence}」, ${ex.word} is read ${ex.reading} (kanji ${item.term}: ${meaning}).`
   :`Pada 「${cleanSentence}」, ${ex.word} dibaca ${ex.reading} (kanji ${item.term}: ${meaning}).`,
  optionFeedback:{},
 };
}

function buildCourseKanjiEntries({inventory,resource}:LexiconContent):CourseKanjiEntry[]{
 const authoredMap=new Map(resource.items.filter(x=>x.track==='kanji').map(x=>[x.id,x]));
 return inventory.kanji.map(k=>{
  const authored=authoredMap.get(k.id);
  return {id:k.id,unitId:k.unitId,character:k.character,meaning:authored?.meaning||k.meaningEn,available:Boolean(authored)};
 });
}

function buildKanjiConfusableQuestion(
 id:string,
 item:LexiconAuthored,
 courseKanji:CourseKanjiEntry[],
 language:LearnLanguage,
):LearnQuestionKey|null{
 const confusables=resolveKanjiConfusables(item.term,courseKanji,3);
 if(!confusables.length)return null;
 const distractorEntries=confusables.slice(0,2);
 const usedChars=new Set([item.term,...distractorEntries.map(c=>c.term)]);
 // Fill up to 4 options using nearby kanji from the same unit or course
 const fillers=courseKanji
  .filter(k=>!usedChars.has(k.character))
  .sort((a,b)=>Number(b.unitId===item.unitId)-Number(a.unitId===item.unitId)||a.id.localeCompare(b.id));
 const optionsPool:[string,string,string][]=[
  ['A',item.term,language==='en'?`Correct — ${item.term} means “${item.meaning}”.`:`Benar — ${item.term} berarti “${item.meaning}”.`],
 ];
 const letters=['B','C','D'];
 let li=0;
 for(const conf of distractorEntries){
  if(li>=letters.length)break;
  optionsPool.push([letters[li++],conf.term,language==='en'?`${conf.term} means “${conf.meaning}”. ${conf.hintEn}`:`${conf.term} berarti “${conf.meaning}”. ${conf.hint}`]);
 }
 for(const filler of fillers){
  if(li>=letters.length)break;
  optionsPool.push([letters[li++],filler.character,language==='en'?`${filler.character} means “${filler.meaning}”, not “${item.meaning}”.`:`${filler.character} berarti “${filler.meaning}”, bukan “${item.meaning}”.`]);
 }
 if(optionsPool.length<4)return null;

 const optionFeedback:Record<string,string>={};
 for(const [optId,,fb] of optionsPool)optionFeedback[optId]=fb;
 const leadHint=language==='en'?distractorEntries[0].hintEn:distractorEntries[0].hint;

 return {
  id,
  kind:'mcq',
  objectiveId:item.id,
  skill:'recognition',
  hideFurigana:true,
  prompt:language==='en'
   ?'Look closely at similar shapes — choose the kanji that matches this meaning.'
   :'Perhatikan bentuk yang mirip — pilih kanji yang sesuai dengan arti berikut.',
  stem:item.meaning,
  options:optionsPool.map(([optId,text])=>({id:optId,text})),
  correctOptionId:'A',
  explanation:language==='en'
   ?`${item.term} means “${item.meaning}”. ${leadHint}`
   :`${item.term} berarti “${item.meaning}”. ${leadHint}`,
  optionFeedback,
 };
}

function buildKanjiUnitReviewContent(
 {inventory,resource}:LexiconContent,
 language:LearnLanguage,
 unitId:string,
){
 if(!resource.readyUnits.includes(unitId))return undefined;
 const unit=inventory.units.find(u=>u.id===unitId);
 if(!unit)return undefined;
 const authored=resource.items.filter(item=>item.track==='kanji'&&item.unitId===unitId);
 if(!authored.length)return undefined;

 const courseKanji=buildCourseKanjiEntries({inventory,resource});
 const targetTotal=Math.min(15,Math.max(authored.length,authored.length*2));
 const questions:LearnQuestionKey[]=[];
 const usedItemIds:string[]=[];
 const pushItem=(id:string)=>{if(!usedItemIds.includes(id))usedItemIds.push(id);};

 // 1. Typed contextual reading production questions (up to 4 for 5-kanji N5 units, up to 5 for 10-kanji N4 units)
 const maxProd=Math.min(authored.length>=8?5:4,authored.length);
 const step=maxProd?Math.max(1,Math.floor(authored.length/maxProd)):1;
 const prodIds=new Set<string>();
 for(let i=0;i<authored.length&&prodIds.size<maxProd;i+=step){
  const item=authored[i];
  const typed=buildKanjiTypedReadingQuestion(`${unitId}-VR-Q${questions.length+1}`,item,language);
  if(!typed)continue;
  prodIds.add(item.id);
  pushItem(item.id);
  questions.push(typed);
 }

 // 2. Up to 2 visual confusable discrimination MCQs using look-alike kanji peers as smart distractors
 const confIds=new Set<string>();
 for(const item of authored){
  if(confIds.size>=2||questions.length>=targetTotal)break;
  const disc=buildKanjiConfusableQuestion(`${unitId}-VR-Q${questions.length+1}`,item,courseKanji,language);
  if(!disc)continue;
  confIds.add(item.id);
  pushItem(item.id);
  questions.push(disc);
 }

 // 3. Add authored Q1/Q2 across all kanji in the unit until targetTotal is reached
 for(const item of authored){
  if(questions.length>=targetTotal)break;
  const base=prodIds.has(item.id)?(item.questions[1]??item.questions[0]):(item.questions[0]??item.questions[1]);
  if(!base)continue;
  pushItem(item.id);
  questions.push({...base,id:`${unitId}-VR-Q${questions.length+1}`,objectiveId:item.id});
 }
 for(const item of authored){
  if(questions.length>=targetTotal)break;
  const base=prodIds.has(item.id)?item.questions[0]:item.questions[1];
  if(!base)continue;
  pushItem(item.id);
  questions.push({...base,id:`${unitId}-VR-Q${questions.length+1}`,objectiveId:item.id});
 }

 const title=language==='en'
  ?`Unit ${unitId.slice(1)} Kanji Mini-Review · ${unit.title}`
  :`Mini-review Kanji Unit ${unitId.slice(1)} · ${unit.title}`;
 return {language,title,itemIds:usedItemIds,questions};
}

function buildUnitReviewContent(
 {inventory,resource}:LexiconContent,
 language:LearnLanguage,
 track:ItemTrack,
 unitId:string,
){
 if(track==='kanji')return buildKanjiUnitReviewContent({inventory,resource},language,unitId);
 if(track!=='vocabulary'||!resource.readyUnits.includes(unitId))return undefined;
 const unit=inventory.units.find(u=>u.id===unitId);
 if(!unit)return undefined;
 const authored=resource.items.filter(item=>item.track==='vocabulary'&&item.unitId===unitId);
 if(!authored.length)return undefined;

 const kanjiItems=authored.filter(item=>/\p{Script=Han}/u.test(item.term)&&item.reading);
 const questions:LearnQuestionKey[]=[];
 const usedItemIds:string[]=[];
 const pushItem=(id:string)=>{if(!usedItemIds.includes(id))usedItemIds.push(id);};

 // 1. Up to 5 typed kanji reading production questions spread across the unit
 const prodCount=Math.min(5,kanjiItems.length);
 const step=prodCount?Math.max(1,Math.floor(kanjiItems.length/prodCount)):1;
 const prodIds=new Set<string>();
 for(let i=0;i<kanjiItems.length&&prodIds.size<prodCount;i+=step){
  const item=kanjiItems[i];
  prodIds.add(item.id);
  pushItem(item.id);
  questions.push(buildTypedReadingQuestion(`${unitId}-VR-Q${questions.length+1}`,item,language));
 }

 // 2. Up to 5 Q1 reading/meaning MCQs from remaining items
 const remaining=authored.filter(item=>!prodIds.has(item.id));
 const q1Step=Math.max(1,Math.floor(remaining.length/5));
 const q1Ids=new Set<string>();
 for(let i=0;i<remaining.length&&q1Ids.size<5;i+=q1Step){
  const item=remaining[i];
  const base=item.questions[0];
  if(!base)continue;
  q1Ids.add(item.id);
  pushItem(item.id);
  questions.push({...base,id:`${unitId}-VR-Q${questions.length+1}`,objectiveId:item.id});
 }

 // 3. Fill up to 15 total questions with Q2 context questions
 const pool=[...remaining.filter(item=>!q1Ids.has(item.id)),...authored];
 for(const item of pool){
  if(questions.length>=15)break;
  const base=item.questions[1]??item.questions[0];
  if(!base)continue;
  pushItem(item.id);
  questions.push({...base,id:`${unitId}-VR-Q${questions.length+1}`,objectiveId:item.id});
 }

 const title=language==='en'
  ?`Unit ${unitId.slice(1)} Mini-Review · ${unit.title}`
  :`Mini-review Unit ${unitId.slice(1)} · ${unit.title}`;
 return {language,title,itemIds:usedItemIds,questions};
}

function buildWeakPracticeContent(
 {inventory,resource}:LexiconContent,
 language:LearnLanguage,
 track:ItemTrack,
 unitId:string,
 weakIds:string[],
){
 if(!resource.readyUnits.includes(unitId)||!weakIds.length)return undefined;
 const unit=inventory.units.find(u=>u.id===unitId);
 if(!unit)return undefined;
 const selected=weakIds
  .map(id=>resource.items.find(item=>item.track===track&&item.unitId===unitId&&item.id===id))
  .filter((x):x is NonNullable<typeof x>=>Boolean(x))
  .slice(0,10);
 if(!selected.length)return undefined;
 const questions:LearnQuestionKey[]=[];
 selected.forEach((item,index)=>{
  if(track==='kanji'){
   const typed=index%2===0?buildKanjiTypedReadingQuestion(`${unitId}-WEAK-Q${questions.length+1}`,item,language):null;
   if(typed)questions.push(typed);
   else if(item.questions[0])questions.push({...item.questions[0],id:`${unitId}-WEAK-Q${questions.length+1}`,objectiveId:item.id});
   if(item.questions[1])questions.push({...item.questions[1],id:`${unitId}-WEAK-Q${questions.length+1}`,objectiveId:item.id});
   return;
  }
  const hasKanji=/\p{Script=Han}/u.test(item.term)&&Boolean(item.reading);
  if(track==='vocabulary'&&hasKanji&&index%2===0){
   questions.push(buildTypedReadingQuestion(`${unitId}-WEAK-Q${questions.length+1}`,item,language));
  }else if(item.questions[0]){
   questions.push({...item.questions[0],id:`${unitId}-WEAK-Q${questions.length+1}`,objectiveId:item.id});
  }
  if(item.questions[1]){
   questions.push({...item.questions[1],id:`${unitId}-WEAK-Q${questions.length+1}`,objectiveId:item.id});
  }
 });
 const title=track==='kanji'
  ?(language==='en'?`Review Weak Kanji · Unit ${unitId.slice(1)}`:`Latih Kanji Lemah · Unit ${unitId.slice(1)}`)
  :(language==='en'?`Review Weak Words · Unit ${unitId.slice(1)}`:`Latih Kata Lemah · Unit ${unitId.slice(1)}`);
 return {language,title,itemIds:selected.map(i=>i.id),questions};
}

function practiceContent(
 content:LexiconContent,
 language:LearnLanguage,
 track:ItemTrack,
 context:string,
 weakIds?:string[],
){
 const {inventory,resource}=content;
 const authored=resource.items.filter(item=>item.track===track);
 const item=authored.find(item=>item.id===context);
 if(item)return {language,title:item.term,itemIds:[item.id],questions:item.questions.map(q=>({...q,objectiveId:item.id}))};
 const vrMatch=/^(U\d{2})-VR$/.exec(context);
 if(vrMatch)return buildUnitReviewContent(content,language,track,vrMatch[1]);
 const weakMatch=/^(U\d{2})-WEAK$/.exec(context);
 if(weakMatch)return buildWeakPracticeContent(content,language,track,weakMatch[1],weakIds??[]);
 const match=/^(U\d{2})-B(\d{2})$/.exec(context);
 if(!match||!resource.readyUnits.includes(match[1]))return undefined;
 const unit=inventory.units.find(unit=>unit.id===match[1]),number=Number(match[2]);
 if(!unit||number<1)return undefined;
 const items=inventory[track].filter(item=>item.unitId===unit.id).slice((number-1)*5,number*5);
 const questions=items.map(entry=>authored.find(a=>a.id===entry.id)?.questions.map(q=>({...q,objectiveId:entry.id})));
 if(!items.length||!questions.every(keys=>keys!==undefined))return undefined;
 return {language,title:`${unit.title} · ${sessionLabel(language,number)}`,itemIds:items.map(item=>item.id),questions:questions.flat()};
}

export class LexiconStore{
 constructor(private db:Database.Database,private inventory:Inventory,private resource:LexiconResource,private language:LearnLanguage='id',private alternate?:Localized<LexiconContent>){}
 private authored(track:ItemTrack,id:string){return this.resource.items.find(x=>x.track===track&&x.id===id);}
 private originals(track:ItemTrack){return this.inventory[track];}
 private savedItemIds(track:ItemTrack):Set<string>{
  const rows=this.db.prepare('SELECT DISTINCT itemId FROM study_course_sources WHERE courseId=? AND track=?').all(this.inventory.courseId,track) as {itemId:string}[];
  return new Set(rows.map(r=>r.itemId));
 }
 private relatedVocabForKanji(kanjiChar:string,kanjiUnitId:string):KanjiVocabLink[]{
  const authoredMap=new Map(this.resource.items.filter(x=>x.track==='vocabulary').map(x=>[x.id,x]));
  const matches:Array<{rank:number;link:KanjiVocabLink}>=[];
  const seen=new Set<string>();
  for(const vocab of this.inventory.vocabulary){
   if(!vocab.term.includes(kanjiChar))continue;
   if(seen.has(vocab.term))continue;
   seen.add(vocab.term);
   const authored=authoredMap.get(vocab.id);
   const available=Boolean(authored);
   const sameUnit=vocab.unitId===kanjiUnitId;
   const rank=(sameUnit?0:available?10:20)+Math.min(9,[...vocab.term].length);
   matches.push({
    rank,
    link:{
     itemId:vocab.id,
     unitId:vocab.unitId,
     term:vocab.term,
     reading:authored?.reading||vocab.reading,
     meaning:authored?.meaning||vocab.meaningEn,
     available,
    },
   });
  }
  matches.sort((a,b)=>a.rank-b.rank||a.link.unitId.localeCompare(b.link.unitId)||a.link.itemId.localeCompare(b.link.itemId));
  return matches.slice(0,6).map(m=>m.link);
 }
 private kanjiEntriesCache?:CourseKanjiEntry[];
 private courseKanjiEntries():CourseKanjiEntry[]{
  if(!this.kanjiEntriesCache){
   this.kanjiEntriesCache=buildCourseKanjiEntries({inventory:this.inventory,resource:this.resource});
  }
  return this.kanjiEntriesCache;
 }
 private kanjiStructureFields(kanjiChar:string,unitId:string){
  const entries=this.courseKanjiEntries();
  const structure=resolveKanjiStructure(kanjiChar,unitId,entries);
  const confusables=resolveKanjiConfusables(kanjiChar,entries,3);
  return {
   ...(structure.atomic?{atomicKanji:true}:{}),
   ...(structure.components.length?{components:structure.components}:{}),
   ...(structure.componentUsedIn.length?{componentUsedIn:structure.componentUsedIn}:{}),
   ...(confusables.length?{confusables}:{}),
  };
 }
 item(track:ItemTrack,id:string,saved?:Set<string>):LexiconItem{
  const original=this.originals(track).find(x=>x.id===id);if(!original)throw Error('Materi tidak ditemukan.');
  const inFlashcards=(saved??this.savedItemIds(track)).has(id);
  const authored=this.authored(track,id);
  const kanjiExtras=track==='kanji'?(()=>{
   const ch=(original as LearnCourse['kanji'][number]).character;
   const relatedVocab=this.relatedVocabForKanji(ch,original.unitId);
   return {...(relatedVocab.length?{relatedVocab}:{}),...this.kanjiStructureFields(ch,original.unitId)};
  })():{};
  if(authored){const {questions,...safe}=authored;return {...safe,...kanjiExtras,inFlashcards,available:true,questionCount:questions.length};}
  const word=original as LearnCourse['vocabulary'][number],kanji=original as LearnCourse['kanji'][number];
  return {id,track,unitId:original.unitId,term:track==='kanji'?kanji.character:word.term,reading:track==='kanji'?'':word.reading,meaning:original.meaningEn,sourceMeaningEn:original.meaningEn,inFlashcards,available:false,usage:'',examples:track==='kanji'?[{word:kanji.example,reading:kanji.reading,ja:kanji.example,translation:''}]:[],questionCount:0,...(track==='kanji'?{on:kanji.on,kun:kanji.kun,...kanjiExtras}:{})};
 }
 private progress(track:ItemTrack):Record<string,ItemProgress>{
  const marks=this.db.prepare('SELECT * FROM learn_track_items WHERE courseId=? AND track=?').all(this.inventory.courseId,track) as {itemId:string;readAt:string|null;completedAt:string|null}[];
  const sessions=this.db.prepare('SELECT * FROM learn_track_sessions WHERE courseId=? AND track=? ORDER BY rowid DESC').all(this.inventory.courseId,track) as Session[];
  const attempts=sessions.map(s=>({contextId:s.contextId,snapshot:JSON.parse(s.snapshot) as Snapshot,answers:this.answers(s.id)}));
  return Object.fromEntries(this.originals(track).map(item=>{
   const mark=marks.find(m=>m.itemId===item.id),scores:number[]=[];
   for(const attempt of attempts){
    if(!attempt.snapshot.itemIds.includes(item.id))continue;
    // Unit mini-reviews are cumulative checks; batch/individual/weak sessions update item mastery scores
    if(attempt.contextId.endsWith('-VR'))continue;
    const questions=attempt.snapshot.questions.filter(q=>q.id.startsWith(item.id+'-Q')||q.objectiveId===item.id);
    if(questions.length>=2&&questions.every(q=>attempt.answers.some(a=>a.questionId===q.id))){
     scores.push(Math.round(100*attempt.answers.filter(a=>questions.some(q=>q.id===a.questionId)&&a.correct).length/questions.length));
    }
   }
   const completed=!!mark?.completedAt,latest=scores[0]??null,best=scores.length?Math.max(...scores):null;
   const mastered=completed&&best===100,needsReview=completed&&best!==null&&best<100;
   return [item.id,{read:!!mark?.readAt,completed,mastered,needsReview,latest,best}];
  }));
 }
 catalog(track:ItemTrack):TrackCatalog{
  const progress=this.progress(track),items=this.originals(track);
  const allProgress=Object.values(progress);
  return {
   track,
   completed:allProgress.filter(x=>x.completed).length,
   mastered:allProgress.filter(x=>x.mastered).length,
   needsReview:allProgress.filter(x=>x.needsReview).length,
   availableTotal:this.resource.items.filter(x=>x.track===track).length,
   total:items.length,
   units:this.inventory.units.map(u=>{
    const unitItems=items.filter(x=>x.unitId===u.id);
    return {
     id:u.id,title:u.title,total:unitItems.length,
     completed:unitItems.filter(x=>progress[x.id].completed).length,
     mastered:unitItems.filter(x=>progress[x.id].mastered).length,
     needsReview:unitItems.filter(x=>progress[x.id].needsReview).length,
     available:this.resource.readyUnits.includes(u.id),
    };
   }),
  };
 }
 private unitReviewSummary(track:ItemTrack,unitId:string){
  if(!this.resource.readyUnits.includes(unitId))return undefined;
  const authoredCount=this.resource.items.filter(x=>x.track===track&&x.unitId===unitId).length;
  if(!authoredCount)return undefined;
  const reviewId=`${unitId}-VR`;
  const rows=this.db.prepare('SELECT id,snapshot,completedAt FROM learn_track_sessions WHERE courseId=? AND track=? AND contextId=? ORDER BY rowid DESC').all(this.inventory.courseId,track,reviewId) as {id:string;snapshot:string;completedAt:string|null}[];
  const scores:number[]=[];
  for(const row of rows){
   if(!row.completedAt)continue;
   const snap=JSON.parse(row.snapshot) as Snapshot;
   const ans=this.answers(row.id);
   if(snap.questions.length)scores.push(Math.round(100*ans.filter(a=>a.correct).length/snap.questions.length));
  }
  const inProgress=Boolean(rows[0]&&!rows[0].completedAt);
  const questionCount=track==='kanji'?Math.min(15,Math.max(authoredCount,authoredCount*2)):15;
  return {id:reviewId,latest:scores[0]??null,best:scores.length?Math.max(...scores):null,questionCount,inProgress};
 }
 unit(track:ItemTrack,id:string):LexiconUnit{
  const unit=this.inventory.units.find(u=>u.id===id);if(!unit)throw Error('Unit tidak ditemukan.');
  const saved=this.savedItemIds(track);
  const items=this.originals(track).filter(x=>x.unitId===id).map(x=>this.item(track,x.id,saved)),batches=[];
  const started=this.db.prepare('SELECT DISTINCT contextId FROM learn_track_sessions WHERE courseId=? AND track=?').all(this.inventory.courseId,track) as {contextId:string}[];
  if(this.resource.readyUnits.includes(id))for(let at=0;at<items.length;at+=5){const batchId=`${id}-B${String(at/5+1).padStart(2,'0')}`;batches.push({id:batchId,title:sessionLabel(this.language,at/5+1),itemIds:items.slice(at,at+5).map(x=>x.id),practiceStarted:started.some(s=>s.contextId===batchId)});}
  const progress=this.progress(track);
  const unitReview=this.unitReviewSummary(track,id);
  const weakItemIds=items.filter(x=>x.available&&progress[x.id]?.needsReview).map(x=>x.id);
  return {unit,items,batches,progress,...(unitReview?{unitReview}:{}),weakItemIds};
 }
 search(track:ItemTrack,rawQuery:string):LexiconSearchHit[]{
  const q=rawQuery.normalize('NFKC').trim().toLocaleLowerCase();
  if(!q)return [];
  const toHira=(text:string)=>text.replace(/[\u30A1-\u30F6]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60));
  const qHira=toHira(q);
  const progress=this.progress(track),saved=this.savedItemIds(track);
  const unitTitles=new Map(this.inventory.units.map(u=>[u.id,u.title]));
  const unitIndex=new Map<string,number>();
  const hits:{rank:number;hit:LexiconSearchHit}[]=[];
  for(const orig of this.originals(track)){
   const idx=unitIndex.get(orig.unitId)??0;
   unitIndex.set(orig.unitId,idx+1);
   const entry=this.item(track,orig.id,saved);
   const termL=entry.term.normalize('NFKC').toLocaleLowerCase();
   const readingL=entry.reading.normalize('NFKC').toLocaleLowerCase();
   const meaningL=entry.meaning.toLocaleLowerCase();
   const enL=entry.sourceMeaningEn.toLocaleLowerCase();
   const posL=(entry.guide?.pos??'').toLocaleLowerCase();
   const onHira=toHira((entry.on??'').normalize('NFKC').toLocaleLowerCase());
   const kunHira=toHira((entry.kun??'').normalize('NFKC').toLocaleLowerCase());
   const exWords=entry.examples.map(e=>`${e.word??''} ${e.reading??''}`.normalize('NFKC').toLocaleLowerCase()).join(' ');
   let rank=0;
   if(termL===q||readingL===q)rank=1;
   else if(termL.startsWith(q)||readingL.startsWith(q))rank=2;
   else if(meaningL.startsWith(q)||enL.startsWith(q)||(track==='kanji'&&(onHira.includes(qHira)||kunHira.includes(qHira))))rank=3;
   else if(termL.includes(q)||readingL.includes(q)||meaningL.includes(q)||enL.includes(q)||posL===q||(track==='kanji'&&exWords.includes(q)))rank=4;
   if(!rank)continue;
   const batchId=this.resource.readyUnits.includes(entry.unitId)?`${entry.unitId}-B${String(Math.floor(idx/5)+1).padStart(2,'0')}`:undefined;
   hits.push({
    rank,
    hit:{
     id:entry.id,unitId:entry.unitId,unitTitle:unitTitles.get(entry.unitId)??entry.unitId,
     ...(batchId?{batchId}:{}),
     term:entry.term,reading:entry.reading,meaning:entry.meaning,
     ...(entry.on?{on:entry.on}:{}),
     ...(entry.kun?{kun:entry.kun}:{}),
     ...(entry.guide?.pos?{pos:entry.guide.pos}:{}),
     available:entry.available,inFlashcards:!!entry.inFlashcards,
     progress:progress[entry.id],
    },
   });
  }
  hits.sort((a,b)=>a.rank-b.rank||a.hit.id.localeCompare(b.hit.id));
  return hits.slice(0,40).map(x=>x.hit);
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
 private itemTitleMap(track:ItemTrack){
  return new Map(this.resource.items.filter(x=>x.track===track).map(x=>[x.id,`${x.term} (${x.meaning.split(';')[0].trim()})`]));
 }
 practice(sessionId:string,language=this.language):LexiconPractice{
  const session=this.session(sessionId),stored=JSON.parse(session.snapshot) as Snapshot,answers=this.answers(session.id);
  const snapshot={...stored,language:stored.language??'id'};
  return {id:session.id,contextId:session.contextId,track:session.track,itemIds:snapshot.itemIds,...practiceText(snapshot,language,answers,this.itemTitleMap(session.track)),completed:!!session.completedAt,score:session.completedAt?Math.round(100*answers.filter(a=>a.correct).length/snapshot.questions.length):null};
 }
 start(track:ItemTrack,context:string,fresh=false,language=this.language):LexiconPractice{
  const prior=this.db.prepare('SELECT * FROM learn_track_sessions WHERE courseId=? AND track=? AND contextId=? ORDER BY rowid DESC LIMIT 1').get(this.inventory.courseId,track,context) as Session|undefined;
  // Existing snapshots remain resumable even when a later source revision changes the lesson.
  // For WEAK drills, if the previous session is already completed, always start a fresh set of current weak words.
  const reusePrior=prior&&!fresh&&!(context.endsWith('-WEAK')&&prior.completedAt);
  if(reusePrior)return this.practice(prior.id,language);
  const weakMatch=/^(U\d{2})-WEAK$/.exec(context);
  const weakIds=weakMatch?this.originals(track).filter(x=>x.unitId===weakMatch[1]&&this.progress(track)[x.id]?.needsReview).map(x=>x.id):undefined;
  const content=practiceContent({inventory:this.inventory,resource:this.resource},this.language,track,context,weakIds);
  if(!content)throw Error(weakMatch?(track==='kanji'?'Tidak ada kanji yang perlu diulang di unit ini.':'Tidak ada kata yang perlu diulang di unit ini.'):'Latihan untuk materi referensi belum tersedia.');
  const alternate=this.alternate&&practiceContent(this.alternate.resource,this.alternate.language,track,context,weakIds);
  const {itemIds,...rawPrimary}=content;
  const shouldInterleave=(track==='vocabulary'||track==='kanji')&&rawPrimary.questions.length>2;
  const primary=shouldInterleave?{...rawPrimary,questions:interleavedShuffleQuestions(rawPrimary.questions)}:rawPrimary;
  const translation=alternate?{title:alternate.title,language:alternate.language,questions:alternate.questions}:undefined;
  const snapshot:Snapshot={...makePracticeSnapshot(primary,translation,{shuffleQuestions:false}),itemIds},id=randomUUID();
  this.db.prepare('INSERT INTO learn_track_sessions(id,courseId,track,contextId,contentVersion,snapshot,createdAt) VALUES(?,?,?,?,?,?,?)').run(id,this.inventory.courseId,track,context,this.resource.version,JSON.stringify(snapshot),new Date().toISOString());
  return this.practice(id,language);
 }
 private session(id:string){const row=this.db.prepare('SELECT * FROM learn_track_sessions WHERE id=? AND courseId=?').get(id,this.inventory.courseId) as Session|undefined;if(!row)throw Error('Sesi tidak ditemukan.');return row;}
 answer(input:LearnAnswerInput,language=this.language):LexiconPractice{
  if(input.courseId!==undefined&&input.courseId!==this.inventory.courseId)throw Error('Sesi tidak ditemukan.');
  return this.db.transaction(()=>{
   const session=this.session(input.sessionId),snapshot=JSON.parse(session.snapshot) as Snapshot;
   const prior=this.db.prepare('SELECT * FROM learn_track_answers WHERE submissionId=?').get(input.submissionId) as Answer|undefined;
   if(prior){
    if(prior.sessionId!==input.sessionId||prior.questionId!==input.questionId)throw Error('Identitas jawaban sudah digunakan.');
    return this.practice(session.id,language);
   }
   const question=snapshot.questions.find(q=>q.id===input.questionId);
   if(!question)throw Error('Soal tidak tersedia dalam sesi ini.');
   if(session.completedAt||this.answers(session.id).some(a=>a.questionId===input.questionId))throw Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');

   const kind=question.kind??'mcq';
   let storedOptionId='';
   let storedResponse:string|null=null;
   let correct=0;

   if(kind==='production'){
    if(!input.inputs?.length)throw Error('Isi jawaban terlebih dahulu.');
    const graded=gradeProduction(question,input.inputs);
    correct=Number(graded.correct);
    storedOptionId='';
    storedResponse=JSON.stringify({inputs:input.inputs});
   }else{
    if(!input.optionId||!question.options.some(o=>o.id===input.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
    storedOptionId=input.optionId;
    correct=Number(question.correctOptionId===input.optionId);
   }

   this.db.prepare('INSERT INTO learn_track_answers(submissionId,sessionId,questionId,optionId,correct,createdAt,response) VALUES(?,?,?,?,?,?,?)').run(
    input.submissionId,session.id,input.questionId,storedOptionId,correct,new Date().toISOString(),storedResponse,
   );
   if(this.answers(session.id).length===snapshot.questions.length){
    this.db.prepare('UPDATE learn_track_sessions SET completedAt=? WHERE id=?').run(new Date().toISOString(),session.id);
   }
   if(!session.contextId.endsWith('-VR')){
    for(const id of snapshot.itemIds)this.sync(session.track,id);
   }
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
  const validSpecialReview=position.view==='practice'&&Boolean(
   position.contextId&&(position.contextId===`${position.unitId}-VR`||position.contextId===`${position.unitId}-WEAK`)
  )&&this.resource.readyUnits.includes(position.unitId);
  if((position.view==='practice'||position.view==='batch')&&!validSpecialReview&&(!position.contextId||(!unit.batches.some(b=>b.id===position.contextId)&&!unit.items.some(x=>x.available&&x.id===position.contextId))))throw Error('Posisi latihan tidak valid.');
  this.db.prepare('INSERT OR REPLACE INTO learn_track_positions VALUES(?,?,?)').run(this.inventory.courseId,track,JSON.stringify(position));
 }
 courseCards(track:ItemTrack,ids:string[]):CourseCardDraft[]{
  if(!ids.length||ids.length>40||new Set(ids).size!==ids.length)throw Error('Pilih 1–40 materi berbeda.');
  return ids.map(id=>{const item=this.authored(track,id);if(!item)throw Error('Materi referensi belum dapat ditambahkan dari kurikulum.');
   return {kind:track,term:item.term,reading:item.reading,meaning:item.meaning,source:{courseId:this.inventory.courseId,track,itemId:id,unitId:item.unitId,version:this.resource.version,title:item.term,on:item.on,kun:item.kun,examples:item.examples.map(e=>({text:e.word??plain(e.ja),reading:e.reading??item.reading,translation:e.translation,sentence:plain(e.ja)}))}};
  });
 }
}
