import {expect,it} from 'vitest';
import {readdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import {displayLearnText} from '../src/learn-script';

const strings=(value:unknown):string[]=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];

it('composes every existing draft and keeps all authored Japanese readable in Kana',async()=>{
 const base=await loadAuthoredLessons();
 const files=(await readdir('content/learn/grammar-v2')).filter(file=>/^G\d{3}\.mjs$/u.test(file)).sort();
 const missing:string[]=[];
 for(const file of files){
  const patch=(await import(pathToFileURL(path.resolve('content/learn/grammar-v2',file)).href)).default;
  const lesson=composeLessonV2(base.find(item=>item.id===patch.id)!,patch);
  for(const text of strings({formation:lesson.formation,teaching:lesson.teaching,questions:lesson.questions})){
   const kana=displayLearnText(text,'kana',lesson.id);
   if(/\p{Script=Han}/u.test(kana))missing.push(`${lesson.id}: ${kana}`);
  }
 }
 expect(missing).toEqual([]);
});
