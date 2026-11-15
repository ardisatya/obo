import { expect,it } from 'vitest';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { compileCourse,validateAnnotated } from '../scripts/learn-content.mjs';
import type { LearnCourse } from '../src/learn-shared';
it('publishes the complete reviewed source inventory without dropping IDs, source hash or bridge objectives',async()=>{
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse;
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 expect(course.objectives.map(o=>o.id)).toEqual(inventory.grammar.map((g:any)=>g.id));
 expect(course.objectives).toHaveLength(132);expect(course.objectives.filter(o=>o.track==='bridge')).toHaveLength(7);
 expect(course.units).toHaveLength(20);expect(course.vocabulary).toHaveLength(800);expect(course.kanji).toHaveLength(100);
 const review=JSON.parse(await readFile('content/learn/n5/editorial-review.json','utf8'));
 // Draft authoring may differ. The shipped resource must retain its actual approval;
 // build-learn.mjs separately enforces an exact current-source match before publishing.
 expect(review).toMatchObject({status:'approved',reviewerType:'independent-agent',contentSha256:(course.editorial as any).contentSha256});
 expect(course.editorial.nativeHumanReviewed).toBe(false);
 expect(course.source.sha256).toBe(createHash('sha256').update(await readFile('resources/syllabus/'+course.source.file)).digest('hex'));
 expect(()=>compileCourse(inventory,course.objectives,course.editorial)).not.toThrow();
 const override=structuredClone(course.objectives);override[0].unitId='U99';override[0].track='bridge';
 expect(compileCourse(inventory,override,course.editorial).objectives[0]).toMatchObject({unitId:'U01',track:'core'});
 const invalidOptions=structuredClone(course.objectives);invalidOptions[0].questions[0].options.forEach((o,i)=>o.id='option'+i);invalidOptions[0].questions[0].correctOptionId='option0';
 expect(()=>compileCourse(inventory,invalidOptions,course.editorial)).toThrow('Invalid question');
 for(const unit of course.units){expect(unit.objectiveIds).toHaveLength(unit.grammarTarget);expect(unit.vocabularyIds).toHaveLength(40);expect(unit.kanjiIds).toHaveLength(5);}
 for(const [index,review] of course.reviews.entries()){
  expect(review.questionIds).toHaveLength(20);expect(new Set(review.questionIds).size).toBe(20);
  const covered=course.units.slice(0,(index+1)*5).map(u=>u.id);expect(review.unitIds).toEqual(covered);
  const questions=course.objectives.flatMap(o=>o.questions.map(q=>({...q,unitId:o.unitId})));
  expect(review.questionIds.every(id=>questions.some(q=>q.id===id&&covered.includes(q.unitId)))).toBe(true);
  expect(new Set(review.questionIds.map(id=>questions.find(q=>q.id===id)!.unitId)).size).toBe(covered.length);
 }
});
it('rejects unannotated kanji and malformed ruby but preserves literal scriptless text',()=>{
 expect(()=>validateAnnotated('私[わたし]は学生[がくせい]です。','valid')).not.toThrow();
 for(const value of ['私は学生です。','私[わたし]は学生です。','私[watashi]','<b>かな</b>'])expect(()=>validateAnnotated(value,'invalid')).toThrow();
});
