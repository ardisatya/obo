import {expect,it} from 'vitest';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';

it('never praises an incorrect option as the correct answer',async()=>{
 const praisedWrong:string[]=[];
 for(const lesson of await loadAuthoredLessons())for(const question of lesson.questions)for(const option of question.options){
  if(/^(Tepat|Benar)[.!]/u.test(question.optionFeedback![option.id])&&option.id!==question.correctOptionId)praisedWrong.push(`${question.id}:${option.id}`);
 }
 expect(praisedWrong).toEqual([]);
});

it('explains the actual request-for-bread options instead of unrelated lesson examples',async()=>{
 const lesson=(await loadAuthoredLessons()).find(item=>item.id==='G047')!,question=lesson.questions[0];
 expect(question.correctOptionId).toBe('b');
 expect(question.optionFeedback!.b).toContain('パンをください');
 expect(question.optionFeedback!.a).toContain('に');
 expect(question.optionFeedback!.c).toContain('で');
 expect(question.optionFeedback!.d).toContain('と');
 expect(question.optionFeedback!.b).not.toContain('pena');
});
