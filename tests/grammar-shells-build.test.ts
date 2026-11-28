import {expect,it} from 'vitest';
import {readFile,writeFile,mkdtemp,mkdir,copyFile,rm} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import path from 'node:path';
import {authoredFiles as baseFiles,lessonRanges} from '../scripts/learn-sources.mjs';
import {authoredFiles as revisionFiles} from '../content/learn/grammar-v2/index.mjs';
const exec=promisify(execFile);

it('builds reviewed base content without draft approval and rejects explicit unapproved v2 publication without replacing it',async()=>{
 const directory=await mkdtemp(path.resolve('.local/grammar-shells-build-'));
 const published=await readFile('resources/learn/n5.json');
 const files=[...baseFiles,...revisionFiles,'scripts/build-learn.mjs','scripts/learn-content.mjs','scripts/read-learn-inventory.mjs','scripts/grammar-v2.mjs','scripts/grammar-v2-validate.mjs','scripts/grammar-v2-publication.mjs','content/learn/n5/editorial-review.json',...lessonRanges.map(range=>`content/learn/n5/review-${range}.md`),'resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx','resources/learn/n5.json'];
 try{
  for(const file of new Set(files)){const target=path.join(directory,file);await mkdir(path.dirname(target),{recursive:true});await copyFile(file,target);}
  await exec(process.execPath,['scripts/build-learn.mjs'],{cwd:directory});
  expect(await readFile(path.join(directory,'resources/learn/n5.json'))).toEqual(published);
  await expect(exec(process.execPath,['scripts/build-learn.mjs','--grammar-v2'],{cwd:directory})).rejects.toThrow(/review|editorial/i);
  expect(await readFile(path.join(directory,'resources/learn/n5.json'))).toEqual(published);
  // A shell build must not silently accept a changed legacy dependency either.
  const legacy=path.join(directory,'content/learn/n5/u01-u07.mjs');
  await writeFile(legacy,(await readFile(legacy,'utf8'))+'\n// unreviewed dependency\n');
  await expect(exec(process.execPath,['scripts/build-learn.mjs'],{cwd:directory})).rejects.toThrow(/review|editorial/i);
  expect(await readFile(path.join(directory,'resources/learn/n5.json'))).toEqual(published);
 }finally{
  if(!directory.startsWith(path.resolve('.local/grammar-shells-build-')))throw Error('Unexpected test directory');
  await rm(directory,{recursive:true,force:true});
 }
},20_000);
