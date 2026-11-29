import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { zipSync, strToU8 } from 'fflate';
import os from 'node:os';
import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-calm-settings-'));await launch();const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

test('Calm Overview is a page with actual data and automatically persisted reading preferences',async()=>{
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  const settings=page.getByRole('region',{name:'Pengaturan',exact:true});
  await expect(settings).toBeVisible();await expect(page.getByRole('dialog',{name:'Pengaturan'})).toHaveCount(0);
  for(const name of ['Umum','Pembaca Buku','Penjelasan AI','Kamus offline','Penyimpanan & atribusi'])await expect(settings.getByRole('heading',{name,exact:true})).toBeVisible();
  await expect(settings.getByRole('heading',{name:'Suara & Percakapan',exact:true})).toHaveCount(0);
  await expect(settings.getByRole('switch',{name:/Furigana/})).toHaveCount(0);
  await expect(settings.getByText('Model',{exact:true})).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Percakapan',exact:true})).toHaveCount(0);
  await expect(settings.locator('.calm-data-path')).toHaveText(dataPath);
  await expect(settings.getByRole('checkbox',{name:/JMdict/})).toBeChecked();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-light.png'});
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('26');
  await settings.getByRole('slider',{name:'Tinggi baris',exact:true}).fill('2.3');
  await settings.getByRole('slider',{name:'Lebar bacaan',exact:true}).fill('38');
  await expect.poll(()=>page.evaluate(()=>window.obo.settings().then(s=>[s.fontSize,s.lineHeight,s.width]))).toEqual([26,2.3,38]);
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
  await settings.getByRole('button',{name:'Gelap',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-dark.png'});
  await settings.getByRole('button',{name:'Terang',exact:true}).click();
  await page.keyboard.press('Escape');await expect(settings).toHaveCount(0);await expect(page.getByRole('button',{name:'Pengaturan',exact:true})).toBeFocused();
  await page.getByRole('button',{name:'Coba dengan bacaan pendek'}).click();
  const frame=page.frameLocator('iframe');await expect.poll(()=>frame.locator('body').evaluate(el=>getComputedStyle(el).fontSize)).toBe('26px');
  const before=await frame.locator('h1').evaluate(el=>el.getBoundingClientRect().top);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.getByRole('button',{name:'Tutup pengaturan',exact:true}).click();
  expect(Math.abs(await frame.locator('h1').evaluate(el=>el.getBoundingClientRect().top)-before)).toBeLessThan(3);
  await app.close();await launch();
  expect(await page.evaluate(()=>window.obo.settings().then(s=>[s.fontSize,s.lineHeight,s.width]))).toEqual([26,2.3,38]);
});

test('compact page keeps controls reachable, imports a real dictionary and selects local configuration',async()=>{
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  const settings=page.getByRole('region',{name:'Pengaturan',exact:true});
  await expect(settings.getByRole('button',{name:'Tutup pengaturan',exact:true})).toBeInViewport({ratio:1});
  const dictionary=settings.getByRole('checkbox',{name:/JMdict/});await dictionary.scrollIntoViewIfNeeded();
  await dictionary.uncheck();await expect.poll(()=>page.evaluate(()=>window.obo.dictionaries().then(d=>d[0].enabled))).toBe(false);
  await dictionary.check();await expect.poll(()=>page.evaluate(()=>window.obo.dictionaries().then(d=>d[0].enabled))).toBe(true);
  const zip=path.join(dataPath,'kamus.zip');
  await writeFile(zip,zipSync({'index.json':strToU8(JSON.stringify({title:'Kamus bacaan',format:3,revision:'1'})),'term_bank_1.json':strToU8(JSON.stringify([['猫','ねこ','','n',0,['kucing dari kamus uji'],1,'']]))}));
  await app.evaluate(({dialog},filename)=>{(globalThis as any).__calmDialog=dialog.showOpenDialog;(dialog as any).showOpenDialog=async()=>({canceled:false,filePaths:[filename]});},zip);
  await settings.getByRole('button',{name:'Impor ZIP Yomitan',exact:true}).click();
  await expect(settings.getByRole('checkbox',{name:'Kamus bacaan',exact:true})).toBeVisible();
  await expect(settings.getByText(/Kamus bacaan: 1 entri/)).toBeVisible();
  const env=path.join(dataPath,'config.env');await writeFile(env,'OPENROUTER_API_KEY=test-only-no-network\nOPENROUTER_MODEL=example/local-configuration\n');
  await app.evaluate(({dialog},filename)=>{(dialog as any).showOpenDialog=async()=>({canceled:false,filePaths:[filename]});},env);
  await settings.getByRole('button',{name:'Pilih file .env',exact:true}).click();
  await expect(settings.getByText('example/local-configuration')).toHaveCount(0);
  await expect(settings.getByText('Kunci tersedia',{exact:true})).toBeVisible();
  await expect(settings.getByText(env,{exact:true})).toBeVisible();
  await app.evaluate(({dialog})=>{(dialog as any).showOpenDialog=async()=>({canceled:true,filePaths:[]});});
  await settings.getByRole('button',{name:'Pilih file .env',exact:true}).click();
  await expect(settings.getByText('Kunci tersedia',{exact:true})).toBeVisible();
  await expect(settings.getByText(env,{exact:true})).toBeVisible();
  await settings.evaluate(el=>el.scrollTop=0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-compact-light.png'});
  await settings.getByRole('button',{name:'Gelap',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await settings.locator('.calm-data-path').scrollIntoViewIfNeeded();
  await expect(page.getByRole('navigation',{name:'Navigasi aplikasi'})).toBeInViewport({ratio:1});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-compact-dark.png'});
  await settings.getByRole('button',{name:'Terang',exact:true}).click();
  await app.evaluate(({dialog})=>{dialog.showOpenDialog=(globalThis as any).__calmDialog;});
  await page.keyboard.press('Escape');
});

test('queued preference saves retain newer choices and failures do not claim success',async()=>{
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:saveSettings');(globalThis as any).__calmSave=original;
    handlers.set('obo:saveSettings',async(event:any,input:any)=>{await new Promise(resolve=>setTimeout(resolve,150));return original(event,input);});
    (globalThis as any).__calmNetworkCalls=0;globalThis.fetch=async()=>{(globalThis as any).__calmNetworkCalls++;throw new Error('Unexpected network request');};
  });
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  const settings=page.getByRole('region',{name:'Pengaturan',exact:true});
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('28');
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('30');
  await settings.getByRole('slider',{name:'Tinggi baris',exact:true}).fill('2.4');
  await expect(settings.getByText('Menyimpan…',{exact:true})).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.obo.settings().then(s=>[s.fontSize,s.lineHeight]))).toEqual([30,2.4]);
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:saveSettings',()=>{throw new Error('Penyimpanan sedang tidak tersedia.');}));
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('32');
  await expect(settings.getByRole('alert')).toContainText('Perubahan belum tersimpan');
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-error.png'});
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:saveSettings',(globalThis as any).__calmSave));
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('24');
  await expect(settings.getByRole('alert')).toHaveCount(0);
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
  expect(await app.evaluate(()=>(globalThis as any).__calmNetworkCalls)).toBe(0);
  await page.keyboard.press('Escape');
});

test('settings preserves a revealed review and blocks its background grading shortcuts',async()=>{
  const deck=await page.evaluate(async()=>{const deck=await window.obo.study.createDeck('Belajar');await window.obo.study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'Kucing'});return deck.id;});
  await page.getByRole('button',{name:'Hafalan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai hafalan',exact:false}).click();
  await page.getByRole('button',{name:'Tampilkan jawaban',exact:false}).click();
  await expect(page.locator('.study-meaning')).toHaveText('Kucing');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.keyboard.press('3');await page.keyboard.press('Space');
  expect(await page.evaluate(id=>window.obo.study.cards(id).then(c=>c[0].state),deck)).toBe('new');
  await page.keyboard.press('Escape');
  await expect(page.locator('.study-meaning')).toHaveText('Kucing');
  await expect(page.locator('.study-ratings button')).toHaveCount(4);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'Hafalan',exact:true}).click();
  await expect(page.getByRole('region',{name:'Pengaturan',exact:true})).toHaveCount(0);
});

