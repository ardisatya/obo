import {test,expect,_electron as electron} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import os from 'node:os';
import path from 'node:path';
import {loadGrammarLessons} from '../../scripts/grammar-v2.mjs';

test('local preview renders current G002 guides through safe lesson IPC without publishing them',async()=>{
 test.skip(!!process.env.OBO_EXECUTABLE,'Authoring preview is available only in an unpackaged local app.');
 const published=await readFile('resources/learn/n5.json');
 await promisify(execFile)(process.execPath,['scripts/build-learn-preview.mjs']);
 const expected=(await loadGrammarLessons()).find(lesson=>lesson.id==='G002')!;
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-preview-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});
 try{
  const page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  const lesson=await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G002'));
  expect(lesson.teaching).toEqual(expected.teaching);expect(lesson).not.toHaveProperty('questions');
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G002');
  // Default Kanji mode displays authored spellings without annotation markup.
  const renderedText=(text:string)=>text.replace(/\[[^\]]+\]/gu,'');
  const teaching=expected.teaching;
  if(teaching.version!==2||teaching.meaningPage?.layout!=='verb-forms'||!teaching.verbPages)throw Error('Missing G002 verb tutor');
  await expect(page.locator('.lesson-meaning-example .lesson-translation')).toHaveText(teaching.meaningPage.example.translation);
  await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText(renderedText(teaching.meaningPage.example.ja));
  await page.evaluate(async()=>document.fonts.ready);
  await page.screenshot({path:'.impeccable/review/grammar-G002-local-preview.png',animations:'disabled'});
  await page.locator('[data-lesson-step="2"]').click();
  const dialogue=page.locator('.tutor-dialogue');
  await expect(dialogue.locator('.tutor-turn .lesson-translation')).toHaveText(teaching.verbPages.examples.dialogue.turns.map(turn=>turn.translation));
  await expect(dialogue.locator('.tutor-speaker')).toHaveText(['A','B']);
  await dialogue.screenshot({path:'.impeccable/review/grammar-dialogue-translations.png',animations:'disabled'});
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  const reading=page.locator('.tutor-examples > article').filter({hasText:'Short reading'});
  await expect(reading.getByRole('heading')).toHaveText(/^An introduction for the organizers/);
  await expect(reading.locator('.lesson-translation')).toHaveText(/^I[’']m Mika\. I[’']m not Japanese\. I work for a company\.$/);
  await expect(reading.locator('.lesson-ja')).toContainText('日本人ではありません。');
  await page.getByRole('button',{name:'Library',exact:true}).click();
  await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G003'));
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^View \d+ lessons$/}).click();
  await page.getByRole('button',{name:'Open lesson',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G003');
  await page.getByRole('button',{name:'Usage',exact:true}).click();
  const usage=page.locator('[data-lesson-panel="3"]');
  await expect(usage.locator('.tutor-usage-pair h4')).toHaveText(['Everyone knows they are talking about Mika','A new participant needs to know who they mean']);
  await expect(usage.locator('.tutor-note')).toContainText('makes it clear who you mean');
  await expect(usage.locator('.tutor-note')).not.toContainText(/&lt;|&gt;/u);
  await page.getByRole('button',{name:'Library',exact:true}).click();
  await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G011'));
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^View \d+ lessons$/}).click();
  await page.getByRole('button',{name:'Open lesson',exact:true}).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G011');
  await page.getByRole('button',{name:'Examples',exact:true}).click();
  await expect(dialogue.locator('.tutor-turn .lesson-translation')).toHaveText(['A pencil or a ballpoint pen?','A pencil.']);
  await expect(reading.getByRole('heading')).toHaveText(/^Looking for the umbrella[’']s owner$/);
  await expect(reading.locator('.lesson-translation')).toHaveText(/^Someone left this behind\. Is this Yui[’']s umbrella or Mei[’']s\?$/);
  await expect(reading.locator('.tutor-note')).toContainText('something left behind');
  await page.getByRole('button',{name:'Settings',exact:true}).click();
  await page.getByRole('button',{name:'Bahasa Indonesia',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','id');
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G005'));await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
  const introduction=page.locator('.lesson-meaning-example');
  await expect(introduction.locator('.lesson-ja ruby rt')).toHaveText(['わたし','なまえ']);
  await introduction.screenshot({path:'.impeccable/review/furigana-G005.png',animations:'disabled'});
  expect(await readFile('resources/learn/n5.json')).toEqual(published);
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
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
  await page.getByRole('button',{name:'Practice',exact:true}).click();
  await page.getByRole('button',{name:'Start practice',exact:true}).click();
  await expect(page.locator('.learn-question[lang="id"] h2[lang="en"]')).toHaveText('Someone thinks you are a doctor. Choose the correction that means “No, I’m not a doctor.”');
  await page.getByRole('button',{name:'Practice in English',exact:true}).click();
  await expect(page.locator('.learn-question[lang="en"] .tutor-question-prompt')).toContainText('health booth');
  const original=await page.evaluate(id=>window.obo.learn.practice(id,'jlpt-n5'),saved.id);
  expect(original).toMatchObject({id:saved.id,answers:saved.answers,score:100});
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});
