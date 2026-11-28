import {referenceUnits,restoreReferenceUnits} from './lexicon-reference-fixture';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-tracks-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('three tracks separate pilot learning from all source references without fabricating completion',async()=>{
 await page.getByRole('button',{name:'Learn',exact:true}).click();await expect(page.getByRole('tab',{name:'Grammar',exact:true})).toHaveAttribute('aria-selected','true');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await expect(page.getByRole('heading',{name:'Kosakata Jepang',exact:true})).toBeVisible();
 await referenceUnits(app);
 await expect(page.getByLabel('Unit kosakata',{exact:true}).locator('option')).toHaveCount(20);await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U02');await expect(page.getByText('Referensi sumber (Inggris)',{exact:true})).toBeVisible();await expect(page.locator('.lexicon-item')).toHaveCount(40);await expect(page.getByRole('button',{name:/Mulai Sesi/})).toHaveCount(0);
 await restoreReferenceUnits(app);
 await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U01');await expect(page.locator('.vocabulary-session-row')).toHaveCount(8);await expect(page.getByRole('button',{name:'Lihat seluruh 40 kata',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();
 await expect(page.getByRole('heading',{name:'私',exact:true})).toBeVisible();await page.getByRole('button',{name:'Tampilkan bacaan',exact:true}).click();await expect(page.locator('.lexicon-reading')).toContainText('わたし');
 await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(0);await page.getByRole('button',{name:'Tambahkan 1 materi',exact:true}).click();await expect(page.locator('.lexicon-notice')).toContainText('tersimpan');
 await expect(page.getByRole('button',{name:'Latihan kata ini',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await page.locator('.spotlight-word-nav button').last().click();await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();
 for(let i=0;i<2;i++){await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();if(i===0)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();}
 expect((await page.evaluate(()=>window.obo.lexicon.catalog('vocabulary'))).completed).toBe(1);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});
test('partially answered batches, settings and track positions survive switching and restart',async()=>{
 await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();await page.getByRole('button',{name:'Lanjutkan Sesi 1',exact:true}).click();await page.locator('.learn-options button').first().click();
 const practice=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B01'));
 await page.getByRole('tab',{name:'Kanji',exact:true}).click();await expect(page.getByRole('button',{name:'Lihat daftar kanji',exact:true})).toHaveCount(0);await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();await expect(page.getByRole('heading',{name:'日',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();await page.getByRole('button',{name:'Tambahkan 1 materi',exact:true}).click();await expect(page.locator('.lexicon-notice')).toContainText('tersimpan');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('heading',{name:'日',exact:true})).toBeVisible();
 await app.close();await launch();await page.getByRole('button',{name:'Learn',exact:true}).click();await expect(page.getByRole('tab',{name:'Kanji',exact:true})).toHaveAttribute('aria-selected','true');await expect(page.getByRole('heading',{name:'日',exact:true})).toBeVisible();
 await page.getByRole('tab',{name:'Kosakata',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('3 / 10');expect((await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B01'))).id).toBe(practice.id);
});
test('kanji cards use the shared Hafalan flow with contextual readings, undo and safe editing',async()=>{
 await page.getByRole('button',{name:'Hafalan',exact:true}).click();await page.getByRole('button',{name:'Pilih dek Kanji N5',exact:true}).click();await page.getByRole('button',{name:'Mulai hafalan',exact:true}).click();
 await expect(page.locator('.study-review-word')).toHaveText('日');await expect(page.locator('.study-kanji-prompt')).toHaveText('日本');await expect(page.getByText('にほん',{exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:/Tampilkan jawaban/}).click();await expect(page.locator('.study-review-reading')).toHaveText('にほん');await expect(page.getByRole('button',{name:/Buka materi 日/})).toBeVisible();
 await page.getByRole('button',{name:/Baik/}).click();await page.getByRole('button',{name:'Urungkan terakhir',exact:true}).click();await expect(page.locator('.study-review-word')).toHaveText('日');
 await page.getByRole('button',{name:'Kembali ke dek',exact:true}).click();await page.getByRole('button',{name:'Edit kartu 日',exact:true}).click();await expect(page.getByLabel('Kanji',{exact:true})).toHaveAttribute('readonly','');await page.getByLabel('Arti',{exact:true}).fill('Makna yang saya sunting');await page.getByRole('button',{name:'Simpan perubahan',exact:true}).click();
 const decks=await page.evaluate(()=>window.obo.study.decks());expect((await page.evaluate(id=>window.obo.study.cards(id),decks.find(d=>d.name==='Kanji N5')!.id))[0]).toMatchObject({kind:'kanji',meaning:'Makna yang saya sunting'});
});
test('actual desktop and minimum dark layouts retain target spellings, keyboard navigation and reachable import actions',async()=>{
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 const native=await app.browserWindow(page);
 for(const [width,height,theme]of [[1366,900,'light'],[760,620,'dark']] as const){
  await native.evaluate(win=>win.unmaximize());await expect.poll(()=>native.evaluate(win=>win.isMaximized())).toBe(false);
  await native.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  await page.getByRole('tab',{name:'Grammar',exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(page.getByRole('tab',{name:'Kosakata',exact:true})).toHaveAttribute('aria-selected','true');
  if(await page.getByRole('button',{name:'Kembali ke unit',exact:true}).isVisible())await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
  await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U01');await page.getByRole('heading',{name:'Kosakata Jepang',exact:true}).waitFor();
  await page.screenshot({path:`.impeccable/review/learn-tracks-${width}-${theme}-vocabulary.png`,animations:'disabled'});
  await page.getByRole('button',{name:'Pilih Sesi 7',exact:true}).click();await page.getByRole('button',{name:'Mulai Sesi 7',exact:true}).click();await page.getByRole('button',{name:'Buka kata よろしくお願いします',exact:true}).click();await expect(page.getByRole('heading',{name:'よろしくお願いします',exact:true})).toBeVisible();
  const region=page.getByRole('region',{name:'Learn Kosakata',exact:true});expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();
  await page.screenshot({path:`.impeccable/review/learn-tracks-${width}-${theme}-import.png`,animations:'disabled'});await page.getByRole('button',{name:'Batal',exact:true}).click();await expect(page.getByRole('dialog',{name:'Tambah ke Hafalan',exact:true})).toHaveCount(0);
  await page.getByRole('tab',{name:'Kanji',exact:true}).click();await expect(page.getByRole('tab',{name:'Kanji',exact:true})).toHaveAttribute('aria-selected','true');if(await page.getByRole('button',{name:'Kembali ke unit',exact:true}).isVisible())await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
  await page.getByRole('button',{name:'Mulai Sesi 1',exact:true}).click();const furigana=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});await furigana.check();
  await page.screenshot({path:`.impeccable/review/learn-tracks-${width}-${theme}-kanji.png`,animations:'disabled'});expect(await page.getByRole('region',{name:'Learn Kanji',exact:true}).evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await furigana.uncheck();
 }
});
test('reference-only kanji retain contextual readings without learning or import actions',async()=>{
 await referenceUnits(app);
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('tab',{name:'Kanji',exact:true}).click();
 if(await page.getByRole('button',{name:'Kembali ke unit',exact:true}).isVisible())await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
 const before=await page.evaluate(()=>window.obo.lexicon.catalog('kanji'));
 await page.getByLabel('Unit kanji',{exact:true}).selectOption('U02');await page.getByRole('button',{name:'Lihat 一',exact:true}).click();
 await expect(page.locator('.kanji-examples .lexicon-reading')).toHaveText('いち');
 await expect(page.getByRole('button',{name:'Tambah ke Hafalan',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Tandai sudah dipelajari',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Latihan kanji ini',exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.lexicon.catalog('kanji'))).toEqual(before);
 await restoreReferenceUnits(app);
});
test('study cards imported from Learn follow the active app language and switch live',async()=>{
 await page.getByRole('button',{name:'Hafalan',exact:true}).click();
 await page.getByRole('button',{name:'Pilih dek Kosakata N5',exact:true}).click();
 await expect(page.locator('.study-table-meaning').first()).toHaveText('saya; aku');
 // Switch language to English in Settings and confirm existing Indonesian-imported card updates live.
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.locator('.study-table-meaning').first()).toHaveText('I; me');
 // Import a second word while in English, then switch back to Indonesian and verify both cards match.
 await page.evaluate(()=>window.obo.lexicon.saveCards({track:'vocabulary',itemIds:['V002']}));
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByRole('button',{name:'Bahasa Indonesia',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.locator('.study-table-meaning')).toHaveText(['saya; aku','Anda; kamu']);
 // Active review also updates its revealed meaning live when language switches.
 await page.getByRole('button',{name:'Mulai hafalan',exact:true}).click();
 await page.getByRole('button',{name:/Tampilkan jawaban/}).click();
 await expect(page.locator('.study-meaning')).toHaveText('saya; aku');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.locator('.study-meaning')).toHaveText('I; me');
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByRole('button',{name:'Bahasa Indonesia',exact:true}).click();
 await page.keyboard.press('Escape');
 await expect(page.locator('.study-meaning')).toHaveText('saya; aku');
});
