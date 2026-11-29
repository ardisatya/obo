import {referenceUnits,restoreReferenceUnits} from './lexicon-reference-fixture';
import { test,expect,_electron as electron,type ElectronApplication,type Page } from '@playwright/test';
import { mkdtemp,rm,readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { LearnCourse } from '../../src/learn-shared';
let app:ElectronApplication,page:Page,dataPath:string;
let course:LearnCourse;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);}
async function answerAll(context:string){return page.evaluate(async({context})=>{const p=await window.obo.learn.startPractice('jlpt-n5',context);for(const q of p.questions)if(!p.answers.some(a=>a.questionId===q.id))await window.obo.learn.answer({sessionId:p.id,questionId:q.id,optionId:q.options[0].id,submissionId:crypto.randomUUID()});return window.obo.learn.progress('jlpt-n5');},{context});}
test.beforeAll(async()=>{course=JSON.parse(await readFile('resources/learn/n5.json','utf8'));dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('offline catalog exposes20units and optional kana, unavailablelevels, source glossary and no fake EPUB',async()=>{
 await page.getByRole('button',{name:'Learn',exact:true}).click();await expect(page.getByRole('heading',{name:'Grammar Jepang'})).toBeVisible();
 expect(await page.evaluate(()=>window.obo.books())).toEqual([]);await expect(page.locator('.curriculum-unit')).toHaveCount(20);
 await expect(page.getByRole('button',{name:'N4 Belum tersedia',exact:true})).toBeDisabled();
 await page.screenshot({path:'.impeccable/review/learn-desktop-catalog.png',animations:'disabled'});
 await page.getByRole('button',{name:'Tema gelap',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.screenshot({path:'.impeccable/review/learn-desktop-dark-catalog.png',animations:'disabled'});await page.getByRole('button',{name:'Tema terang',exact:true}).click();
 await expect(page.getByRole('button',{name:'Kenali kana',exact:true})).toHaveCount(0);await expect(page.getByText('Semua 20 unit terbuka',{exact:true})).toHaveCount(0);await expect(page.locator('.offline-note')).toHaveCount(0);await expect(page).toHaveTitle('Obo — Japanese Learning');
 await page.locator('.curriculum-unit').first().click();await page.getByRole('button',{name:'Lihat 6 materi',exact:true}).click();await expect(page.locator('.unit-objective')).toHaveCount(course.units[0].grammarTarget);
 await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await expect(page.locator('.vocabulary-session-row')).toHaveCount(8);await expect(page.getByRole('button',{name:'Lihat seluruh 40 kata',exact:true})).toHaveCount(0);
 await referenceUnits(app);
 await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U02');await expect(page.getByText('Referensi sumber (Inggris)',{exact:true})).toBeVisible();await expect(page.locator('#track-panel-vocabulary .lexicon-item')).toHaveCount(40);
 await page.getByRole('region',{name:'Learn Kosakata',exact:true}).evaluate(el=>el.scrollTop=0);await page.screenshot({path:'.impeccable/review/learn-desktop-unit.png',animations:'disabled'});
 await page.getByRole('tab',{name:'Grammar',exact:true}).click();await page.locator('.unit-objective').first().click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();await expect(page.locator('.learn-examples .learn-japanese')).not.toHaveCount(0);await expect(page.locator('.learn-examples>div')).toHaveCount(3);
 await page.screenshot({path:'.impeccable/review/learn-desktop-lesson.png',animations:'disabled'});
 await restoreReferenceUnits(app);
});
test('explicit practice start and three answers complete a lesson independently of grade; keys arrive only after submission',async()=>{
 const lesson=course.objectives[0];
 await page.locator('[data-lesson-step="6"]').click();
 await expect(page.getByRole('button',{name:'Tandai sudah dipelajari',exact:true})).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001.read).toBe(false);
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.getByRole('region',{name:'Latihan grammar'})).toBeVisible();
 const publicSession=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'));expect(JSON.stringify(publicSession.questions)).not.toContain('correctOptionId');
 for(let i=0;i<3;i++){
  const question=lesson.questions[i],wrong=question.options.find(o=>o.id!==question.correctOptionId)!;
  await page.locator('.learn-question').locator(`[data-option-id="${wrong.id}"]`).click();
  await expect(page.locator('.learn-question .learn-feedback')).toContainText('Belum tepat.');
  if(i<2)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await expect(page.getByRole('heading',{name:'Latihan selesai · 0%'})).toBeVisible();expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toMatchObject({completed:1,complete:false,objectives:{G001:{completed:true,read:true,latest:0,best:0}}});
 await page.getByRole('button',{name:'Ulangi latihan',exact:true}).click();await expect(page.locator('.learn-feedback')).toHaveCount(0);
 await expect(page.locator('.learn-practice-header')).toContainText('0 / 3 dijawab');
});
test('compact dark/light pages remain reachable, settings preserves lesson practice, and all destinations fit',async()=>{
 await size(760,620);const region=page.getByRole('region',{name:'Learn Grammar',exact:true});
 const nav=page.getByRole('navigation',{name:'Navigasi aplikasi'});await expect(nav).toBeInViewport({ratio:1});
 await page.getByRole('button',{name:'Tema gelap',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();const session=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'));
 await page.screenshot({path:'.impeccable/review/learn-compact-dark-practice.png',animations:'disabled'});
 const before=await region.evaluate(el=>el.scrollTop);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
 await expect(page.locator('.learn-feedback')).toBeVisible();expect(await region.evaluate(el=>el.scrollTop)).toBe(before);expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'))).id).toBe(session.id);
 await page.getByRole('button',{name:'Tema terang',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.locator('[data-lesson-step="6"]').click();await page.getByRole('button',{name:'Materi berikutnya',exact:true}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Materi berikutnya',exact:true})).toBeInViewport({ratio:1});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.learn-page')!.scrollWidth<=document.querySelector('.learn-page')!.clientWidth)).toBe(true);
 await page.screenshot({path:'.impeccable/review/learn-compact-light-lesson-bottom.png',animations:'disabled'});
 await page.getByRole('button',{name:'Kembali ke unit',exact:true}).scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await page.getByRole('button',{name:'Semua unit',exact:true}).click();
 await page.screenshot({path:'.impeccable/review/learn-compact-light-catalog.png',animations:'disabled'});
 await page.getByRole('button',{name:'Tema gelap',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.screenshot({path:'.impeccable/review/learn-compact-dark-catalog.png',animations:'disabled'});await page.getByRole('button',{name:'Tema terang',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});
test('cumulative review has its own resumable attempt; history and vocabulary survive app restart',async()=>{
 await size(1460,940);await answerAll('G002');expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).reviews.R01.completed).toBe(false);
 await page.locator('.curriculum-review').getByRole('button').click();await expect(page.locator('.learn-practice-header')).toContainText('0 / 20 dijawab');
 await page.screenshot({path:'.impeccable/review/learn-desktop-review.png',animations:'disabled'});
 await page.locator('.learn-options button').first().focus();await page.keyboard.press('Enter');await expect(page.locator('.learn-feedback')).toBeFocused();await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 const old=await page.evaluate(async()=>({session:await window.obo.learn.startPractice('jlpt-n5','R01'),deck:await window.obo.study.createDeck('Kosakata lama')}));
 await app.close();await launch();await page.getByRole('button',{name:'Learn',exact:true}).click();await page.locator('.curriculum-review').getByRole('button',{name:'Lanjutkan review',exact:true}).click();
 await expect(page.locator('.learn-practice-header')).toContainText('1 / 20 dijawab');await expect(page.locator('.learn-question')).toContainText('SOAL 2 / 20');
 expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','R01'))).id).toBe(old.session.id);expect((await page.evaluate(()=>window.obo.study.decks()))[0].id).toBe(old.deck.id);
 const progress=await answerAll('R01');expect(progress.reviews.R01.completed).toBe(true);expect(progress.complete).toBe(false);
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Learn',exact:true}).click();const review=page.locator('.curriculum-review');await expect(review).toContainText('Selesai');await review.getByRole('button',{name:'Buka review',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('20 / 20 dijawab');expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','R01'))).id).toBe(old.session.id);
 await page.getByRole('button',{name:'Hafalan',exact:true}).click();await expect(page.getByRole('heading',{name:'Kosakata lama',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await expect(page.getByRole('heading',{name:'Buka satu cerita, pahami setiap katanya.'})).toBeVisible();
});
test('main validates course/context/session/option identities and never trusts renderer grading',async()=>{
 const errors=await page.evaluate(async()=>{const errors:string[]=[];for(const run of [()=>window.obo.learn.lesson('../file','G001'),()=>window.obo.learn.unit('jlpt-n5','../'),()=>window.obo.learn.startPractice('jlpt-n5','G999'),()=>window.obo.learn.answer({sessionId:'invalid',questionId:'G001-Q1',optionId:'correct',submissionId:crypto.randomUUID()})])try{await run();}catch(e){errors.push(String(e));}return errors;});expect(errors).toHaveLength(4);
});

for(const [width,height] of [[1460,940],[760,620]])test(`opening, reopening and restarting practice moves focus and the current question into view at ${width}x${height}`,async()=>{
 await size(width,height);await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.locator('.curriculum-unit').first().click();await page.getByRole('button',{name:'Lihat 6 materi',exact:true}).click();await page.locator('.unit-objective').nth(2).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
 const open=page.locator('[data-lesson-step="5"]'),heading=page.locator('.learn-question[data-current="true"] h2'),stem=page.locator('.learn-question[data-current="true"] .learn-stem');
 // Clicking the trigger may scroll it into view; only the app may scroll to the result.
 await open.click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(heading).toBeFocused();await expect(heading).toBeInViewport({ratio:1});await expect(stem).toBeInViewport({ratio:1});
 const original=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G003'));
 await page.locator('[data-lesson-step="0"]').click();await open.click();await expect(page.locator('[data-lesson-panel="5"]>h2')).toBeFocused();await expect(heading).toBeInViewport({ratio:1});
 expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G003'))).id).toBe(original.id);
 for(let i=0;i<3;i++){
  await page.locator('.learn-question[data-current="true"] .learn-options button').first().click();
  if(i<2){await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();await expect(heading).toBeFocused();await expect(heading).toBeInViewport({ratio:1});}
 }
 await page.getByRole('button',{name:'Ulangi latihan',exact:true}).click();
 await expect(heading).toBeFocused();await expect(heading).toBeInViewport({ratio:1});await expect(stem).toBeInViewport({ratio:1});
 await expect(page.locator('.learn-practice-header')).toContainText('0 / 3 dijawab');
 expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G003'))).id).not.toBe(original.id);
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
});

test('leaving a delayed book open clears reader loading and ignores stale success or failure',async()=>{
 const temporaryData=await mkdtemp(path.join(os.tmpdir(),'obo-learn-navigation-'));
 const temporaryApp=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${temporaryData}`]:['.'],env:{...process.env,OBO_DATA_DIR:temporaryData}});
 try{
  const temporaryPage=await temporaryApp.firstWindow();await temporaryPage.waitForLoadState('domcontentloaded');
  await temporaryPage.evaluate(()=>window.obo.importBook('obo:sample'));await temporaryPage.reload();
  for(const destination of ['Learn','Hafalan','Perpustakaan'])for(const reject of [false,true]){
   await temporaryPage.getByRole('button',{name:'Perpustakaan',exact:true}).click();
   await temporaryApp.evaluate(({ipcMain},reject)=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:book');
    (globalThis as any).__learnOriginalBook=original;
    handlers.set('obo:book',async(event:any,...args:any[])=>{
     await new Promise<void>(resolve=>(globalThis as any).__learnReleaseBook=resolve);
     try{if(reject)throw new Error('Superseded book request failed.');return await original(event,...args);}
     finally{(globalThis as any).__learnBookSettled=true;}
    });
    (globalThis as any).__learnBookSettled=false;
   },reject);
   try{
    await temporaryPage.locator('.library-open-book').click();await expect(temporaryPage.locator('.busy-indicator')).toBeVisible();
    await temporaryPage.getByRole('button',{name:destination,exact:true}).click();
    await expect(temporaryPage.locator('.busy-indicator')).toHaveCount(0);
    await temporaryApp.evaluate(()=>(globalThis as any).__learnReleaseBook());
    await expect.poll(()=>temporaryApp.evaluate(()=>(globalThis as any).__learnBookSettled)).toBe(true);
    // Let the released real IPC completion (and, for success, its chapter request) reach React.
    await temporaryPage.waitForTimeout(200);
    await expect(temporaryPage.locator('.reader-page')).toHaveCount(0);await expect(temporaryPage.locator('.busy-indicator')).toHaveCount(0);await expect(temporaryPage.locator('.error-toast')).toHaveCount(0);
    await expect(temporaryPage.getByRole('button',{name:destination,exact:true})).toHaveAttribute('aria-current','page');
   }finally{
    await temporaryApp.evaluate(({ipcMain})=>{(globalThis as any).__learnReleaseBook?.();(ipcMain as any)._invokeHandlers.set('obo:book',(globalThis as any).__learnOriginalBook);});
   }
  }
 }finally{await temporaryApp.close();await rm(temporaryData,{recursive:true,force:true});}
});
