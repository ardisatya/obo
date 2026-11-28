import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-meaning-spotlight-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate((window,[w,h])=>window.setContentSize(w,h),[width,height]);}
async function openSaved(id:string){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
test('G001 uses the selected spotlight and balanced explanations without changing progress',async()=>{
 await openSaved('G001');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const index=page.getByRole('navigation',{name:'Isi materi',exact:true});await expect(index.getByRole('button')).toHaveText(['Makna','Pola','Contoh','Penggunaan','Perbandingan','Latihan','Ringkasan']);
 const meaning=page.locator('[data-lesson-panel="0"]');
 await expect(meaning.getByRole('heading',{name:'Menyampaikan identitas dengan sopan',exact:true})).toBeVisible();
 await expect(meaning.locator('.lesson-meaning-purpose')).toContainText('Tujuan belajar');
 await expect(meaning.locator('.lesson-meaning-example')).toContainText('Saya seorang pelajar.');
 await expect(meaning.locator('.lesson-meaning-example .lesson-ja')).toContainText('です。');
 await expect(meaning.locator('.lesson-meaning-columns>div')).toHaveCount(2);
 await expect(meaning.locator('.lesson-meaning-interpretation p')).toHaveCount(2);await expect(meaning.locator('.lesson-meaning-function p')).toHaveCount(2);
 await expect(meaning.locator('details,table,.lesson-transformation')).toHaveCount(0);
 await expect(meaning.locator('ruby,rt')).toHaveCount(0);await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();await expect(meaning.locator('.lesson-meaning-example .lesson-ja rt')).toHaveText(['わたし','がくせい']);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();await expect(meaning.locator('.lesson-meaning-example .lesson-ja')).toHaveText('私は学生です。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).not.toBeChecked();
 await page.getByRole('button',{name:'Lanjut ke Pola',exact:true}).click();await expect(page.locator('[data-lesson-panel="1"]')).toBeVisible();await index.getByRole('button',{name:'Makna',exact:true}).click();
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});
test('actual G001 and existing long Makna remain readable in both themes and window sizes',async()=>{
 for(const id of ['G001','G088']){
  if(id!=='G001')await openSaved(id);
  for(const [width,height]of [[1536,1024],[760,620]])for(const theme of ['light','dark']){
   await size(width,height);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   await page.locator('[data-lesson-step="0"]').click();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
   const region=page.getByRole('region',{name:'Learn Grammar',exact:true});await region.evaluate(el=>el.scrollTop=0);
   await page.screenshot({path:`.impeccable/review/meaning-spotlight-${id}-${width}-${theme}-top.png`,animations:'disabled'});
   await page.locator('.lesson-meaning-columns').scrollIntoViewIfNeeded();await page.screenshot({path:`.impeccable/review/meaning-spotlight-${id}-${width}-${theme}-meaning.png`,animations:'disabled'});
   const metrics=await region.evaluate(el=>{const columns=el.querySelector('.lesson-meaning-columns')!,quote=el.querySelector('.lesson-meaning-example .learn-japanese')!,paragraphs=[...columns.querySelectorAll('p')];return {width:el.clientWidth,scroll:el.scrollWidth,columns:getComputedStyle(columns).gridTemplateColumns,font:getComputedStyle(quote).fontFamily,paragraphs:paragraphs.length,textFits:paragraphs.every(p=>p.scrollWidth<=p.clientWidth+1),rawAnnotations:columns.textContent?.includes('[')};});
   expect(metrics.scroll).toBeLessThanOrEqual(metrics.width);expect(metrics.textFits).toBe(true);expect(metrics.font).toContain('Noto Serif JP');expect(metrics.rawAnnotations).toBe(false);
   await writeFile(`.impeccable/review/meaning-spotlight-${id}-${width}-${theme}-layout.json`,JSON.stringify(metrics,null,2));
   await page.getByRole('button',{name:'Lanjut ke Pola',exact:true}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Lanjut ke Pola',exact:true})).toBeInViewport({ratio:0.99});expect(await page.getByRole('button',{name:'Lanjut ke Pola',exact:true}).evaluate(el=>el.getBoundingClientRect().bottom-el.closest('.learn-page')!.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0.5);
  }
 }
});
