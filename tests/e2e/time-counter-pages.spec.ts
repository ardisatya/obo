import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;

async function size(w:number,h:number){
 const win=await app.browserWindow(page);
 await win.evaluate(win=>win.unmaximize());
 await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);
}

async function theme(value:'light'|'dark'){
 if(await page.locator('html').getAttribute('data-theme')!==value){
  await page.getByRole('button',{name:value==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
 }
}

async function open(id:string){
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}

test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-time-counter-'));
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
 await open('G018');
});

test.afterEach(async()=>{
 await app?.close();
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-time-counter-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('G013 and G018 time/counter guides render cleanly in bilingual ID/EN with Furigana and compact themes',async()=>{
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await open('G013');
 await size(760,620);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 for(const step of [0,1,2,3]){
  await page.locator(`[data-lesson-step="${step}"]`).click();
  const panel=page.locator(`[data-lesson-panel="${step}"]`);
  await expect(panel.locator(':scope>h2')).toBeFocused();
  await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
 }
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);

 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('.grammar-guide-side')).toContainText('Quick Cheat Sheet');
 await expect(page.getByRole('switch',{name:'Show furigana',exact:true})).toBeChecked();
});

test('G018 time-counter guide preserves focus, draft writing, and 5-question practice completion',async()=>{
 await expect(page.locator('.lesson-heading h1')).toHaveText('Membedakan perkiraan jumlah dan waktu');
 await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
 for(const [w,h,value] of [[1440,900,'light'],[760,620,'dark']] as const){
  await size(w,h);
  await theme(value);
  for(const step of [0,1,2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).focus();
   await page.keyboard.press('Enter');
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
 }
 await size(1440,900);
 await theme('light');
 await page.getByLabel('Kalimatmu',{exact:true}).fill('八時ごろから勉強します。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('八時ごろから勉強します。');

 await page.getByRole('tab',{name:/^Latihan/u}).click();
 await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');
 const practice=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G018'));
 expect(practice.questions.map(q=>q.id)).toEqual(['G018-Q4','G018-Q5','G018-Q6','G018-Q7','G018-Q8']);
 expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('にじかんぐらい');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G018.completed).toBe(n===4);
  if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();
 await expect(page.locator('.grammar-guide-cta-card')).toContainText('Materi selesai');
});
