import {afterEach,describe,expect,it} from 'vitest';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {Store} from '../electron/store';
import {MockStore} from '../electron/mock-store';
import {compileMockLevel} from '../scripts/build-mock-exam.mjs';
import type {MockDraftEntry} from '../src/mock-shared';

const dirs:string[]=[];
afterEach(async()=>{
 while(dirs.length){
  const d=dirs.pop()!;
  await rm(d,{recursive:true,force:true});
 }
});

async function setup(level:'n5'|'n4'='n5'){
 const dir=await mkdtemp(path.join(os.tmpdir(),'obo-mock-store-'));
 dirs.push(dir);
 const base=new Store(path.join(dir,'obo.sqlite'));
 const compiled=await compileMockLevel(level);
 const mock=new MockStore(base.db,compiled.id,'id',{language:'en',resource:compiled.en});
 return {base,mock,compiled};
}

describe('MockStore lifecycle, section locking, and JLPT 180-point + sectional pass scoring',()=>{
 it('hides answer keys during exam, persists drafts/flags across reopen, locks submitted sections, and computes passing score',async()=>{
  const {base,mock,compiled}=await setup('n5');
  try{
   expect(base.db.pragma('user_version',{simple:true})).toBe(11);
   const exam=compiled.id.exams.find(e=>e.id==='N5-MINI-01')!;
   const started=mock.start('N5-MINI-01','pauseable',true,'id');
   expect(started.status).toBe('section_1');
   expect(started.answers).toEqual([]);
   expect(started.result).toBeNull();
   // Answer keys and listening transcripts must not leak during active exam.
   expect((started.questions[0] as unknown as Record<string,unknown>).answerId).toBeUndefined();
   const s3Q=started.questions.find(q=>q.sectionIndex===2)!;
   expect(s3Q.listening?.turns.every(t=>t.text==='')).toBe(true);

   // Save draft + flag on Section 1 and verify persistence on reload.
   const s1Drafts:Record<string,MockDraftEntry>={};
   for(const q of exam.questions.filter(x=>x.sectionIndex===0)){
    s1Drafts[q.id]={optionId:q.answerId};
   }
   mock.saveDraft({
    sessionId:started.id,
    sectionIndex:0,
    remainingSec:420,
    elapsedSec:60,
    drafts:s1Drafts,
    flaggedIds:[exam.questions[0].id],
    listeningPlays:{},
    paused:true,
   });
   const reloaded=mock.session(started.id,'id');
   expect(reloaded.state.sectionRemainingSec[0]).toBe(420);
   expect(reloaded.state.flaggedIds).toEqual([exam.questions[0].id]);
   expect(reloaded.state.paused).toBe(true);

   // Audio must be rejected before Section 3.
   expect(()=>mock.turnForAudio(started.id,s3Q.id,s3Q.listening!.turns[0].id)).toThrow();

   // Submit Section 1 -> Break 1; Section 1 is now locked.
   const afterS1=mock.submitSection({sessionId:started.id,sectionIndex:0,remainingSec:400,elapsedSec:80,drafts:s1Drafts});
   expect(afterS1.status).toBe('break_1');
   expect(()=>mock.submitSection({sessionId:started.id,sectionIndex:0,remainingSec:400,elapsedSec:80,drafts:s1Drafts})).toThrow();

   // Advance Break 1 -> Section 2.
   const atS2=mock.advanceBreak(started.id,'id');
   expect(atS2.status).toBe('section_2');

   const s2Drafts:Record<string,MockDraftEntry>={};
   for(const q of exam.questions.filter(x=>x.sectionIndex===1)){
    if(q.kind==='star-order'&&q.correctOrder){
     s2Drafts[q.id]={optionId:q.answerId,orderedOptionIds:q.correctOrder};
    }else{
     s2Drafts[q.id]={optionId:q.answerId};
    }
   }
   const afterS2=mock.submitSection({sessionId:started.id,sectionIndex:1,remainingSec:600,elapsedSec:240,drafts:s2Drafts});
   expect(afterS2.status).toBe('break_2');

   const atS3=mock.advanceBreak(started.id,'id');
   expect(atS3.status).toBe('section_3');
   expect(mock.turnForAudio(started.id,s3Q.id,s3Q.listening!.turns[0].id).examId).toBe('N5-MINI-01');

   const s3Drafts:Record<string,MockDraftEntry>={};
   for(const q of exam.questions.filter(x=>x.sectionIndex===2)){
    s3Drafts[q.id]={optionId:q.answerId};
   }
   const finished=mock.submitSection({sessionId:started.id,sectionIndex:2,remainingSec:200,elapsedSec:280,drafts:s3Drafts});
   expect(finished.status).toBe('completed');
   expect(finished.result).not.toBeNull();
   expect(finished.result!.totalScore).toBe(180);
   expect(finished.result!.langReadScore).toBe(120);
   expect(finished.result!.listeningScore).toBe(60);
   expect(finished.result!.passed).toBe(true);
   expect(finished.result!.failReasons).toEqual([]);
   expect(finished.answers.length).toBe(28);
   // Transcripts are revealed after completion.
   const finishedS3Q=finished.questions.find(q=>q.sectionIndex===2)!;
   expect(finishedS3Q.listening?.turns.every(t=>t.text.length>0)).toBe(true);

   // Catalog and history reflect the completed attempt.
   const cat=mock.catalog();
   const entry=cat.exams.find(e=>e.id==='N5-MINI-01')!;
   expect(entry.attempts).toBe(1);
   expect(entry.bestScore).toBe(180);
   expect(entry.latestPassed).toBe(true);
   expect(mock.history('N5-MINI-01').length).toBe(1);
  }finally{
   base.db.close();
  }
 });

 it('enforces JLPT sectional pass failure when total >= 90 (N4) but listening < 19/60',async()=>{
  const {base,mock,compiled}=await setup('n4');
  try{
   const exam=compiled.id.exams.find(e=>e.id==='N4-MINI-01')!;
   const session=mock.start('N4-MINI-01','strict',true,'id');

   // Perfect Section 1 & Section 2 (120/120), but 1/4 on Listening (15/60 < 19).
   const s1Drafts:Record<string,MockDraftEntry>={};
   for(const q of exam.questions.filter(x=>x.sectionIndex===0))s1Drafts[q.id]={optionId:q.answerId};
   mock.submitSection({sessionId:session.id,sectionIndex:0,remainingSec:100,elapsedSec:380,drafts:s1Drafts});
   mock.advanceBreak(session.id,'id');

   const s2Drafts:Record<string,MockDraftEntry>={};
   for(const q of exam.questions.filter(x=>x.sectionIndex===1)){
    s2Drafts[q.id]=q.kind==='star-order'&&q.correctOrder
     ?{optionId:q.answerId,orderedOptionIds:q.correctOrder}
     :{optionId:q.answerId};
   }
   mock.submitSection({sessionId:session.id,sectionIndex:1,remainingSec:100,elapsedSec:740,drafts:s2Drafts});
   mock.advanceBreak(session.id,'id');

   const s3Qs=exam.questions.filter(x=>x.sectionIndex===2);
   const s3Drafts:Record<string,MockDraftEntry>={};
   s3Qs.forEach((q,idx)=>{
    const wrong=q.options.find(o=>o.id!==q.answerId)!.id;
    s3Drafts[q.id]={optionId:idx===0?q.answerId:wrong};
   });
   const done=mock.submitSection({sessionId:session.id,sectionIndex:2,remainingSec:50,elapsedSec:430,drafts:s3Drafts});

   expect(done.result!.langReadScore).toBe(120);
   expect(done.result!.listeningScore).toBe(15);
   expect(done.result!.totalScore).toBe(135); // Well above 90!
   expect(done.result!.passed).toBe(false);   // MUST FAIL due to sectional pass!
   expect(done.result!.failReasons).toEqual(['listening']);
  }finally{
   base.db.close();
  }
 });
});
