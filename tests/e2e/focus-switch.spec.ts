import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile, readFile, readdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';

let app:ElectronApplication,page:Page,dataPath:string,filename:string,id:string;
async function launch(){
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
}
async function choose(file:string|null){await app.evaluate(({dialog},file)=>{(dialog as any).showOpenDialog=async()=>({canceled:!file,filePaths:file?[file]:[]});},file);}
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-focus-switch-'));filename=path.join(dataPath,'my-book.epub');await writeFile(filename,epub('<h1>物語</h1><p>猫が歩いた。</p>'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

test('Focus Switch landing, destinations and library actions work in light, dark and minimum window',async()=>{
 await size(1460,940);await expect(page.locator('.launch-curtain')).toHaveCount(0);await expect(page.getByRole('heading',{name:'Buka satu cerita, pahami setiap katanya.'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Pilih file EPUB'})).toHaveCount(1);
 const library=page.getByRole('button',{name:'Perpustakaan',exact:true}),study=page.getByRole('button',{name:'Hafalan',exact:true});
 await expect(library).toHaveAttribute('aria-current','page');
 await expect(page.getByRole('button',{name:'Menu perpustakaan',exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Lihat perpustakaan',exact:true})).toHaveCount(0);await expect(page.getByRole('navigation',{name:'Navigasi aplikasi'}).getByRole('button',{name:'Buka EPUB',exact:true})).toHaveCount(0);await expect(page.locator('#library-menu')).toHaveCount(0);
 await page.screenshot({path:'.impeccable/review/focus-switch-desktop.png',animations:'disabled'});
 await study.click();await expect(study).toHaveAttribute('aria-current','page');await expect(page.getByRole('button',{name:'Buat dek',exact:true})).toBeVisible();
 await library.click();await expect(page.getByRole('heading',{name:'Buka satu cerita, pahami setiap katanya.'})).toBeVisible();
 await page.getByRole('button',{name:'Learn',exact:true}).click();await expect(page.getByRole('heading',{name:'Grammar Jepang',exact:true})).toBeVisible();await library.focus();await page.keyboard.press('Enter');await expect(page.getByRole('heading',{name:'Buka satu cerita, pahami setiap katanya.'})).toBeVisible();await expect(library).toHaveAttribute('aria-current','page');
 await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await size(760,620);
 await expect(page.getByRole('button',{name:'Coba dengan bacaan pendek'})).toBeInViewport();await expect(study).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:'.impeccable/review/focus-switch-compact-dark.png',animations:'disabled'});
 await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await page.screenshot({path:'.impeccable/review/focus-switch-compact-light.png',animations:'disabled'});
 await size(1460,940);await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.screenshot({path:'.impeccable/review/focus-switch-desktop-dark.png',animations:'disabled'});await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});

test('file chooser cancellation and naming cancellation leave library unchanged and restore focus',async()=>{
 await choose(null);const button=page.getByRole('button',{name:'Pilih file EPUB'});await button.click();await expect(page.getByRole('dialog')).toHaveCount(0);
 await choose(filename);await button.click();const dialog=page.getByRole('dialog',{name:'Buka EPUB',exact:true});await expect(dialog).toBeVisible();
 await expect(dialog.getByRole('textbox',{name:'Nama tampilan'})).toBeFocused();expect(await page.evaluate(()=>window.obo.books())).toHaveLength(0);
 await dialog.getByRole('textbox').fill('  ');await expect(dialog.getByRole('button',{name:'Simpan & buka'})).toBeDisabled();await expect(dialog).toContainText('Isi nama tampilan');
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(button).toBeFocused();
 expect(await page.evaluate(()=>window.obo.books())).toHaveLength(0);expect(await readdir(path.join(dataPath,'books'))).toEqual([]);
 await button.click();await expect(dialog).toBeVisible();await dialog.getByRole('button',{name:'Batal',exact:true}).click();await expect(dialog).toHaveCount(0);
 await button.focus();await page.keyboard.press('Enter');await expect(dialog).toBeVisible();await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(button).toBeFocused();
 await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await size(760,620);await button.click();await expect(dialog).toBeVisible();await page.screenshot({path:'.impeccable/review/focus-switch-import-dark.png',animations:'disabled'});await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await size(1460,940);await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});

test('selected display name persists in library and reader without modifying EPUB; duplicate keeps saved name',async()=>{
 await choose(filename);await page.getByRole('button',{name:'Pilih file EPUB'}).click();const dialog=page.getByRole('dialog',{name:'Buka EPUB',exact:true});
 const name=dialog.getByRole('textbox',{name:'Nama tampilan'});await expect(name).not.toHaveValue('');
 await name.fill('a'.repeat(201));await expect(dialog.getByRole('button',{name:'Simpan & buka'})).toBeDisabled();await expect(dialog).toContainText('maksimal 200');
 await name.fill('  Bacaan pertamaku 📚  ');await page.screenshot({path:'.impeccable/review/focus-switch-import.png',animations:'disabled'});
 await size(760,620);
 await expect(dialog.getByRole('button',{name:'Simpan & buka'})).toBeInViewport();await page.screenshot({path:'.impeccable/review/focus-switch-import-compact.png',animations:'disabled'});
 await dialog.getByRole('button',{name:'Simpan & buka'}).click();await expect(page.locator('iframe')).toBeVisible();
 const books=await page.evaluate(()=>window.obo.books());expect(books).toHaveLength(1);expect(books[0].title).toBe('Bacaan pertamaku 📚');id=books[0].id;
 expect(await readFile(path.join(dataPath,'books',id+'.epub'))).toEqual(await readFile(filename));
 await size(1460,940);await expect(page.locator('.toolbar-book')).toContainText('Bacaan pertamaku 📚');
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await expect(page.getByRole('button',{name:'Pilih Bacaan pertamaku 📚',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Buka EPUB',exact:true}).click();await expect(page.locator('iframe')).toBeVisible();await expect(dialog).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.books())).toMatchObject([{id,title:'Bacaan pertamaku 📚'}]);
 await app.close();await launch();await expect(page.getByRole('button',{name:'Pilih Bacaan pertamaku 📚',exact:true})).toBeVisible();
});

test('dropped files use the same name dialog and sample remains a quick start',async()=>{
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 const dropped=path.join(dataPath,'dropped.epub');await writeFile(dropped,epub('<h1>別の本</h1><p>雨が降る。</p>'));
 await page.evaluate(()=>{const input=document.createElement('input');input.type='file';input.id='test-drop-file';input.hidden=true;document.body.append(input);});
 await page.locator('#test-drop-file').setInputFiles(dropped);
 await page.evaluate(()=>{const input=document.querySelector<HTMLInputElement>('#test-drop-file')!;const transfer=new DataTransfer();transfer.items.add(input.files![0]);document.querySelector('.app')!.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:transfer}));input.remove();});
 const dialog=page.getByRole('dialog',{name:'Buka EPUB',exact:true});await expect(dialog).toBeVisible();await dialog.getByRole('textbox').fill('ドロップした本');await dialog.getByRole('button',{name:'Simpan & buka'}).click();await expect(page.locator('iframe')).toBeVisible();
 expect(await page.evaluate(()=>window.obo.books())).toHaveLength(2);
 await page.evaluate(async()=>{for(const book of await window.obo.books())await window.obo.removeBook(book.id);});
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Coba dengan bacaan pendek'}).click();await expect(page.locator('iframe')).toBeVisible();await expect(dialog).toHaveCount(0);
});

test('main process validates names and pending tokens independently of the form',async()=>{
 const fresh=path.join(dataPath,'validation.epub');await writeFile(fresh,epub('<p>新しい本です。</p>'));
 const results=await page.evaluate(async filename=>{
   const preview=await window.obo.prepareImport(filename);if(!preview||preview.duplicate)throw Error('Missing preview');
   const failures:string[]=[];
   for(const name of ['  ','a'.repeat(201),'line\nbreak'])try{await window.obo.confirmImport(preview.token,name);}catch(error){failures.push(String(error));}
   try{await window.obo.confirmImport('not-a-token','Name');}catch(error){failures.push(String(error));}
   const count=(await window.obo.books()).length;await window.obo.cancelImport(preview.token);return {failures,count};
 },fresh);
 expect(results.failures).toHaveLength(4);expect(results.count).toBe(1);
 expect((await readdir(path.join(dataPath,'books'))).filter(name=>name.startsWith('.import-'))).toEqual([]);
});

test('renderer reload discards its pending name preview and permits a fresh import',async()=>{
 const fresh=path.join(dataPath,'reload.epub');await writeFile(fresh,epub('<p>再読み込みの本。</p>'));await choose(fresh);
 const before=(await page.evaluate(()=>window.obo.books())).length;
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Buka EPUB',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Buka EPUB',exact:true});await expect(dialog).toBeVisible();await page.reload();await page.waitForLoadState('domcontentloaded');await expect(dialog).toHaveCount(0);
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Buka EPUB',exact:true}).click();await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'Batal',exact:true}).click();await expect(dialog).toHaveCount(0);expect(await page.evaluate(()=>window.obo.books())).toHaveLength(before);
});
