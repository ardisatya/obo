import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { epub } from '../fixture';
import { unzipSync, zipSync } from 'fflate';

let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-reader-hit-'));const filename=path.join(dataPath,'hit.epub');
 const archive=unzipSync(epub('<h1>クリック精度</h1><p>小説 君の名は。</p><p>新海 誠</p><p>文庫</p><img src="../images/pic.png" alt="飾り" width="70" height="70"/><p>猫犬</p><p><span>猫</span><strong>犬</strong><em>鳥</em></p><p><ruby>猫<rt>ねこ</rt></ruby>犬</p><p>𠮷が猫</p><p>'+('猫と犬が歩いた。'.repeat(35))+'文庫</p>'));
 archive['OPS/images/pic.png']=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jv2kAAAAASUVORK5CYII=','base64');await writeFile(filename,zipSync(archive));
 app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
 page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
 await page.evaluate(file=>window.obo.importBook(file),filename);await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.getByRole('button',{name:'Baca 森の帰り道',exact:true}).click();
 await page.frameLocator('iframe').locator('body').evaluate(()=>document.fonts.ready);
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:lookup');(globalThis as any).__hitCalls=[];handlers.set('obo:lookup',(event:any,...args:any[])=>{(globalThis as any).__hitCalls.push(args);return original(event,...args);});});
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
const popup=()=>page.getByRole('dialog',{name:'Kamus kosakata'});
async function point(selector:string,start=0,length=1,fraction=.25){
 const target=page.frameLocator('iframe').locator(selector);await target.scrollIntoViewIfNeeded();
 await target.evaluate((el,{start,length})=>{const range=document.createRange();range.setStart(el.firstChild!,start);range.setEnd(el.firstChild!,start+length);const rect=range.getBoundingClientRect();if(rect.top<15||rect.bottom>innerHeight-15)window.scrollBy(0,rect.top-innerHeight*.3);},{start,length});
 await settle();
 const local=await target.evaluate((el,{start,length,fraction})=>{const node=el.firstChild!;const range=document.createRange();range.setStart(node,start);range.setEnd(node,start+length);const box=range.getBoundingClientRect();return {x:box.x+box.width*fraction,y:box.y+box.height*.5};},{start,length,fraction});
 const origin=(await page.locator('iframe').boundingBox())!;return {x:origin.x+local.x,y:origin.y+local.y};
}
async function clickGlyph(selector:string,start=0,length=1,fraction=.25){await page.keyboard.press('Escape');const click=await point(selector,start,length,fraction);await page.mouse.click(click.x,click.y);await expect(popup()).toBeVisible();}
async function settle(){await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(null)))));}
async function calls(){return app.evaluate(()=>(globalThis as any).__hitCalls.length as number);}

test('white space closes the dictionary and never looks up nearest text',async()=>{
 await clickGlyph('p:nth-of-type(3)');
 const origin=(await page.locator('iframe').boundingBox())!;
 const points=await page.frameLocator('iframe').locator('p').nth(2).evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const text=r.getBoundingClientRect(),body=document.body.getBoundingClientRect();return [{x:innerWidth-30,y:text.y+text.height*.5},{x:body.left+5,y:text.y+text.height*.5},{x:text.right+35,y:text.bottom+12}];});
 const before=await calls();
 for(const local of points){await page.mouse.click(origin.x+local.x,origin.y+local.y);await settle();await expect(popup()).toHaveCount(0,{timeout:1500});expect(await calls()).toBe(before);}
 await page.screenshot({path:'.impeccable/review/reader-hit-white-space.png',animations:'disabled'});
});

test('both halves of a glyph and inline text boundaries resolve the character actually clicked',async()=>{
 for(const fraction of [.2,.8]){await clickGlyph('p:nth-of-type(4)',0,1,fraction);await expect(popup().locator('blockquote mark')).toHaveText('猫');}
 for(const [selector,expected] of [['p:nth-of-type(5) span','猫'],['p:nth-of-type(5) strong','犬'],['p:nth-of-type(5) em','鳥']]){
  await clickGlyph(selector,0,1,.8);await expect(popup().locator('blockquote mark')).toHaveText(expected);
 }
});

test('ruby, supplementary kanji and combining kana keep canonical source offsets',async()=>{
 await clickGlyph('ruby',0,1,.8);await expect(popup().locator('blockquote mark')).toHaveText('猫');
 await clickGlyph('rt',0,1,.8);await expect(popup().locator('blockquote mark')).toHaveText('猫');
 await clickGlyph('p:nth-of-type(7)',0,2,.7);await expect(popup().locator('blockquote mark')).toHaveText('𠮷');
 await clickGlyph('p:nth-of-type(7)',2,2,.7);await expect(popup().locator('blockquote mark')).toHaveText('が');
});

