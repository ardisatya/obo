import {referenceUnits} from './lexicon-reference-fixture';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type {LearnCourse} from '../../src/learn-shared';
let app:ElectronApplication,page:Page,dataPath:string;
async function size(width:number,height:number){const native=await app.browserWindow(page);await native.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);}
test.beforeAll(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-unit-workspace-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
 page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await referenceUnits(app,['U04']);
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse;
 await page.evaluate(async ids=>{for(const id of ids){await window.obo.learn.markRead('jlpt-n5',id);const p=await window.obo.learn.startPractice('jlpt-n5',id);for(const q of p.questions)await window.obo.learn.answer({sessionId:p.id,questionId:q.id,optionId:q.options[0].id,submissionId:crypto.randomUUID()});}await window.obo.learn.lesson('jlpt-n5','G022');},course.units[3].objectiveIds.slice(0,3));
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:'Lihat 7 materi',exact:true}).click();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('unit workspace uses actual progress and previews every objective without changing resume before explicit open',async()=>{
 await size(1536,1024);await expect(page.getByRole('region',{name:'Grammar unit',exact:true})).toBeVisible();await expect(page.locator('.unit-objective')).toHaveCount(7);
 await expect(page.locator('.unit-heading>div:first-child>span')).toHaveCount(0);await expect(page.locator('.unit-section-bar')).toHaveCount(0);await expect(page.getByRole('button',{name:'Kosakata unit ini',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Kanji unit ini',exact:true})).toHaveCount(0);await expect(page.getByText('Semua materi terbuka',{exact:false})).toHaveCount(0);
 await expect(page.locator('.unit-objective').first()).toHaveAccessibleName(/Selesai/);
 await expect(page.locator('.unit-progress')).toContainText('3 dari 7 materi selesai');await expect(page.locator('.unit-objective[aria-pressed="true"]')).toContainText('Menandai tempat berlangsungnya kegiatan');await expect(page.locator('.unit-preview-pattern')).toBeVisible();
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));expect(before.position).toMatchObject({objectiveId:'G022'});
 await page.screenshot({path:'.impeccable/review/unit-workspace-1536-light.png',animations:'disabled'});
 await page.locator('.unit-objective').last().click();await expect(page.locator('.unit-preview-title')).toHaveText('Menanyakan kapan dan pukul berapa');expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();await expect(page.locator('.learn-breadcrumb')).toContainText('G025');
 await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await expect(page.locator('.unit-objective').last()).toHaveAttribute('aria-pressed','true');
});
test('all reference entries remain labeled in their separate tracks and selection/scroll survive settings',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U04');await expect(page.getByRole('tab',{name:'Kosakata',exact:true})).toHaveAttribute('aria-selected','true');
 const words=page.getByRole('region',{name:'Learn Kosakata',exact:true});await expect(words).toContainText('Referensi sumber (Inggris)');await expect(words.locator('.lexicon-item')).toHaveCount(40);await words.locator('.lexicon-item').last().scrollIntoViewIfNeeded();
 const scroll=await words.evaluate(el=>el.scrollTop);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(words).toBeVisible();expect(await words.evaluate(el=>el.scrollTop)).toBe(scroll);
 await page.getByRole('tab',{name:'Kosakata',exact:true}).focus();await page.keyboard.press('ArrowRight');const kanji=page.getByRole('region',{name:'Learn Kanji',exact:true});await kanji.getByLabel('Unit kanji',{exact:true}).selectOption('U04');await expect(kanji.locator('.lexicon-item')).toHaveCount(5);await expect(kanji).toContainText('Referensi sumber (Inggris)');
 await page.getByRole('tab',{name:'Kanji',exact:true}).focus();await page.keyboard.press('Home');await expect(page.getByRole('tab',{name:'Grammar',exact:true})).toBeFocused();await expect(page.locator('.unit-objective').last()).toHaveAttribute('aria-pressed','true');expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});
