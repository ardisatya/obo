import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
async function theme(value:'light'|'dark'){if(await page.locator('html').getAttribute('data-theme')!==value)await page.getByRole('button',{name:value==='dark'?'Tema gelap':'Tema terang',exact:true}).click();}
async function open(id:string){
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-time-counter-'));
 app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
 await open('G018');
});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-time-counter-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('the exact-time lesson uses all tutor panels and keeps its times in English',async()=>{
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await open('G013');
 await size(760,620);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 await expect(page.locator('.guided-lesson')).toHaveAttribute('data-time-counter-tutor','true');
 await expect(page.getByRole('figure',{name:'Skema waktu'})).toContainText('Kelas dimulai pukul 09.30');
 const panels=['.time-tutor-timeline','.time-tutor-frame','.tutor-examples','.tutor-decisions','.tutor-comparison-table','.lesson-practice-start','.tutor-writing-aids'];
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 for(const [step,selector] of panels.entries()){
  await page.locator(`[data-lesson-step="${step}"]`).click();
  const panel=page.locator(`[data-lesson-panel="${step}"]`);
  await expect(panel.locator(selector).first()).toBeVisible();
  await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
 }
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('.tutor-summary-reminder')).toContainText('It’s 15:30.');
 await expect(page.locator('.tutor-production')).toContainText('Your phone shows 16:06 in 24-hour format.');
 await page.locator('[data-lesson-step="3"]').click();
 await expect(page.locator('.tutor-usage-pair')).toContainText('Half past seven in the morning.');
});

test('all seven time-counter pages follow the mockups without recording study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(page.locator('.lesson-heading h1')).toHaveText('Membedakan perkiraan jumlah dan waktu');
 const headings=['Sekitar pukul berapa, atau selama berapa lama?','Pilih penandanya setelah membaca satuan.','Pisahkan kapan dari berapa lama.','Tentukan apa yang ingin diperkirakan.','Pukul dua berbeda dari dua jam.','Cek pemahamanmu.','Yang perlu diingat.'];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);await expect(page.locator('[data-lesson-panel]:visible')).toHaveCount(1);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText('二時ごろから勉強します。\n一時間ぐらい勉強します。');await expect(page.locator('[data-time-role="duration"]')).toContainText('一時間ぐらい');await expect(page.locator('.time-tutor-timeline svg')).toHaveCount(0);
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.time-tutor-frame')).toHaveCount(2);await expect(page.locator('.time-tutor-formation-table tbody tr')).toHaveCount(3);await expect(page.locator('.time-tutor-formation-table')).toContainText('三人ぐらいです。');
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-turn')).toHaveCount(2);await expect(page.locator('.tutor-examples')).toContainText('何時ごろ帰りますか。');
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(4);await expect(page.locator('.tutor-usage-pair')).toContainText('二時間ぐらい勉強します。');
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(3);await expect(page.locator('.tutor-summary-reminder')).toContainText('七時ごろ起きます。');await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(3);await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 await page.getByLabel('Kalimatmu',{exact:true}).fill('八時ごろから勉強します。');await page.locator('[data-lesson-step="0"]').click();await page.locator('[data-lesson-step="6"]').click();await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('八時ごろから勉強します。');
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('time-counter timeline, aligned formula groups and all pages keep focus and Furigana in desktop and compact themes',async()=>{
 for(const [w,h,value]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);await theme(value);
  for(let n=0;n<7;n++){
   await page.locator(`[data-lesson-step="${n}"]`).focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);expect(await panel.evaluate(el=>[...el.querySelectorAll('p,td,th,dt,dd')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   if(n===0){const positions=await page.locator('.time-tutor-timeline [data-time-role]').evaluateAll(els=>Object.fromEntries(els.map(el=>[el.getAttribute('data-time-role'),{top:el.getBoundingClientRect().top,left:el.getBoundingClientRect().left}])));expect(positions.duration.top).toBeLessThan(positions.start.top);expect(positions.start.top).toBe(positions.end.top);expect(positions.start.left).toBeLessThan(positions.duration.left);expect(positions.duration.left).toBeLessThan(positions.end.left);}
   if(n===1)expect(await page.locator('.time-tutor-frame').evaluateAll(frames=>frames.every(el=>{const top=[...el.querySelectorAll('.sentence-tutor-formula>li')],bottom=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')];return top.every((node,i)=>{const a=node.getBoundingClientRect(),b=bottom[i].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;});}))).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/time-counter-page-${n}-${w}-${value}-body.png`,animations:'disabled'});await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/time-counter-page-${n}-${w}-${value}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('time-counter comparison crosses out only the duration form error, keeping clock-time gurai neutral',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(3);
 const form=page.locator('[data-correction-kind="form"]'),alternative=page.locator('[data-correction-kind="alternative"]');await expect(form.locator('del')).toHaveText('三時間ごろ勉強します。');await expect(alternative.locator('del')).toHaveCount(0);await expect(alternative).toContainText('四時ぐらい');await expect(alternative).toContainText('dapat dipakai dalam percakapan');
 for(const value of ['light','dark']as const){await theme(value);expect(await alternative.locator('.tutor-correction-pair>p:first-child').evaluate(el=>{const probe=document.createElement('span');probe.style.background='var(--sky)';el.append(probe);const expected=getComputedStyle(probe).backgroundColor;probe.remove();return getComputedStyle(el).backgroundColor===expected;})).toBe(true);}
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('time-counter practice uses its four saved questions and only actual completion enables Selesai',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Berapa lama belajarnya?');await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 const practice=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G018'));expect(practice.questions.map(q=>q.id)).toEqual(['G018-Q4','G018-Q5','G018-Q6','G018-Q7','G018-Q8']);expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 for(const [w,h,value]of [[1536,1024,'light'],[760,620,'dark']]as const){await size(w,h);await theme(value);expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);await page.locator('[data-lesson-panel="5"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/time-counter-practice-${w}-${value}.png`,animations:'disabled'});await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});}
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('にじかんぐらい');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G018.completed).toBe(n===4);if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G018).toEqual(before.objectives.G018);
});
