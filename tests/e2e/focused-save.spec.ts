import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';
let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{
  dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-focused-save-'));const file=path.join(dataPath,'reading.epub');
  await writeFile(file,epub('<h1>写真の記憶</h1><p>古い写真を見て、とても懐かしかった。</p><p>猫は歩いた。猫は眠った。</p><p>ゖを読んだ。</p>'));
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OPENROUTER_API_KEY:'test-only-no-network'}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));
  await page.evaluate(file=>window.obo.importBook(file),file);
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Baca 森の帰り道'}).click();
  await app.evaluate(()=>{(globalThis as any).__saveAiBodies=[];globalThis.fetch=async(_url,init)=>{const body=JSON.parse(init!.body as string);(globalThis as any).__saveAiBodies.push(body);const word=JSON.parse(body.messages[1].content).word;return new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:word==='猫'?'kucing':'rindu; terasa akrab dari masa lalu'}}]}),{headers:{'Content-Type':'application/json'}});};});
});

test('Focused Save highlights source, translates only the edited word and saves to an inline-created deck',async()=>{
  await openSave();const dialog=page.getByRole('dialog',{name:'Simpan kosakata',exact:true});
  await expect(dialog.getByText('Periksa kata dan artinya, lalu pilih dek.',{exact:true})).toBeVisible();
  await expect(dialog.locator('.save-source-quote mark')).toHaveText('懐かしかった');
  expect(await app.evaluate(()=>(globalThis as any).__saveAiBodies.length)).toBe(0);
  await dialog.getByRole('textbox',{name:'Nama dek baru',exact:true}).fill('Novel Jepang');await dialog.getByRole('button',{name:'Buat dek',exact:true}).click();
  await expect(dialog.getByRole('textbox',{name:'Nama dek baru',exact:true})).toHaveCount(0);
  await expect(dialog.getByRole('combobox',{name:'Dek',exact:true})).toBeEnabled();
  await expect(dialog.getByRole('button',{name:'Simpan kartu',exact:true})).toBeEnabled();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-light.png'});
  await dialog.getByRole('button',{name:'Buat arti Indonesia',exact:true}).click();
  await expect(dialog.getByRole('textbox',{name:'Arti',exact:true})).toHaveValue('rindu; terasa akrab dari masa lalu');
  const bodies=await app.evaluate(()=>(globalThis as any).__saveAiBodies);expect(bodies).toHaveLength(1);
  expect(JSON.parse(bodies[0].messages[1].content)).toEqual({word:'懐かしい',reading:'なつかしい'});
  expect(JSON.stringify(bodies[0])).not.toContain('古い写真');expect(JSON.stringify(bodies[0])).not.toContain('懐かしかった');
  await dialog.getByRole('button',{name:'Simpan kartu',exact:true}).click();await expect(dialog).toHaveCount(0);
  const card=await page.evaluate(async()=>{const decks=await window.obo.study.decks();return(await window.obo.study.cards(decks[0].id))[0];});
  expect(card.term).toBe('懐かしい');expect(card.meaning).toBe('rindu; terasa akrab dari masa lalu');expect(card.sources[0].range.text).toBe('懐かしかった');
});

test('edited vocabulary translates independently of source validation and legacy callers cannot send context',async()=>{
  await openSave(2,0);const dialog=page.getByRole('dialog',{name:'Simpan kosakata',exact:true});
  await dialog.getByRole('textbox',{name:'Kosakata',exact:true}).fill('猫');await dialog.getByRole('textbox',{name:'Bacaan',exact:true}).fill('ねこ');
  await dialog.getByRole('textbox',{name:'Kata dalam bacaan',exact:true}).fill('存在しない');
  await dialog.getByRole('button',{name:'Buat arti Indonesia',exact:true}).click();
  await expect(dialog.getByRole('textbox',{name:'Arti',exact:true})).toHaveValue('kucing');
  const body=await app.evaluate(()=>(globalThis as any).__saveAiBodies.at(-1));expect(JSON.parse(body.messages[1].content)).toEqual({word:'猫',reading:'ねこ'});
  expect(JSON.stringify(body)).not.toContain('存在しない');expect(JSON.stringify(body)).not.toContain('ゖを読んだ');
  await expect(dialog.locator('.save-source-quote mark')).toHaveCount(0);
  await dialog.getByRole('button',{name:'Simpan kartu',exact:true}).click();await expect(dialog.getByRole('alert')).toContainText('Kata tidak ditemukan di sumber');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-source-error.png'});
  await dialog.getByRole('button',{name:'Tutup Simpan kosakata',exact:true}).click();
  const result=await page.evaluate(()=>{
    const loc={chapter:'missing.xhtml',block:'b0',offset:0,quote:'CONTEXT_MUST_STAY_LOCAL'};
    return window.obo.study.translate({requestId:'legacy-only-word',term:'猫',reading:'ねこ',source:{bookId:'0'.repeat(64),range:{start:loc,end:loc,text:'CONTEXT_MUST_STAY_LOCAL'}},surface:'SOURCE_SURFACE'});
  });expect(result).toBe('kucing');
  const legacy=await app.evaluate(()=>(globalThis as any).__saveAiBodies.at(-1));expect(JSON.parse(legacy.messages[1].content)).toEqual({word:'猫',reading:'ねこ'});
  expect(JSON.stringify(legacy)).not.toContain('CONTEXT_MUST_STAY_LOCAL');expect(JSON.stringify(legacy)).not.toContain('SOURCE_SURFACE');
});

