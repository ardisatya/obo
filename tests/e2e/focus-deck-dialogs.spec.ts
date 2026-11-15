import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string,deckId:string;
test.beforeAll(async()=>{
  dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-focus-decks-'));
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));
  await page.getByRole('button',{name:'Hafalan',exact:true}).click();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

test('focused creation shows real defaults and creates a name-only deck',async()=>{
  await page.getByRole('button',{name:'Buat dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Buat dek',exact:true});
  await expect(dialog.getByText('Beri nama tempat untuk menyimpan kosakatamu.',{exact:true})).toBeVisible();
  await expect(dialog.getByRole('textbox',{name:'Nama dek',exact:true})).toBeFocused();
  await expect(dialog.getByRole('button',{name:'Buat dek',exact:true})).toBeDisabled();
  const defaults=await page.evaluate(()=>window.obo.study.defaults());
  await expect(dialog.locator('.deck-default-summary')).toContainText(`${defaults.newCardsPerDay} kartu baru/hari`);
  await expect(dialog.locator('.deck-default-summary')).toContainText(`Retensi ${Math.round(defaults.desiredRetention*100)}%`);
  await dialog.getByRole('textbox',{name:'Nama dek',exact:true}).fill('Novel Jepang');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-create-light.png'});
  await dialog.getByRole('button',{name:'Buat dek',exact:true}).click();
  await expect(dialog).toHaveCount(0);
  const decks=await page.evaluate(()=>window.obo.study.decks());expect(decks).toHaveLength(1);expect(decks[0].settings).toEqual(defaults);deckId=decks[0].id;
});

test('grouped settings save explicit edits while retaining hidden weights and card schedules',async()=>{
  const before=await page.evaluate(async id=>{const result=await window.obo.study.saveVocabulary({deckId:id,term:'猫',reading:'ねこ',meaning:'Kucing'});return{card:result.card,deck:(await window.obo.study.decks())[0]};},deckId);
  await page.getByRole('button',{name:'Pengaturan dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Pengaturan dek',exact:true});
  await expect(dialog.getByRole('heading',{name:'Jadwal harian',exact:true})).toBeVisible();
  await expect(dialog.getByRole('heading',{name:'Ritme belajar',exact:true})).toBeVisible();
  await expect(dialog.getByRole('button',{name:'Interval & 34 bobot FSRS',exact:true})).toHaveAttribute('aria-expanded','false');
  await expect(dialog.getByRole('spinbutton',{name:'Interval maksimum (hari)',exact:true})).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-settings-light.png'});
  await dialog.getByRole('textbox',{name:'Nama dek',exact:true}).fill('Novel pilihan');
  await dialog.getByRole('spinbutton',{name:'Kartu baru per hari',exact:true}).fill('15');
  await dialog.getByRole('spinbutton',{name:'Pengulangan per hari',exact:true}).fill('');
  await dialog.getByRole('button',{name:'Simpan pengaturan',exact:true}).click();
  await expect(dialog).toHaveCount(0);
  const after=await page.evaluate(async id=>({deck:(await window.obo.study.decks())[0],card:(await window.obo.study.cards(id))[0]}),deckId);
  expect(after.deck.name).toBe('Novel pilihan');expect(after.deck.settings.newCardsPerDay).toBe(15);expect(after.deck.settings.reviewsPerDay).toBeNull();
  expect(after.deck.settings.weights).toEqual(before.deck.settings.weights);expect(after.deck.settings.maximumInterval).toBe(36500);expect(after.card.schedule).toEqual(before.card.schedule);
});

