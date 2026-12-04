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
 await expect.poll(async()=>{
  await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);
  return page.evaluate(()=>[innerWidth,innerHeight]);
 }).toEqual([w,h]);
}

test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-unified-sequence-'));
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
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-unified-sequence-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('grammar-v3 formation tracks keep single-row alignment without page overflow across viewports and scripts',async()=>{
 test.setTimeout(180000);
 const sample=['G004','G007','G021','G040','G075','G083','G110','G132'];
 const failures:string[]=[];
 for(const id of sample){
  await open(id);
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  for(const [w,h,theme,script] of [[1440,900,'light','kanji'],[760,620,'dark','furigana']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme){
    await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).setChecked(script==='furigana');
   await page.locator('[data-lesson-step="1"]').click();
   const panel=page.locator('[data-lesson-panel="1"]');
   await expect(panel.locator(':scope>h2')).toBeFocused();
   await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
   const m=await panel.evaluate(el=>({
    overflow:el.scrollWidth>el.clientWidth+2,
    tracks:[...el.querySelectorAll('.single-row-track')].map(track=>{
     const items=[...track.children],boxes=items.map(x=>x.getBoundingClientRect()),top=boxes[0]?.top??0;
     return {count:items.length,single:boxes.every(x=>Math.abs(x.top-top)<1)};
    }),
   }));
   if(m.overflow||!m.tracks.length||m.tracks.some(x=>!x.single))failures.push(`${id}/${w}/${script}: ${JSON.stringify(m)}`);
   if(script==='furigana')await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
  }
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
 expect(failures).toEqual([]);
});

test('long formation sequences stay on one row and support keyboard horizontal scrolling',async()=>{
 await app.evaluate(({ipcMain})=>{
  const handlers=(ipcMain as any)._invokeHandlers;
  for(const name of ['obo:learn:lesson','obo:learn:previewLesson']){
   const original=handlers.get(name);
   handlers.set(name,async(event:any,course:string,id:string)=>{
    const result=await original(event,course,id);
    if(id!=='G103'||!result?.teaching?.guide)return result;
    const x=structuredClone(result);
    x.teaching.guide.formation.steps=Array.from({length:10},(_,i)=>({form:`${i+1}`,label:`Langkah ${i+1}`}));
    delete x.teaching.guide.formation.workedParts;
    return x;
   });
  }
 });
 await open('G103');
 await size(900,720);
 await page.locator('[data-lesson-step="1"]').click();
 const viewport=page.getByRole('region',{name:'Struktur pola',exact:true});
 const track=page.locator('.grammar-guide-flow-track');
 await expect(viewport).toHaveAttribute('tabindex','0');
 await expect(track.locator(':scope>li')).toHaveCount(10);
 expect(await track.locator(':scope>li').evaluateAll(els=>{
  const tops=els.map(el=>el.getBoundingClientRect().top);
  return Math.max(...tops)-Math.min(...tops);
 })).toBeLessThan(1);
 await viewport.focus();
 await page.keyboard.press('ArrowRight');
 await expect.poll(()=>viewport.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
});
