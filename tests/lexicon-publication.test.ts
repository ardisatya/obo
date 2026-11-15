import {expect,it} from 'vitest';
import {readFile,writeFile,mkdtemp,mkdir,copyFile,rm,access} from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {authoredFiles} from '../content/learn/lexicon/index.mjs';
const exec=promisify(execFile);
it('rejects changed authoring at the release gate while allowing an isolated draft without overwriting approval',async()=>{
 const folder=await mkdtemp(path.resolve('.local/lexicon-gate-'));
 const published=await readFile('resources/learn/n5-lexicon.json'),approval=await readFile('content/learn/lexicon/editorial-review.json');
 const reportFile=JSON.parse(approval.toString('utf8')).reportFile??'review-u01.md';
 if(!/^review-u\d{2}(?:-u\d{2})?\.md$/u.test(reportFile))throw Error('Unexpected editorial report filename');
 const files=['scripts/build-lexicon.mjs','scripts/lexicon-content.mjs','scripts/read-learn-inventory.mjs',...authoredFiles,'content/learn/lexicon/'+reportFile,'content/learn/lexicon/editorial-review.json','resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx'];
 try{
  for(const file of files){const target=path.join(folder,file);await mkdir(path.dirname(target),{recursive:true});await copyFile(file,target);}
  await exec(process.execPath,['--input-type=module','-e',"import {buildLexicon} from './scripts/build-lexicon.mjs'; await buildLexicon('.baseline');"],{cwd:folder});
  const baseline=JSON.parse(await readFile(path.join(folder,'.baseline/learn/n5-lexicon.json'),'utf8'));expect(baseline.editorial.status).toBe('approved');expect(baseline.items).toHaveLength(900);
  await writeFile(path.join(folder,'content/learn/lexicon/u20.mjs'),(await readFile(path.join(folder,'content/learn/lexicon/u20.mjs'),'utf8'))+'\n// Unreviewed edit\n');
  await expect(exec(process.execPath,['scripts/build-lexicon.mjs'],{cwd:folder})).rejects.toThrow(/review|editorial/i);await expect(access(path.join(folder,'resources/learn/n5-lexicon.json'))).rejects.toThrow();
  await exec(process.execPath,['--input-type=module','-e',"import {buildLexicon} from './scripts/build-lexicon.mjs'; await buildLexicon('.obo-preview',{draft:true});"],{cwd:folder});
  const draft=JSON.parse(await readFile(path.join(folder,'.obo-preview/learn/n5-lexicon.json'),'utf8'));expect(draft.editorial.status).toBe('draft');expect(draft.items).toHaveLength(900);
  expect(await readFile('resources/learn/n5-lexicon.json')).toEqual(published);expect(await readFile('content/learn/lexicon/editorial-review.json')).toEqual(approval);
 }finally{if(!folder.startsWith(path.resolve('.local/lexicon-gate-')))throw Error('Unexpected test folder');await rm(folder,{recursive:true,force:true});}
});