test('advanced defaults, cancellation and compact dark dialogs preserve reachable actions',async()=>{
  const defaults=await page.evaluate(()=>window.obo.study.defaults());
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await page.getByRole('button',{name:'Tema gelap',exact:true}).click();
  await page.getByRole('button',{name:'Buat dek',exact:true}).click();
  const create=page.getByRole('dialog',{name:'Buat dek',exact:true});
  await create.getByRole('textbox',{name:'Nama dek',exact:true}).fill('Kata dari bacaan');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-create-compact-dark.png'});
  await create.getByRole('button',{name:'Buat dek',exact:true}).focus();await page.keyboard.press('Tab');
  await expect(create.getByRole('button',{name:'Tutup Buat dek',exact:true})).toBeFocused();
  await page.keyboard.press('Escape');await expect(create).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Buat dek',exact:true})).toBeFocused();
  await page.getByRole('button',{name:'Pengaturan dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Pengaturan dek',exact:true});
  await expect(dialog.getByRole('button',{name:'Simpan pengaturan',exact:true})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-settings-compact-dark.png'});
  await dialog.getByRole('button',{name:'Interval & 34 bobot FSRS',exact:true}).click();
  await expect(dialog.locator('.study-weights input')).toHaveCount(34);
  await dialog.getByRole('spinbutton',{name:'Interval maksimum (hari)',exact:true}).fill('1000');
  await dialog.getByRole('spinbutton',{name:'w0',exact:true}).fill(String(defaults.weights[0]+0.01));
  await dialog.getByRole('button',{name:'Pulihkan bobot bawaan',exact:true}).click();
  await expect(dialog.getByRole('spinbutton',{name:'w0',exact:true})).toHaveValue(String(defaults.weights[0]));
  await expect(dialog.getByRole('spinbutton',{name:'Interval maksimum (hari)',exact:true})).toHaveValue('1000');
  await dialog.getByRole('button',{name:'Pulihkan pengaturan bawaan',exact:true}).click();
  await expect(dialog.getByRole('spinbutton',{name:'Interval maksimum (hari)',exact:true})).toHaveValue('36500');
  await dialog.getByRole('button',{name:'Simpan pengaturan',exact:true}).scrollIntoViewIfNeeded();
  await expect(dialog.getByRole('button',{name:'Simpan pengaturan',exact:true})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-settings-advanced.png'});
  await dialog.getByRole('button',{name:'Tutup',exact:true}).click();
  expect((await page.evaluate(()=>window.obo.study.decks()))[0].settings.newCardsPerDay).toBe(15);
  await page.getByRole('button',{name:'Tema terang',exact:true}).click();
  await native.evaluate(win=>win.setContentSize(1568,1003));
});

test('create failure and missing default summary remain honest and can retry',async()=>{
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers;
    (globalThis as any).__focusDefaults=handlers.get('obo:study:defaults');(globalThis as any).__focusCreate=handlers.get('obo:study:createDeck');
    handlers.set('obo:study:defaults',()=>{throw new Error('Defaults unavailable');});
    handlers.set('obo:study:createDeck',()=>{throw new Error('Dek belum dapat disimpan.');});
  });
  await page.getByRole('button',{name:'Buat dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Buat dek',exact:true});
  await expect(dialog.locator('.deck-default-summary')).toContainText('Ringkasan bawaan belum tersedia.');
  await dialog.getByRole('textbox',{name:'Nama dek',exact:true}).fill('Kata tambahan');
  await dialog.getByRole('button',{name:'Buat dek',exact:true}).click();
  await expect(dialog.getByRole('alert')).toContainText('Dek belum dapat disimpan');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-create-error.png'});
  await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers;handlers.set('obo:study:defaults',(globalThis as any).__focusDefaults);handlers.set('obo:study:createDeck',(globalThis as any).__focusCreate);});
  await dialog.getByRole('button',{name:'Buat dek',exact:true}).click();await expect(dialog).toHaveCount(0);
  expect(await page.evaluate(()=>window.obo.study.decks().then(decks=>decks.length))).toBe(2);
});