test('cancelled late AI cannot replace manual meaning and provider failures retain the draft',async()=>{
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:study:translate');(globalThis as any).__saveTranslateSettled=false;
    handlers.set('obo:study:translate',async(event:any,input:any)=>{try{return await original(event,input);}finally{(globalThis as any).__saveTranslateSettled=true;}});
    globalThis.fetch=async()=>new Promise<Response>(resolve=>{(globalThis as any).__releaseSaveResponse=()=>resolve(new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:'Balasan terlambat'}}]})));});
  });
  await openSave();const dialog=page.getByRole('dialog',{name:'Simpan kosakata',exact:true});
  await dialog.getByRole('textbox',{name:'Arti',exact:true}).fill('Arti manual');
  await dialog.getByRole('button',{name:'Buat arti Indonesia',exact:true}).click();
  await expect.poll(()=>app.evaluate(()=>typeof(globalThis as any).__releaseSaveResponse)).toBe('function');
  await expect(dialog.getByRole('textbox',{name:'Arti',exact:true})).toBeDisabled();
  await expect(dialog.getByRole('button',{name:'Simpan kartu',exact:true})).toBeDisabled();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-ai-loading.png'});
  await dialog.getByRole('button',{name:'Batalkan AI',exact:true}).click();
  await dialog.getByRole('textbox',{name:'Arti',exact:true}).fill('Arti manual setelah batal');
  await app.evaluate(()=>(globalThis as any).__releaseSaveResponse());
  await expect.poll(()=>app.evaluate(()=>(globalThis as any).__saveTranslateSettled)).toBe(true);
  await expect(dialog.getByRole('textbox',{name:'Arti',exact:true})).toHaveValue('Arti manual setelah batal');
  await app.evaluate(()=>{globalThis.fetch=async()=>new Response('',{status:503});});
  await dialog.getByRole('button',{name:'Buat arti Indonesia',exact:true}).click();
  await expect(dialog.getByRole('alert')).toContainText('tidak tersedia');
  await expect(dialog.getByRole('textbox',{name:'Arti',exact:true})).toHaveValue('Arti manual setelah batal');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-ai-error.png'});
  await dialog.getByRole('button',{name:'Tutup Simpan kosakata',exact:true}).click();
});

test('compact dark form handles repeated source words, long content and remembers the saved deck',async()=>{
  const deck=await page.evaluate(()=>window.obo.study.createDeck('Kosakata dari bacaan dengan nama panjang '.repeat(3).slice(0,120)));
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await page.getByRole('button',{name:'Tema gelap',exact:true}).click();
  await openSave(1,6);const dialog=page.getByRole('dialog',{name:'Simpan kosakata',exact:true});
  await expect(dialog.locator('.save-source-quote')).toHaveText('猫は眠った。');
  await expect(dialog.locator('.save-source-quote mark')).toHaveText('猫');
  await dialog.getByRole('combobox',{name:'Dek',exact:true}).selectOption(deck.id);
  await dialog.getByRole('textbox',{name:'Arti',exact:true}).fill('Arti panjang yang dapat diedit. '.repeat(200));
  await expect(dialog.getByRole('button',{name:'Simpan kartu',exact:true})).toBeInViewport({ratio:1});
  await expect(dialog.getByRole('button',{name:'Tutup Simpan kosakata',exact:true})).toBeInViewport({ratio:1});
  expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-compact-dark.png'});
  await dialog.getByRole('textbox',{name:'Arti',exact:true}).fill('Kucing');
  await dialog.getByRole('button',{name:'Simpan kartu',exact:true}).click();await expect(dialog).toHaveCount(0);
  await openSave(1,6);await expect(dialog.getByRole('combobox',{name:'Dek',exact:true})).toHaveValue(deck.id);
  await dialog.getByRole('button',{name:'Buat dek baru',exact:true}).click();
  await dialog.getByRole('textbox',{name:'Nama dek baru',exact:true}).scrollIntoViewIfNeeded();
  await expect(dialog.getByRole('textbox',{name:'Nama dek baru',exact:true})).toBeInViewport({ratio:1});
  await expect(dialog.getByRole('button',{name:'Buat dek',exact:true})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/focused-save-new-deck-compact.png'});
  await dialog.getByRole('button',{name:'Simpan kartu',exact:true}).focus();await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button',{name:'Tutup Simpan kosakata',exact:true})).toBeFocused();
  await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);
  await page.getByRole('button',{name:'Tema terang',exact:true}).click();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
async function openSave(paragraph=0,offset=11){
  const frame=page.frameLocator('iframe');
  const point=await frame.locator('p').nth(paragraph).evaluate((el,offset)=>{window.getSelection()?.removeAllRanges();const range=document.createRange();range.setStart(el.firstChild!,offset);range.setEnd(el.firstChild!,offset+1);const rect=range.getBoundingClientRect();return{x:rect.x+rect.width*.3,y:rect.y+rect.height*.5};},offset);
  const origin=(await page.locator('iframe').boundingBox())!;await page.mouse.click(origin.x+point.x,origin.y+point.y);
  if(paragraph===2)await page.getByRole('button',{name:'Tambah kosakata manual',exact:true}).click();else await page.getByRole('button',{name:paragraph===0?'Simpan 懐かしい ke deck':'Simpan 猫 ke deck',exact:true}).click();
}
