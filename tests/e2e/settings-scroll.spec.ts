import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { version } from '../../package.json';

let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-settings-scroll-'));
 app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
 page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
 const native=await app.browserWindow(page);await native.evaluate(win=>win.setContentSize(760,620));
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:/JMdict/})).toBeVisible();
});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
const settings=()=>page.getByRole('region',{name:'Pengaturan',exact:true});

test('the whole settings card scrolls from the heading without cutting a second viewport through its groups',async()=>{
 const title=settings().getByRole('heading',{name:'Pengaturan',exact:true}),before=(await title.boundingBox())!.y;
 await title.hover();await page.mouse.wheel(0,320);
 await expect.poll(()=>settings().evaluate(el=>el.scrollTop)).toBeGreaterThan(0);
 expect((await title.boundingBox())!.y).toBeLessThan(before);
 await expect(page.getByRole('navigation',{name:'Navigasi aplikasi'})).toBeInViewport({ratio:1});
 await settings().evaluate(el=>el.scrollTop=0);
 const appearance=settings().locator('.calm-group').first();
 await expect(appearance.getByRole('heading',{name:'Tampilan',exact:true})).toBeInViewport({ratio:1});
 await appearance.getByRole('button',{name:'Gelap',exact:true}).scrollIntoViewIfNeeded();await expect(appearance.getByRole('button',{name:'Gelap',exact:true})).toBeInViewport({ratio:1});
 await appearance.getByRole('slider',{name:'Lebar bacaan',exact:true}).scrollIntoViewIfNeeded();await expect(appearance.getByRole('slider',{name:'Lebar bacaan',exact:true})).toBeInViewport({ratio:1});
});

test('expanded storage attribution and the footer can be reached fully in both themes and desktop sizes',async()=>{
 const native=await app.browserWindow(page);
 for(const [width,height] of [[1448,940],[760,620]]){
  await native.evaluate((win,[width,height])=>win.setContentSize(width,height),[width,height]);
  for(const theme of ['light','dark']){
   const themeButton=settings().getByRole('button',{name:theme==='dark'?'Gelap':'Terang',exact:true});await themeButton.scrollIntoViewIfNeeded();await themeButton.click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   await settings().evaluate(el=>el.scrollTop=0);
   await expect(settings().getByRole('heading',{name:'Tampilan',exact:true})).toBeInViewport({ratio:1});
   await page.screenshot({path:`.impeccable/review/settings-scroll-${width}-${theme}-top.png`,animations:'disabled'});
   const summary=settings().locator('.calm-attribution summary');await summary.scrollIntoViewIfNeeded();
   if(!await settings().locator('.calm-attribution details').getAttribute('open').then(value=>value!==null))await summary.click();
   const license=settings().locator('.calm-attribution details p');await license.scrollIntoViewIfNeeded();await expect(license).toBeInViewport({ratio:1});
   await settings().evaluate(el=>el.scrollTop=el.scrollHeight);
   await expect(license).toBeInViewport({ratio:1});await expect(settings().locator('.calm-footer')).toBeInViewport({ratio:1});
   const footer=(await settings().locator('.calm-footer').boundingBox())!,last=(await license.boundingBox())!;expect(footer.y).toBeGreaterThanOrEqual(last.y+last.height);
   await expect(settings().locator('.calm-footer')).toContainText(`Obo ${version}`);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   await page.screenshot({path:`.impeccable/review/settings-scroll-${width}-${theme}-bottom.png`,animations:'disabled'});
  }
 }
 await page.keyboard.press('Escape');await expect(settings()).toHaveCount(0);await expect(page.getByRole('button',{name:'Pengaturan',exact:true})).toBeFocused();
});
