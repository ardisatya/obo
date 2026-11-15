import {afterEach,expect,it} from 'vitest';
import {randomUUID} from 'node:crypto';
import {mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Store} from '../electron/store';
import {registerLearn} from '../electron/learn-service';
import Practice from '../src/LearnPractice';
import type {LearnCourse,LearnPractice,LearnQuestionKey} from '../src/learn-shared';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';

// Deliberately independent of v2 composition: these fixtures exercise persisted
// snapshots and the real IPC boundary with frozen three-question authoring.
// Only course metadata comes from the resource, so a later v2 publication cannot
// accidentally turn this historical fixture into a four-question course.
const released=JSON.parse(readFileSync('resources/learn/n5.json','utf8')) as LearnCourse;
const legacyLessons=await loadAuthoredLessons();
released.objectives=released.objectives.map(objective=>({...objective,...legacyLessons.find(lesson=>lesson.id===objective.id)!}));released.version='1.1.2-legacy-fixture';
released.reviews=released.reviews.map(review=>({...review,questionIds:released.objectives.filter(objective=>review.unitIds.includes(objective.unitId)).flatMap(objective=>objective.questions.map(question=>question.id)).slice(0,20)}));
const cleanups:(()=>void)[]=[];
afterEach(()=>cleanups.splice(0).reverse().forEach(cleanup=>cleanup()));
function upgradedCourse(){
 const course=structuredClone(released);course.version='2.0.0-compatibility-fixture';
 for(const id of ['G007','G008']){
  const objective=course.objectives.find(item=>item.id===id)!;
  const original=structuredClone(objective.questions);
  objective.questions=[4,5,6,7].map((number,index)=>{
   const question=structuredClone(original[index%original.length]);
   question.id=`${id}-Q${number}`;question.correctOptionId='d';
   question.explanation=`Current explanation ${question.id}`;
   question.optionFeedback=Object.fromEntries(['a','b','c','d'].map(option=>[option,`Main-only feedback ${question.id}:${option}`]));
   return Object.assign(question,{skill:['context','nuance','correction','exam'][index]});
  });
 }
 const eligible=course.objectives.flatMap(objective=>objective.questions.map(question=>question.id));
 course.reviews[0].questionIds=['G007-Q4','G007-Q5','G007-Q6','G007-Q7',...eligible.filter(id=>!id.startsWith('G007-')).slice(0,16)];
 return course;
}
function setup(course:LearnCourse){
 const directory=mkdtempSync(path.join(os.tmpdir(),'obo-grammar-history-'));
 // directory is a freshly allocated test-only path; no user profile is opened.
 cleanups.push(()=>rmSync(directory,{recursive:true,force:true}));
 mkdirSync(path.join(directory,'learn'));
 const resource=path.join(directory,'learn','n5.json'),filename=path.join(directory,'history.sqlite');
 writeFileSync(resource,JSON.stringify(course));
 let store:Store;
 const open=()=>{
  store=new Store(filename);cleanups.push(()=>{if(store.db.open)store.db.close();});
  const handlers=new Map<string,(...args:any[])=>any>();
  registerLearn((name,handler)=>handlers.set(name,handler),store,directory);
  return {store,call:(name:string,...args:unknown[])=>handlers.get(`learn:${name}`)!(...args)};
 };
 return {...open(),restart:(next:LearnCourse)=>{store.db.close();writeFileSync(resource,JSON.stringify(next));return open();}};
}
function answer(call:(name:string,...args:unknown[])=>any,practice:LearnPractice,questionId:string,optionId:string){
 return call('answer',{sessionId:practice.id,questionId,optionId,submissionId:randomUUID()}) as {practice:LearnPractice};
}
function releasedKey(questionId:string){return released.objectives.flatMap(objective=>objective.questions).find(question=>question.id===questionId)!;}

