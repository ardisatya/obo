import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id='G033'){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-particle-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-particle-pages-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all seven particles pages apply the balanced tutor mockups without recording study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const lesson=await page.evaluate(()=>window.obo.learn.previewLesson('jlpt-n5','G033'));
 const teaching=lesson.teaching;
 if(teaching.version!==2||!teaching.particlePages?.tutor)throw Error('Missing current particle tutor');
 const {particlePages:source}=teaching;
 await expect(page.getByRole('heading',{level:1})).toHaveText(lesson.title);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-purpose')).toHaveCount(0,{timeout:1500});
 const headings=[teaching.concept.heading,source.formation.heading,source.examples.heading,source.usage.heading,source.comparison.heading,source.practice.heading,source.summary.heading];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.particle-tutor-concept .lesson-ja')).toHaveText(['母','が','来ます。']);await expect(page.locator('.particle-meaning-case')).toHaveCount(0);await expect(page.locator('.particle-tutor-contrast')).toContainText('Ketika ibu sudah menjadi topik');
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.sentence-tutor-type-table tbody tr')).toHaveCount(source.formation.rows.length);await expect(page.locator('.sentence-tutor-question-table tbody tr')).toHaveCount(2);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-turn')).toHaveCount(2);
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(source.usage.steps.length);await expect(page.locator('.tutor-usage-pair article')).toHaveCount(2);
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(source.comparison.rows.length);await expect(page.locator('.tutor-corrections article')).toHaveCount(source.comparison.mistakes.length);
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(3);await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(3);await expect(page.locator('.tutor-summary-reminder')).toContainText('Ibu saya yang akan datang.');await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 await page.getByLabel('Kalimatmu',{exact:true}).fill('妹が来ます。');await page.locator('[data-lesson-step="2"]').click();await page.locator('[data-lesson-step="6"]').click();await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('妹が来ます。');
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('particle reference panels preserve keyboard focus, Furigana and readable desktop/compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   const tab=page.locator(`[data-lesson-step="${n}"]`);await tab.focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,th,td')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   if(n===1)expect(await panel.evaluate(el=>{const top=[...el.querySelectorAll('.sentence-tutor-formula>li')],bottom=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')];return top.every((node,i)=>{const a=node.getBoundingClientRect(),b=bottom[i].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;});})).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));
   await page.screenshot({path:`.impeccable/review/particles-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/particles-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('particle practice keeps its four safe questions and completion requires all saved answers',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('Temukan informasi yang diminta sebelum memilih jawaban.');await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Menjawab pertanyaan tentang orang yang datang');await expect(page.locator('.learn-options .correct')).toHaveCount(0);await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);
  await page.locator('[data-lesson-panel="5"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/particles-tutor-practice-${w}-${theme}.png`,animations:'disabled'});
  await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});
 }
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G033'));expect(snapshot.questions.map(q=>q.id)).toEqual(['G033-Q4','G033-Q5','G033-Q6','G033-Q7','G033-Q8']);expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('ははがきます');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G033.completed).toBe(n===4);if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await page.getByLabel('Kalimatmu',{exact:true}).fill('私が持っていきます。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私が持っていきます。');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G033).toEqual(before.objectives.G033);
});
