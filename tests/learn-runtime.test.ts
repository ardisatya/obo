import {afterEach,expect,it} from 'vitest';
import {createHash,randomUUID} from 'node:crypto';
import {mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {registerLearn} from '../electron/learn-service';
import {registerLexicon} from '../electron/lexicon-service';
import {Store} from '../electron/store';
import {StudyStore} from '../electron/study-store';
import type {LearnCourse,LearnQuestionKey} from '../src/learn-shared';
import type {LexiconResource} from '../src/lexicon-shared';

const n5=JSON.parse(readFileSync('resources/learn/n5.json','utf8')) as LearnCourse;
const lexicon=JSON.parse(readFileSync('resources/learn/n5-lexicon.json','utf8')) as LexiconResource;
const cleanup:(()=>void)[]=[];
afterEach(()=>cleanup.splice(0).forEach(close=>close()));

function setup() {
 const base=new Store(':memory:');
 const directory=mkdtempSync(path.join(os.tmpdir(),'obo-learn-runtime-'));
 mkdirSync(path.join(directory,'learn'));
 cleanup.push(()=>base.db.close(),()=>rmSync(directory,{recursive:true,force:true}));
 const write=(file:string,resource:unknown)=>writeFileSync(path.join(directory,'learn',file),JSON.stringify(resource));
 const handlers=new Map<string,(...args:any[])=>any>();
 const register=(name:string,handler:(...args:any[])=>unknown)=>{handlers.set(name,handler);};
 const drafts:Parameters<StudyStore['saveCourseCards']>[0][]=[];
 registerLearn(register,base,directory);
 const deck=new StudyStore(base.db).createDeck('Course cards');
 registerLexicon(register,base,directory,async input=>{drafts.push(input);return {cards:[],deck,duplicates:0};});
 const call=(name:string,...args:any[])=>handlers.get(name)!(...args);
 return {base,write,call,drafts};
}

function n4Fixture() {
 const grammar={...structuredClone(n5),courseId:'jlpt-n4' as const};
 const vocab={...structuredClone(lexicon),courseId:'jlpt-n4' as const};
 grammar.editorial.contentSha256='matching-n4-generation';
 vocab.editorial={status:'draft',contentSha256:'matching-n4-generation'};
 grammar.units=grammar.units.slice(0,1);
 grammar.objectives=grammar.objectives.filter(objective=>objective.unitId==='U01');
 grammar.vocabulary=grammar.vocabulary.filter(item=>item.unitId==='U01');
 grammar.kanji=grammar.kanji.filter(item=>item.unitId==='U01');
 grammar.reviews=[];
 vocab.readyUnits=['U01'];
 vocab.items=vocab.items.filter(item=>item.unitId==='U01');
 return {grammar,vocab};
}

function translate(questions:LearnQuestionKey[]) {
 questions.reverse();
 for(const question of questions) {
  question.prompt='English prompt '+question.id;
  question.stem='English stem '+question.id;
  question.explanation='English explanation';
  question.optionFeedback=Object.fromEntries(question.options.map(option=>[option.id,'English feedback '+option.id]));
  question.options.reverse();
  for(const option of question.options)option.text='English option '+option.id;
 }
}

it('discovers course resources by level and complete locale pairs, and falls back offline',()=>{
 const {base,write,call}=setup();
 const {grammar,vocab}=n4Fixture();
 expect(call('learn:courses')).toEqual([]);
 write('n5.json',n5);
 write('n4.json',grammar);
 write('n4-lexicon.json',lexicon);
 expect(call('learn:courses')).toEqual(['jlpt-n5']);
 expect(call('learn:catalog').levels.find((level:any)=>level.id==='N4').available).toBe(false);
 expect(()=>call('learn:catalog','jlpt-n4')).toThrow();
 write('n4-lexicon.json',vocab);
 expect(call('learn:courses')).toEqual(['jlpt-n5']);
 const english=structuredClone(grammar);english.units[0].title='English unit';
 write('n4.en.json',english);
 base.savePreferences({language:'en'});
 expect(call('learn:catalog','jlpt-n4').units[0].title).toBe(grammar.units[0].title);
 write('n4-lexicon.en.json',{...vocab,sourceSha256:'wrong'});
 expect(call('learn:catalog','jlpt-n4').units[0].title).toBe(grammar.units[0].title);
 write('n4-lexicon.en.json',{...vocab,editorial:{...vocab.editorial,contentSha256:'older-n4-generation'}});
 expect(call('learn:courses')).toEqual(['jlpt-n5']);
 write('n4-lexicon.en.json',vocab);
 expect(call('learn:courses')).toEqual(['jlpt-n5','jlpt-n4']);
 expect(call('learn:catalog').levels.find((level:any)=>level.id==='N4').available).toBe(true);
 expect(call('learn:catalog','jlpt-n4').units[0].title).toBe('English unit');
 expect(()=>call('learn:catalog','../n4')).toThrow();
 expect(()=>call('lexicon:state',null)).toThrow();
});

it('switches practice text and feedback by ID, shares progress across languages, and keeps courses isolated',async()=>{
 const {base,write,call,drafts}=setup();
 const {grammar,vocab}=n4Fixture();
 grammar.objectives[0].questions[0].hideFurigana=true;
 vocab.items[0].questions[0].hideFurigana=true;
 const english=structuredClone(grammar),englishVocab=structuredClone(vocab);
 english.objectives[0].title='English grammar';
 english.units[0].title='English unit';
 englishVocab.items[0].meaning='English vocabulary';
 translate(english.objectives[0].questions);
 translate(englishVocab.items[0].questions);
 write('n5.json',n5);write('n5-lexicon.json',lexicon);
 write('n4.json',grammar);write('n4-lexicon.json',vocab);
 write('n4.en.json',english);write('n4-lexicon.en.json',englishVocab);
 base.savePreferences({language:'id'});
 const level='jlpt-n4';
 const grammarContext=grammar.objectives[0].id,word=englishVocab.items[0].id;
 call('learn:markRead',level,grammarContext);
 call('lexicon:position','vocabulary',{view:'item',unitId:'U01',itemId:word},level);
 call('lexicon:select','vocabulary',level);
 const drill=call('learn:startPractice',level,grammarContext);
 const batch=call('lexicon:start','vocabulary','U01-B01',undefined,level);
 const responses=[['learn',drill,grammar.objectives[0].questions[0]],['lexicon',batch,vocab.items[0].questions[0]]] as const;
 const submissions=responses.map(([service,practice,key])=>{
  const input={courseId:level,sessionId:practice.id,questionId:key.id,optionId:key.correctOptionId,submissionId:randomUUID()};
  expect(()=>call(service+':answer',{...input,correct:true})).toThrow();
  expect(()=>call(service+':answer',{...input,courseId:undefined})).toThrow('Sesi tidak ditemukan');
  call(service+':answer',input);
  return input;
 });
 call('learn:lesson',level,grammar.objectives[1].id);
 const savedPosition=call('learn:progress',level).position;
 base.savePreferences({language:'en'});
 expect(call('learn:previewLesson',level,grammarContext).title).toBe('English grammar');
 expect(call('learn:progress',level).objectives[grammarContext].read).toBe(true);
 expect(call('learn:progress').objectives[grammarContext].read).toBe(false);
 expect(call('lexicon:state',level)).toMatchObject({selected:'vocabulary',positions:{vocabulary:{itemId:word}}});
 expect(call('lexicon:state')).toEqual({selected:'grammar',positions:{}});
 expect(call('lexicon:item','vocabulary',word,level).meaning).toBe('English vocabulary');
 await call('lexicon:saveCards',{track:'vocabulary',itemIds:[word],courseId:level});
 expect(drafts[0].cards[0]).toMatchObject({meaning:'English vocabulary',source:{courseId:level,itemId:word}});
 responses.forEach(([service,original,key],index)=>{
  expect(()=>call(service+':practice',original.id)).toThrow('Sesi tidak ditemukan');
  expect(()=>call(service+':practice','invalid',level)).toThrow();
  const practice=call(service+':practice',original.id,level);
  expect(practice).toMatchObject({id:original.id,language:'en',answers:[{correct:true,explanation:'English feedback '+key.correctOptionId}]});
  const ids=(value:any)=>value.questions.map((q:any)=>[q.id,q.options.map((o:any)=>o.id)]);
  expect(ids(practice)).toEqual(ids(original));
  expect(practice.questions.find((q:any)=>q.id===key.id)).toMatchObject({id:key.id,prompt:'English prompt '+key.id,hideFurigana:true});
  expect(JSON.stringify(practice.questions)).not.toMatch(/correctOptionId|optionFeedback|explanation/);
  const retry=call(service+':answer',submissions[index]);
  expect(service==='learn'?retry.practice:retry).toEqual(practice);
 });
 expect(call('learn:progress',level).position).toEqual(savedPosition);
 expect(call('lexicon:practice',batch.id,level).title).toBe('English unit · Session 1');
 english.objectives[0].questions[2].prompt='Changed grammar';
 englishVocab.items[0].questions[1].prompt='Changed vocabulary';
 write('n4.en.json',english);
 write('n4-lexicon.en.json',englishVocab);
 expect(call('learn:practice',drill.id,level).questions[0].prompt).toBe('English prompt '+drill.questions[0].id);
 expect(call('lexicon:practice',batch.id,level).questions.find((q:any)=>q.id===vocab.items[0].questions[0].id).prompt).toBe('English prompt '+vocab.items[0].questions[0].id);
 expect(call('learn:startPractice',level,grammarContext,true).questions.some((q:LearnQuestionKey)=>q.prompt==='Changed grammar')).toBe(true);
 expect(call('lexicon:start','vocabulary',word,true,level).questions.some((q:LearnQuestionKey)=>q.prompt==='Changed vocabulary')).toBe(true);
 write('n4-lexicon.en.json',null);
 expect(call('learn:previewLesson',level,grammarContext).title).toBe(grammar.objectives[0].title);
 expect(call('learn:practice',drill.id,level).language).toBe('en');
 expect(call('lexicon:practice',batch.id,level).language).toBe('en');
});

it('keeps the original locale and grading for legacy and single-locale practice rows',()=>{
 const {base,write,call}=setup();
 const english=structuredClone(n5);
 translate(english.objectives[0].questions);
 write('n5.json',n5);write('n5.en.json',english);write('n5-lexicon.json',lexicon);
 const context=n5.objectives[0],legacyId=randomUUID(),legacyTrackId=randomUUID(),word=lexicon.items[0];
 base.db.prepare('INSERT INTO learn_sessions(id,courseId,contextId,contentVersion,questions,createdAt) VALUES(?,?,?,?,?,?)')
  .run(legacyId,'jlpt-n5',context.id,n5.version,JSON.stringify(context.questions),'2026-01-01');
 base.db.prepare('INSERT INTO learn_track_sessions(id,courseId,track,contextId,contentVersion,snapshot,createdAt) VALUES(?,?,?,?,?,?,?)')
  .run(legacyTrackId,'jlpt-n5',word.track,word.id,lexicon.version,JSON.stringify({title:'Saved original title',itemIds:[word.id],questions:word.questions}),'2026-01-01');
 base.savePreferences({language:'en'});
 const practice=call('learn:practice',legacyId),legacyTrack=call('lexicon:practice',legacyTrackId);
 expect(practice).toMatchObject({language:'id',title:context.title,questions:[...context.questions.map(({id,prompt})=>({id,prompt}))]});
 expect(legacyTrack).toMatchObject({language:'id',title:'Saved original title'});
 const single=call('lexicon:start',word.track,word.id,true);
 expect(single.language).toBe('id');
 const key=context.questions[0];
 const result=call('learn:answer',{sessionId:legacyId,questionId:key.id,optionId:key.correctOptionId,submissionId:randomUUID()});
 expect(result.practice.answers[0]).toMatchObject({correct:true,explanation:key.optionFeedback?.[key.correctOptionId]??key.explanation});
});

it('uses the original question and feedback when the alternate grading identity differs',()=>{
 const {base,write,call}=setup();
 const english=structuredClone(n5),original=n5.objectives[0].questions[0];
 const translated=english.objectives[0].questions.find(q=>q.id===original.id)!;
 translated.correctOptionId=translated.options.find(o=>o.id!==original.correctOptionId)!.id;
 translated.prompt='A different question';
 write('n5.json',n5);write('n5.en.json',english);
 const practice=call('learn:startPractice',undefined,n5.objectives[0].id);
 base.savePreferences({language:'en'});
 const result=call('learn:answer',{sessionId:practice.id,questionId:original.id,optionId:original.correctOptionId,submissionId:randomUUID()});
 expect(result.practice).toMatchObject({language:'id',answers:[{correct:true,correctOptionId:original.correctOptionId}]});
 expect(result.practice.questions[0].prompt).toBe(original.prompt);
});

it('offers a new localized grammar attempt when a saved result only has its original language',()=>{
 const {base,write,call}=setup();
 const context=n5.objectives[0],english=structuredClone(n5);
 translate(english.objectives[0].questions);
 write('n5.json',n5);
 const original=call('learn:startPractice','jlpt-n5',context.id);
 for(const question of context.questions){
  call('learn:answer',{sessionId:original.id,questionId:question.id,optionId:question.correctOptionId,submissionId:randomUUID()});
 }
 base.savePreferences({language:'en'});
 expect(call('learn:practice',original.id)).not.toHaveProperty('retryLanguage');
 write('n5.en.json',english);
 const saved=call('learn:practice',original.id);
 expect(saved).toMatchObject({id:original.id,language:'id',retryLanguage:'en',completed:true,score:100});
 expect(saved.questions).toEqual(original.questions);
 const retry=call('learn:startPractice','jlpt-n5',context.id,true);
 expect(retry).toMatchObject({language:'en',completed:false,answers:[]});
 expect(retry.id).not.toBe(original.id);
 expect(retry.questions[0].prompt).toBe('English prompt '+retry.questions[0].id);
 expect(call('learn:practice',original.id)).toEqual(saved);
 expect(call('learn:progress').objectives[context.id].best).toBe(100);
});

it('localizes matching saved prompts for display and keeps the original questions and grading',()=>{
 const {base,write,call}=setup();
 const context=n5.objectives.find(objective=>objective.id==='G002')!;
 const question=context.questions.find(question=>question.id==='G002-Q3')!;
 const english=structuredClone(n5);
 const currentContext=english.objectives.find(objective=>objective.id===context.id)!;
 currentContext.questions=[{...currentContext.questions[0],id:'G002-Q4',prompt:'A new question'}];
 const prompt='Someone thinks you are a doctor. Choose the correction that means “No, I’m not a doctor.”';
 const hash=createHash('sha256').update(question.prompt).digest('hex');
 write('n5.json',n5);
 const saved=call('learn:startPractice','jlpt-n5',context.id);
 const input={sessionId:saved.id,questionId:question.id,optionId:question.correctOptionId,submissionId:randomUUID()};
 const before=call('learn:answer',input).practice;
 write('n5.en.json',{...english,englishPracticePrompts:{[hash]:prompt}});
 base.savePreferences({language:'en'});
 const localized=call('learn:practice',saved.id);
 expect(localized).toMatchObject({id:saved.id,language:'id',answers:before.answers});
 expect(localized.questions).toEqual(before.questions.map((original:LearnQuestionKey)=>original.id===question.id?{...original,prompt,promptLanguage:'en',hideFurigana:false}:original));
 expect(call('learn:answer',input).practice).toEqual(localized);
 base.savePreferences({language:'id'});
 expect(call('learn:practice',saved.id)).toEqual(before);
});
