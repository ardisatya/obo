import {describe,expect,it} from 'vitest';
import {compileMockLevel} from '../scripts/build-mock-exam.mjs';

describe('JLPT Mock Exam authored bilingual packs',()=>{
 const EXPECTED_SECTIONS:Record<string,[number,number,number]>={
  'N5-MINI-01':[12,12,4],
  'N5-MINI-02':[10,10,8],
  'N5-FULL-01':[24,24,8],
  'N5-FULL-02':[21,22,24],
  'N5-FULL-03':[21,22,24],
  'N4-MINI-01':[12,12,4],
  'N4-MINI-02':[11,11,8],
  'N4-FULL-01':[24,24,8],
  'N4-FULL-02':[28,29,28],
  'N4-FULL-03':[28,29,28],
 };
 const EXPECTED_WORD_USAGE:Record<string,number>={
  'N4-MINI-02':2,
  'N4-FULL-02':4,
  'N4-FULL-03':4,
 };

 it('compiles all 10 N5 and N4 Mini + Full packs (530 Q) with official JLPT counts, word-usage, strict bilingual parity, star-order, reading & listening invariants',async()=>{
  const globalIds=new Set<string>();
  for(const level of ['n5','n4'] as const){
   const {id,en}=await compileMockLevel(level);
   expect(id.exams.length).toBe(5);
   expect(en.exams.length).toBe(5);
   expect(id.exams.map(e=>e.format)).toEqual(['mini','mini','full','full','full']);
   expect(id.exams.map(e=>e.id)).toEqual(en.exams.map(e=>e.id));

   for(let i=0;i<id.exams.length;i++){
    const exId=id.exams[i],exEn=en.exams[i];
    const expectedSec=EXPECTED_SECTIONS[exId.id];
    expect(expectedSec).toBeDefined();
    expect(exId.passThreshold).toBe(level==='n4'?90:80);
    expect(exId.langReadThreshold).toBe(38);
    expect(exId.listeningThreshold).toBe(19);
    expect(exId.sections.length).toBe(3);
    expect(exId.questions.length).toBe(expectedSec[0]+expectedSec[1]+expectedSec[2]);
    expect(exEn.questions.length).toBe(exId.questions.length);

    const sCounts:[number,number,number]=[0,0,0];
    let wordUsageCount=0;
    for(let qi=0;qi<exId.questions.length;qi++){
     const qId=exId.questions[qi],qEn=exEn.questions[qi];
     expect(globalIds.has(qId.id)).toBe(false);
     globalIds.add(qId.id);
     expect(qEn.id).toBe(qId.id);
     expect(qEn.answerId).toBe(qId.answerId);
     sCounts[qId.sectionIndex]++;
     if(qId.subSkill==='word-usage'){
      wordUsageCount++;
      expect(qId.underlinedTarget).toBeTruthy();
      expect(qId.options.length).toBe(4);
     }
     if(qId.kind==='star-order'){
      expect(qId.starOrder).toBeDefined();
      expect(qId.correctOrder?.length).toBe(4);
      expect(qId.correctOrder?.[qId.starOrder!.starSlot]).toBe(qId.answerId);
     }
     if(qId.kind==='listening'){
      expect(qId.listening?.turns.length).toBeGreaterThanOrEqual(2);
      expect(qId.evidenceTurnIds?.length).toBeGreaterThan(0);
      if(qId.listening?.audioOnlyOptions){
       for(const t of qId.listening.turns.filter(t=>t.section==='choice')){
        const opt=qId.options.find(o=>o.id===t.choiceOptionId);
        expect(opt?.text).toBe(t.text);
       }
      }
     }
    }
    expect(sCounts).toEqual(expectedSec);
    expect(wordUsageCount).toBe(EXPECTED_WORD_USAGE[exId.id]??0);
   }
  }
  expect(globalIds.size).toBe(530);
 });
});
