import {expect,it} from 'vitest';
import {readFile} from 'node:fs/promises';
import {compileCourse,validateTeaching} from '../scripts/learn-content.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
const load=async()=>JSON.parse(await readFile('resources/learn/n5.json','utf8'));
it('authors the balanced Meaning Spotlight trial for G001 with distinct example and function explanations',async()=>{
 const lessons=await loadAuthoredLessons(),teaching=lessons[0].teaching;
 expect(teaching.meaningSpotlight?.heading).toBe('Menyampaikan identitas dengan sopan');
 expect(teaching.meaningSpotlight?.interpretation.split('\n\n')).toHaveLength(2);
 expect(teaching.meaning.split('\n\n')).toHaveLength(2);
 // Other authored lessons may adopt the optional spotlight during local editing.
 expect(lessons.filter((lesson:any)=>lesson.teaching.meaningSpotlight).map((lesson:any)=>lesson.id)).toContain('G001');
});
it('rejects incomplete optional Meaning Spotlight metadata before bundling',async()=>{
 const course=await load(),teaching=structuredClone(course.objectives[0].teaching);
 for(const invalid of [null,{}, {heading:'Makna',interpretation:''}, {heading:'',interpretation:'Penjelasan contoh.'}, {heading:'Makna',interpretation:['Bukan teks.']}]){
  expect(()=>validateTeaching({...teaching,meaningSpotlight:invalid},'G001')).toThrow(/spotlight/i);
 }
});
it('ships seven-part authored teaching content and stable per-option feedback for every N5 objective',async()=>{
 const course=await load();
 expect(course.version).toBe('1.1.2');
 for(const lesson of course.objectives){
  expect(lesson.teaching,lesson.id).toBeDefined();
  expect(lesson.teaching.examples.map((e:any)=>e.kind)).toEqual(['sentence','dialogue','reading']);
  expect(new Set(lesson.teaching.examples.map((e:any)=>e.ja)).size).toBe(3);
  expect(lesson.teaching.formation.steps.length).toBeGreaterThan(0);
  expect(lesson.teaching.formation.rows.length).toBeGreaterThanOrEqual(2);
  expect(lesson.teaching.summary).toHaveLength(3);
  for(const question of lesson.questions){
   expect(Object.keys(question.optionFeedback).sort()).toEqual(['a','b','c','d']);
   expect(new Set(Object.values(question.optionFeedback)).size,question.id).toBe(4);
  }
 }
});
it('rejects missing, incomplete or unannotated guides before publishing',async()=>{
 const course=await load();const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const missing=structuredClone(course.objectives);delete missing[0].teaching;
 expect(()=>compileCourse(inventory,missing,course.editorial)).toThrow(/teaching|panduan/i);
 if(course.objectives[0].teaching){
  for(const damage of [
   (lesson:any)=>lesson.teaching.examples[1].kind='sentence',
   (lesson:any)=>lesson.teaching.examples[0].ja='学生です。',
   (lesson:any)=>lesson.teaching.formation.rows=[],
   (lesson:any)=>lesson.teaching.summary=['Satu.'],
   (lesson:any)=>lesson.teaching.optionFeedback={a:'Kunci yang tidak boleh ada di panduan.'},
   (lesson:any)=>lesson.questions[0].explanation='Teks ?? tidak boleh diterbitkan.',
   (lesson:any)=>lesson.questions[0].optionFeedback={a:'Sama.',b:'Sama.',c:'Sama.',d:'Sama.'},
  ]){const broken=structuredClone(course.objectives);damage(broken[0]);expect(()=>compileCourse(inventory,broken,course.editorial)).toThrow();}
 }
});
