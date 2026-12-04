import {test,expect,_electron as electron} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import os from 'node:os';
import path from 'node:path';

test('local preview renders bilingual grammar-v3 guides through safe lesson IPC without publishing them',async()=>{
 test.skip(!!process.env.OBO_EXECUTABLE,'Authoring preview is available only in an unpackaged local app.');
 const published=await readFile('resources/learn/n5.json');
 await promisify(execFile)(process.execPath,['scripts/build-learn-preview.mjs']);
 const previewId=JSON.parse(await readFile('.obo-preview/learn/n5.json','utf8'));
 const previewEn=JSON.parse(await readFile('.obo-preview/learn/n5.en.json','utf8'));
 const expectedId=previewId.objectives.find((lesson:{id:string})=>lesson.id==='G002')!;
 const expectedEn=previewEn.objectives.find((lesson:{id:string})=>lesson.id==='G002')!;

 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-preview-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});
 try{
  const page=await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  const lesson=await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G002'));
  expect(lesson.teaching.guide).toEqual(expectedId.teaching.guide);
  expect(lesson).not.toHaveProperty('questions');

  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();
  await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G002');
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-lesson-panel="0"]>h2')).toHaveText(expectedId.teaching.guide.meaning.heading);

  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-lesson-panel="0"]>h2')).toHaveText(expectedEn.teaching.guide.meaning.heading);
  await expect(page.locator('.grammar-guide-side')).toContainText('Quick Cheat Sheet');

  await page.getByRole('button',{name:'Settings',exact:true}).click();
  await page.getByRole('button',{name:'Bahasa Indonesia',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','id');
  await page.keyboard.press('Escape');

  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G005'));
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();
  await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
  await expect(page.locator('.grammar-guide-lesson .learn-japanese[data-script="kanji"]')).toHaveCount(0);
  await expect(page.locator('.grammar-guide-lesson ruby rt').first()).toBeVisible();
  expect(await readFile('resources/learn/n5.json')).toEqual(published);
 }finally{
  await app.close();
  await rm(dataPath,{recursive:true,force:true});
 }
});

test('translates a saved N5 practice prompt and keeps its score after an English retry',async()=>{
 test.skip(!!process.env.OBO_EXECUTABLE,'Authoring preview is available only in an unpackaged local app.');
 await promisify(execFile)(process.execPath,['scripts/build-learn-preview.mjs']);
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n5-practice-language-'));
 const launch=(preview:boolean)=>electron.launch({args:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:preview?'1':'0'}});
 let app=await launch(false);
 try{
  let page=await app.firstWindow();
  const published=JSON.parse(await readFile('resources/learn/n5.json','utf8'));
  const keys=published.objectives.find((objective:{id:string})=>objective.id==='G002').questions.map((question:{id:string;correctOptionId:string})=>[question.id,question.correctOptionId]) as [string,string][];
  const saved=await page.evaluate(async keys=>{
   const courseId='jlpt-n5';
   let attempt=await window.obo.learn.startPractice(courseId,'G002');
   for(const [questionId,optionId] of keys){
    const result=await window.obo.learn.answer({courseId,sessionId:attempt.id,questionId,optionId,submissionId:crypto.randomUUID()});
    attempt=result.practice;
   }
   return attempt;
  },keys);
  expect(saved).toMatchObject({language:'id',completed:true,score:100});
  await app.close();
  app=await launch(true);
  page=await app.firstWindow();
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^View \d+ lessons$/}).click();
  await page.getByRole('button',{name:'Open lesson',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G002');
  await page.getByRole('tab',{name:/^Practice/u}).click();
  await page.getByRole('button',{name:'Start practice',exact:true}).click();
  await expect(page.locator('.learn-question[lang="id"] h2[lang="en"]')).toHaveText('Someone thinks you are a doctor. Choose the correction that means “No, I’m not a doctor.”');
  await page.getByRole('button',{name:'Practice in English',exact:true}).click();
  await expect(page.locator('.learn-question[lang="en"] .tutor-question-prompt')).toContainText('health booth');
  const original=await page.evaluate(id=>window.obo.learn.practice(id,'jlpt-n5'),saved.id);
  expect(original).toMatchObject({id:saved.id,answers:saved.answers,score:100});
 }finally{
  await app.close();
  await rm(dataPath,{recursive:true,force:true});
 }
});