test('optimization reports insufficient history, can cancel, preview and explicitly apply',async()=>{
  await page.getByRole('button',{name:'Pengaturan dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Pengaturan dek',exact:true});
  await dialog.getByRole('button',{name:'Mulai optimasi lokal',exact:true}).click();
  await expect(dialog.getByRole('alert')).toContainText('Belum ada riwayat review untuk dioptimalkan.');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-optimizer-insufficient.png'});
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers;(globalThis as any).__focusApplyCalls=0;(globalThis as any).__focusCancelCalls=0;(globalThis as any).__focusComplete=false;
    handlers.set('obo:study:optimize',()=>({id:'fixture-job',status:'running',progress:0.2,message:'Menyiapkan optimasi lokal.'}));
    handlers.set('obo:study:optimization',async(event:any)=>({id:'fixture-job',status:(globalThis as any).__focusComplete?'completed':'running',progress:(globalThis as any).__focusComplete?1:0.2,message:(globalThis as any).__focusComplete?'Optimasi selesai untuk pengujian.':'Menyiapkan optimasi lokal.',weights:(await handlers.get('obo:study:defaults')(event)).weights}));
    handlers.set('obo:study:cancelOptimization',()=>{(globalThis as any).__focusCancelCalls++;return{id:'fixture-job',status:'cancelled',message:'Optimasi dibatalkan.'};});
    handlers.set('obo:study:applyOptimization',async(event:any)=>{(globalThis as any).__focusApplyCalls++;return(await handlers.get('obo:study:decks')(event)).find((deck:any)=>deck.name==='Kata tambahan');});
  });
  await dialog.getByRole('button',{name:'Mulai optimasi lokal',exact:true}).click();
  await expect(dialog.getByRole('progressbar',{name:'Progres optimasi',exact:true})).toBeVisible();
  await expect(dialog.getByRole('button',{name:'Simpan pengaturan',exact:true})).toBeDisabled();
  await dialog.getByRole('button',{name:'Batalkan optimasi',exact:true}).click();
  expect(await app.evaluate(()=>(globalThis as any).__focusCancelCalls)).toBe(1);
  await dialog.getByRole('button',{name:'Mulai optimasi lokal',exact:true}).click();
  await app.evaluate(()=>(globalThis as any).__focusComplete=true);
  await expect(dialog.getByRole('button',{name:'Terapkan bobot hasil optimasi',exact:true})).toBeVisible();
  expect(await app.evaluate(()=>(globalThis as any).__focusApplyCalls)).toBe(0);
  await dialog.getByText('Lihat bobot hasil optimasi',{exact:true}).click();
  await expect(dialog.locator('.study-weight-preview span')).toHaveCount(34);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-optimizer-preview.png'});
  await dialog.getByRole('button',{name:'Terapkan bobot hasil optimasi',exact:true}).click();
  expect(await app.evaluate(()=>(globalThis as any).__focusApplyCalls)).toBe(1);
  await dialog.getByRole('button',{name:'Tutup',exact:true}).click();
});

test('invalid hidden weights reopen advanced fields and preserve footer access',async()=>{
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await page.getByRole('button',{name:'Pengaturan dek',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Pengaturan dek',exact:true});
  await dialog.getByRole('button',{name:'Interval & 34 bobot FSRS',exact:true}).click();
  await dialog.getByRole('spinbutton',{name:'w0',exact:true}).fill('');
  await dialog.getByRole('button',{name:'Interval & 34 bobot FSRS',exact:true}).click();
  await dialog.getByRole('button',{name:'Simpan pengaturan',exact:true}).click();
  await expect(dialog.getByRole('button',{name:'Interval & 34 bobot FSRS',exact:true})).toHaveAttribute('aria-expanded','true');
  await expect(dialog.getByRole('alert')).toContainText('Isi seluruh 34 bobot');
  await dialog.getByRole('alert').scrollIntoViewIfNeeded();
  await expect(dialog.getByRole('button',{name:'Simpan pengaturan',exact:true})).toBeInViewport({ratio:1});
  await expect(dialog.getByRole('button',{name:'Tutup Pengaturan dek',exact:true})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focus-settings-validation.png'});
  await dialog.getByRole('button',{name:'Pulihkan bobot bawaan',exact:true}).click();
  await dialog.getByRole('button',{name:'Simpan pengaturan',exact:true}).click();
  await expect(dialog).toHaveCount(0);
});
