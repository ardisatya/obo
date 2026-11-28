import {referenceUnits,restoreReferenceUnits} from './lexicon-reference-fixture';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
import type {TrackPosition} from '../../src/lexicon-shared';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
async function open(position:TrackPosition={view:'batch',unitId:'U01',contextId:'U01-B01',itemId:'K001'}){await page.evaluate(async p=>{await window.obo.lexicon.select('kanji');await window.obo.lexicon.position('kanji',p);},position);await page.getByRole('button',{name:'Learn',exact:true}).click();}
async function size(width:number,height:number){const native=await app.browserWindow(page);await native.evaluate(win=>win.unmaximize());await expect.poll(()=>native.evaluate(win=>win.isMaximized())).toBe(false);await native.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-kanji-workspace-'));await launch();});
test.afterEach(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

test('offline strokes play in order, pause, step, replay and stop when the lesson is hidden',async()=>{
 await open();const player=page.getByRole('group',{name:'Urutan goresan 日',exact:true});await expect(player).toBeVisible();
 const before=await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'));
 const remote:string[]=[];page.on('request',request=>{if(/^https?:/.test(request.url()))remote.push(request.url());});
 await expect(player.locator('[data-stroke]')).toHaveCount(4);await expect(player.getByRole('status')).toHaveText('4 goresan');
 await expect(player.getByRole('status')).toHaveCSS('clip-path','inset(50%)');
 const canvas=player.locator('.kanji-stroke-glyph');
 await expect(canvas.locator('.kanji-stroke-svg')).toHaveCSS('visibility','visible',{timeout:2000});
 const initialGlyph=await canvas.screenshot({animations:'disabled'});
 await player.getByRole('button',{name:'Putar urutan goresan',exact:true}).click();await expect(player.getByRole('button',{name:'Jeda animasi',exact:true})).toBeVisible();
 await expect.poll(()=>player.locator('[data-drawing=true]').evaluateAll(nodes=>nodes.map(node=>parseFloat(getComputedStyle(node).strokeDashoffset))[0])).toBeLessThan(1);
 await player.getByRole('button',{name:'Jeda animasi',exact:true}).click();
 const paused=await player.locator('[data-drawing=true]').evaluate(async node=>{const drawing=node.getAnimations()[0];await drawing.ready;return {state:drawing.playState,time:drawing.currentTime};});
 expect(paused.state).toBe('paused');await page.waitForTimeout(150);expect(await player.locator('[data-drawing=true]').evaluate(node=>node.getAnimations()[0].currentTime)).toBe(paused.time);
 await player.getByRole('button',{name:'Goresan berikutnya',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Goresan 1 dari 4');
 await expect(canvas.locator('[data-stroke="3"]')).toHaveCSS('visibility','hidden',{timeout:2000});
 await expect(canvas.locator('[data-drawing=true]')).toHaveCSS('opacity','0');
 await expect(canvas.locator('[data-stroke="1"]')).toHaveCSS('opacity','1');
 await player.getByRole('button',{name:'Goresan sebelumnya',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Goresan 0 dari 4');
 await player.getByRole('button',{name:'Ulangi urutan goresan',exact:true}).click();await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(player.getByRole('button',{name:'Putar urutan goresan',exact:true})).toBeVisible();
 await player.getByRole('button',{name:'Putar urutan goresan',exact:true}).click();await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await page.getByRole('tab',{name:'Kanji',exact:true}).click();await expect(player.getByRole('button',{name:'Putar urutan goresan',exact:true})).toBeVisible();
 await player.getByRole('button',{name:'Ulangi urutan goresan',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Goresan 4 dari 4');
 expect(await canvas.screenshot({animations:'disabled'})).toEqual(initialGlyph);
 expect(remote).toEqual([]);expect((await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'))).progress).toEqual(before.progress);
});

test('session navigation, Furigana and reduced-motion steps preserve independent lesson state',async()=>{
 await page.emulateMedia({reducedMotion:'reduce'});await open();const nav=page.getByRole('navigation',{name:'Kanji dalam sesi',exact:true});
 await expect(page.getByRole('button',{name:'Latihan sesi',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:/Tandai/})).toHaveCount(0);await expect(page.getByRole('button',{name:'Latihan kanji ini',exact:true})).toHaveCount(0);
 await expect(page.locator('.kanji-example-word ruby')).toHaveCount(0);
 await expect(page.getByRole('button',{name:/^(Tampilkan|Sembunyikan) bacaan$/u})).toHaveCount(0);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 await expect(page.locator('.kanji-example-word rt')).toHaveText(['にほん','にちようび']);
 const player=page.getByRole('group',{name:'Urutan goresan 日',exact:true});await expect(player.getByRole('button',{name:'Putar urutan goresan',exact:true})).toHaveCount(0);await player.getByRole('button',{name:'Goresan berikutnya',exact:true}).click();await expect(player.getByRole('status')).toHaveText('Goresan 1 dari 4');expect(await player.locator('.kanji-stroke-svg').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.locator('.kanji-example-word rt')).toHaveText(['にほん','にちようび']);
 await nav.getByRole('button',{name:'Buka kanji 日',exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(page.getByRole('heading',{name:'本',exact:true,level:1})).toBeVisible();await expect(nav.getByRole('button',{name:'Buka kanji 本',exact:true})).toBeFocused();await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();await expect(page.locator('.kanji-example-word ruby').first()).toBeVisible();
 await page.keyboard.press('End');await expect(page.getByRole('heading',{name:'学',exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Materi berikutnya',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Latihan sesi',exact:true})).toBeVisible();await expect(page.getByRole('group',{name:'Urutan goresan 学',exact:true}).getByRole('status')).toHaveText('8 goresan');
 expect((await page.evaluate(()=>window.obo.lexicon.catalog('kanji'))).completed).toBe(0);await app.close();await launch();await page.getByRole('button',{name:'Learn',exact:true}).click();await expect(page.getByRole('heading',{name:'学',exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Latihan sesi',exact:true})).toBeVisible();await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('explicit session practice records study, resumes its snapshot and completes only answered items',async()=>{
 await open({view:'batch',unitId:'U01',contextId:'U01-B01',itemId:'K005'});
 const grammar=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('0 / 10');
 const state=await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'));expect(state.items.every(item=>state.progress[item.id].read&&!state.progress[item.id].completed)).toBe(true);
 const saved=await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'));
 await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();await app.close();await launch();await page.getByRole('button',{name:'Learn',exact:true}).click();expect((await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'))).id).toBe(saved.id);await expect(page.locator('.learn-practice-header')).toContainText('1 / 10');
 for(let i=1;i<10;i++){await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();if(i<9)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();}
 expect((await page.evaluate(()=>window.obo.lexicon.catalog('kanji'))).completed).toBe(5);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(grammar);await expect(page.getByRole('button',{name:/Tandai/})).toHaveCount(0);
});

test('retrying a failed practice entry resumes the created snapshot and records study once',async()=>{
 await open({view:'batch',unitId:'U01',contextId:'U01-B01',itemId:'K005'});
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:lexicon:markRead');(globalThis as any).__kanjiMark=original;(globalThis as any).__kanjiFail=true;handlers.set('obo:lexicon:markRead',(...args:any[])=>{if((globalThis as any).__kanjiFail){(globalThis as any).__kanjiFail=false;throw Error('Kanji read save unavailable');}return original(...args);});});
 try{
  await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await expect(page.getByRole('alert')).toContainText('Kanji read save unavailable');
  const saved=await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'));expect((await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'))).progress.K001.read).toBe(false);
  await page.getByRole('button',{name:'Coba lagi',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('0 / 10');expect((await page.evaluate(()=>window.obo.lexicon.start('kanji','U01-B01'))).id).toBe(saved.id);
  const unit=await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'));expect(unit.items.every(item=>unit.progress[item.id].read&&!unit.progress[item.id].completed)).toBe(true);
 }finally{await app.evaluate(({ipcMain})=>{(ipcMain as any)._invokeHandlers.set('obo:lexicon:markRead',(globalThis as any).__kanjiMark);});}
});

test('historical individual Kanji attempts resume their saved answers without needing a studied button',async()=>{
 const saved=await page.evaluate(async()=>{const practice=await window.obo.lexicon.start('kanji','K002');for(const question of practice.questions)await window.obo.lexicon.answer({sessionId:practice.id,questionId:question.id,optionId:question.options[0].id,submissionId:crypto.randomUUID()});return practice;});
 expect((await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'))).progress.K002).toMatchObject({read:false,completed:false});
 await open({view:'practice',unitId:'U01',contextId:'K002'});await expect(page.locator('.learn-practice-header')).toContainText('2 / 2');expect((await page.evaluate(()=>window.obo.lexicon.start('kanji','K002'))).id).toBe(saved.id);expect((await page.evaluate(()=>window.obo.lexicon.unit('kanji','U01'))).progress.K002).toMatchObject({read:true,completed:true});await expect(page.getByRole('button',{name:/Tandai/})).toHaveCount(0);
});

test('Studio Goresan centers the meaning and retains examples, import and source references',async()=>{
 await open();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(const [width,height,theme]of [[1536,1024,'light'],[1366,900,'light'],[760,620,'dark']] as const){
  await size(width,height);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  const region=page.getByRole('region',{name:'Learn Kanji',exact:true});await region.evaluate(el=>el.scrollTop=0);
  await expect(page.locator('.kanji-example-word rt')).toHaveText(['にほん','にちようび']);
  await expect(page.locator('.kanji-meaning')).toHaveCSS('text-align','center');
  const canvas=await page.locator('.kanji-stroke-glyph').boundingBox();
  const meaning=await page.locator('.kanji-meaning').boundingBox();
  const readings=await page.locator('.kanji-reference-readings').boundingBox();
  expect(canvas!.width).toBe(canvas!.height);
  expect(Math.abs(canvas!.x+canvas!.width/2-meaning!.x-meaning!.width/2)).toBeLessThan(1);
  expect(meaning!.y+meaning!.height).toBeLessThan(readings!.y);
  expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.screenshot({path:`.impeccable/review/kanji-workspace-${width}-${theme}-top.png`,animations:'disabled'});await page.getByRole('button',{name:'Materi berikutnya',exact:true}).scrollIntoViewIfNeeded();await region.evaluate(el=>el.scrollTop=el.scrollHeight);await expect(page.getByRole('button',{name:'Materi berikutnya',exact:true})).toBeInViewport({ratio:1});await page.screenshot({path:`.impeccable/review/kanji-workspace-${width}-${theme}-bottom.png`,animations:'disabled'});
 }
 await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();await expect(page.getByRole('dialog',{name:'Tambah ke Hafalan',exact:true})).toBeVisible();expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(0);await page.getByRole('button',{name:'Batal',exact:true}).click();
 await referenceUnits(app);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
 await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await page.getByLabel('Unit kanji',{exact:true}).selectOption('U02');await page.getByRole('button',{name:'Lihat 一',exact:true}).click();await expect(page.getByText('Referensi sumber (Inggris)',{exact:true})).toBeVisible();await expect(page.locator('.kanji-example-reading')).toHaveText('いち');await expect(page.getByRole('group',{name:'Urutan goresan 一',exact:true}).getByRole('status')).toHaveText('1 goresan');for(const name of ['Tambah ke Hafalan','Latihan sesi','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 await restoreReferenceUnits(app);
});