it('accepts all four current Q4–Q7 answers through IPC and completes only after the fourth saved answer',()=>{
 const {call}=setup(upgradedCourse());
 call('markRead','jlpt-n5','G007');
 let practice=call('startPractice','jlpt-n5','G007') as LearnPractice;
 expect(practice.questions.map(question=>question.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7']);
 for(const [index,questionId] of ['G007-Q4','G007-Q5','G007-Q6','G007-Q7'].entries()){
  practice=answer(call,practice,questionId,'d').practice;
  expect(practice.completed).toBe(index===3);
  expect(call('progress','jlpt-n5').objectives.G007.completed).toBe(index===3);
 }
 expect(practice.score).toBe(100);
});

it('preserves partial three-question lessons, twenty-question reviews and completed scores after course upgrade and restart',()=>{
 const fixture=setup(released);let {call,store}=fixture;
 call('markRead','jlpt-n5','G007');
 let partial=call('startPractice','jlpt-n5','G007') as LearnPractice;
 partial=answer(call,partial,'G007-Q1',releasedKey('G007-Q1').correctOptionId).practice;
 let review=call('startPractice','jlpt-n5','R01') as LearnPractice;
 expect(review.questions).toHaveLength(20);
 review=answer(call,review,review.questions[0].id,releasedKey(review.questions[0].id).correctOptionId).practice;
 call('markRead','jlpt-n5','G008');
 let completed=call('startPractice','jlpt-n5','G008') as LearnPractice;
 for(const [index,question] of completed.questions.entries()){
  const key=releasedKey(question.id),option=index===2?key.options.find(option=>option.id!==key.correctOptionId)!.id:key.correctOptionId;
  completed=answer(call,completed,question.id,option).practice;
 }
 expect(completed.score).toBe(67);
 let completedReview=call('startPractice','jlpt-n5','R02') as LearnPractice;
 for(const question of completedReview.questions)completedReview=answer(call,completedReview,question.id,releasedKey(question.id).correctOptionId).practice;
 expect(completedReview).toMatchObject({completed:true,score:100});
 const completedRow=store.db.prepare('SELECT * FROM learn_sessions WHERE id=?').get(completed.id);
 const completedObjective=store.db.prepare('SELECT * FROM learn_objectives WHERE objectiveId=?').get('G008');
 const schema=store.db.pragma('user_version',{simple:true});
 ({call,store}=fixture.restart(upgradedCourse()));
 expect(store.db.pragma('user_version',{simple:true})).toBe(schema);
 expect(call('startPractice','jlpt-n5','G007')).toEqual(partial);
 expect(call('startPractice','jlpt-n5','R01')).toEqual(review);
 expect(call('startPractice','jlpt-n5','G008')).toEqual(completed);
 expect(call('startPractice','jlpt-n5','R02')).toEqual(completedReview);
 expect(call('progress','jlpt-n5').objectives.G008).toEqual({read:true,completed:true,latest:67,best:67});
 expect(call('progress','jlpt-n5').reviews.R02).toEqual({completed:true,latest:100,best:100});
 expect(store.db.prepare('SELECT * FROM learn_sessions WHERE id=?').get(completed.id)).toEqual(completedRow);
 expect(store.db.prepare('SELECT * FROM learn_objectives WHERE objectiveId=?').get('G008')).toEqual(completedObjective);
 // Remaining old answers still use their original key and three-question denominator.
 expect(()=>answer(call,partial,'G007-Q4','d')).toThrow('Pilihan tidak tersedia dalam sesi ini.');
 for(const question of partial.questions.slice(1))partial=answer(call,partial,question.id,releasedKey(question.id).correctOptionId).practice;
 expect(partial).toMatchObject({completed:true,score:100});
 expect(partial.questions).toHaveLength(3);
 review=answer(call,review,review.questions[1].id,releasedKey(review.questions[1].id).correctOptionId).practice;
 expect(review.completed).toBe(false);expect(review.answers).toHaveLength(2);expect(review.questions).toHaveLength(20);
 const retake=call('startPractice','jlpt-n5','G007',true) as LearnPractice;
 expect(retake.id).not.toBe(partial.id);expect(retake.answers).toEqual([]);
 expect(retake.questions.map(question=>question.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7']);
 expect(call('progress','jlpt-n5').objectives.G007).toMatchObject({completed:true,latest:100,best:100});
 const freshReview=call('startPractice','jlpt-n5','R01',true) as LearnPractice;
 expect(freshReview.questions).toHaveLength(20);expect(new Set(freshReview.questions.map(question=>question.id)).size).toBe(20);
 expect(freshReview.questions.some(question=>question.id==='G007-Q7')).toBe(true);
 ({call}=fixture.restart(upgradedCourse()));
 expect(call('startPractice','jlpt-n5','G007')).toEqual(retake);
 expect(call('startPractice','jlpt-n5','R01')).toEqual(freshReview);
 expect(call('progress','jlpt-n5').objectives.G008).toMatchObject({completed:true,latest:67,best:67});
});

it('keeps snapshot membership authoritative for foreign, unknown and malformed question IDs',()=>{
 const {call}=setup(upgradedCourse()),practice=call('startPractice','jlpt-n5','G007') as LearnPractice;
 for(const questionId of ['G008-Q4','G007-Q1','G007-Q8','G007-Q10','G999-Q999']){
  expect(()=>answer(call,practice,questionId,'d')).toThrow('Pilihan tidak tersedia dalam sesi ini.');
 }
 for(const questionId of ['G007-Q0','G007-Q01','G007-Q-1','G007-Q4extra','../G007-Q4'])expect(()=>answer(call,practice,questionId,'d')).toThrow();
 expect(()=>call('answer',{sessionId:randomUUID(),questionId:'G007-Q4',optionId:'d',submissionId:randomUUID()})).toThrow('Sesi tidak ditemukan.');
 expect(()=>call('answer',{sessionId:practice.id,questionId:'G007-Q4',optionId:'d',submissionId:randomUUID(),correct:true})).toThrow();
 expect(call('startPractice','jlpt-n5','G007')).toEqual(practice);
});

it('keeps current grading keys and unsubmitted option feedback in main while disclosing saved feedback only',()=>{
 const {call}=setup(upgradedCourse()),practice=call('startPractice','jlpt-n5','G007') as LearnPractice;
 const safe=[practice,call('lesson','jlpt-n5','G007'),call('previewLesson','jlpt-n5','G007'),call('previewUnit','jlpt-n5','U01')];
 for(const payload of safe){expect(JSON.stringify(payload)).not.toContain('correctOptionId');expect(JSON.stringify(payload)).not.toContain('optionFeedback');expect(JSON.stringify(payload)).not.toContain('Main-only feedback');}
 const saved=answer(call,practice,'G007-Q4','a').practice;
 expect(saved.answers[0]).toMatchObject({correct:false,correctOptionId:'d',explanation:'Main-only feedback G007-Q4:a'});
 expect(JSON.stringify(saved.questions)).not.toContain('correctOptionId');
 for(const hidden of ['G007-Q4:b','G007-Q4:c','G007-Q4:d','G007-Q5:a'])expect(JSON.stringify(saved)).not.toContain(`Main-only feedback ${hidden}`);
});

it.each([
 ['context','Konteks'],['nuance','Nuansa'],['correction','Perbaikan'],['exam','Latihan ujian'],
 ['form','Bentuk'],['meaning','Makna'],['application','Penerapan'],
])('displays the Indonesian practice label for %s', (skill,label)=>{
 const question:LearnQuestionKey={id:'G007-Q4',prompt:'Pilih jawaban sesuai situasi.',stem:'',options:['a','b','c','d'].map(id=>({id,text:`Pilihan ${id}`})),correctOptionId:'a',explanation:'Pembahasan.'};Object.assign(question,{skill});
 const practice:LearnPractice={id:randomUUID(),contextId:'G007',title:'Grammar',questions:[question],answers:[],completed:false,score:null};
 const markup=renderToStaticMarkup(createElement(Practice,{practice,focusRequest:0,busy:false,onAnswer:()=>{},onRestart:()=>{}}));
 expect(markup).toContain(label);expect(markup).not.toContain('undefined');
});
