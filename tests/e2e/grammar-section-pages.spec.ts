import {displayLearnText} from '../../src/learn-script';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
import type {LearnCourse} from '../../src/learn-shared';
let app:ElectronApplication,page:Page,dataPath:string,course:LearnCourse;
test.beforeAll(async()=>{course=JSON.parse(await readFile('resources/learn/n5.json','utf8'));dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
async function openSaved(id:string){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate((window,[w,h])=>window.setContentSize(w,h),[width,height]);}
test('seven approved section structures reuse existing content without changing progress',async()=>{
 await size(1536,1024);await openSaved('G001');const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const furigana=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});await expect(furigana).toBeVisible();await expect(furigana).not.toBeChecked();
 await furigana.focus();await page.keyboard.press('Space');await expect(furigana).toBeChecked();await expect(page.locator('.lesson-meaning-example .lesson-ja rt')).toHaveText(['わたし','がくせい']);await expect(furigana).toBeEnabled();await furigana.focus();await page.keyboard.press('Space');await expect(furigana).not.toBeChecked();
 await expect(page.getByRole('button',{name:/Buka latihan|Lihat seluruh alur|Baca per bagian/})).toHaveCount(0);
 const functionHeading=page.locator('.lesson-meaning-function h3');await expect(functionHeading).toHaveText(`Fungsi ${course.objectives[0].pattern}`);await expect(functionHeading.locator('.learn-japanese')).toHaveCount(1);await expect(functionHeading).toHaveCSS('font-weight','700');expect(await functionHeading.evaluate(el=>getComputedStyle(el).fontFamily)).toBe(await page.locator('.lesson-meaning-interpretation h3').evaluate(el=>getComputedStyle(el).fontFamily));
 const header=await page.locator('.lesson-heading').boundingBox();expect(header!.height).toBeLessThan(180);
 await expect(page.locator('.lesson-heading .strand-header > div > p')).toHaveText('JLPT N5 · Pola Kalimat');
 const [titleBox,patternBox]=await Promise.all([page.locator('.lesson-heading .strand-header > div').boundingBox(),page.locator('.lesson-heading .strand-pattern').boundingBox()]);
 expect(patternBox!.x).toBeGreaterThan(titleBox!.x+titleBox!.width);
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.lesson-formula')).toBeVisible();await expect(page.locator('.lesson-formation-steps')).toBeVisible();
 await page.locator('[data-lesson-step="2"]').click();const examples=page.locator('.lesson-example');await expect(examples).toHaveCount(3);
 for(let i=0;i<3;i++){const example=examples.nth(i);await expect(example.locator('.lesson-context-label')).toContainText(course.objectives[0].teaching.examples[i].context);await expect(example.locator('.lesson-example-pair .lesson-translation')).toHaveText(course.objectives[0].teaching.examples[i].translation);expect(await example.locator('.lesson-example-pair').evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');}
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.lesson-usage-cases .lesson-usage-case')).toHaveCount(2);await expect(page.locator('.lesson-usage-nuance')).toContainText(course.objectives[0].teaching.usage.nuance);
 await page.locator('[data-lesson-step="4"]').click();expect(await page.locator('.lesson-contrast').evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('.lesson-mistakes')!)&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
 expect(await page.locator('.lesson-contrast .lesson-comparison>div').first().evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.lesson-summary-row')).toHaveCount(3);await expect(page.locator('.lesson-summary-reminder')).toContainText(course.objectives[0].teaching.examples[0].translation);await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Tandai sudah dipelajari',exact:true})).toHaveCount(0);await expect(page.getByText('Lihat contoh jawaban',{exact:true})).toHaveCount(0);await expect(page.locator('.lesson-writing details')).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});
