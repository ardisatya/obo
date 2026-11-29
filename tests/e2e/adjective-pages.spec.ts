import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G040'));
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-adjective-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-adjective-pages-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('seven adjective tutor pages follow the mockups and browsing/writing never record study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(page.getByRole('heading',{level:1})).toHaveText('Mendeskripsikan dengan kata sifat い');
 const headings=['Ceritakan sifatnya dengan sopan.','Pertahankan い, lalu tambahkan です.','Lihat sifatnya dalam situasi nyata.','Pilih sifatnya, lalu baca konteksnya.','Sopan atau akrab, sifatnya tetap utuh.','Cek pemahamanmu.','Yang perlu diingat.'];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.adjective-tutor-concept .lesson-ja')).toHaveText(['この本は','面白い','です。']);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-purpose')).toHaveCount(0);await expect(page.locator('[data-lesson-panel="0"]')).toContainText('Bentuk negatif dan lampau dibahas pada materi terpisah.');
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.sentence-tutor-type-table tbody tr')).toHaveCount(4);await expect(page.locator('.sentence-tutor-type-table thead th')).toHaveText(['Kata sifat','Predikat sopan','Arti']);await expect(page.locator('.sentence-tutor-question-table tbody tr')).toHaveCount(2);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-turn')).toHaveCount(2);
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(4);await expect(page.locator('.tutor-usage-pair article')).toHaveCount(2);await expect(page.locator('.tutor-usage-pair')).toContainText('Gunung itu tinggi.');
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(4);await expect(page.locator('.tutor-comparison-table del')).toHaveCount(0);await expect(page.locator('.tutor-corrections article')).toHaveCount(2);await expect(page.locator('.tutor-corrections del')).toHaveCount(2);await expect(page.locator('[data-tone="sand"]')).toContainText('きれいです');
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(4);await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 await page.getByLabel('Kalimatmu',{exact:true}).fill('家は小さいです。窓は大きいです。');await page.locator('[data-lesson-step="2"]').click();await page.locator('[data-lesson-step="6"]').click();await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('家は小さいです。窓は大きいです。');
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('adjective pages keep keyboard focus, aligned formula boxes, Furigana and readable desktop/compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   await page.locator(`[data-lesson-step="${n}"]`).focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,th,td,dt,dd')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   if(n===1)expect(await panel.evaluate(el=>{const top=[...el.querySelectorAll('.sentence-tutor-formula>li')],bottom=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')];return top.every((node,i)=>{const a=node.getBoundingClientRect(),b=bottom[i].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;});})).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/adjective-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/adjective-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});

test('adjective practice uses safe saved questions and enables completion only after all four answers',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Nyatakan harga tas.');await expect(page.locator('.learn-options .correct')).toHaveCount(0);await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);
  await page.locator('[data-lesson-panel="5"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/adjective-practice-${w}-${theme}.png`,animations:'disabled'});
  await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});
 }
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G040'));expect(snapshot.questions.map(q=>q.id)).toEqual(['G040-Q4','G040-Q5','G040-Q6','G040-Q7','G040-Q8']);expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){await page.locator('.learn-options button').first().click();}
  else if(await page.locator('.star-order-tray button').count()>0){for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();await page.locator('.star-order .primary-button').click();}
  else{const inputs=page.locator('.production-input');for(let k=0;k<await inputs.count();k++)await inputs.nth(k).fill('たかいです');await page.locator('button[type="submit"]').click();}
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G040.completed).toBe(n===4);if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await page.getByLabel('Kalimatmu',{exact:true}).fill('家は小さいです。');await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('家は小さいです。');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G040).toEqual(before.objectives.G040);
});
