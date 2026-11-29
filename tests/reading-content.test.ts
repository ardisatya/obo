import {describe,expect,it} from 'vitest';
import {compileReadingLevel} from '../scripts/build-reading.mjs';

describe('Dokkai reading content validation',()=>{
 it('compiles 12 N5 and 12 N4 passages across Units 01-20 with varied document formats, 100% Japanese documents/prompts, and bilingual parity',async()=>{
  const n5=await compileReadingLevel('n5');
  const n4=await compileReadingLevel('n4');

  for(const [label,bundle] of [['N5',n5],['N4',n4]] as const){
   expect(bundle.id.passages).toHaveLength(12);
   expect(bundle.en.passages).toHaveLength(12);
   const expectedGenres=['short','medium','info','short','medium','info','short','medium','info','short','medium','info'];
   expect(bundle.id.passages.map(p=>p.genre)).toEqual(expectedGenres);
   expect(bundle.en.passages.map(p=>p.genre)).toEqual(expectedGenres);
   // Both levels include newspaper article & procedural guide formats plus Unit 16-20 coverage.
   const formats=new Set(bundle.id.passages.map(p=>p.format));
   expect(formats.has('article')).toBe(true);
   expect(formats.has('guide')).toBe(true);
   expect(bundle.id.passages.some(p=>p.unitRange.to==='U20')).toBe(true);

   for(let i=0;i<bundle.id.passages.length;i++){
    const idP=bundle.id.passages[i],enP=bundle.en.passages[i];
    expect(idP.id).toBe(enP.id);
    expect(idP.title).not.toBe(enP.title);
    expect(idP.questions.length).toBeGreaterThanOrEqual(2);
    expect(idP.questions.length).toBe(enP.questions.length);
    expect(idP.glossary.length).toBeGreaterThanOrEqual(3);
    expect(idP.grammarLinks.length).toBeGreaterThanOrEqual(3);

    // Document badge, table captions, and notes titles must stay identical Japanese across ID and EN.
    expect(idP.documentHeader?.badge).toBe(enP.documentHeader?.badge);
    for(let b=0;b<idP.blocks.length;b++){
     const ib=idP.blocks[b],eb=enP.blocks[b];
     if(ib.type==='table'&&eb.type==='table')expect(ib.caption).toBe(eb.caption);
     if(ib.type==='notes'&&eb.type==='notes')expect(ib.title).toBe(eb.title);
    }

    for(let qIdx=0;qIdx<idP.questions.length;qIdx++){
     const qId=idP.questions[qIdx],qEn=enP.questions[qIdx];
     // Prompt is always Japanese on both ID and EN bundles.
     expect(qId.prompt).toBe(qEn.prompt);
     expect(qId.options).toHaveLength(4);
     expect(qId.evidenceSpanIds.length).toBeGreaterThanOrEqual(1);
     expect(Object.keys(qId.optionFeedback).sort()).toEqual(['a','b','c','d']);
     if(label==='N5'){
      expect(qId.promptTranslation).toBeTruthy();
      expect(qEn.promptTranslation).toBeTruthy();
      expect(qId.promptTranslation).not.toBe(qEn.promptTranslation);
     }
    }
   }

   const infos=bundle.id.passages.filter(p=>p.genre==='info');
   expect(infos).toHaveLength(4);
   for(const info of infos){
    expect(info.blocks.some(b=>b.type==='table')).toBe(true);
    expect(info.blocks.some(b=>b.type==='notes')).toBe(true);
   }
  }
 });
});
