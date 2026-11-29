import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
let app:ElectronApplication,page:Page,dataPath:string;
let publishedBefore:Buffer;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await page.getByRole('button',{name:'Learn',exact:true}).click();}
async function open(track:'Kosakata'|'Kanji',unit='U02'){
 await page.getByRole('tab',{name:track,exact:true}).click();await page.getByLabel(track==='Kosakata'?'Unit kosakata':'Unit kanji',{exact:true}).selectOption(unit);
 const first=await page.evaluate(async({track,unit})=>(await window.obo.lexicon.unit(track,unit)).items[0].term,{track:track==='Kosakata'?'vocabulary' as const:'kanji' as const,unit});
 await expect(page.getByRole('region',{name:`Learn ${track}`,exact:true}).locator(track==='Kosakata'?'.vocabulary-preview-word':'.kanji-home-character')).toHaveText(first);
}
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate(w=>w.unmaximize());await expect.poll(()=>win.evaluate(w=>w.isMaximized())).toBe(false);await win.evaluate((w,[a,b])=>w.setContentSize(a,b),[width,height]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);}
test.beforeAll(async()=>{publishedBefore=await readFile('resources/learn/n5-lexicon.json');if(!process.env.OBO_EXECUTABLE)await promisify(execFile)(process.execPath,['scripts/build-learn-preview.mjs']);});
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-all-units-'));await launch();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-all-units-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all twenty authored units use the approved catalogs with actual full-course availability',async()=>{
 await size(1536,1024);
 for(const [track,key,count]of [['Kosakata','vocabulary',800],['Kanji','kanji',100]]as const){
  await open(track);const catalog=await page.evaluate(key=>window.obo.lexicon.catalog(key),key);expect(catalog.availableTotal).toBe(count);expect(catalog.units.every(unit=>unit.available)).toBe(true);expect(catalog.completed).toBe(0);
  const region=page.getByRole('region',{name:`Learn ${track}`,exact:true});await expect(region.getByText('Seluruh unit tersedia untuk dipelajari',{exact:true})).toHaveCount(0);await expect(region.getByRole('progressbar')).toHaveAttribute('max',String(count));
  for(let n=1;n<=20;n++){await region.getByLabel(track==='Kosakata'?'Unit kosakata':'Unit kanji',{exact:true}).selectOption('U'+String(n).padStart(2,'0'));await expect(region.locator(key==='vocabulary'?'.vocabulary-session-row':'.kanji-catalog-row')).toHaveCount(key==='vocabulary'?8:5);await expect(region.getByRole('button',{name:'Mulai Sesi 1',exact:true})).toBeEnabled();await expect(region.getByText('Referensi sumber (Inggris)',{exact:true})).toHaveCount(0);}
  await region.getByLabel(track==='Kosakata'?'Unit kosakata':'Unit kanji',{exact:true}).selectOption('U02');await page.screenshot({path:`.impeccable/review/all-units-U02-${key}-1536.png`,animations:'disabled'});
 }
 expect(await readFile('resources/learn/n5-lexicon.json')).toEqual(publishedBefore);
});

test('Unit02 vocabulary uses Word Spotlight and resumes its actual ten-question practice after restart',async()=>{
 await open('Kosakata');const grammar=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'これ',exact:true})).toBeVisible();await expect(page.locator('.word-spotlight')).toBeVisible();await page.locator('.spotlight-word-nav button').last().click();await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await expect(page.locator('.question-spotlight-context')).toContainText('Unit 02');
 await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();const saved=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U02-B01'));expect(saved.answers).toHaveLength(1);await app.close();await launch();await expect(page.locator('.learn-practice-header')).toContainText('1 / 10 dijawab');const resumed=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U02-B01'));expect(resumed.id).toBe(saved.id);expect(resumed.questions).toEqual(saved.questions);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(grammar);
});

test('Unit20 kanji uses Reading Workspace and Kanji Spotlight without creating learning progress while browsing',async()=>{
 await open('Kanji','U20');const before=await page.evaluate(()=>window.obo.lexicon.unit('kanji','U20'));await page.getByRole('button',{name:'Pratinjau kanji 少',exact:true}).click();expect(await page.evaluate(()=>window.obo.lexicon.unit('kanji','U20'))).toEqual(before);await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await expect(page.locator('.kanji-workspace')).toBeVisible();await expect(page.getByRole('heading',{name:'無',exact:true})).toBeVisible();await page.getByRole('button',{name:'Buka kanji 少',exact:true}).click();await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();await expect(page.locator('.kanji-spotlight-page')).toBeVisible();await expect(page.locator('.question-spotlight-context')).toContainText('Unit 20');await expect(page.locator('.learn-practice-header')).toContainText('0 / 10 dijawab');
 await page.locator('.learn-options button').first().click();await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.lexicon.unit('kanji','U20'))).progress.K096.completed).toBe(true);
});

test('new-unit import stays explicit and compact dark catalogs retain reachable actions',async()=>{
 await open('Kosakata');await expect(page.getByRole('button',{name:'Lihat seluruh 40 kata',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'これ',exact:true})).toBeVisible();await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(0);await page.getByRole('button',{name:'Batal',exact:true}).click();expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(0);await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();await page.getByRole('button',{name:'Tambahkan 1 materi',exact:true}).click();await expect(page.locator('.lexicon-notice')).toContainText('tersimpan');expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(1);await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
 await size(760,620);await page.getByRole('button',{name:'Tema gelap',exact:true}).click();for(const track of ['Kosakata','Kanji']as const){await open(track,'U20');const action=page.getByRole('button',{name:'Mulai Sesi 1',exact:true});await action.scrollIntoViewIfNeeded();await expect(action).toBeInViewport({ratio:1});expect(await page.getByRole('region',{name:`Learn ${track}`,exact:true}).evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.screenshot({path:`.impeccable/review/all-units-U20-${track}-760-dark.png`,animations:'disabled'});}
});
