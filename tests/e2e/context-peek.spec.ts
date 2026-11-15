import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';

let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{
  dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-context-peek-'));
  const filename=path.join(dataPath,'context.epub');
  await writeFile(filename,epub('<h1>写真の記憶</h1><p>古い写真を見て、とても懐かしかった。</p><p>猫は歩いた。猫は眠った。</p><p>ゖを読んだ。</p>'));
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  await page.evaluate(file=>window.obo.importBook(file),filename);
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('button',{name:'Baca 森の帰り道'}).click();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

async function clickWord(paragraph:number,offset:number){
  const frame=page.frameLocator('iframe');
  const point=await frame.locator('p').nth(paragraph).evaluate((el,offset)=>{
    const selection=window.getSelection();selection?.removeAllRanges();
    const range=document.createRange();range.setStart(el.firstChild!,offset);range.setEnd(el.firstChild!,offset+1);
    const rect=range.getBoundingClientRect();return{x:rect.x+rect.width*.3,y:rect.y+rect.height*.5};
  },offset);
  const origin=(await page.locator('iframe').boundingBox())!;
  await page.mouse.click(origin.x+point.x,origin.y+point.y);
}

test('Context Peek shows an exact source quote, saved deck and reachable actions',async()=>{
  await clickWord(0,11);
  const popup=page.getByRole('dialog',{name:'Kamus kosakata'});
  await expect(popup.locator('.dictionary-entry').first()).toContainText('懐かしい');
  await expect(popup.getByText('Dari bacaan',{exact:true})).toBeVisible();
  await expect(popup.locator('blockquote')).toHaveText('古い写真を見て、とても懐かしかった。');
  await expect(popup.locator('blockquote mark')).toHaveText('懐かしかった');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-light.png'});
  await popup.getByRole('button',{name:'Simpan 懐かしい ke deck',exact:true}).click();
  await page.getByRole('textbox',{name:'Nama dek baru',exact:true}).fill('Novel Jepang');
  await page.getByRole('button',{name:'Buat dek',exact:true}).click();
  await page.getByRole('button',{name:'Simpan kartu',exact:true}).click();
  await expect(page.getByRole('dialog',{name:'Simpan kosakata'})).toHaveCount(0);
  await expect.poll(()=>page.frameLocator('iframe').locator('body').evaluate(()=>((CSS as any).highlights.get('obo-saved-vocabulary')?.size??0))).toBe(1);
  await clickWord(0,11);
  await expect(popup.getByText('Tersimpan: Novel Jepang',{exact:true})).toBeVisible();
  await expect(popup.getByRole('button',{name:'Simpan 懐かしい ke deck',exact:true})).toHaveText('Simpan ke deck lain');
  await expect(page.locator('.toast')).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-saved.png'});
});

test('popup stays inside compact windows in both themes and preserves the clicked occurrence',async()=>{
  await page.getByRole('button',{name:'Tutup kamus'}).click();
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  for(const theme of ['light','dark']){
    if(theme==='dark')await page.getByRole('button',{name:'Tema gelap'}).click();
    await clickWord(1,6);
    const popup=page.getByRole('dialog',{name:'Kamus kosakata'});
    await expect(popup.locator('blockquote')).toHaveText('猫は眠った。');
    await expect(popup.locator('blockquote mark')).toHaveText('猫');
    await expect(popup.getByRole('button',{name:'Simpan 猫 ke deck',exact:true})).toBeInViewport({ratio:1});
    await expect(popup.getByRole('button',{name:'Jelaskan arti Indonesia',exact:true})).toBeInViewport({ratio:1});
    const box=(await popup.boundingBox())!,viewport=await page.evaluate(()=>({width:innerWidth,height:innerHeight}));
    expect(box.x).toBeGreaterThanOrEqual(15);expect(box.y).toBeGreaterThanOrEqual(79);
    expect(box.x+box.width).toBeLessThanOrEqual(viewport.width-15);expect(box.y+box.height).toBeLessThanOrEqual(viewport.height-15);
    expect(await popup.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await page.screenshot({animations:'disabled',path:`.impeccable/review/context-peek-compact-${theme}.png`});
    await page.getByRole('button',{name:'Tutup kamus'}).click();
  }
  await native.evaluate(win=>win.setContentSize(1444,941));
  await clickWord(0,11);await expect(page.locator('.lookup-term')).toContainText('懐かしい');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-dark.png'});
  await page.getByRole('button',{name:'Tutup kamus'}).click();
  await page.getByRole('button',{name:'Tema terang'}).click();
});

test('unknown words retain context and manual saving; errors can retry',async()=>{
  await clickWord(2,0);
  const popup=page.getByRole('dialog',{name:'Kamus kosakata'});
  await expect(popup.getByText('Belum ditemukan di kamus',{exact:true})).toBeVisible();
  await expect(popup.locator('blockquote mark')).toHaveText('ゖ');
  await expect(popup.getByRole('button',{name:'Tambah kosakata manual',exact:true})).toBeVisible();
  await expect(popup.getByRole('button',{name:'Jelaskan arti Indonesia',exact:true})).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-unknown.png'});
  await popup.getByRole('button',{name:'Tambah kosakata manual',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Kosakata',exact:true})).toHaveValue('ゖ');
  await page.getByRole('button',{name:'Tutup Simpan kosakata',exact:true}).click();
  await app.evaluate(({ipcMain})=>{
    const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:lookup');
    (globalThis as any).__contextLookup=original;
    handlers.set('obo:lookup',()=>{throw new Error('Indeks kamus tidak tersedia.');});
  });
  await clickWord(0,11);
  await expect(popup.getByText('Kamus belum bisa dimuat',{exact:true})).toBeVisible();
  await expect(popup.locator('blockquote')).toContainText('古い写真');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-error.png'});
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:lookup',(globalThis as any).__contextLookup));
  await popup.getByRole('button',{name:'Coba lagi',exact:true}).click();
  await expect(popup.locator('.lookup-term')).toHaveText('懐かしい');
  await page.keyboard.press('Escape');await expect(popup).toHaveCount(0);
});

test('long results scroll while actions persist; alternate entries save and explain their own word',async()=>{
  await app.evaluate(({ipcMain})=>{
    (globalThis as any).__contextAiCalls=[];
    (ipcMain as any)._invokeHandlers.set('obo:lookup',async()=>{
      await new Promise(resolve=>setTimeout(resolve,400));
      return [
        {term:'猫',reading:'ねこ',matched:'猫',pos:'n',dictionary:'Kamus uji panjang '.repeat(20),gloss:Array.from({length:8},()=> 'Definisi sangat panjang untuk memastikan area konten tetap bisa digulir. '.repeat(12))},
        {term:'子猫',reading:'こねこ',matched:'猫',pos:'n',dictionary:'Kamus uji alternatif',gloss:['kitten']},
      ];
    });
    (ipcMain as any)._invokeHandlers.set('obo:explain',(_event:unknown,input:any)=>{
      (globalThis as any).__contextAiCalls.push(input);
      return {id:'context-test',bookId:input.bookId,range:input.range,content:'Penjelasan uji.',model:'fixture',createdAt:new Date().toISOString(),kind:input.kind};
    });
  });
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await clickWord(1,6);
  const popup=page.getByRole('dialog',{name:'Kamus kosakata'});
  await expect(popup.getByText('Menyiapkan kamus…',{exact:true})).toBeVisible();
  await expect(popup.locator('.lookup-term')).toHaveText('猫');
  expect(await app.evaluate(()=>(globalThis as any).__contextAiCalls.length)).toBe(0);
  await expect(popup.getByRole('button',{name:'Simpan 猫 ke deck',exact:true})).toBeInViewport({ratio:1});
  await popup.locator('.popup-body').evaluate(el=>el.scrollTop=el.scrollHeight);
  await expect(popup.locator('blockquote mark')).toBeInViewport();
  expect(await popup.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/context-peek-long.png'});
  await popup.getByRole('button',{name:'Entri berikutnya',exact:true}).click();
  await expect(popup.locator('.lookup-term')).toHaveText('子猫');
  await expect(popup.locator('blockquote mark')).toHaveText('猫');
  await popup.getByRole('button',{name:'Simpan 子猫 ke deck',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Kosakata',exact:true})).toHaveValue('子猫');
  await expect(page.getByRole('textbox',{name:'Kata dalam bacaan',exact:true})).toHaveValue('猫');
  await page.getByRole('button',{name:'Tutup Simpan kosakata',exact:true}).click();
  await clickWord(1,6);
  await expect(popup.locator('.lookup-term')).toHaveText('猫');
  await popup.getByRole('button',{name:'Entri berikutnya',exact:true}).click();
  await popup.getByRole('button',{name:'Jelaskan arti Indonesia',exact:true}).click();
  await expect(popup).toHaveCount(0);
  const calls=await app.evaluate(()=>(globalThis as any).__contextAiCalls);
  expect(calls).toHaveLength(1);expect(calls[0].kind).toBe('word');
  expect(calls[0].range.text).toBe('猫');expect(calls[0].range.start.offset).toBe(6);
});
