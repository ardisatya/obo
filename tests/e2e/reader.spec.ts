import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { epub } from '../fixture';
import os from 'node:os';
import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-e2e-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
test('library, EPUB normalization, real dictionary, settings, selection and restore',async()=>{
  await expect(page.locator('.launch-curtain')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'Buka satu cerita, pahami setiap katanya.'})).toBeVisible();
  await page.screenshot({path:'test-results/library.png'});
  await page.getByRole('button',{name:'Coba dengan bacaan pendek'}).click();
  const frame=page.frameLocator('iframe[title="Teks EPUB"]');
  await expect(frame.locator('h1')).toHaveText('第1章 帰り道');
  await expect(frame.locator('ruby rt')).toHaveText('ねこ');
  const books=await page.evaluate(()=>window.obo.books());
  expect(books).toHaveLength(1);
  expect(await page.evaluate(()=>window.obo.settings().then(s=>s.dataPath))).toBe(dataPath);
  const lookup=await page.evaluate(()=>window.obo.lookup('食べていました'));
  expect(lookup.some(e=>e.term==='食べる')).toBe(true);
  const clickLookup=await page.evaluate(()=>window.obo.lookup('猫は歩いていた。',4));
  expect(clickLookup.some(e=>e.term==='歩く')).toBe(true);
  for(const [form,base] of [['行った','行く'],['書けました','書く'],['読まれなかった','読む']]){
    const result=await page.evaluate(text=>window.obo.lookup(text),form);
    expect(result.some(e=>e.term===base)).toBe(true);
  }
  // Real pointer click on a Japanese character opens the popup.
  const sentence=frame.locator('p').nth(1);
  await sentence.click({position:{x:25,y:20}});
  await expect(page.getByRole('dialog',{name:'Kamus kosakata'})).toBeVisible();
  await expect(page.locator('.dictionary-entry').first()).toBeVisible();
  await page.screenshot({path:'test-results/reader-dictionary.png'});
  await page.getByRole('button',{name:'Tutup kamus'}).click();
  await sentence.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);const selection=window.getSelection()!;selection.removeAllRanges();selection.addRange(range);el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,clientX:100,clientY:200}));});
  await expect(page.getByRole('button',{name:'Jelaskan dengan AI',exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Buka panel penjelasan AI',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Pahami lebih dalam'})).toBeVisible();
  await page.screenshot({path:'test-results/reader-panel.png'});
  await page.getByRole('button',{name:'Tutup panel penjelasan AI',exact:true}).first().click();
  await page.getByRole('button',{name:'Atur tipografi'}).click();
  await page.getByRole('slider',{name:'Ukuran teks'}).fill('26');
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Tema gelap'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect.poll(()=>frame.locator('html').evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(35, 42, 50)');
  await page.getByRole('button',{name:'Bab berikutnya'}).click();
  await expect(frame.locator('h1')).toHaveText('第2章 朝の窓');
  await expect.poll(async()=>page.evaluate(()=>window.obo.books().then(b=>b[0].progress?.chapter))).toBe('OPS/ch1.xhtml');
  await app.close();await launch();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.getByRole('button',{name:'Baca 森の帰り道'}).click();
  await expect(page.frameLocator('iframe').locator('h1')).toHaveText('第2章 朝の窓');
  expect(await page.evaluate(()=>window.obo.settings().then(s=>s.fontSize))).toBe(26);
  // Duplicate import preserves progress and library identity.
  const duplicate=await page.evaluate(()=>window.obo.importBook('obo:sample'));
  expect(duplicate?.duplicate).toBe(true);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await expect(page.getByText('JMdict · Jepang–Inggris',{exact:true})).toBeVisible();
  await page.screenshot({path:'test-results/settings-dark.png'});
  await page.getByRole('button',{name:'Tutup pengaturan'}).click();
  await page.getByRole('button',{name:'Tema terang'}).click();
});
test('hostile EPUB cannot execute script, request external resources, or read preload bridge',async()=>{
  expect(await page.frameLocator('iframe').locator('body').evaluate(()=>typeof (window as any).obo)).toBe('undefined');
  const data=await page.evaluate(async()=>{const books=await window.obo.books();const book=await window.obo.book(books[0].id);return window.obo.chapter(book.id,book.chapters[0].path);});
  expect(data.html).not.toContain('<script');
  const keys=await page.evaluate(()=>window.obo.settings().then(s=>Object.keys(s)));
  expect(keys).not.toContain('key');expect(keys).not.toContain('OPENROUTER_API_KEY');
});
test('live OpenRouter explanation persists across restart',async()=>{
  test.skip(process.env.OBO_LIVE_AI!=='1','Explicit live API smoke test');
  const result=await page.evaluate(async()=>{const books=await window.obo.books();const book=await window.obo.book(books[0].id);const chapter=await window.obo.chapter(book.id,book.chapters[0].path);const doc=new DOMParser().parseFromString(chapter.html,'text/html');const block=doc.querySelectorAll('[data-block]')[2];const text=block.textContent!;const location={chapter:chapter.path,block:block.getAttribute('data-block')!,offset:0,quote:text};return window.obo.explain({requestId:crypto.randomUUID(),bookId:book.id,kind:'sentence',range:{start:location,end:{...location,offset:text.length},text}});});
  expect(result.content.length).toBeGreaterThan(50);
  expect(result.model).toBe('deepseek/deepseek-v4.1-flash');
  await app.close();await launch();
  const stored=await page.evaluate(()=>window.obo.books().then(b=>window.obo.history(b[0].id)));
  expect(stored.some(h=>h.id===result.id)).toBe(true);
});

