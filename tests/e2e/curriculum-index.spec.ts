import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type {LearnCourse} from '../../src/learn-shared';
let app:ElectronApplication,page:Page,dataPath:string;
async function size(width:number,height:number){const native=await app.browserWindow(page);await native.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);}
test.beforeAll(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-curriculum-'));
 app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
 page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse;
 await page.evaluate(async ids=>{for(const id of ids){await window.obo.learn.markRead('jlpt-n5',id);const p=await window.obo.learn.startPractice('jlpt-n5',id);for(const q of p.questions)await window.obo.learn.answer({sessionId:p.id,questionId:q.id,optionId:q.options[0].id,submissionId:crypto.randomUUID()});}await window.obo.learn.lesson('jlpt-n5','G025');},course.objectives.slice(0,24).map(o=>o.id));
 await page.getByRole('button',{name:'Learn',exact:true}).click();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('index selects the resumed unit, shows real progress and previews without replacing the saved lesson',async()=>{
 await size(1536,1024);await expect(page.getByRole('heading',{name:'Grammar Jepang',exact:true})).toBeVisible();
 await expect(page.locator('.curriculum-unit')).toHaveCount(20);await expect(page.locator('.curriculum-unit[aria-pressed="true"]')).toContainText('Rutinitas sehari-hari');
 await expect(page.locator('.curriculum-course-progress')).toContainText('24 dari 132 materi selesai');
 await expect(page.locator('.curriculum-inspector')).toContainText('Menanyakan kapan dan pukul berapa');
 await page.screenshot({path:'.impeccable/review/curriculum-index-desktop-light.png',animations:'disabled'});
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.locator('.curriculum-unit').last().click();await expect(page.locator('.curriculum-inspector h2')).toHaveText('Sehari di Jepang');
 await expect(page.locator('.curriculum-preview-pattern')).toBeVisible();expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 await page.locator('.curriculum-unit').nth(3).click();await expect(page.locator('.curriculum-inspector')).toContainText('Menanyakan kapan dan pukul berapa');
 await page.getByRole('button',{name:'Lanjutkan materi',exact:true}).click();await expect(page.locator('.learn-breadcrumb')).toContainText('G025');
 await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await expect(page.locator('.unit-objective')).toHaveCount(7);
 await page.getByRole('button',{name:'Semua unit',exact:true}).click();
});
test('unit selection, preview actions and all reviews remain accessible at desktop/minimum sizes in both themes',async()=>{
 for(const [width,height] of [[1536,1024],[1366,768],[760,620]]){
  await size(width,height);
  for(const theme of ['light','dark']){
   const target=theme==='dark'?'Tema gelap':'Tema terang';if(await page.getByRole('button',{name:target,exact:true}).count())await page.getByRole('button',{name:target,exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   await page.locator('.curriculum-unit').nth(3).click();await expect(page.locator('.curriculum-preview-pattern')).toBeVisible();
   expect(await page.locator('.curriculum-preview-body').evaluate(el=>getComputedStyle(el).overflowY)).toBe('visible');
   if(width===1536){const reviewSize=await page.locator('.curriculum-review').boundingBox();expect(reviewSize!.height).toBeLessThanOrEqual(100);expect(await page.locator('.curriculum-inspector').evaluate(el=>el.scrollHeight<=el.clientHeight+1)).toBe(true);await expect(page.locator('.curriculum-preview-body')).toBeInViewport({ratio:1});}
   for(const selector of ['.curriculum-index-footer','.curriculum-heading'])await expect(page.locator(selector)).toBeInViewport({ratio:1});
   const start=page.locator('.curriculum-preview-actions>.primary-button'),contents=page.getByRole('button',{name:'Lihat 7 materi',exact:true}),review=page.locator('.curriculum-review');
   for(const control of [start,contents,review.getByRole('button')]){await control.scrollIntoViewIfNeeded();await expect(control).toBeInViewport({ratio:1});const box=await control.boundingBox();expect(box!.height).toBeGreaterThanOrEqual(44);}
   expect(await page.locator('.curriculum-inspector').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   if(width===1536){const a=await start.boundingBox(),b=await contents.boundingBox();expect(Math.abs(a!.y-b!.y)).toBeLessThan(2);}
   await expect(review.getByRole('heading',{name:'Review gabungan',exact:true})).toBeVisible();await expect(review).toContainText('Unit 01–05 · 20 soal');
   await expect(page.locator('.curriculum-course-progress button')).toHaveCount(0);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.curriculum-index')!.scrollWidth<=document.querySelector('.curriculum-index')!.clientWidth)).toBe(true);
   await page.locator('.curriculum-inspector').evaluate(el=>{el.scrollTop=0;});
   await page.screenshot({path:`.impeccable/review/curriculum-index-${width}-${theme}.png`,animations:'disabled'});
   if(await page.locator('.curriculum-inspector').evaluate(el=>el.scrollHeight>el.clientHeight+1)){await review.getByRole('button').scrollIntoViewIfNeeded();await page.screenshot({path:`.impeccable/review/focus-actions-${width}-${theme}-actions.png`,animations:'disabled'});}
   await page.locator('.curriculum-unit').last().click();await expect(page.locator('.curriculum-unit').last()).toBeInViewport({ratio:1});
   await expect(page.locator('.curriculum-review')).toHaveAttribute('data-review-id','R04');
   await page.locator('.curriculum-unit').last().focus();await page.keyboard.press('Home');await expect(page.locator('.curriculum-unit').first()).toBeFocused();await expect(page.locator('.curriculum-unit').first()).toHaveAttribute('aria-pressed','true');
   await page.keyboard.press('ArrowDown');await expect(page.locator('.curriculum-unit').nth(1)).toBeFocused();await expect(page.locator('.curriculum-unit').nth(1)).toHaveAttribute('aria-pressed','true');
  }
 }
 await page.locator('.curriculum-unit').nth(3).click();await expect(page.locator('.curriculum-preview-pattern')).toBeVisible();
 const state=await page.locator('.curriculum-unit-scroll').evaluate(el=>el.scrollTop);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
 await expect(page.locator('.curriculum-unit').nth(3)).toHaveAttribute('aria-pressed','true');expect(await page.locator('.curriculum-unit-scroll').evaluate(el=>el.scrollTop)).toBe(state);
});
test('late previews cannot replace newer selections, errors retry without changing a paused lesson',async()=>{
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:learn:previewUnit');(globalThis as any).__curriculumPreview=original;handlers.set('obo:learn:previewUnit',(event:any,course:string,id:string)=>id==='U08'?new Promise(resolve=>(globalThis as any).__releasePreview=async()=>resolve(await original(event,course,id))):id==='U09'?Promise.reject(new Error('Preview fixture unavailable.')):original(event,course,id));});
 try{
  const before=(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).position;
  await page.locator('.curriculum-unit').nth(7).click();await expect(page.getByRole('status')).toContainText('Menyiapkan pratinjau');
  await page.locator('.curriculum-unit').nth(9).click();await expect(page.locator('.curriculum-inspector h2')).toHaveText('Pengalaman akhir pekan');await expect(page.locator('.curriculum-preview-pattern')).toBeVisible();
  const correct=await page.locator('.curriculum-preview-pattern').innerText();await app.evaluate(()=>(globalThis as any).__releasePreview());
  await expect(page.locator('.curriculum-preview-pattern')).toHaveText(correct);await expect(page.locator('.curriculum-unit').nth(9)).toHaveAttribute('aria-pressed','true');
  await page.locator('.curriculum-unit').nth(8).click();await expect(page.locator('.curriculum-preview-error')).toContainText('Pratinjau belum dapat dimuat');await expect(page.locator('.curriculum-preview-actions>.primary-button')).toBeDisabled();
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:learn:previewUnit',(globalThis as any).__curriculumPreview));await page.getByRole('button',{name:'Coba lagi',exact:true}).click();await expect(page.locator('.curriculum-preview-pattern')).toBeVisible();
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).position).toEqual(before);
 }finally{await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:learn:previewUnit',(globalThis as any).__curriculumPreview));}
});
test('every cumulative review can be opened and resumed through its unit group',async()=>{
 for(let index=0;index<4;index++){
  await page.locator('.curriculum-unit').nth(index*5+4).click();await expect(page.locator('.curriculum-review')).toHaveAttribute('data-review-id',`R0${index+1}`);
  const review=page.locator('.curriculum-review');await expect(review.getByRole('heading',{name:'Review gabungan',exact:true})).toBeVisible();
  await expect(review).toContainText(`Unit 01–${String(index*5+5).padStart(2,'0')} · 20 soal`);
  await review.getByRole('button',{name:'Mulai review',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('0 / 20 dijawab');
  if(index===0){await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();}
  const session=await page.evaluate(id=>window.obo.learn.startPractice('jlpt-n5',id),`R0${index+1}`);
  await page.getByRole('button',{name:'Semua unit',exact:true}).click();const resume=page.locator('.curriculum-review').getByRole('button',{name:'Lanjutkan review',exact:true});await expect(resume).toBeVisible();
  if(index===0){await size(1536,1024);if(await page.getByRole('button',{name:'Tema terang',exact:true}).count())await page.getByRole('button',{name:'Tema terang',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await page.locator('.curriculum-preview-pattern').waitFor();await page.evaluate(async()=>document.fonts.ready);await page.locator('.curriculum-unit-scroll').evaluate(el=>{el.scrollTop=0;});await page.screenshot({path:'.impeccable/review/focus-actions-desktop-light.png',animations:'disabled'});}
  await resume.click();
  await expect(page.locator('.learn-practice-header')).toContainText(`${index===0?1:0} / 20 dijawab`);expect((await page.evaluate(id=>window.obo.learn.startPractice('jlpt-n5',id),`R0${index+1}`)).id).toBe(session.id);await page.getByRole('button',{name:'Semua unit',exact:true}).click();
 }
 expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).completed).toBe(24);
});
