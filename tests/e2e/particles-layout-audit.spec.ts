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
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-particles-layout-'));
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
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-particles-layout-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('key particle guides keep single-row formation tracks and zero horizontal overflow across themes and viewports',async()=>{
 test.setTimeout(120000);
 for(const id of ['G017','G021','G024','G060','G107','G124']){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const [w,h,theme,script] of [[1440,900,'light','kanji'],[760,620,'dark','furigana']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme){
    await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).setChecked(script==='furigana');
   for(const step of [0,1,2,3]){
    await page.locator(`[data-lesson-step="${step}"]`).click();
    const panel=page.locator(`[data-lesson-panel="${step}"]`);
    await expect(panel).toBeVisible();
    await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
    if(step===1){
     const tops=await panel.locator('.grammar-guide-flow-track>li').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));
     expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
    }
    if(script==='furigana')await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
   }
  }
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});
