import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;

async function open(id='G103'){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}

async function size(w:number,h:number){
 const win=await app.browserWindow(page);
 await win.evaluate(win=>win.unmaximize());
 await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);
}

test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-verb-pages-'));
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
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-verb-pages-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('G103 and G019 verb guides render all 4 grammar-v3 sections, sticky cheat sheet, and never record study on browse',async()=>{
 for(const id of ['G103','G019']){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  const lesson=await page.evaluate(lessonId=>window.obo.learn.previewLesson('jlpt-n5',lessonId),id);
  const guide=lesson.teaching.guide;
  if(!guide)throw Error(`Missing grammar-v3 guide for ${id}`);
  await expect(page.getByRole('heading',{level:1})).toHaveText(lesson.title);
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const step of [0,1,2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   await expect(page.locator(`[data-lesson-panel="${step}"]>h2`)).toBeFocused();
  }
  await expect(page.locator('.grammar-guide-flow-track')).toHaveAttribute('data-kind',guide.formation.chainKind);
  await expect(page.locator('.grammar-guide-table').first().locator('tbody tr')).toHaveCount(guide.formation.tables[0].rows.length);
  await expect(page.locator('.grammar-guide-side')).toBeVisible();
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});

test('verb guide preserves keyboard focus, Furigana, desktop/compact themes, and 5-question practice completion',async()=>{
 for(const [w,h,theme] of [[1440,900,'light'],[760,620,'dark']] as const){
  await size(w,h);
  if(await page.locator('html').getAttribute('data-theme')!==theme){
   await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  }
  for(const step of [0,1,2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).focus();
   await page.keyboard.press('Enter');
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
 }
 await size(1440,900);
 if(await page.locator('html').getAttribute('data-theme')!=='light'){
  await page.getByRole('button',{name:'Tema terang',exact:true}).click();
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 await expect(page.locator('.grammar-guide-lesson .learn-japanese[data-script="kanji"]')).toHaveCount(0);
 await page.getByLabel('Kalimatmu',{exact:true}).fill('来年、京都へ行きたいです。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
 await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('来年、京都へ行きたいです。');

 await page.getByRole('tab',{name:/^Latihan/u}).click();
 await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G103'));
 expect(snapshot.questions.map(q=>q.id)).toEqual(['G103-Q4','G103-Q5','G103-Q6','G103-Q7','G103-Q8']);
 expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('のみたいです');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G103.completed).toBe(n===4);
  if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();
 await expect(page.locator('.grammar-guide-cta-card')).toContainText('Materi selesai');
});