test('desktop/minimum windows preserve readable content and reachable actions in light/dark',async()=>{
 for(const [width,height] of [[1536,1024],[760,620]]){
  await size(width,height);
  for(const theme of ['light','dark']){
   const label=theme==='dark'?'Tema gelap':'Tema terang';if(await page.getByRole('button',{name:label,exact:true}).count())await page.getByRole('button',{name:label,exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   await page.getByRole('tab',{name:'Grammar',exact:true}).click();await page.locator('.unit-objective').nth(3).click();await expect(page.locator('.unit-preview-pattern')).toBeVisible();
   for(const selector of ['.unit-heading','.unit-preview-actions','.learn-breadcrumb'])await expect(page.locator(selector)).toBeInViewport({ratio:1});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.unit-workspace')!.scrollWidth<=document.querySelector('.unit-workspace')!.clientWidth)).toBe(true);
   await page.screenshot({path:`.impeccable/review/unit-workspace-${width}-${theme}.png`,animations:'disabled'});
   await writeFile(`.impeccable/review/unit-workspace-layout-${width}-${theme}.json`,JSON.stringify(await page.evaluate(()=>Object.fromEntries(['unit-heading','unit-objective-scroll','unit-preview','unit-preview-title','unit-preview-pattern','unit-preview-actions'].map(name=>{const element=document.querySelector('.'+name)!,rect=element.getBoundingClientRect(),style=getComputedStyle(element);return [name,{x:rect.x,y:rect.y,width:rect.width,height:rect.height,font:style.fontFamily,fontSize:style.fontSize,background:style.backgroundColor,overflow:style.overflow}];}))),null,2));
   await page.locator('.unit-objective').first().focus();await page.keyboard.press('End');await expect(page.locator('.unit-objective').last()).toBeFocused();await expect(page.locator('.unit-objective').last()).toBeInViewport({ratio:1});await expect(page.locator('.unit-objective').last()).toHaveAttribute('aria-pressed','true');
   await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await expect(page.locator('.unit-objective').nth(1)).toBeFocused();
   await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U04');const words=page.getByRole('region',{name:'Learn Kosakata',exact:true});await words.locator('.lexicon-item').last().scrollIntoViewIfNeeded();await expect(words.locator('.lexicon-item').last()).toBeInViewport({ratio:1});
   await page.screenshot({path:`.impeccable/review/unit-workspace-${width}-${theme}-references.png`,animations:'disabled'});
  }
 }
 await page.getByRole('tab',{name:'Grammar',exact:true}).click();
});
test('late previews and failures cannot open a stale objective, and retries are read-only',async()=>{
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:learn:previewLesson');(globalThis as any).__unitPreview=original;handlers.set('obo:learn:previewLesson',(event:any,course:string,id:string)=>id==='G019'?new Promise(resolve=>(globalThis as any).__releaseUnitPreview=async()=>resolve(await original(event,course,id))):id==='G020'?Promise.reject(new Error('Preview fixture unavailable.')):original(event,course,id));});
 try{
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await page.locator('.unit-objective').first().click();await expect(page.locator('.unit-preview-loading')).toBeVisible();await expect(page.getByRole('button',{name:'Buka materi',exact:true})).toBeDisabled();
  await page.locator('.unit-objective').last().click();await expect(page.locator('.unit-preview-pattern')).toBeVisible();const correct=await page.locator('.unit-preview-pattern').innerText();await app.evaluate(()=>(globalThis as any).__releaseUnitPreview());await expect(page.locator('.unit-preview-pattern')).toHaveText(correct);await expect(page.locator('.unit-preview-title')).toHaveText('Menanyakan kapan dan pukul berapa');
  await page.locator('.unit-objective').nth(1).click();await expect(page.locator('.unit-preview-error')).toContainText('Pratinjau belum dapat dimuat');await expect(page.getByRole('button',{name:'Buka materi',exact:true})).toBeDisabled();
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:learn:previewLesson',(globalThis as any).__unitPreview));await page.getByRole('button',{name:'Coba lagi',exact:true}).click();await expect(page.locator('.unit-preview-pattern')).toBeVisible();expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }finally{await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:learn:previewLesson',(globalThis as any).__unitPreview));}
});
test('bridge objectives stay labeled and every objective remains open',async()=>{
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse,bridge=course.objectives.find(o=>o.track==='bridge')!,unit=course.units.find(u=>u.id===bridge.unitId)!;
 await page.getByRole('button',{name:'Semua unit',exact:true}).click();await page.locator('.curriculum-unit').nth(course.units.findIndex(u=>u.id===bridge.unitId)).click();await page.getByRole('button',{name:`Lihat ${unit.objectiveIds.length} materi`,exact:true}).click();
 const row=page.locator('.unit-objective').nth(unit.objectiveIds.indexOf(bridge.id));await row.click();await expect(row.getByText('Jembatan',{exact:true})).toBeVisible();await expect(page.locator('.unit-preview-meta')).toContainText('Jembatan');await expect(page.locator('.unit-preview-pattern')).toBeVisible();
 for(const button of await page.locator('.unit-objective').all())await expect(button).toBeEnabled();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).completed).toBe(3);
 const failures=await page.evaluate(async()=>{const errors:string[]=[];for(const [course,id] of [['other','G001'],['jlpt-n5','../x'],['jlpt-n5','G999']])try{await window.obo.learn.previewLesson(course,id);}catch(e){errors.push(String(e));}return errors;});expect(failures).toHaveLength(3);
});
