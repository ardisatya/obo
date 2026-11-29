import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id='G115'){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-sentence-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-sentence-pages-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('the counter and event-order lessons use the seven sentence tutor panels',async()=>{
 await size(760,620);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 const panels=['.tutor-meaning-strip','.sentence-frame-grid[data-worked]','.tutor-examples','.tutor-decisions','.tutor-comparison-table','.tutor-question-prompt h2','.tutor-writing-aids'];
 for(const [id,heading] of [['G057','Pesan tiga pena.'],['G072','Pesan hotel sebelum perjalanan.']]){
  await open(id);
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-sentence-tutor','true');
  for(const [step,selector] of panels.entries()){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   if(step===5){
    await panel.getByRole('button',{name:'Mulai latihan',exact:true}).click();
    await expect(panel.locator(selector)).toHaveText(heading);
    await expect(panel.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');
   }
   await expect(panel.locator(selector)).toBeVisible();
   await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  }
 }
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await page.locator('[data-lesson-step="0"]').click();
 await expect(page.locator('.lesson-meaning-example .lesson-translation')).toHaveText('I review before the exam.');
 await expect(page.getByRole('switch',{name:'Show furigana',exact:true})).toBeChecked();
});

test('all seven sentence-pattern pages follow the reference and browsing never records study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const lesson=await page.evaluate(()=>window.obo.learn.previewLesson('jlpt-n5','G115'));
 const teaching=lesson.teaching;
 if(teaching.version!==2||!teaching.sentencePages?.tutor)throw Error('Missing current sentence tutor');
 const source=teaching.sentencePages,tutor=source.tutor!;
 await expect(page.getByRole('heading',{level:1})).toHaveText(lesson.title);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-purpose')).toHaveCount(0);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-columns')).toHaveCount(0);
 const headings=[teaching.concept.heading,source.formation.heading,source.examples.heading,source.usage.heading,source.comparison.heading,source.practice.heading,source.summary.heading];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.grammar-concept-form')).toHaveText(['今日は','昨日より','暑いです。']);await expect(page.locator('.tutor-meaning-strip>div')).toHaveCount(3);await expect(page.locator('.lesson-meaning-example')).toContainText('今日は昨日より暑いです。');
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.sentence-tutor-type-table tbody tr')).toHaveCount(source.formation.rows.length);await expect(page.locator('.sentence-tutor-question-table')).toContainText('昨日より');await expect(page.locator('.sentence-tutor-formula li')).toHaveCount(tutor.formation.parts.length);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-dialogue .tutor-turn')).toHaveCount(source.examples.dialogue.turns.length);await expect(page.locator('.tutor-example-context').first()).toContainText('16 °C');
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(source.usage.steps.length);await expect(page.locator('[data-lesson-panel="3"] .tutor-note')).toBeVisible();await expect(page.locator('.tutor-usage-pair article')).toHaveCount(tutor.usage.examples.length);
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(source.comparison.rows.length);await expect(page.locator('.tutor-corrections article')).toHaveCount(source.comparison.mistakes.length);await expect(page.locator('[data-correction-kind="alternative"] del')).toHaveCount(0);await expect(page.locator('[data-correction-kind="context"] del')).toHaveCount(1);
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(source.summary.points.length);await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(tutor.summary.given.length);await expect(page.locator('.tutor-rubric li')).toHaveCount(tutor.summary.rubric.length);await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('sentence-pattern reference panels keep focus, Furigana and readable desktop and compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   const tab=page.locator(`[data-lesson-step="${n}"]`);await tab.focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,th,td')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));
   expect(await page.evaluate(()=>window.scrollY)).toBe(0);
   await expect(page.locator('.workspace-toolbar')).toBeInViewport({ratio:0.99});
   await page.screenshot({path:`.impeccable/review/sentence-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/sentence-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('sentence-pattern completion needs all four saved answers and keeps ungraded writing through Settings',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('Tentukan topik, patokan, dan aspek');await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Bandingkan dua harga');await expect(page.locator('.learn-options .correct')).toHaveCount(0);await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);
  await page.locator('[data-lesson-panel="5"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/sentence-tutor-practice-${w}-${theme}.png`,animations:'disabled'});
  await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});
 }
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G115'));expect(snapshot.questions.map(q=>q.id)).toEqual(['G115-Q4','G115-Q5','G115-Q6','G115-Q7','G115-Q8']);expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('はるよりあついです');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G115.completed).toBe(n===4);if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await page.getByLabel('Kalimatmu',{exact:true}).fill('電車はバスより速いです。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('電車はバスより速いです。');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G115).toEqual(before.objectives.G115);
});