test('long paths, model and dictionary names wrap; dictionary and configuration errors can recover',async()=>{
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:dictionaries');(globalThis as any).__calmDictionaries=original;
    handlers.set('obo:dictionaries',()=>{throw new Error('Indeks kamus sedang tidak tersedia.');});
  });
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  const settings=page.getByRole('region',{name:'Pengaturan',exact:true});
  await expect(settings.getByRole('alert')).toContainText('Indeks kamus');
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers;
    handlers.set('obo:dictionaries',async(event:any)=>(await (globalThis as any).__calmDictionaries(event)).map((d:any)=>({...d,name:d.name+' Kamus tambahan dengan nama sangat panjang'.repeat(8)})));
    handlers.set('obo:chooseEnv',async(event:any)=>({...await handlers.get('obo:settings')(event),configured:false,model:'provider/'+ 'nama-model-panjang-'.repeat(18),envPath:'C:\\Konfigurasi\\'+'jalur-panjang-'.repeat(30)+'.env',dataPath:'C:\\Data\\'+'lokasi-data-lokal-'.repeat(30)}));
  });
  await settings.getByRole('button',{name:'Coba lagi',exact:true}).click();
  await settings.getByRole('button',{name:'Pilih file .env',exact:true}).click();
  await expect(settings.getByText('Kunci belum tersedia',{exact:true})).toBeVisible();
  await expect(settings.getByRole('alert')).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-long.png'});
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  for(const selector of ['.calm-env-path','.calm-dictionary','.calm-data-path']){
    await settings.locator(selector).first().scrollIntoViewIfNeeded();
    expect(await settings.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await expect(page.getByRole('navigation',{name:'Navigasi aplikasi'})).toBeInViewport({ratio:1});
  }
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-long-compact.png'});
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:chooseEnv',()=>{throw new Error('File konfigurasi tidak dapat dibaca.');}));
  await settings.getByRole('button',{name:'Pilih file .env',exact:true}).click();
  await expect(settings.getByRole('alert')).toContainText('File konfigurasi tidak dapat dibaca');
  await page.keyboard.press('Escape');
});

