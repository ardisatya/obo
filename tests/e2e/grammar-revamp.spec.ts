import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {UPGRADED_N5_UNITS} from '../../scripts/rollout-status.mjs';

let app:ElectronApplication,page:Page,dataPath:string;

async function open(id='G007'){
 await page.getByRole('button',{name:/^(Perpustakaan|Library)$/u}).click();
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:/^(Lihat \d+ materi|View \d+ lessons)$/u}).click();
 await page.getByRole('button',{name:/^(Buka materi|Open lesson)$/u}).click();
}

async function size(w:number,h:number){
 const win=await app.browserWindow(page);
 await win.evaluate(win=>win.unmaximize());
 await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);
}

test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-revamp-'));
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
 await open();
});

test.afterEach(async()=>{
 await app?.close();
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-grammar-revamp-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('demonstratives and core N5 lessons render grammar-v3 cleanly in bilingual ID/EN without recording study on browse',async()=>{
 test.setTimeout(120000);
 await size(760,620);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(const id of ['G007','G009','G010','G012','G055','G130']){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const step of [0,1,2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();
   await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('.grammar-guide-side')).toContainText('Quick Cheat Sheet');
 await expect(page.getByRole('switch',{name:'Show furigana',exact:true})).toBeChecked();
});

test('G007 five saved answers control completion and ungraded writing survives Settings',async()=>{
 await page.getByLabel('Kalimatmu',{exact:true}).fill('これは先生のカメラです。それは私の傘です。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('これは先生のカメラです。それは私の傘です。');

 await page.getByRole('tab',{name:/^Latihan/u}).click();
 await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');
 const practice=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G007'));
 expect(practice.questions.map(q=>q.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7','G007-Q8']);
 expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('これはほんです');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G007.completed).toBe(n===4);
  if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();
 await expect(page.locator('.grammar-guide-cta-card')).toContainText('Materi selesai');
 await expect(page.locator('.grammar-guide-cta-card button')).toHaveText('Ulangi Latihan (5 soal)');
 await page.getByRole('button',{name:'Materi berikutnya',exact:true}).click();
 await open('G007');
 await expect(page.locator('.grammar-guide-cta-card button')).toHaveText('Ulangi Latihan (5 soal)');
});

test('all six grammar families render cleanly across themes, Furigana, and viewports',async()=>{
 test.setTimeout(180000);
 for(const id of ['G007','G018','G033','G040','G103','G115','G034','G091']){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  const lesson=await page.evaluate(lessonId=>window.obo.learn.previewLesson('jlpt-n5',lessonId),id);
  expect(lesson.questionCount).toBe(UPGRADED_N5_UNITS.has(lesson.unitId)?5:4);
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const [w,h,theme] of [[1440,900,'light'],[760,620,'dark']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme){
    await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   for(const step of [0,1,2,3]){
    await page.locator(`[data-lesson-step="${step}"]`).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator(`[data-lesson-panel="${step}"]>h2`)).toBeFocused();
    const region=page.getByRole('region',{name:'Learn Grammar',exact:true});
    expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
   }
  }
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
  await expect(page.locator('.grammar-guide-lesson .learn-japanese[data-script="kanji"]')).toHaveCount(0);
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});
