import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id:string){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-short-frame-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-short-frame-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('G005 meaning and G022 meaning/formation keep short slots in readable aligned rows across themes and sizes',async()=>{
 test.setTimeout(90000);const failures:string[]=[],phase=process.env.OBO_FRAME_CAPTURE_PHASE??'after';
 for(const [id,step,count]of [['G005',0,5],['G022',0,4],['G022',1,5]]as const){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  for(const [w,h,value]of [[1440,900,'light'],[1440,900,'dark'],[760,620,'light'],[760,620,'dark']]as const){
   await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==value)await page.getByRole('button',{name:value==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   await page.locator(`[data-lesson-step="${step}"]`).focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${step}"]`),model=panel.locator('.sentence-tutor-formula');
   await expect(panel.locator(':scope>h2')).toBeFocused();await expect(model.locator(':scope>li')).toHaveCount(count);await expect(model.locator('svg')).toHaveCount(count-1);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));const tops=await model.locator(':scope>li').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));
   if(Math.max(...tops)-Math.min(...tops)>1)failures.push(`${id} section ${step} at ${w}/${value}: sentence slots are stacked`);
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await model.evaluate(el=>[...el.querySelectorAll('p')].every(node=>node.scrollWidth<=node.clientWidth+2))).toBe(true);
   expect(await model.evaluate(el=>{const box=el.getBoundingClientRect();return [...el.querySelectorAll('svg')].every(svg=>{const r=svg.getBoundingClientRect();return r.left>=box.left-1&&r.right<=box.right+1;});})).toBe(true);
   if(step===1){expect(await panel.evaluate(el=>{const top=[...el.querySelectorAll('.sentence-tutor-formula>li')],bottom=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')];return top.every((node,i)=>{const a=node.getBoundingClientRect(),b=bottom[i].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;});})).toBe(true);}
   await model.screenshot({path:`.impeccable/review/short-frame-${phase}-${id}-${step}-${w}-${value}-model.png`,animations:'disabled'});
   await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/short-frame-${phase}-${id}-${step}-${w}-${value}-body.png`,animations:'disabled'});
   await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});
  }
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();await expect(page.locator(`[data-lesson-panel="${step}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
 expect(failures).toEqual([]);
});
