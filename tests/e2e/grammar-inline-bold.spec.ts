import {test,expect,_electron as electron,type ElectronApplication} from '@playwright/test';
import {mkdtemp,rm,mkdir} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('authored bold explanations preserve Furigana, section navigation and read-only progress',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-bold-'));
 let app:ElectronApplication|undefined;
 try{
  app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'0'}});
  const page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
  // Change only this temporary session's returned lesson, never authored sources
  // or the published resource used by the rest of the desktop suite.
  await app.evaluate(({ipcMain})=>{
   const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:learn:lesson');
   handlers.set('obo:learn:lesson',async(...args:any[])=>{
    const lesson=structuredClone(await original(...args));
    if(lesson.id==='G001'){
     lesson.teaching.meaning='Gunakan **penutup sopan** dan pertahankan **学生[がくせい] sebagai topik**. Tanda **belum ditutup tetap terlihat.';
     lesson.teaching.formation.note='Perhatikan **bentuk akhirnya**. **dua\nbaris** dan **benar**.';
     lesson.teaching.examples[0].note='Contoh ini memakai **bentuk sopan**.';
     lesson.teaching.production.prompt='Tuliskan **dua kalimat**.';
    }
    return lesson;
   });
  });
  await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G001'));
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();
  await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  const explanation=page.locator('.lesson-meaning-function');
  await expect(explanation.locator('strong.learn-inline-strong')).toHaveText(['penutup sopan','学生 sebagai topik']);
  await expect(explanation).toContainText('Tanda **belum ditutup tetap terlihat.');
  const furigana=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});
  await furigana.check();
  await expect.poll(async()=>(await explanation.locator('strong.learn-inline-strong').nth(1).textContent())?.replace(/\s/gu,'')).toBe('学生がくせいsebagaitopik');
  await expect(explanation.locator('strong .learn-japanese ruby rt')).toHaveText('がくせい');
  await furigana.uncheck();
  await expect(explanation.locator('strong .learn-japanese')).toHaveText('学生');
  await mkdir('.impeccable/review',{recursive:true});
  for(const [width,height,theme]of [[1141,900,'light'],[760,620,'dark']]as const){
   const win=await app.browserWindow(page);
   await win.evaluate(win=>win.unmaximize());
   await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[width,height]);
   await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([width,height]);
   if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   await explanation.scrollIntoViewIfNeeded();
   await expect(explanation.locator('strong.learn-inline-strong').first()).toHaveCSS('font-weight','700');
   await expect(explanation.locator('strong .learn-japanese')).toHaveCSS('font-weight','700');
   const fonts=await explanation.evaluate(el=>({prose:getComputedStyle(el.querySelector('strong')!).fontFamily,japanese:getComputedStyle(el.querySelector('strong .learn-japanese')!).fontFamily}));
   expect(fonts.prose).toContain('Plus Jakarta Sans');expect(fonts.japanese).toContain('Noto Serif JP');
   expect(await explanation.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
   await page.screenshot({path:`.impeccable/review/grammar-inline-bold-${width}-${theme}.png`,animations:'disabled'});
  }
  await page.locator('[data-lesson-step="1"]').click();
  await expect(page.locator('.lesson-formation-note strong.learn-inline-strong')).toHaveText(['bentuk akhirnya','benar']);
  await expect(page.locator('.lesson-formation-note')).toContainText(/\*\*dua\s+baris\*\*/u);
  await page.locator('[data-lesson-step="2"]').click();
  await expect(page.locator('.lesson-example').first().locator('.lesson-explanation strong.learn-inline-strong')).toHaveText('bentuk sopan');
  await page.locator('[data-lesson-step="6"]').click();
  await expect(page.locator('.lesson-writing strong.learn-inline-strong')).toHaveText('dua kalimat');
  await page.getByRole('switch',{name:/Romaji → Hiragana/}).click();
  await page.getByLabel('Kalimatmu',{exact:true}).fill('**teks saya**');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
  await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('**teks saya**');
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }finally{
  await app?.close();
  const resolved=path.resolve(dataPath),prefix=path.join(os.tmpdir(),'obo-grammar-bold-');
  if(!resolved.startsWith(prefix))throw Error('Unexpected temporary profile');
  await rm(resolved,{recursive:true,force:true});
 }
});
