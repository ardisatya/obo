import {expect,it} from 'vitest';
import {readFile} from 'node:fs/promises';
import authored from '../content/learn/lexicon/u01.mjs';
import {compileLexicon} from '../scripts/lexicon-content.mjs';
it('publishes exactly the reviewed pilot identities with substantive examples and ninety distinct authored questions',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8')),course=compileLexicon(inventory,authored);
 expect(course.items.filter((x:any)=>x.track==='vocabulary').map((x:any)=>x.id)).toEqual(inventory.vocabulary.slice(0,40).map((x:any)=>x.id));
 expect(course.items.filter((x:any)=>x.track==='kanji').map((x:any)=>x.id)).toEqual(['K001','K002','K003','K004','K005']);
 expect(course.items.flatMap((x:any)=>x.questions)).toHaveLength(90);
 expect(course.items[0]).toMatchObject({id:'V001',term:'私',reading:'わたし',meaning:'saya; aku'});
 expect(course.items.find((x:any)=>x.id==='K001')!.examples).toHaveLength(2);
 for(const item of course.items)for(const question of item.questions){expect(new Set(question.options.map((o:any)=>o.text)).size).toBe(4);expect(Object.keys(question.optionFeedback)).toHaveLength(4);}
});
it('rejects partial units, wrong canonical membership, missing feedback and malformed annotations',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 for(const change of [
  (x:any)=>x.vocabulary.pop(),(x:any)=>x.vocabulary[0].id='V041',
  (x:any)=>x.vocabulary[0].questions[0].feedback.pop(),
  (x:any)=>x.vocabulary[0].examples[0].ja='私[watashi]は学生です。',
 ]){const input=structuredClone(authored);change(input);expect(()=>compileLexicon(inventory,input)).toThrow();}
});
