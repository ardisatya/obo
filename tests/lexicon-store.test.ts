import {afterEach,expect,it} from 'vitest';
import {randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {Store} from '../electron/store';
import {LexiconStore} from '../electron/lexicon-store';
import {compileLexicon} from '../scripts/lexicon-content.mjs';
import authored from '../content/learn/lexicon/u01.mjs';
const open:Store[]=[];afterEach(()=>open.splice(0).forEach(s=>s.db.close()));
function setup(){const base=new Store(':memory:');open.push(base);const inventory=JSON.parse(readFileSync('content/learn/n5/inventory.json','utf8'));const resource=compileLexicon(inventory,authored);return {base,resource,lexicon:new LexiconStore(base.db,inventory,resource)};}
it('reports existing batch practice without creating sessions or disclosing grading data during previews',()=>{
 const {base,lexicon}=setup();const count=()=>base.db.prepare('SELECT COUNT(*) AS n FROM learn_track_sessions').get();
 const before=count();expect(lexicon.unit('vocabulary','U01').batches[0].practiceStarted).toBe(false);expect(count()).toEqual(before);
 const session=lexicon.start('vocabulary','U01-B01');const after=count();const unit=lexicon.unit('vocabulary','U01');
 expect(unit.batches[0].practiceStarted).toBe(true);expect(unit.batches[1].practiceStarted).toBe(false);expect(count()).toEqual(after);
 expect(JSON.stringify(unit)).not.toMatch(/correctOptionId|optionFeedback|questionId|sessionId/);expect(lexicon.start('vocabulary','U01-B01').id).toBe(session.id);
 expect(lexicon.unit('vocabulary','U02').batches).toEqual([]);
});
it('keeps all reference units readable but rejects their practice, completion and course-card imports',()=>{
 const {lexicon}=setup();const catalog=lexicon.catalog('vocabulary');expect(catalog.units).toHaveLength(20);expect(catalog.units[0]).toMatchObject({available:true,total:40});expect(catalog.units[1]).toMatchObject({available:false,total:40});
 expect(lexicon.unit('vocabulary','U02').items).toHaveLength(40);expect(lexicon.item('vocabulary','V041').available).toBe(false);
 for(const call of [()=>lexicon.start('vocabulary','V041'),()=>lexicon.markRead('vocabulary',['V041']),()=>lexicon.courseCards('vocabulary',['V041'])])expect(call).toThrow();
 expect(JSON.stringify(lexicon.item('vocabulary','V001'))).not.toMatch(/correctOptionId|optionFeedback|questions/);
});
it('credits complete individual items in partial batches without requiring correct scores or altering grammar position',()=>{
 const {base,lexicon}=setup();base.db.prepare('INSERT INTO learn_position VALUES(?,?)').run('jlpt-n5','{"objectiveId":"G005"}');
 const practice=lexicon.start('vocabulary','U01-B01');expect(practice.questions).toHaveLength(10);expect(JSON.stringify(practice)).not.toMatch(/correctOptionId|optionFeedback/);
 lexicon.markRead('vocabulary',['V001']);for(const q of practice.questions.filter(q=>q.id.startsWith('V001-')))lexicon.answer({sessionId:practice.id,questionId:q.id,optionId:q.options[0].id,submissionId:randomUUID()});
 const progress=lexicon.catalog('vocabulary');expect(progress.completed).toBe(1);expect(lexicon.catalog('kanji').completed).toBe(0);expect(progress.units[0].completed).toBe(1);
 expect(base.db.prepare('SELECT position FROM learn_position').get()).toEqual({position:'{"objectiveId":"G005"}'});
 expect(lexicon.start('vocabulary','U01-B01').answers).toHaveLength(2);
});
it('resumes immutable snapshots and only discloses the submitted explanation, including after authored content changes',()=>{
 const {base,resource,lexicon}=setup(),before=lexicon.start('kanji','K001'),q=before.questions[0];
 const key=resource.items.find((x:any)=>x.id==='K001')!.questions[0],explanation=key.optionFeedback[q.options[0].id];
 const changed=structuredClone(resource);changed.items.find((x:any)=>x.id==='K001')!.questions[0].optionFeedback[q.options[0].id]='New content';
 const newer=new LexiconStore(base.db,JSON.parse(readFileSync('content/learn/n5/inventory.json','utf8')),changed);
 const response=newer.answer({sessionId:before.id,questionId:q.id,optionId:q.options[0].id,submissionId:randomUUID()});expect(response.answers[0].explanation).toBe(explanation);expect(response.answers).toHaveLength(1);expect(newer.start('kanji','K001').id).toBe(before.id);
 expect(()=>newer.answer({sessionId:before.id,questionId:q.id,optionId:q.options[1].id,submissionId:randomUUID()})).toThrow();
});
it('rejects mismatched batch positions without replacing the saved route',()=>{
 const {lexicon}=setup();lexicon.position('vocabulary',{view:'batch',unitId:'U01',contextId:'U01-B01',itemId:'V001'});
 const before=lexicon.state();expect(()=>lexicon.position('vocabulary',{view:'batch',unitId:'U01',contextId:'U01-B01',itemId:'V006'})).toThrow();
 expect(()=>lexicon.position('vocabulary',{view:'batch',unitId:'U01',contextId:'V001',itemId:'V001'})).toThrow();expect(lexicon.state()).toEqual(before);
});
