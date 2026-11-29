import {describe,expect,it} from 'vitest';
import {compileListeningLevel} from '../scripts/build-listening.mjs';

describe('Choukai listening content validation',()=>{
 it('compiles all 8 progressive JLPT mondai sets for both N5 and N4 with strict Japanese scripts and bilingual parity',async()=>{
  const n5=await compileListeningLevel('n5');
  const n4=await compileListeningLevel('n4');

  for(const [label,bundle] of [['N5',n5],['N4',n4]] as const){
   expect(bundle.id.sets).toHaveLength(8);
   expect(bundle.en.sets).toHaveLength(8);
   expect(bundle.id.sets.map(s=>s.mondai)).toEqual(['task','point','utterance','response','task','point','utterance','response']);
   expect(bundle.en.sets.map(s=>s.mondai)).toEqual(['task','point','utterance','response','task','point','utterance','response']);
   expect(bundle.id.sets.reduce((n,s)=>n+s.questions.length,0)).toBe(20);

   for(let i=0;i<bundle.id.sets.length;i++){
    const idS=bundle.id.sets[i],enS=bundle.en.sets[i];
    expect(idS.id).toBe(enS.id);
    expect(idS.title).not.toBe(enS.title);
    expect(['foundation','intermediate','advanced']).toContain(idS.difficulty);
    expect(idS.questions).toHaveLength(i<4?2:3);
    expect(idS.questions.length).toBe(enS.questions.length);
    expect(idS.glossary.length).toBeGreaterThanOrEqual(3);
    expect(idS.grammarLinks.length).toBeGreaterThanOrEqual(3);

    for(let qIdx=0;qIdx<idS.questions.length;qIdx++){
     const qId=idS.questions[qIdx],qEn=enS.questions[qIdx];
     expect(qId.prompt).toBe(qEn.prompt);
     expect(qId.evidenceTurnIds.length).toBeGreaterThanOrEqual(1);
     const expectedOptions=qId.audioOnlyOptions?3:4;
     expect(qId.options).toHaveLength(expectedOptions);
     if(qId.mondai==='utterance'){
      expect(qId.situation).toBeDefined();
      expect(qId.situation!.description).toBe(qEn.situation!.description);
      expect(qId.situation!.illustration).toBeTruthy();
     }
     if(qId.mondai==='task'&&i>=4){
      expect(qId.options.every(o=>Boolean(o.visualId))).toBe(true);
     }
     if(label==='N5'){
      expect(qId.promptTranslation).toBeTruthy();
      expect(qEn.promptTranslation).toBeTruthy();
      expect(qId.promptTranslation).not.toBe(qEn.promptTranslation);
      if(qId.situation)expect(qId.situation.descriptionTranslation).toBeTruthy();
     }else{
      expect(qId.promptTranslation).toBeUndefined();
      expect(qEn.promptTranslation).toBeUndefined();
     }
    }
   }
  }
 });
});