test('compact learning panel keeps its original geometry before and after settings',async()=>{
  await page.evaluate(()=>window.obo.importBook('obo:sample'));
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('button',{name:'Baca 森の帰り道'}).click();
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await page.getByRole('button',{name:'Buka panel penjelasan AI',exact:true}).click();
  const panel=page.getByRole('complementary',{name:'Panel penjelasan AI',exact:true});
  const main=(await page.locator('.main').boundingBox())!;
  const before=(await panel.boundingBox())!;
  expect(Math.abs(before.y-main.y)).toBeLessThan(3);
  expect(Math.abs(760-before.x-before.width-18)).toBeLessThan(3);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.keyboard.press('Escape');
  const after=(await panel.boundingBox())!;
  expect(after).toEqual(before);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/calm-settings-learning-compact.png'});
});

test('save status survives leaving and reopening settings, including a failed toolbar write',async()=>{
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:saveSettings');
    (globalThis as any).__calmLatestSave=original;(globalThis as any).__calmFailNext=false;
    handlers.set('obo:saveSettings',async(event:any,input:any)=>{await new Promise(resolve=>setTimeout(resolve,650));if((globalThis as any).__calmFailNext){(globalThis as any).__calmFailNext=false;throw new Error('Penulisan preferensi gagal.');}return original(event,input);});
  });
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  const settings=page.getByRole('region',{name:'Pengaturan',exact:true});
  await settings.getByRole('slider',{name:'Ukuran teks',exact:true}).fill('26');
  await settings.getByRole('button',{name:'Tutup pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await expect(settings.getByText('Menyimpan…',{exact:true})).toBeVisible();
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
  await settings.getByRole('button',{name:'Gelap',exact:true}).hover();
  await settings.getByRole('button',{name:'Gelap',exact:true}).click();
  await expect.poll(()=>settings.getByRole('button',{name:'Gelap',exact:true}).evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(36, 76, 65)');
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  await app.evaluate(()=>(globalThis as any).__calmFailNext=true);
  await page.getByRole('button',{name:'Tema terang',exact:true}).click();
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await expect(settings.getByText('Menyimpan…',{exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('alert')).toContainText('Penulisan preferensi gagal');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toHaveCount(0);
  await expect(settings.locator('.calm-error').first()).toContainText('Perubahan belum tersimpan');
  await settings.getByRole('button',{name:'Terang',exact:true}).click();
  await expect(settings.getByText('Perubahan tersimpan otomatis',{exact:true})).toBeVisible();
});