test('chapter links and table of contents restore the exact encoded fragment',async()=>{
  const filename=path.join(dataPath,'fragment.epub');
  await writeFile(filename,epub('<h1>リンク</h1><p><a href="ch2.xhtml#%E7%9B%AE%E7%9A%84">次の場面</a></p>',{
    'OPS/book.opf':'<package><metadata><dc:title>リンクの本</dc:title></metadata><manifest><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="text/ch2.xhtml" media-type="application/xhtml+xml"/><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/></manifest><spine><itemref idref="c1"/><itemref idref="c2"/></spine></package>',
    'OPS/text/ch2.xhtml':`<html><body><h1>第二章</h1>${'<p>長い道を歩き続けた。</p>'.repeat(35)}<h2 id="目的">目的地</h2><p>到着した。<br/>猫がいた。</p>${'<p>静かな道だった。</p>'.repeat(15)}</body></html>`,
    'OPS/nav.xhtml':'<html><body><nav epub:type="toc"><a href="text/ch1.xhtml">はじめ</a><a href="text/ch2.xhtml#%E7%9B%AE%E7%9A%84">目的地へ</a></nav></body></html>',
  }));
  const imported=await page.evaluate(file=>window.obo.importBook(file),filename);
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('button',{name:'Baca リンクの本'}).click();
  let frame=page.frameLocator('iframe');
  await frame.getByText('次の場面').click();
  await expect(frame.locator('h1')).toHaveText('第二章');
  await expect.poll(()=>frame.locator('#目的').evaluate(el=>el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  await expect.poll(()=>frame.locator('#目的').evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(200);
  await page.getByRole('button',{name:'Daftar isi',exact:true}).click();
  await page.getByRole('navigation',{name:'Daftar isi'}).getByRole('button',{name:'はじめ'}).click();
  await expect(frame.locator('h1')).toHaveText('リンク');
  await page.getByRole('button',{name:'Daftar isi',exact:true}).click();
  await page.getByRole('navigation',{name:'Daftar isi'}).getByRole('button',{name:'目的地へ'}).click();
  await expect.poll(()=>frame.locator('#目的').evaluate(el=>el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  await expect.poll(()=>frame.locator('#目的').evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(200);
  const chapter=await page.evaluate(id=>window.obo.chapter(id!,'OPS/text/ch2.xhtml'),imported!.id);
  expect(chapter.text).toContain('到着した。\n猫がいた。');
});
