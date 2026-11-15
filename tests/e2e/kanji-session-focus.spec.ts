import {referenceUnits,restoreReferenceUnits} from './lexicon-reference-fixture';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
async function open(){await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('tab',{name:'Kanji',exact:true}).click();}
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate(w=>w.unmaximize());await expect.poll(()=>win.evaluate(w=>w.isMaximized())).toBe(false);await win.evaluate((w,[a,b])=>w.setContentSize(a,b),[width,height]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-kanji-home-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

test('kanji catalog previews the real five characters read-only without directory shortcuts',async()=>{
 await open();await expect(page.getByRole('heading',{name:'Belajar dalam satu sesi',exact:true})).toBeVisible();await expect(page.locator('.kanji-catalog-row')).toHaveCount(5);
 await expect(page.getByLabel('Unit kanji',{exact:true}).locator('option')).toHaveCount(20);await expect(page.getByRole('progressbar',{name:'Progres kanji tersedia',exact:true})).toHaveAttribute('value','0');
 await expect(page.locator('.kanji-catalog-character')).toHaveText(['日','本','人','名','学']);await expect(page.locator('.kanji-catalog-strokes')).toHaveText(['4 goresan','5 goresan','2 goresan','6 goresan','8 goresan']);
 const selectedRow=page.getByRole('button',{name:'Pratinjau kanji 日',exact:true});await selectedRow.hover();await selectedRow.evaluate(async el=>{await Promise.all(el.getAnimations().map(animation=>animation.finished));});await expect(selectedRow).toHaveCSS('background-color','rgb(217, 248, 235)');
 await expect(page.locator('.kanji-home-word')).toHaveText('日本');await expect(page.locator('.kanji-home-reading')).toHaveText('にほん');await expect(page.locator('.kanji-home-example')).toContainText('日本から来ました。');
 const before=await page.evaluate(async()=>({state:await window.obo.lexicon.state(),unit:await window.obo.lexicon.unit('kanji','U01'),grammar:await window.obo.learn.progress('jlpt-n5')}));
 await page.getByRole('button',{name:'Pratinjau kanji 本',exact:true}).click();await expect(page.locator('.kanji-home-character')).toHaveText('本');
 await page.getByRole('button',{name:'Pratinjau kanji 本',exact:true}).focus();await page.keyboard.press('End');await expect(page.getByRole('button',{name:'Pratinjau kanji 学',exact:true})).toBeFocused();await expect(page.locator('.kanji-home-character')).toHaveText('学');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.locator('.kanji-home-character')).toHaveText('学');await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await page.getByRole('tab',{name:'Kanji',exact:true}).click();await expect(page.locator('.kanji-home-character')).toHaveText('学');
 expect(await page.evaluate(async()=>({state:await window.obo.lexicon.state(),unit:await window.obo.lexicon.unit('kanji','U01'),grammar:await window.obo.learn.progress('jlpt-n5')}))).toEqual(before);
 await expect(page.getByRole('button',{name:/Lihat daftar kanji/})).toHaveCount(0);
});

test('preview layout matches desktop and compact themes and all reference units remain reachable',async()=>{
 for(const [width,height,theme]of [[1536,1024,'light'],[1366,900,'dark'],[760,620,'light'],[760,620,'dark']]as const){
  await size(width,height);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();await page.getByRole('button',{name:'Pratinjau kanji 日',exact:true}).click();
  const region=page.getByRole('region',{name:'Learn Kanji',exact:true});await region.evaluate(el=>el.scrollTop=0);expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.screenshot({path:`.impeccable/review/kanji-session-focus-${width}-${theme}.png`,animations:'disabled'});
  await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Mulai Sesi 1',exact:true})).toBeInViewport({ratio:1});if(width===760)await page.screenshot({path:`.impeccable/review/kanji-session-focus-${width}-${theme}-preview.png`,animations:'disabled'});
 }
 await referenceUnits(app);
 for(const id of ['U02','U20']){await page.getByLabel('Unit kanji',{exact:true}).selectOption(id);await expect(page.getByText('Referensi sumber (Inggris)',{exact:true})).toBeVisible();await expect(page.locator('#track-panel-kanji .lexicon-item')).toHaveCount(5);await expect(page.locator('.lexicon-select')).toHaveCount(0);await expect(page.getByRole('button',{name:/Sesi 1/})).toHaveCount(0);}
 await page.getByLabel('Unit kanji',{exact:true}).selectOption('U01');await expect(page.locator('.kanji-catalog-row')).toHaveCount(5);
 await restoreReferenceUnits(app);
});

