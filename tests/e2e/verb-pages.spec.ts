import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id='G103'){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-verb-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-verb-pages-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all seven verb pages follow the reference and browsing never records study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const lesson=await page.evaluate(()=>window.obo.learn.previewLesson('jlpt-n5','G103'));
 const teaching=lesson.teaching;
 if(teaching.version!==2||!teaching.verbPages?.tutor)throw Error('Missing current verb tutor');
 const source=teaching.verbPages,tutor=source.tutor!;
 await expect(page.getByRole('heading',{level:1})).toHaveText(lesson.title);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-purpose')).toHaveCount(0);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-columns')).toHaveCount(0);
 const headings=[teaching.concept.heading,source.formation.heading,source.examples.heading,source.usage.heading,source.comparison.heading,source.practice.heading,source.summary.heading];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.grammar-concept-form')).toHaveText(['いつか','日本で','働きたいです']);await expect(page.locator('.tutor-meaning-strip>div')).toHaveCount(3);await expect(page.locator('.lesson-meaning-example')).toContainText('いつか日本で働きたいです。');
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.tutor-stem-table tbody tr')).toHaveCount(tutor.formation.rows.length);await expect(page.locator('.verb-variant-table tbody tr')).toHaveCount(source.formation.variants.length);await expect(page.locator('.tutor-worked>li')).toHaveCount(tutor.formation.worked.length);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-dialogue .tutor-turn')).toHaveCount(2);
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(source.usage.steps.length);await expect(page.locator('[data-lesson-panel="3"] .tutor-note')).toBeVisible();
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(source.comparison.rows.length);await expect(page.locator('.reference-comparison-note')).toContainText('perjalanan');await expect(page.locator('.tutor-corrections article')).toHaveCount(source.comparison.mistakes.length);
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(source.summary.points.length);await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(tutor.summary.given.length);await expect(page.locator('.tutor-rubric li')).toHaveCount(tutor.summary.rubric.length);await expect(page.locator('.tutor-completion')).toContainText('5 soal');await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();await page.getByLabel('Kalimatmu',{exact:true}).fill('本を読みたいです。');await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('verb reference panels keep focus, Furigana and readable desktop and compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   const tab=page.locator(`[data-lesson-step="${n}"]`);await tab.focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,th,td')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));
   await page.screenshot({path:`.impeccable/review/verb-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/verb-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('verb completion needs all four saved answers and keeps ungraded writing through Settings',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('periksa tindakan, partikel, dan bentuk verbanya.');await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Obrolan setelah kelas');await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.locator('.learn-options button.correct')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  const panel=page.locator('[data-lesson-panel="5"]');await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));
  expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);expect(await panel.evaluate(el=>[...el.querySelectorAll('p,button')].some(node=>node.scrollWidth>node.clientWidth+2))).toBe(false);
  await page.screenshot({path:`.impeccable/review/verb-tutor-practice-${w}-${theme}.png`,animations:'disabled'});await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});
 }
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G103'));expect(snapshot.questions.map(q=>q.id)).toEqual(['G103-Q4','G103-Q5','G103-Q6','G103-Q7','G103-Q8']);expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('のみたいです');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G103.completed).toBe(n===4);if(n===0){await page.locator('[data-lesson-step="4"]').click();await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.learn-feedback')).toBeVisible();await expect(page.locator('.learn-options button').first()).toBeDisabled();}if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await page.getByLabel('Kalimatmu',{exact:true}).fill('来年、京都へ行きたいです。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('来年、京都へ行きたいです。');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G103).toEqual(before.objectives.G103);
});

test('G019 retains its ten authored formation rows with Furigana and compact scrolling',async()=>{
 await open('G019');const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const lesson=await page.evaluate(()=>window.obo.learn.previewLesson('jlpt-n5','G019'));
 const expected=lesson.teaching.version===2?lesson.teaching.verbPages!.tutor!.formation.rows.length:0;expect(expected).toBeGreaterThan(8);
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.tutor-stem-table tbody tr')).toHaveCount(expected);
 await expect(page.locator('.tutor-intro>p')).not.toHaveCount(1);
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  await page.locator('.tutor-stem-table').scrollIntoViewIfNeeded();expect(await page.locator('.guided-lesson').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.screenshot({path:`.impeccable/review/flexible-G019-${w}-${theme}.png`,animations:'disabled'});
  await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();await expect(page.locator('[data-lesson-panel="1"]').locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('short and long authored sequences reflow without phantom items or clipped arrows',async()=>{
 await app.evaluate(({ipcMain})=>{
  const handlers=(ipcMain as any)._invokeHandlers;
  for(const name of ['obo:learn:lesson','obo:learn:previewLesson']){
   const original=handlers.get(name);handlers.set(name,async(event:any,course:string,id:string)=>{
    const result=await original(event,course,id);if(id!=='G103')return result;
    const lesson=structuredClone(result),n=(globalThis as any).__flexCount??2,v=lesson.teaching.verbPages;
    lesson.teaching.meaningPage.parts=Array.from({length:n},(_,i)=>({form:'行[い]き',label:`Unsur ${i+1}`}));
    v.tutor.formation.worked=Array.from({length:n},(_,i)=>({form:'行[い]き',label:`Langkah ${i+1}`}));
    v.formation.variants=v.formation.variants.slice(0,1);v.usage.steps=v.usage.steps.slice(0,2);v.tutor.usage.titles=v.tutor.usage.titles.slice(0,2);
    v.tutor.usage.examples=v.tutor.usage.examples.slice(0,1);v.summary.points=v.summary.points.slice(0,2);return lesson;
   });
  }
 });
 for(const n of [1,2,5]){
  await app.evaluate((_electron,n)=>(globalThis as any).__flexCount=n,n);await open();
  await expect(page.locator('.tutor-meaning-strip>div')).toHaveCount(n);
  for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
   await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.tutor-worked>li')).toHaveCount(n);await expect(page.locator('.verb-variant-table tbody tr')).toHaveCount(1);
   await expect(page.locator('.tutor-worked')).not.toHaveAttribute('data-flow','stacked');
   const panel=page.locator('[data-lesson-panel="1"]');expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   const within=await page.locator('.tutor-worked').evaluate(el=>{const box=el.getBoundingClientRect();return [...el.querySelectorAll('svg')].every(svg=>{const r=svg.getBoundingClientRect();return r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1;});});expect(within).toBe(true);
   await page.locator('.tutor-worked').scrollIntoViewIfNeeded();await page.screenshot({path:`.impeccable/review/flexible-${n}-${w}-${theme}.png`,animations:'disabled'});
  }
  await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(2);await expect(page.locator('.tutor-usage-pair article')).toHaveCount(1);
  await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(2);await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 }
});