test('lesson practice records study on explicit start, retries safely and completes only after three answers',async()=>{
 await page.locator('[data-lesson-step="5"]').click();
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get('obo:learn:markRead');(globalThis as any).__summaryMark=original;(globalThis as any).__summaryFail=true;handlers.set('obo:learn:markRead',(...args:any[])=>{if((globalThis as any).__summaryFail){(globalThis as any).__summaryFail=false;throw Error('Progres belum tersimpan');}return original(...args);});});
 try{await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.getByRole('alert')).toContainText('Progres belum tersimpan');await expect(page.locator('.learn-question')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001).toMatchObject({read:false,completed:false});const saved=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'));await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.locator('.learn-question')).toHaveCount(1);expect((await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'))).id).toBe(saved.id);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001).toMatchObject({read:true,completed:false});}
 finally{await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:learn:markRead',(globalThis as any).__summaryMark));}
 const first=course.objectives[0].questions[0],wrong=first.options.find(o=>o.id!==first.correctOptionId)!;
 await page.locator(`[data-option-id="${wrong.id}"]`).click();await expect(page.locator('.learn-feedback')).toContainText(first.optionFeedback![wrong.id]);await expect(page.locator('.learn-feedback')).toBeFocused();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();await expect(page.locator('.learn-question h2')).toBeFocused();await expect(page.locator('.learn-question')).toContainText('SOAL 2 / 3');
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.locator('.learn-question')).toContainText('SOAL 2 / 3');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
 await page.getByRole('button',{name:'Soal sebelumnya',exact:true}).click();await expect.poll(()=>page.locator('.learn-feedback').evaluate(el=>{const copy=el.cloneNode(true) as HTMLElement;copy.querySelectorAll('rt').forEach(rt=>rt.remove());return (copy.textContent??'').replace(/\s/gu,'');})).toContain(displayLearnText(first.optionFeedback![wrong.id],'furigana').replace(/\s/gu,''));for(const option of await page.locator('.learn-options button').all())await expect(option).toBeDisabled();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 for(let i=1;i<3;i++){await page.locator(`[data-option-id="${course.objectives[0].questions[i].correctOptionId}"]`).click();if(i<2)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();}
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await expect(page.locator('[data-lesson-step="6"]')).toHaveAttribute('aria-current','step');
 const unmarked=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));expect(unmarked.objectives.G001.read).toBe(true);expect(unmarked.objectives.G001.completed).toBe(true);
 await page.getByLabel('Kalimatmu',{exact:true}).fill('私は学生です。');await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');
 await expect(page.getByRole('button',{name:'Tandai sudah dipelajari',exact:true})).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001.completed).toBe(true);
});
test('all seven actual pages reflow in desktop light and minimum dark windows with long-content fallback',async()=>{
 await openSaved('G001');await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001',true));
 const reports=[];
 for(const [width,height,theme]of [[1536,1024,'light'],[760,620,'dark']] as const){
  await size(width,height);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let step=0;step<7;step++){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   if(step===5&&await page.getByRole('button',{name:'Mulai latihan',exact:true}).isVisible()){await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.locator('.learn-question')).toHaveCount(1);await page.locator(`[data-option-id="${course.objectives[0].questions[0].correctOptionId}"]`).click();await expect(page.locator('.learn-feedback')).toBeVisible();await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();await page.locator(`[data-option-id="${course.objectives[0].questions[1].correctOptionId}"]`).click();await expect(page.locator('.learn-feedback')).toBeVisible();}
   const region=page.getByRole('region',{name:'Learn Grammar',exact:true});await region.evaluate(el=>el.scrollTop=0);
   await page.evaluate(async()=>document.fonts.ready);await page.mouse.move(0,0);await page.screenshot({path:`.impeccable/review/grammar-pages-G001-${step}-${width}-${theme}.png`,animations:'disabled'});
   if(width===760){await page.locator(`[data-lesson-panel="${step}"]>h2`).evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/grammar-pages-G001-${step}-${width}-${theme}-body.png`,animations:'disabled'});}
   const metrics=await region.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,visiblePanels:el.querySelectorAll('.lesson-section:not([hidden])').length,overflows:[...el.querySelectorAll('.lesson-section:not([hidden]) p,.lesson-section:not([hidden]) td')].filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>n.className)}));expect(metrics.scroll).toBeLessThanOrEqual(metrics.width);expect(metrics.visiblePanels).toBe(1);expect(metrics.overflows).toEqual([]);reports.push({step,viewport:width,theme,...metrics});
   const footer=step===5?page.locator('.learn-practice-footer'):page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});expect(await footer.evaluate(el=>el.getBoundingClientRect().bottom-el.closest('.learn-page')!.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0.5);
  }
 }
 await openSaved('G088');
 for(const step of [1,2,4]){await page.locator(`[data-lesson-step="${step}"]`).click();const region=page.getByRole('region',{name:'Learn Grammar',exact:true});expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.locator(`[data-lesson-panel="${step}"]>h2`).evaluate(el=>el.scrollIntoView({block:'start'}));await page.evaluate(async()=>document.fonts.ready);await page.screenshot({path:`.impeccable/review/grammar-pages-G088-${step}-760-dark.png`,animations:'disabled'});}
 await writeFile('.impeccable/review/grammar-pages-layout.json',JSON.stringify(reports,null,2));
});

test('completed historical practice records study only on explicit resume and keeps its original snapshot',async()=>{
 const old=await page.evaluate(async()=>{const p=await window.obo.learn.startPractice('jlpt-n5','G003');for(const q of p.questions)await window.obo.learn.answer({sessionId:p.id,questionId:q.id,optionId:q.options[0].id,submissionId:crypto.randomUUID()});return p;});
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));expect(before.objectives.G003).toMatchObject({read:false,completed:false});await openSaved('G003');await page.locator('[data-lesson-step="6"]').click();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G003).toMatchObject({read:false,completed:false});await expect(page.getByText('Lihat contoh jawaban',{exact:true})).toHaveCount(0);await expect(page.getByRole('button',{name:'Tandai sudah dipelajari',exact:true})).toHaveCount(0);
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.locator('.learn-practice-header')).toContainText('3 / 3 dijawab');const resumed=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G003'));expect(resumed.id).toBe(old.id);expect(resumed.questions).toEqual(old.questions);const after=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));expect(after.objectives.G003).toMatchObject({read:true,completed:true});for(const id of Object.keys(before.objectives).filter(id=>id!=='G003'))expect(after.objectives[id]).toEqual(before.objectives[id]);
 await page.locator('[data-lesson-step="6"]').click();
 for(const [width,height,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(width,height);
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
  const status=page.locator('.lesson-status');
  // Nearest-edge scrolling rounds to CSS pixels and can leave 0.078125px
  // outside the clip. Center the target while retaining full visibility checks.
  await status.evaluate(el=>el.scrollIntoView({block:'center',behavior:'auto'}));
  await expect(status).toBeInViewport({ratio:1});
  await page.screenshot({path:`.impeccable/review/grammar-summary-clean-${width}-${theme}.png`,animations:'disabled'});
 }
});
