import {referenceUnits,restoreReferenceUnits} from './lexicon-reference-fixture';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate(w=>w.unmaximize());await expect.poll(()=>win.evaluate(w=>w.isMaximized())).toBe(false);await win.evaluate((w,[a,b])=>w.setContentSize(a,b),[width,height]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);}
async function open(){await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('tab',{name:'Kosakata',exact:true}).click();}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-session-focus-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('session focus previews real batches and words without changing progress or saved positions',async()=>{
 await open();await expect(page.getByRole('heading',{name:'Belajar dalam sesi singkat',exact:true})).toBeVisible();await expect(page.locator('.vocabulary-session-row')).toHaveCount(8);
 await expect(page.getByLabel('Unit kosakata',{exact:true}).locator('option')).toHaveCount(20);await expect(page.getByRole('progressbar',{name:'Progres kosakata tersedia',exact:true})).toHaveAttribute('value','0');
 const before=await page.evaluate(async()=>({state:await window.obo.lexicon.state(),unit:await window.obo.lexicon.unit('vocabulary','U01'),grammar:await window.obo.learn.progress('jlpt-n5')}));
 await page.getByRole('button',{name:'Pilih Sesi 3',exact:true}).click();await expect(page.getByRole('heading',{name:'Pratinjau Sesi 3',exact:true})).toBeVisible();await page.getByRole('button',{name:'Pratinjau kata 名前',exact:true}).click();
 await expect(page.locator('.vocabulary-preview-word')).toHaveText('名前');await expect(page.locator('.vocabulary-preview-reading')).toHaveText('なまえ');await expect(page.locator('.vocabulary-preview-example')).toContainText('お名前は何ですか。');
 expect(await page.evaluate(async()=>({state:await window.obo.lexicon.state(),unit:await window.obo.lexicon.unit('vocabulary','U01'),grammar:await window.obo.learn.progress('jlpt-n5')}))).toEqual(before);
 await page.getByRole('button',{name:'Pilih Sesi 1',exact:true}).focus();await page.keyboard.press('End');await expect(page.getByRole('button',{name:'Pilih Sesi 8',exact:true})).toBeFocused();await expect(page.getByRole('button',{name:'Pilih Sesi 8',exact:true})).toHaveAttribute('aria-pressed','true');
 const scroller=page.locator('.vocabulary-session-list'),scroll=await scroller.evaluate(el=>el.scrollTop);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('heading',{name:'Pratinjau Sesi 8',exact:true})).toBeVisible();expect(await scroller.evaluate(el=>el.scrollTop)).toBe(scroll);
 await page.getByRole('tab',{name:'Kanji',exact:true}).click();await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await expect(page.getByRole('button',{name:'Pilih Sesi 8',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('button',{name:/Lihat seluruh/})).toHaveCount(0);
});
test('actual completion chooses the next batch and explicit continue resumes a saved exercise across restart',async()=>{
 await page.evaluate(async()=>{for(const id of ['U01-B01','U01-B02']){const session=await window.obo.lexicon.start('vocabulary',id);await window.obo.lexicon.markRead('vocabulary',session.itemIds);for(const q of session.questions)await window.obo.lexicon.answer({sessionId:session.id,questionId:q.id,optionId:q.options[0].id,submissionId:crypto.randomUUID()});}});
 await app.close();await launch();await open();await expect(page.getByRole('heading',{name:'Berikutnya: Sesi 3',exact:true})).toBeVisible();await expect(page.locator('.vocabulary-session-row').first()).toContainText('5/5 dipelajari');await expect(page.getByRole('progressbar',{name:'Progres kosakata tersedia',exact:true})).toHaveAttribute('value','10');
 await size(1536,1024);await page.getByRole('button',{name:'Pratinjau kata 名前',exact:true}).click();await page.screenshot({path:'.impeccable/review/session-focus-1536-light.png',animations:'disabled'});
 await page.getByRole('button',{name:'Mulai Sesi 3',exact:true}).click();await expect(page.getByRole('heading',{name:'インドネシア',exact:true})).toBeVisible();await page.locator('.spotlight-word-nav button').last().click();await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await page.locator('.learn-options button').first().click();
 const session=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B03'));await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await expect(page.getByRole('button',{name:'Lanjutkan Sesi 3',exact:true})).toBeVisible();await page.getByRole('button',{name:'Lanjutkan Sesi 3',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('1 / 10');
 await app.close();await launch();await open();await expect(page.locator('.learn-practice-header')).toContainText('1 / 10');expect((await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B03'))).id).toBe(session.id);await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
});
test('unit references, desktop and compact dark layouts preserve reachable controls and long words',async()=>{
 for(const [width,height,theme]of [[1366,900,'light'],[760,620,'dark']]as const){
  await size(width,height);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  await page.getByRole('button',{name:'Pilih Sesi 7',exact:true}).click();await expect(page.getByRole('button',{name:'Mulai Sesi 7',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Pratinjau kata よろしくお願いします',exact:true}).click();await page.getByRole('button',{name:'Mulai Sesi 7',exact:true}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Mulai Sesi 7',exact:true})).toBeInViewport({ratio:1});
  expect(await page.getByRole('region',{name:'Learn Kosakata',exact:true}).evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.screenshot({path:`.impeccable/review/session-focus-${width}-${theme}.png`,animations:'disabled'});
 }
 await referenceUnits(app);
 await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U02');await expect(page.getByText('Referensi sumber (Inggris)',{exact:true})).toBeVisible();await expect(page.locator('#track-panel-vocabulary .lexicon-item')).toHaveCount(40);await expect(page.locator('.vocabulary-session-row')).toHaveCount(0);await expect(page.locator('.lexicon-select')).toHaveCount(0);
 await page.screenshot({path:'.impeccable/review/session-focus-760-dark-reference.png',animations:'disabled'});await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U01');await expect(page.locator('.vocabulary-session-row')).toHaveCount(8);
 await restoreReferenceUnits(app);
});
test('pending unit navigation stays usable, ignores a late failure and retries the current unit read-only',async()=>{
 await open();
 const loadedTerms=await page.evaluate(async()=>Promise.all(['U03','U04'].map(async id=>(await window.obo.lexicon.unit('vocabulary',id)).items[0].term)));
 await open();await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U01');
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:lexicon:unit');(globalThis as any).__sessionFocusUnit=original;(globalThis as any).__failFocusOnce=true;handlers.set('obo:lexicon:unit',(event:any,track:string,id:string)=>track==='vocabulary'&&id==='U02'?new Promise((_,reject)=>(globalThis as any).__rejectFocusUnit=()=>reject(new Error('Late unit failure'))):track==='vocabulary'&&id==='U04'&&(globalThis as any).__failFocusOnce?((globalThis as any).__failFocusOnce=false,Promise.reject(new Error('Current unit unavailable'))):original(event,track,id));});
 try{
  const before=await page.evaluate(()=>window.obo.lexicon.catalog('vocabulary'));
  await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U02');await expect(page.getByLabel('Unit kosakata',{exact:true})).toBeVisible();await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U03');await expect(page.locator('.vocabulary-preview-word')).toHaveText(loadedTerms[0]);
  await app.evaluate(()=>(globalThis as any).__rejectFocusUnit());await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U04');await expect(page.getByRole('alert')).toContainText('Current unit unavailable');await page.getByRole('button',{name:'Coba lagi',exact:true}).click();await expect(page.locator('.vocabulary-preview-word')).toHaveText(loadedTerms[1]);await expect(page.getByRole('alert')).toHaveCount(0);expect(await page.evaluate(()=>window.obo.lexicon.catalog('vocabulary'))).toEqual(before);
 }finally{await app.evaluate(({ipcMain})=>{(ipcMain as any)._invokeHandlers.set('obo:lexicon:unit',(globalThis as any).__sessionFocusUnit);});}
});
test('all-complete vocabulary keeps explicit session reopening without starting another practice attempt',async()=>{
 await page.evaluate(async()=>{const unit=await window.obo.lexicon.unit('vocabulary','U01');for(const batch of unit.batches){const practice=await window.obo.lexicon.start('vocabulary',batch.id);await window.obo.lexicon.markRead('vocabulary',batch.itemIds);for(const question of practice.questions)if(!practice.answers.some(answer=>answer.questionId===question.id))await window.obo.lexicon.answer({sessionId:practice.id,questionId:question.id,optionId:question.options[0].id,submissionId:crypto.randomUUID()});}});
 await app.close();await launch();await open();await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U01');await expect(page.getByRole('progressbar',{name:'Progres kosakata tersedia',exact:true})).toHaveAttribute('value','40');await expect(page.getByRole('heading',{name:'Pratinjau Sesi 1',exact:true})).toBeVisible();
 const before=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B01'));await page.getByRole('button',{name:'Buka Sesi 1',exact:true}).scrollIntoViewIfNeeded();await page.screenshot({path:'.impeccable/review/session-focus-all-complete.png',animations:'disabled'});await page.getByRole('button',{name:'Buka Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'私',exact:true})).toBeVisible();expect((await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B01'))).id).toBe(before.id);
});