test('explicit entry opens Reading Workspace and unfinished practice resumes across restart',async()=>{
 await page.getByRole('button',{name:'Pratinjau kanji 学',exact:true}).click();await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'日',exact:true,level:1})).toBeVisible();await page.getByRole('button',{name:'Buka kanji 学',exact:true}).click();await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await page.locator('.learn-options button').first().click();
 const saved=await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'));await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await expect(page.getByRole('button',{name:'Lanjutkan Sesi 1',exact:true})).toBeVisible();await expect(page.locator('.kanji-home-session-status')).toContainText('0/5 dipelajari');
 await app.close();await launch();await open();await page.getByRole('button',{name:'Lanjutkan Sesi 1',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('1 / 10');expect((await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'))).id).toBe(saved.id);await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
});

test('pending unit selection ignores stale failures and current errors can retry without changing progress',async()=>{
 await open();
 const loadedTerms=await page.evaluate(async()=>Promise.all(['U03','U04'].map(async id=>(await window.obo.lexicon.unit('kanji',id)).items[0].term)));
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:lexicon:unit');(globalThis as any).__kanjiHomeUnit=original;(globalThis as any).__failKanjiOnce=true;handlers.set('obo:lexicon:unit',(event:any,track:string,id:string)=>track==='kanji'&&id==='U02'?new Promise((_,reject)=>(globalThis as any).__rejectKanjiUnit=()=>reject(Error('Stale kanji failure'))):track==='kanji'&&id==='U04'&&(globalThis as any).__failKanjiOnce?((globalThis as any).__failKanjiOnce=false,Promise.reject(Error('Current kanji unavailable'))):original(event,track,id));});
 try{
  const before=await page.evaluate(()=>window.obo.lexicon.catalog('kanji'));await page.getByLabel('Unit kanji',{exact:true}).selectOption('U02');await page.getByLabel('Unit kanji',{exact:true}).selectOption('U03');await expect(page.locator('.kanji-home-character')).toHaveText(loadedTerms[0]);await app.evaluate(()=>(globalThis as any).__rejectKanjiUnit());await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByLabel('Unit kanji',{exact:true}).selectOption('U04');await expect(page.getByRole('alert')).toContainText('Current kanji unavailable');await page.getByRole('button',{name:'Coba lagi',exact:true}).click();await expect(page.locator('.kanji-home-character')).toHaveText(loadedTerms[1]);await expect(page.getByRole('alert')).toHaveCount(0);expect(await page.evaluate(()=>window.obo.lexicon.catalog('kanji'))).toEqual(before);
 }finally{await app.evaluate(({ipcMain})=>{(ipcMain as any)._invokeHandlers.set('obo:lexicon:unit',(globalThis as any).__kanjiHomeUnit);});}
});

test('completed sessions reopen material without silently creating another attempt',async()=>{
 await open();
 await page.getByLabel('Unit kanji',{exact:true}).selectOption('U20');
 const saved=await page.evaluate(async()=>{const practice=await window.obo.lexicon.start('kanji','U01-B01');await window.obo.lexicon.markRead('kanji',practice.itemIds);for(const question of practice.questions)if(!practice.answers.some(a=>a.questionId===question.id))await window.obo.lexicon.answer({sessionId:practice.id,questionId:question.id,optionId:question.options[0].id,submissionId:crypto.randomUUID()});return practice;});
 await page.getByLabel('Unit kanji',{exact:true}).selectOption('U01');await expect(page.getByRole('progressbar',{name:'Progres kanji tersedia',exact:true})).toHaveAttribute('value','5');await expect(page.locator('.kanji-home-session-status')).toHaveText('5/5 dipelajari');await page.getByRole('button',{name:'Buka Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'日',exact:true,level:1})).toBeVisible();expect((await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'))).id).toBe(saved.id);
});
