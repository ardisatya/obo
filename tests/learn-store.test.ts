import { afterEach, expect, it } from 'vitest';
import { Store } from '../electron/store';
import { StudyStore } from '../electron/study-store';
import { LearnStore } from '../electron/learn-store';
import type { LearnCourse,LearnTeaching } from '../src/learn-shared';
import { randomUUID } from 'node:crypto';
import { mkdtempSync,rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const opened:Store[]=[];
const question=(id:string)=>({id,prompt:'Pilih bentuk sopan.',stem:'学生[がくせい]___。',options:['です','ます','を','に'].map((text,i)=>({id:String.fromCharCode(97+i),text})),correctOptionId:'a',explanation:'Predikat nomina memakai です.'});
const teaching:LearnTeaching={goal:'Menyatakan identitas.',situation:'Memperkenalkan pekerjaan.',meaning:'です mengikuti nomina.',formation:{steps:[{from:'学生[がくせい]',to:'学生[がくせい]です',note:'Tambahkan です.'}],rows:[{base:'学生[がくせい]',formed:'学生[がくせい]です',note:'Pelajar.'},{base:'先生[せんせい]',formed:'先生[せんせい]です',note:'Guru.'}],note:'Nomina langsung diikuti です.'},examples:[{kind:'sentence',context:'Perkenalan.',ja:'学生[がくせい]です。',translation:'Saya pelajar.',note:'Predikat nomina.'},{kind:'dialogue',context:'Perkenalan singkat.',ja:'A：学生[がくせい]ですか。\nB：はい、学生[がくせい]です。',translation:'A: Pelajar? B: Ya.',note:'Jawaban nomina.'},{kind:'reading',context:'Profil.',ja:'私[わたし]は先生[せんせい]です。',translation:'Saya guru.',note:'Identitas.'}],usage:{when:'Perkenalan.',nuance:'Sopan.'},mistakes:[{wrong:'学生[がくせい]ます',right:'学生[がくせい]です',reason:'Nomina bukan verba.'}],contrast:{title:'Nomina dan verba.',left:{ja:'学生[がくせい]です。',translation:'Saya pelajar.',note:'Nomina.'},right:{ja:'勉強[べんきょう]します。',translation:'Saya belajar.',note:'Verba.'},takeaway:'Pilih akhiran sesuai jenis predikat.'},summary:['Menyatakan identitas.','Nomina + です.','Gunakan untuk perkenalan sopan.'],production:{prompt:'Perkenalkan pekerjaanmu.',sample:'先生[せんせい]です。',translation:'Saya guru.',note:'Nomina + です.'}};
const objective=(id:string)=>({id,unitId:'U01',pattern:'Nです',objectiveEn:'Noun predicate',strand:'Sentence',track:'core' as const,prerequisite:'Kana',title:'Predikat nomina',formation:'N + です',explanation:'Penjelasan.',pitfalls:['Bukan bentuk verba.'],examples:[],teaching,questions:[1,2,3].map(i=>question(`${id}-Q${i}`))});
const course:LearnCourse={courseId:'jlpt-n5',version:'1.0.0',source:{file:'fixture',sha256:'fixture',note:'Fixture'},editorial:{method:'test',nativeHumanReviewed:false},units:[{id:'U01',titleJa:'はじめまして',title:'Perkenalan',scenarioEn:'Identity',grammarTarget:2,objectiveIds:['G001','G002'],vocabularyIds:[],kanjiIds:[]}],objectives:[objective('G001'),objective('G002')],vocabulary:[],kanji:[],reviews:[{id:'R01',title:'Review',unitIds:['U01'],questionIds:['G001-Q1','G002-Q1']}]};
afterEach(()=>opened.splice(0).forEach(store=>store.db.close()));
function setup(){const base=new Store(':memory:');opened.push(base);const study=new StudyStore(base.db);const learn=new LearnStore(base.db,course);return {base,study,learn};}
function respond(learn:LearnStore,sessionId:string,questionId:string,optionId='a',submissionId=randomUUID()){return learn.answer({sessionId,questionId,optionId,submissionId});}
it('keeps option feedback main-only and discloses only the submitted option explanation from its immutable snapshot',()=>{
 const {base}=setup();const authored=structuredClone(course);
 const feedback={a:'Nomina diikuti です untuk pernyataan sopan.',b:'ます mengikuti pangkal verba; 学生 adalah nomina.',c:'を menandai objek, bukan predikat nomina.',d:'に menandai sasaran, bukan predikat nomina.'};
 Object.assign(authored.objectives[0].questions[0],{optionFeedback:feedback,skill:'form'});
 const learn=new LearnStore(base.db,authored),practice=learn.startPractice('G001');
 expect(JSON.stringify(practice.questions)).not.toContain('optionFeedback');expect(JSON.stringify(practice)).not.toContain(feedback.b);
 expect(JSON.stringify(learn.previewLesson('G001'))).not.toContain('optionFeedback');
 const corrected=structuredClone(authored);Object.assign(corrected.objectives[0].questions[0],{optionFeedback:{...feedback,b:'Penjelasan versi baru.'}});
 const updated=new LearnStore(base.db,corrected);
 const answer=respond(updated,practice.id,'G001-Q1','b');
 expect(answer.practice.answers[0]).toMatchObject({correct:false,explanation:feedback.b});
 expect(JSON.stringify(answer.practice)).not.toContain(feedback.c);
 const fresh=updated.startPractice('G001',true);expect(respond(updated,fresh.id,'G001-Q1','b').practice.answers[0].explanation).toBe('Penjelasan versi baru.');
});
it('previews any lesson without writes or keys, and keeps the saved objective when entering its own unit',()=>{
 const {learn}=setup();learn.lesson('G002');const before=learn.progress();const preview=learn.previewLesson('G001');
 expect(preview).toMatchObject({id:'G001',unitId:'U01',questionCount:3});expect(JSON.stringify(preview)).not.toContain('correctOptionId');expect(preview).not.toHaveProperty('questions');expect(learn.progress()).toEqual(before);
 learn.unit('U01');expect(learn.progress().position).toEqual(before.position);expect(()=>learn.previewLesson('G999')).toThrow();
 learn.startPractice('R01');const paused=learn.progress();learn.previewLesson('G002');expect(learn.progress()).toEqual(paused);
});
it('previews units without changing a paused lesson/review or exposing answer keys',()=>{
 const {learn}=setup();learn.lesson('G002');const before=learn.progress();
 const preview=learn.previewUnit('U01');expect(preview.current.id).toBe('G002');expect(preview.unit.id).toBe('U01');
 expect(JSON.stringify(preview)).not.toContain('correctOptionId');expect(JSON.stringify(preview)).not.toContain('questions');expect(learn.progress()).toEqual(before);
 learn.startPractice('R01');const position=learn.progress().position;expect(learn.previewUnit('U01').current.id).toBe('G001');expect(learn.progress().position).toEqual(position);
 learn.markRead('G001');const practice=learn.startPractice('G001');for(const q of practice.questions)respond(learn,practice.id,q.id);
 learn.startPractice('R01');expect(learn.previewUnit('U01').current.id).toBe('G002');expect(()=>learn.previewUnit('U99')).toThrow();
});
it('migrates schema2 without losing vocabulary and tolerates schema3 on all store guards',()=>{
 const {base,study,learn}=setup();expect(base.db.pragma('user_version',{simple:true})).toBe(11);expect(learn.progress().total).toBe(2);
 const deck=study.createDeck('Existing');expect(new StudyStore(base.db).decks()[0].id).toBe(deck.id);expect(new LearnStore(base.db,course).progress().completed).toBe(0);
});
it('completes objectives only after read plus all questions, regardless of score; review is separate',()=>{
 const {learn}=setup();const practice=learn.startPractice('G001');
 for(const q of practice.questions)respond(learn,practice.id,q.id,'b');
 expect(learn.progress().objectives.G001).toMatchObject({completed:false,latest:0,best:0});learn.markRead('G001');expect(learn.progress().completed).toBe(1);
 learn.markRead('G002');const second=learn.startPractice('G002');for(const q of second.questions)respond(learn,second.id,q.id);
 expect(learn.progress()).toMatchObject({completed:2,complete:false});expect(learn.progress().reviews.R01.completed).toBe(false);
 const review=learn.startPractice('R01');for(const q of review.questions)respond(learn,review.id,q.id);expect(learn.progress().complete).toBe(true);
});
it('hides answer keys until submission, resumes sessions and makes duplicate submissions idempotent',()=>{
 const {learn}=setup();const practice=learn.startPractice('G001');expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 const submission=randomUUID();const first=respond(learn,practice.id,practice.questions[0].id,'a',submission);expect(first.practice.answers[0].correct).toBe(true);
 expect(respond(learn,practice.id,practice.questions[0].id,'a',submission)).toEqual(first);
 expect(()=>respond(learn,practice.id,practice.questions[0].id,'b')).toThrow();expect(learn.startPractice('G001').id).toBe(practice.id);
 expect(()=>respond(learn,practice.id,'G002-Q1')).toThrow();expect(()=>respond(learn,practice.id,practice.questions[1].id,'bad')).toThrow();
});
it('keeps completion/history and best score on retakes, and persists resume in the shared DB',()=>{
 const {base,learn}=setup();learn.markRead('G001');const first=learn.startPractice('G001');for(const q of first.questions)respond(learn,first.id,q.id);
 const retry=learn.startPractice('G001',true);expect(retry.answers).toEqual([]);for(const q of retry.questions)respond(learn,retry.id,q.id,'b');
 expect(learn.progress().objectives.G001).toMatchObject({completed:true,latest:0,best:100});learn.lesson('G002');
 expect(new LearnStore(base.db,course).progress().position).toMatchObject({unitId:'U01',objectiveId:'G002'});
 expect(()=>learn.lesson('G999')).toThrow();expect(()=>learn.startPractice('../secret')).toThrow();
});
it('grades the session snapshot after a content correction, while new attempts use the corrected key',()=>{
 const {base,learn}=setup();const old=learn.startPractice('G001');
 const corrected=structuredClone(course);corrected.version='1.0.1';corrected.objectives[0].questions[0].correctOptionId='b';
 corrected.objectives[0].questions[0].explanation='Koreksi editorial.';
 const updated=new LearnStore(base.db,corrected);
 expect(respond(updated,old.id,'G001-Q1').practice.answers[0]).toMatchObject({correct:true,correctOptionId:'a'});
 const fresh=updated.startPractice('G001',true);
 expect(respond(updated,fresh.id,'G001-Q1','b').practice.answers[0]).toMatchObject({correct:true,correctOptionId:'b',explanation:'Koreksi editorial.'});
 const collision=randomUUID();respond(updated,fresh.id,'G001-Q2','a',collision);
 expect(()=>respond(updated,fresh.id,'G001-Q3','a',collision)).toThrow('Identitas jawaban sudah digunakan');
});
it('keeps question context tied to the saved bilingual attempt after the course changes',()=>{
 const {base,learn}=setup();
 const legacy=learn.startPractice('G001');
 const revision=structuredClone(course);
 const scale={title:'Harga jaket',unit:'yen',max:10000,rows:[{label:'A',value:5000},{label:'B',value:7000}]};
 Object.assign(revision.objectives[0].questions[0],{contextScale:scale,correctOptionId:'b'});
 const english=structuredClone(revision);
 const englishScale={...scale,title:'Jacket prices'};
 Object.assign(english.objectives[0].questions[0],{contextScale:englishScale});
 const updated=new LearnStore(base.db,revision,'id',{resource:english,language:'en'});
 expect(updated.startPractice('G001').questions[0]).not.toHaveProperty('contextScale');
 expect(respond(updated,legacy.id,'G001-Q1').practice.answers[0].correct).toBe(true);
 const fresh=updated.startPractice('G001',true);
 expect(fresh.questions[0].contextScale).toEqual(scale);
 expect(updated.practice(fresh.id,'en').questions[0].contextScale).toEqual(englishScale);
 expect(respond(updated,fresh.id,'G001-Q1','b').practice.answers[0].correct).toBe(true);
});
it('preserves a real schema2 library, locator, preferences, vocabulary source and FSRS history across migration and reopen',async()=>{
 const directory=mkdtempSync(path.join(os.tmpdir(),'obo-learn-migration-')),filename=path.join(directory,'obo.sqlite');
 let base:Store|undefined;
 try{
  base=new Store(filename);const study=new StudyStore(base.db);
  base.addBook('book',{title:'本',author:'Author',chapters:[{id:'one',path:'one.xhtml',title:'Chapter',html:'<p>猫がいる。</p>',text:'猫がいる。'}],toc:[]});
  const locator={chapter:'one.xhtml',block:'p1',offset:1,quote:'猫'};base.progress('book',locator);base.savePreferences({fontSize:28,theme:'dark'});
  const deck=study.createDeck('Existing');const saved=await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'kucing'},{bookId:'book',bookTitle:'本',chapterTitle:'Chapter',range:{start:{...locator,offset:0},end:locator,text:'猫'},context:'猫がいる。'});
  const queue=await study.queue(deck.id);await study.rate({token:queue.item!.token,rating:4,durationMs:100});
  const before=study.cards(deck.id)[0],logs=study.optimizationSnapshot(deck.id).logs;
  expect(base.db.pragma('user_version',{simple:true})).toBe(11);const learn=new LearnStore(base.db,course);learn.markRead('G001');
  base.db.close();base=new Store(filename);const reopened=new StudyStore(base.db),relearn=new LearnStore(base.db,course);
  expect(base.book('book').progress).toEqual(locator);expect(base.preferences()).toMatchObject({fontSize:28,theme:'dark'});
  expect(reopened.cards(deck.id)).toEqual([before]);expect(reopened.cards(deck.id)[0].id).toBe(saved.card.id);expect(reopened.optimizationSnapshot(deck.id).logs).toEqual(logs);
  expect(relearn.progress().objectives.G001.read).toBe(true);expect(base.db.pragma('user_version',{simple:true})).toBe(11);
 }finally{if(base?.db.open)base.db.close();rmSync(directory,{recursive:true,force:true});}
});
