import {describe,expect,it} from 'vitest';
import {compileMockLevel} from '../scripts/build-mock-exam.mjs';

describe('JLPT Mock Exam authored bilingual packs',()=>{
 it('compiles N5 and N4 Mini + Full packs with strict bilingual parity, star-order, reading & listening invariants',async()=>{
  const globalIds=new Set<string>();
  for(const level of ['n5','n4'] as const){
   const {id,en}=await compileMockLevel(level);
   expect(id.exams.length).toBe(2);
   expect(en.exams.length).toBe(2);
   expect(id.exams.map(e=>e.format)).toEqual(['mini','full']);
   expect(id.exams.map(e=>e.id)).toEqual(en.exams.map(e=>e.id));

   for(let i=0;i<id.exams.length;i++){
    const exId=id.exams[i],exEn=en.exams[i];
    expect(exId.passThreshold).toBe(level==='n4'?90:80);
    expect(exId.langReadThreshold).toBe(38);
    expect(exId.listeningThreshold).toBe(19);
    expect(exId.sections.length).toBe(3);
    expect(exId.questions.length).toBe(exId.format==='mini'?28:56);
    expect(exEn.questions.length).toBe(exId.questions.length);

    const sCounts=[0,0,0];
    for(let qi=0;qi<exId.questions.length;qi++){
     const qId=exId.questions[qi],qEn=exEn.questions[qi];
     expect(globalIds.has(qId.id)).toBe(false);
     globalIds.add(qId.id);
     expect(qEn.id).toBe(qId.id);
     expect(qEn.answerId).toBe(qId.answerId);
     sCounts[qId.sectionIndex]++;
     if(qId.kind==='star-order'){
      expect(qId.starOrder).toBeDefined();
      expect(qId.correctOrder?.length).toBe(4);
      expect(qId.correctOrder?.[qId.starOrder!.starSlot]).toBe(qId.answerId);
     }
     if(qId.kind==='listening'){
      expect(qId.listening?.turns.length).toBeGreaterThanOrEqual(2);
      expect(qId.evidenceTurnIds?.length).toBeGreaterThan(0);
     }
    }
    expect(sCounts).toEqual(exId.format==='mini'?[12,12,4]:[24,24,8]);
   }
  }
  expect(globalIds.size).toBe(168);
 });
});
