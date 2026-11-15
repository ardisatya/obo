import {test,expect,_electron as electron} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import os from 'node:os';
import path from 'node:path';
import {loadAuthoredLessons} from '../../scripts/learn-sources.mjs';

test('local preview renders current G002 guides through safe lesson IPC without publishing them',async()=>{
 test.skip(!!process.env.OBO_EXECUTABLE,'Authoring preview is available only in an unpackaged local app.');
 const published=await readFile('resources/learn/n5.json');
 await promisify(execFile)(process.execPath,['scripts/build-learn-preview.mjs']);
 const expected=(await loadAuthoredLessons()).find(lesson=>lesson.id==='G002')!;
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-preview-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});
 try{
  const page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  const lesson=await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G002'));
  expect(lesson.teaching).toEqual(expected.teaching);expect(lesson).not.toHaveProperty('questions');
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G002');
  await expect(page.locator('.lesson-meaning-purpose')).toContainText(expected.teaching.goal);
  await expect(page.locator('.lesson-meaning-situation')).toContainText(expected.teaching.situation);
  await expect(page.locator('.lesson-meaning-example .lesson-translation')).toHaveText(expected.teaching.examples[0].translation);
  // Default Kanji mode displays authored spellings without annotation markup.
  const renderedText=(text:string)=>text.replace(/\[[^\]]+\]/gu,'');
  await expect(page.locator('.lesson-meaning-function')).toContainText(renderedText(expected.teaching.meaning));
  if(expected.teaching.meaningSpotlight)await expect(page.locator('.lesson-meaning-interpretation')).toContainText(renderedText(expected.teaching.meaningSpotlight.interpretation));
  await page.evaluate(async()=>document.fonts.ready);
  await page.screenshot({path:'.impeccable/review/grammar-G002-local-preview.png',animations:'disabled'});
  for(const step of [2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   const translation=page.locator(step===2?'.lesson-example':'.lesson-usage-case').nth(1).locator('.lesson-translation');
   const lines=await translation.evaluate(el=>{
    const node=el.firstChild as Text,text=node.textContent??'',a=text.search(/[AＡ][ \t]*[:：]/u),b=text.search(/[BＢ][ \t]*[:：]/u),range=document.createRange();
    range.setStart(node,a);range.setEnd(node,a+1);const first=range.getBoundingClientRect().top;
    range.setStart(node,b);range.setEnd(node,b+1);return {first,second:range.getBoundingClientRect().top};
   });
   expect(lines.second-lines.first,'A and B translations appear on separate lines').toBeGreaterThan(15);
   if(step===2)await page.locator('.lesson-example').nth(1).screenshot({path:'.impeccable/review/grammar-dialogue-translations.png',animations:'disabled'});
  }
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G005'));await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();
  await expect(page.locator('.lesson-meaning-example .learn-japanese')).toHaveText('これ は せんせい の ほん です。');
  await page.locator('.lesson-meaning-example').screenshot({path:'.impeccable/review/kana-word-gaps-G005.png',animations:'disabled'});
  expect(await readFile('resources/learn/n5.json')).toEqual(published);
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});
