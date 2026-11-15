import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { epub } from '../fixture';
let app:ElectronApplication,page:Page,dataPath:string;
let deckIds:string[]=[];
async function library(){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();}
test.beforeAll(async()=>{
  dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-study-workspace-'));
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('deck workspace selects the first deck, shows real table data and keeps rapid switches consistent',async()=>{
  await page.getByRole('button',{name:'Hafalan',exact:true}).click();await expect(page.getByRole('heading',{name:'Simpan kata pertamamu'})).toBeVisible();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-empty.png'});
  const filename=path.join(dataPath,'context.epub');
  await writeFile(filename,epub('<h1>第4章</h1><p>この町に戻ると、懐かしい気持ちになる。</p><p>古い写真を見ると、懐かしい気持ちになる。</p>'));
  const imported=await page.evaluate(file=>window.obo.importBook(file),filename);
  deckIds=await page.evaluate(async bookId=>{
    const decks=[];for(const name of ['Novel Jepang','Percakapan sehari-hari','JLPT N3','Kata dari bacaan'])decks.push(await window.obo.study.createDeck(name));
    const book=await window.obo.book(bookId!),chapter=await window.obo.chapter(bookId!,book.chapters[0].path);
    const doc=new DOMParser().parseFromString(chapter.html,'text/html');
    for(const block of Array.from(doc.querySelectorAll('[data-block]')).filter(node=>node.textContent?.includes('懐かしい'))){
      const start=block.textContent!.indexOf('懐かしい'),loc={chapter:chapter.path,block:block.getAttribute('data-block')!,offset:start,quote:'懐かしい'};
      await window.obo.study.saveVocabulary({deckId:decks[0].id,term:'懐かしい',reading:'なつかしい',meaning:'Rasa rindu pada sesuatu yang akrab dari masa lalu.',source:{bookId:bookId!,range:{start:loc,end:{...loc,offset:start+5},text:'懐かしい'}}});
    }
    for(const [term,reading,meaning] of [['静か','しずか','Tenang; sunyi'],['歩く','あるく','Berjalan'],['気持ち','きもち','Perasaan'],['窓','まど','Jendela'],['遠い','とおい','Jauh']])await window.obo.study.saveVocabulary({deckId:decks[0].id,term,reading,meaning});
    await window.obo.study.saveVocabulary({deckId:decks[1].id,term:'挨拶',reading:'あいさつ',meaning:'Salam'});
    return decks.map(d=>d.id);
  },imported!.id);
  await library();await page.getByRole('button',{name:'Hafalan',exact:true}).click();
  const rail=page.getByRole('navigation',{name:'Dek kosakata'});
  await expect(rail).toBeVisible();await expect(page.getByRole('heading',{name:'Novel Jepang',exact:true})).toBeVisible();
  const table=page.getByRole('table',{name:'Kosakata dek Novel Jepang'});
  await expect(table.getByRole('columnheader',{name:'Bacaan',exact:true})).toBeVisible();await expect(table.locator('tbody tr')).toHaveCount(6);
  await page.getByRole('textbox',{name:'Cari kartu'}).fill('しずか');await expect(table.locator('tbody tr')).toHaveCount(1);await expect(table).toContainText('Tenang; sunyi');
  await page.getByRole('textbox',{name:'Cari kartu'}).fill('');
  await rail.getByRole('button',{name:'Pilih dek Percakapan sehari-hari',exact:true}).click();await expect(page.getByRole('table',{name:'Kosakata dek Percakapan sehari-hari'})).toContainText('挨拶');
  await rail.getByRole('button',{name:'Pilih dek Kata dari bacaan',exact:true}).click();await expect(page.getByRole('heading',{name:'Dek ini menunggu kata'})).toBeVisible();
  await rail.getByRole('button',{name:'Pilih dek Novel Jepang',exact:true}).click();await expect(table.locator('tbody tr')).toHaveCount(6);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-decks.png'});
  await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-decks-dark.png'});
  await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  // Delay one real IPC response to prove that the most recent deck switch wins.
  await app.evaluate(({ipcMain},delayed)=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:study:cards');(globalThis as any).__workspaceOriginalCards=original;handlers.set('obo:study:cards',async(event:any,id:string)=>{if(id===delayed)await new Promise(resolve=>setTimeout(resolve,180));return original(event,id);});},deckIds[1]);
  await rail.getByRole('button',{name:'Pilih dek Percakapan sehari-hari',exact:true}).click();await rail.getByRole('button',{name:'Pilih dek Novel Jepang',exact:true}).click();
  await expect(table.locator('tbody tr')).toHaveCount(6);await page.waitForTimeout(220);await expect(table).not.toContainText('挨拶');
  await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:study:cards',(globalThis as any).__workspaceOriginalCards));
});
test('SRS reveals split source context, keeps grade controls visible and undo hides the answer again',async()=>{
  await page.getByRole('button',{name:/Mulai hafalan/}).click();await expect(page.locator('.study-review-word')).toHaveText('懐かしい');
  await expect(page.locator('.study-reading,.study-meaning,.study-sources')).toHaveCount(0);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-front.png'});
  await page.keyboard.press('Space');await expect(page.getByRole('heading',{name:'Dari bacaanmu'})).toBeVisible();
  await expect(page.locator('.study-sources section')).toHaveCount(2);await expect(page.locator('.study-sources mark')).toHaveCount(2);
  const word=await page.locator('.study-word-stage').boundingBox(),contexts=await page.locator('.study-context-pane').boundingBox();expect(word!.x+word!.width).toBeLessThanOrEqual(contexts!.x);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-srs.png'});
  await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-srs-dark.png'});
  await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  const native=await app.browserWindow(page);
  for(const [width,height] of [[800,700],[760,620]]){
    await native.evaluate((win,size)=>win.setContentSize(size.width,size.height),{width,height});
    for(const button of await page.locator('.study-ratings button').all())await expect(button).toBeInViewport();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({animations:'disabled',path:`.impeccable/review/workspace-srs-${width}.png`});
  }
  await page.keyboard.press('1');await expect(page.locator('.study-review-word')).not.toHaveText('懐かしい');await page.getByRole('button',{name:'Urungkan terakhir'}).click();
  await expect(page.locator('.study-review-word')).toHaveText('懐かしい');await expect(page.locator('.study-reading,.study-meaning,.study-sources')).toHaveCount(0);
  await page.getByRole('button',{name:/Tampilkan jawaban/}).click();await page.getByRole('button',{name:'Kembali ke bacaan',exact:false}).first().click();
  await expect(page.frameLocator('iframe').locator('h1')).toHaveText('第4章');
  await page.getByRole('button',{name:'Hafalan',exact:true}).click();await page.getByRole('button',{name:'Pilih dek Percakapan sehari-hari',exact:true}).click();
  await page.getByRole('button',{name:/Mulai hafalan/}).click();await page.getByRole('button',{name:/Tampilkan jawaban/}).click();await expect(page.getByText('Kartu ini belum memiliki kutipan bacaan.',{exact:true})).toBeVisible();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-no-context.png'});
  await page.getByRole('button',{name:'Kembali ke dek',exact:true}).click();
  await page.getByRole('button',{name:'Pilih dek Novel Jepang',exact:true}).click();
  await expect(page.getByRole('table',{name:'Kosakata dek Novel Jepang'}).locator('tbody tr')).toHaveCount(6);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-decks-760.png'});
  await native.evaluate(win=>win.setContentSize(1568,1003));
});
test('long recall content and deleted source snapshots retain all grading actions at the native minimum',async()=>{
  const name='Kosakata dari bacaan dengan nama panjang '.repeat(3).slice(0,120).trim();
  await page.evaluate(async({name,sourceDeck})=>{
    const original=(await window.obo.study.cards(sourceDeck)).find(card=>card.term==='懐かしい')!;
    const deck=await window.obo.study.createDeck(name);
    for(const source of original.sources)await window.obo.study.saveVocabulary({deckId:deck.id,term:'懐かしい'.repeat(20),reading:'なつかしい'.repeat(20),meaning:'Rasa rindu pada sesuatu yang akrab dari masa lalu. '.repeat(80),source:{bookId:source.bookId!,range:source.range}});
    await window.obo.removeBook(original.sources[0].bookId!);
  },{name,sourceDeck:deckIds[0]});
  await library();await page.getByRole('button',{name:'Hafalan',exact:true}).click();await page.getByRole('button',{name:`Pilih dek ${name}`,exact:true}).click();
  await expect(page.locator('.study-card-row')).toHaveCount(1);
  await page.getByRole('button',{name:/Mulai hafalan/}).click();await page.getByRole('button',{name:/Tampilkan jawaban/}).click();
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  for(const button of await page.locator('.study-ratings button').all())await expect(button).toBeInViewport();
  await expect(page.locator('.study-sources section')).toHaveCount(2);await expect(page.getByRole('button',{name:'Kembali ke bacaan',exact:false})).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-long-content.png'});
});
test('empty deck and no-results states keep search and delete actions inside the compact panel',async()=>{
  await page.getByRole('button',{name:'Kembali ke dek',exact:true}).click();
  await page.getByRole('button',{name:'Pilih dek Kata dari bacaan',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Dek ini menunggu kata'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Hapus dek',exact:true})).toBeInViewport({ratio:1});
  await expect(page.getByRole('textbox',{name:'Cari kartu'})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-deck-empty-760.png'});
  await page.getByRole('button',{name:'Pilih dek Novel Jepang',exact:true}).click();
  await page.getByRole('textbox',{name:'Cari kartu'}).fill('tidak-ada-kartu');
  await expect(page.getByRole('heading',{name:'Kata belum ditemukan'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Hapus dek',exact:true})).toBeInViewport({ratio:1});
  await page.screenshot({animations:'disabled',path:'.impeccable/review/workspace-search-empty-760.png'});
});
