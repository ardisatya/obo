import {afterEach,expect,it} from 'vitest';
import {Store} from '../electron/store';
import {StudyStore} from '../electron/study-store';
import {registerLexicon} from '../electron/lexicon-service';
const opened:Store[]=[];afterEach(()=>opened.splice(0).forEach(s=>s.db.close()));
it('validates the actual IPC boundary and derives course imports entirely from approved main-process data',async()=>{
 const base=new Store(':memory:');opened.push(base);const study=new StudyStore(base.db),handlers=new Map<string,(...args:any[])=>any>();
 registerLexicon((name,handler)=>handlers.set(name,handler),base,'resources',input=>study.saveCourseCards(input));
 const call=(name:string,...args:any[])=>handlers.get('lexicon:'+name)!(...args);
 expect(()=>call('select','unknown')).toThrow();expect(()=>call('item','kanji','V001')).toThrow();
 expect(JSON.stringify(call('item','vocabulary','V001'))).not.toMatch(/correctOptionId|optionFeedback|questions/);
 for(const input of [{track:'vocabulary',itemIds:['V999']},{track:'vocabulary',itemIds:['V001'],meaning:'Forged'},{track:'kanji',itemIds:['K001'],correctOptionId:'a'}])expect(()=>call('saveCards',input)).toThrow();
 expect(study.decks()).toEqual([]);
 const saved=await call('saveCards',{track:'vocabulary',itemIds:['V001']});expect(saved.cards[0]).toMatchObject({term:'私',meaning:'saya; aku',courseSources:[{itemId:'V001',unitId:'U01'}]});
 const p=call('start','vocabulary','V001');expect(()=>call('answer',{sessionId:p.id,questionId:'V001-Q1',optionId:'a',submissionId:crypto.randomUUID(),correct:true})).toThrow();
});
