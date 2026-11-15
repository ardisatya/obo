import {expect,it} from 'vitest';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {buildLearnPreview} from '../scripts/build-learn-preview.mjs';
import {loadGrammarLessons as loadAuthoredLessons} from '../scripts/grammar-v2.mjs';

it('previews current authored guides with draft provenance without changing released content or approval',async()=>{
 const outputRoot=await mkdtemp(path.join(os.tmpdir(),'obo-preview-'));
 const files=['resources/learn/n5.json','content/learn/n5/editorial-review.json'];
 const before=await Promise.all(files.map(file=>readFile(file)));
 try{
  await buildLearnPreview(outputRoot);
  const course=JSON.parse(await readFile(path.join(outputRoot,'learn/n5.json'),'utf8'));
  const authored=await loadAuthoredLessons();
  expect(course.objectives).toHaveLength(132);
  for(const lesson of authored)expect(course.objectives.find((item:any)=>item.id===lesson.id).teaching).toEqual(lesson.teaching);
  expect(course.editorial).toMatchObject({status:'draft',nativeHumanReviewed:false});
  expect(course.editorial.method).toContain('Pratinjau lokal');
  expect(course.editorial).not.toHaveProperty('reviewedAt');
  for(const [index,file] of files.entries())expect(await readFile(file)).toEqual(before[index]);
 }finally{await rm(outputRoot,{recursive:true,force:true});}
});
