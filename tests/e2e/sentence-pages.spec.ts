import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G115'));
 await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-sentence-pages-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-sentence-pages-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all seven sentence-pattern pages follow the reference and browsing never records study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(page.getByRole('heading',{level:1})).toHaveText('Membandingkan dengan AはBより～');
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-purpose')).toHaveCount(0);
 await expect(page.locator('[data-lesson-panel="0"] .lesson-meaning-columns')).toHaveCount(0);
 const headings=['Satu kalimat utuh untuk “A lebih ... daripada B”.','Tiga slot, urutannya tidak bisa ditukar.','Tiga situasi perbandingan.','Cara menyusunnya dalam 4 langkah.','より vs ほうが — dua sisi pola yang sama.','Cek pemahamanmu.','Yang perlu diingat.'];
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);}
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.grammar-concept-form')).toHaveText(['東京は','北海道より','暑いです']);await expect(page.locator('.grammar-concept-sentence-patterns .grammar-concept-item')).toHaveCount(3);await expect(page.locator('.lesson-meaning-example')).toContainText('東京は北海道より暑いです。');
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.demonstrative-formation-table tbody tr')).toHaveCount(3);await expect(page.locator('.reference-formation-explanation')).toContainText('どちらが');await expect(page.locator('.demonstrative-formation-table thead th')).toHaveText(['Pemakaian','Contoh','Arti']);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.demonstrative-example')).toHaveCount(3);await expect(page.locator('.demonstrative-dialogue .demonstrative-quotation')).toHaveCount(2);
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.demonstrative-numbered:not(.demonstrative-summary) li')).toHaveCount(4);await expect(page.locator('.demonstrative-boundary')).toContainText('Kasus batas: arah timbangan terbalik');
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.lesson-comparison-table tbody tr')).toHaveCount(3);await expect(page.locator('.lesson-comparison-table thead th')).toHaveText(['','B より ～','A のほうが ～']);await expect(page.locator('.demonstrative-correction')).toHaveCount(3);
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.demonstrative-summary li')).toHaveCount(3);await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('sentence-pattern reference panels keep focus, Kana and readable desktop and compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   const tab=page.locator(`[data-lesson-step="${n}"]`);await tab.focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);
   await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,th,td')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));
   await page.screenshot({path:`.impeccable/review/sentence-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/sentence-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`)).not.toContainText(/\p{Script=Han}/u);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();
});

test('sentence-pattern completion needs all four saved answers and keeps ungraded writing through Settings',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('L1 pilih konteks');await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 const snapshot=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G115'));expect(snapshot.questions.map(q=>q.id)).toEqual(['G115-Q4','G115-Q5','G115-Q6','G115-Q7']);expect(JSON.stringify(snapshot.questions)).not.toContain('correctOptionId');
 for(let n=0;n<4;n++){await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G115.completed).toBe(n===3);if(n<3)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();}
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await page.getByLabel('Kalimatmu',{exact:true}).fill('電車はバスより速いです。');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('電車はバスより速いです。');
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G115).toEqual(before.objectives.G115);
});
