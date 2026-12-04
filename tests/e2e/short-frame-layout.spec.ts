import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;

async function open(id:string){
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
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-short-frame-'));
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
});

test.afterEach(async()=>{
 await app?.close();
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-short-frame-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('G005 and G022 grammar-v3 formation tracks keep aligned single rows across themes and viewports',async()=>{
 test.setTimeout(90000);
 for(const id of ['G005','G022']){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const [w,h,value] of [[1440,900,'light'],[1440,900,'dark'],[760,620,'light'],[760,620,'dark']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==value){
    await page.getByRole('button',{name:value==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   await page.locator('[data-lesson-step="1"]').focus();
   await page.keyboard.press('Enter');
   const panel=page.locator('[data-lesson-panel="1"]');
   const track=panel.locator('.grammar-guide-flow-track');
   await expect(panel.locator(':scope>h2')).toBeFocused();
   const tops=await track.locator(':scope>li').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));
   expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
  await expect(page.locator('.grammar-guide-lesson .learn-japanese[data-script="kanji"]')).toHaveCount(0);
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});
