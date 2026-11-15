import {expect,it} from 'vitest';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import pilot from '../content/learn/lexicon/u01.mjs';
import {buildLexicon} from '../scripts/build-lexicon.mjs';
import {compileLexicon} from '../scripts/lexicon-content.mjs';
import {validateAnnotated} from '../scripts/learn-content.mjs';
import {createHash} from 'node:crypto';

it('builds all twenty supplied units as an isolated draft without changing sources or published approval',async()=>{
 const files=['resources/learn/n5-lexicon.json','content/learn/lexicon/editorial-review.json',...Array.from({length:20},(_,i)=>`content/learn/lexicon/u${String(i+1).padStart(2,'0')}.mjs`)];
 const before=await Promise.all(files.map(file=>readFile(file)));
 const root=await mkdtemp(path.join(os.tmpdir(),'obo-all-lexicon-'));
 try{
  const resource=await buildLexicon(root,{draft:true});
  expect(resource.readyUnits).toEqual(Array.from({length:20},(_,i)=>`U${String(i+1).padStart(2,'0')}`));
  expect(resource.items.filter((item:any)=>item.track==='vocabulary')).toHaveLength(800);expect(resource.items.filter((item:any)=>item.track==='kanji')).toHaveLength(100);expect(resource.items.flatMap((item:any)=>item.questions)).toHaveLength(1800);expect(resource.editorial.status).toBe('draft');
  const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
  for(const track of ['vocabulary','kanji'])expect(resource.items.filter((item:any)=>item.track===track).map((item:any)=>item.id)).toEqual(inventory[track].map((item:any)=>item.id));
  expect(resource.items.find((item:any)=>item.id==='V041')).toMatchObject({unitId:'U02',term:'これ',meaning:'ini (benda dekat pembicara)'});expect(resource.items.find((item:any)=>item.id==='K100')?.questions).toHaveLength(2);
  const hash=createHash('sha256');hash.update(await readFile('content/learn/lexicon/index.mjs'));for(const file of files.slice(2))hash.update(await readFile(file));expect(resource.editorial.contentSha256).toBe(hash.digest('hex'));
  for(const [index,file]of files.entries())expect(await readFile(file)).toEqual(before[index]);
 }finally{if(!path.resolve(root).startsWith(path.join(os.tmpdir(),'obo-all-lexicon-')))throw Error('Unexpected output folder');await rm(root,{recursive:true,force:true});}
});

it('accepts literal Japanese in lexicon while rejecting broken annotations and leaving grammar strict',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8')),source=structuredClone(pilot);
 source.vocabulary[0].usage='私 berarti saya. 日本 adalah Jepang.';source.vocabulary[0].examples[0].ja='私は学生です。';source.kanji[0].questions[0].stem='日';
 expect(()=>compileLexicon(inventory,source)).not.toThrow();
 for(const text of ['私[watashi]です。','私[わたしです。','私[]です。','<script>私</script>']){const invalid=structuredClone(source);invalid.vocabulary[0].usage=text;expect(()=>compileLexicon(inventory,invalid)).toThrow();}
 const missingReading=structuredClone(source);missingReading.kanji[0].examples[0].reading='—';expect(()=>compileLexicon(inventory,missingReading)).toThrow(/Bacaan contoh/);
 expect(()=>validateAnnotated('私は学生です。','grammar')).toThrow();
});
