import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises';
import { zipSync, unzipSync } from 'fflate';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';
let app:ElectronApplication,page:Page,dataPath:string;
const titles=['森の帰り道','雨のあとで','小さな喫茶店','月と手紙','青い駅','静かな朝'];
test.beforeAll(async()=>{
  dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-library-index-'));
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(1568,1003));
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('library index selects, filters, resumes exact chapters and confirms removal on desktop and compact windows',async()=>{
  await expect(page.getByRole('button',{name:'Coba dengan bacaan pendek'})).toBeVisible();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/library-index-empty.png'});
  const ids:string[]=[];
  for(let i=0;i<titles.length;i++){
    const filename=path.join(dataPath,`book-${i}.epub`);
    const opf=`<package><metadata><dc:title>${titles[i]}</dc:title><dc:creator>${i===0?'Obo · Bacaan contoh':'Penulis contoh '+i}</dc:creator><meta name="cover" content="cover"/></metadata><manifest><item id="cover" href="images/cover.png" media-type="image/png" properties="cover-image"/><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="text/ch2.xhtml" media-type="application/xhtml+xml"/><item id="c3" href="text/ch3.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c1"/><itemref idref="c2"/><itemref idref="c3"/></spine></package>`;
    await writeFile(filename,epub(`<h1>${titles[i]}</h1><p>猫が歩いた。</p>`,{'OPS/book.opf':opf,'OPS/text/ch2.xhtml':'<html><body><h1>第二章</h1><p>窓の外を見た。</p></body></html>','OPS/text/ch3.xhtml':'<html><body><h1>第三章</h1><p>朝になった。</p></body></html>'}));
    const archive=unzipSync(await readFile(filename));archive['OPS/images/cover.png']=new Uint8Array(await readFile(path.join('tests/fixtures/library',`cover-${i}.png`)));await writeFile(filename,zipSync(archive));
    ids.push((await page.evaluate(file=>window.obo.importBook(file),filename))!.id);
  }
  await page.evaluate(id=>window.obo.progress(id,{chapter:'OPS/text/ch2.xhtml',block:'b0',offset:0,quote:'第二章'}),ids[0]);
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('button',{name:'Pilih 森の帰り道',exact:true}).click();
  const options=page.getByRole('button',{name:'Opsi 静かな朝',exact:true});await options.scrollIntoViewIfNeeded();await options.click();
  await expect(page.getByRole('menu')).toBeInViewport();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'Hapus buku'})).toBeFocused();await page.keyboard.press('Escape');await expect(options).toBeFocused();
  await page.getByRole('button',{name:'Pilih 森の帰り道',exact:true}).click();
  const detail=page.getByRole('complementary',{name:'Detail buku'});
  await expect(detail.getByRole('heading',{name:titles[0]})).toBeVisible();
  await expect(detail).toContainText('Bab 2 dari 3');
  await page.getByRole('button',{name:'Pilih 雨のあとで',exact:true}).focus();await page.keyboard.press('Enter');
  await expect(detail.getByRole('heading',{name:titles[1]})).toBeVisible();await expect(detail).toContainText('Belum dibaca');
  await page.getByRole('textbox',{name:'Cari buku'}).fill('小さな');
  await expect(page.locator('.library-book-row')).toHaveCount(1);await expect(detail.getByRole('heading',{name:titles[2]})).toBeVisible();
  await page.getByRole('textbox',{name:'Cari buku'}).fill('tidak-ada');
  await expect(page.getByText('Tidak ada buku yang cocok',{exact:false})).toBeVisible();await expect(detail).toHaveCount(0);
  await page.getByRole('textbox',{name:'Cari buku'}).fill('');
  await page.getByRole('button',{name:'Pilih 森の帰り道',exact:true}).click();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/library-index-desktop.png'});
  await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.screenshot({animations:'disabled',path:'.impeccable/review/library-index-dark.png'});
  await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  const native=await app.browserWindow(page);
  for(const size of [[800,700],[760,620]]){
    await native.evaluate((win,[width,height])=>win.setContentSize(width,height),size);
    await expect(detail.getByRole('button',{name:'Baca 森の帰り道'})).toBeInViewport();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({animations:'disabled',path:`.impeccable/review/library-index-${size[0]}.png`});
  }
  await native.evaluate(win=>win.setContentSize(1568,1003));
  await detail.getByRole('button',{name:'Baca 森の帰り道'}).click();await expect(page.frameLocator('iframe').locator('h1')).toHaveText('第二章');
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await detail.getByRole('button',{name:'Hapus dari perpustakaan'}).click();
  await expect(page.getByRole('dialog',{name:'Hapus buku?'})).toBeVisible();await page.getByRole('button',{name:'Batal',exact:true}).click();
  expect(await page.evaluate(()=>window.obo.books())).toHaveLength(6);
  await detail.getByRole('button',{name:'Hapus dari perpustakaan'}).click();await page.getByRole('dialog',{name:'Hapus buku?'}).getByRole('button',{name:'Hapus buku',exact:true}).click();
  await expect(page.getByRole('dialog',{name:'Hapus buku?'})).toHaveCount(0);await expect(page.locator('.library-book-row')).toHaveCount(5);
  await expect(page.getByRole('button',{name:'Pilih 森の帰り道',exact:true})).toHaveCount(0);
  await expect(detail.getByRole('heading')).not.toHaveText(titles[0]);
});

test('long metadata and an unreadable cover keep the inspector actions accessible at the minimum window size',async()=>{
  const longTitle='長い物語の題名'.repeat(160);
  await app.evaluate(({app},{title})=>{
    const taskRequire=process.getBuiltinModule('node:module').createRequire(app.getAppPath()+'/package.json');const Database=taskRequire('better-sqlite3');const db=new Database(taskRequire('node:path').join(app.getPath('userData'),'obo.sqlite'));
    try {db.prepare('UPDATE books SET title=?,author=?,cover=? WHERE id=(SELECT id FROM books LIMIT 1)').run(title,'Penulis dengan nama yang sangat panjang '.repeat(8),'data:image/png;base64,bm90LXBuZw==');}finally{db.close();}
  },{title:longTitle});
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('textbox',{name:'Cari buku'}).fill('長い物語');
  const detail=page.getByRole('complementary',{name:'Detail buku'});
  await expect(detail.locator('.library-cover-fallback')).toBeVisible();
  const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
  await expect(detail.getByRole('button',{name:`Baca ${longTitle}`})).toBeInViewport();await expect(detail.getByRole('button',{name:'Hapus dari perpustakaan'})).toBeInViewport();
  expect(await page.locator('.library-index').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({animations:'disabled',path:'.impeccable/review/library-index-long-title.png'});
  await detail.getByRole('button',{name:'Hapus dari perpustakaan'}).click();
  const confirmation=page.getByRole('dialog',{name:'Hapus buku?'});
  await expect(confirmation.getByRole('button',{name:'Hapus buku',exact:true})).toBeInViewport();
  await expect(confirmation.getByRole('button',{name:'Batal',exact:true})).toBeInViewport();
  await page.screenshot({animations:'disabled',path:'.impeccable/review/library-index-confirmation.png'});
  await page.keyboard.press('Escape');await expect(confirmation).toHaveCount(0);
  await detail.getByRole('button',{name:'Hapus dari perpustakaan'}).click();
  await confirmation.getByRole('button',{name:'Hapus buku',exact:true}).focus();await page.keyboard.press('Enter');
  await expect(confirmation).toHaveCount(0);expect((await page.evaluate(()=>window.obo.books())).some(book=>book.title===longTitle)).toBe(false);
});