test('images and paragraph spacing do not trigger dictionary requests',async()=>{
 await page.keyboard.press('Escape');const image=page.frameLocator('iframe').locator('img');await image.scrollIntoViewIfNeeded();const before=await calls();await image.click();await settle();await expect(popup()).toHaveCount(0,{timeout:1500});expect(await calls()).toBe(before);
 const location=await point('p:nth-of-type(3)');const origin=(await page.locator('iframe').boundingBox())!;
 await page.mouse.click(origin.x+12,location.y);await settle();await expect(popup()).toHaveCount(0,{timeout:1500});expect(await calls()).toBe(before);
 for(const start of [2,7]){const blank=await point('p:nth-of-type(1)',start);await page.mouse.click(blank.x,blank.y);await settle();await expect(popup()).toHaveCount(0);expect(await calls()).toBe(before);}
 const right=await point('p:nth-of-type(4)');await page.mouse.click(right.x,right.y,{button:'right'});await settle();await expect(popup()).toHaveCount(0);expect(await calls()).toBe(before);
});

test('wrapped text remains accurate after compact resize, dark theme and typography reflow',async()=>{
 const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
 await page.getByRole('button',{name:'Tema gelap'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await settle();await page.getByRole('button',{name:'Atur tipografi'}).click();const slider=page.getByRole('slider',{name:/Ukuran teks/});await slider.press('End');
 // Reflow can dismiss the popover; assert the persisted setting and actual reader, not a transient slider.
 await expect.poll(()=>page.evaluate(()=>window.obo.settings().then(settings=>settings.fontSize))).toBe(36);
 await expect(page.frameLocator('iframe').locator('body')).toHaveCSS('font-size','36px');await page.keyboard.press('Escape');
 for(const fraction of [.2,.8]){await clickGlyph('p:nth-of-type(8)',32,1,fraction);await expect(popup().locator('blockquote mark')).toHaveText('猫');}
 await expect(popup().getByRole('button',{name:'Simpan 猫 ke deck',exact:true})).toBeInViewport({ratio:1});
 await page.screenshot({path:'.impeccable/review/reader-hit-compact-dark.png',animations:'disabled'});
 const before=await calls(),origin=(await page.locator('iframe').boundingBox())!;await page.mouse.click(origin.x+10,origin.y+origin.height*.5);await settle();await expect(popup()).toHaveCount(0);expect(await calls()).toBe(before);
 await page.getByRole('button',{name:'Tema terang'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await native.evaluate(win=>win.setContentSize(1460,940));
});

test('text selection keeps the compact AI action and a subsequent real blank click dismisses it',async()=>{
 const before=await calls();
 await page.frameLocator('iframe').locator('p').first().evaluate(el=>{const range=document.createRange();range.setStart(el.firstChild!,0);range.setEnd(el.firstChild!,6);const selection=window.getSelection()!;selection.removeAllRanges();selection.addRange(range);el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,clientX:100,clientY:100}));});
 await expect(page.locator('.selection-action')).toBeVisible();await expect(popup()).toHaveCount(0);expect(await calls()).toBe(before);
 const origin=(await page.locator('iframe').boundingBox())!;await page.mouse.click(origin.x+10,origin.y+25);await settle();await expect(page.locator('.floating-action')).toHaveCount(0);expect(await calls()).toBe(before);
});

test('a late dictionary response cannot restore a dismissed tooltip',async()=>{
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers;(globalThis as any).__hitOriginal=handlers.get('obo:lookup');handlers.set('obo:lookup',()=>new Promise(resolve=>{(globalThis as any).__hitRelease=()=>resolve([{term:'猫',reading:'ねこ',gloss:['cat'],dictionary:'Fixture',pos:'noun',matched:'猫'}]);}));});
 await clickGlyph('p:nth-of-type(4)');await expect(popup().getByText('Menyiapkan kamus…',{exact:true})).toBeVisible();
 const origin=(await page.locator('iframe').boundingBox())!;await page.mouse.click(origin.x+10,origin.y+25);await expect(popup()).toHaveCount(0);
 await app.evaluate(({ipcMain})=>{(globalThis as any).__hitRelease();(ipcMain as any)._invokeHandlers.set('obo:lookup',(globalThis as any).__hitOriginal);});await settle();await expect(popup()).toHaveCount(0);
});
