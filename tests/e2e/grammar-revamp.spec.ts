import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id='G007'){
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-revamp-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-grammar-revamp-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all remaining demonstratives pages use the reference structures and copy without recording study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const headings=['Kata tunjuk ini berdiri sendiri sebagai kata benda.','Tiga situasi, satu benda berpindah wilayah.','Cara memilih dalam 3 langkah.','これ vs この＋N — berdiri sendiri atau menempel?','Cek pemahamanmu.','Yang perlu diingat.'];
 for(let n=1;n<7;n++){
  await page.locator(`[data-lesson-step="${n}"]`).click();
  await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n-1],{timeout:1500});
 }
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.demonstrative-formation-table tbody tr')).toHaveCount(3);await expect(page.locator('.lesson-formation-steps')).toHaveCount(0);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.demonstrative-example')).toHaveCount(3);await expect(page.locator('.demonstrative-dialogue .demonstrative-quotation')).toHaveCount(2);await expect(page.locator('.demonstrative-dialogue')).toContainText('それは何ですか');
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.demonstrative-numbered:not(.demonstrative-summary) li')).toHaveCount(3);await expect(page.locator('.lesson-borderline')).toContainText('menyerahkan buku');
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.demonstrative-correction')).toHaveCount(3);await expect(page.locator('.demonstrative-correction del')).toHaveCount(3);await expect(page.locator('.lesson-comparison-table')).toContainText('この');
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT');
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.demonstrative-summary li')).toHaveCount(3);await expect(page.locator('.demonstrative-production')).toContainText('Ini jam tangan saya.');
 await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=1;n<7;n++){
   await page.locator(`[data-lesson-step="${n}"]`).click();const panel=page.locator(`[data-lesson-panel="${n}"]`);
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   expect(await panel.evaluate(el=>[...el.querySelectorAll('p,td,th')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   if(n===1||n===2){for(const note of await panel.locator('.demonstrative-note').all()){
    const widths=await note.evaluate(el=>{const parent=el.parentElement!,style=getComputedStyle(parent);return {actual:el.getBoundingClientRect().width,available:parent.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)};});
    expect(Math.abs(widths.actual-widths.available)).toBeLessThanOrEqual(2);
   }}
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
   await page.screenshot({path:`.impeccable/review/demonstratives-page-${n}-${w}-${theme}.png`,animations:'disabled'});
   await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start',behavior:'auto'}));
   await page.screenshot({path:`.impeccable/review/demonstratives-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});
   if(n===2){await page.locator('.demonstrative-dialogue').scrollIntoViewIfNeeded();await page.screenshot({path:`.impeccable/review/demonstratives-dialogue-${w}-${theme}.png`,animations:'disabled'});}
   const footer=page.locator('.lesson-section-nav');await footer.scrollIntoViewIfNeeded();await expect(footer).toBeInViewport({ratio:0.99});
   await page.screenshot({path:`.impeccable/review/demonstratives-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
});

test('demonstratives Makna follows the supplied mockup content and composition',async()=>{
 const panel=page.locator('[data-lesson-panel="0"]'),before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(panel.locator('.lesson-meaning-purpose,.lesson-meaning-situation,.lesson-meaning-columns')).toHaveCount(0,{timeout:1500});
 await expect(panel.getByRole('heading',{level:2})).toHaveText('Jarak dari pembicara yang menentukan kata tunjuknya.');
 await expect(panel.locator('.lesson-concept-definition')).toContainText('Bahasa Indonesia hanya membedakan “ini” dan “itu” — dua wilayah.');
 await expect(panel.locator('.grammar-concept-form')).toHaveText(['これ','それ','あれ']);
 await expect(panel.locator('.grammar-concept-item strong')).toHaveText(['Dekat saya','Dekat kamu','Jauh dari kita']);
 await expect(panel.locator('figcaption')).toContainText('yang tadi これ bagiku menjadi それ bagimu');
 await expect(panel.locator('.lesson-meaning-example .lesson-ja')).toHaveText('これは私の本です。');
 await expect(panel.locator('.lesson-meaning-example .lesson-translation')).toHaveText('Ini buku saya. — Bendanya dekat / dipegang pembicara, jadi これ.');
 for(const [w,h,theme]of [[1141,900,'light'],[760,620,'dark']]as const){
  await size(w,h);
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  const cards=panel.locator('.grammar-concept-item');
  const tops=await cards.evaluateAll(elements=>elements.map(el=>el.getBoundingClientRect().top));
  expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
  const formTops=await panel.locator('.grammar-concept-form .learn-japanese').evaluateAll(elements=>elements.map(el=>el.getBoundingClientRect().top));
  expect(Math.max(...formTops)-Math.min(...formTops)).toBeLessThan(1);
  await expect(panel.locator('.grammar-concept-form .learn-japanese').first()).toHaveCSS('font-weight','700');
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  for(const card of await cards.all())expect(await card.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
  await page.screenshot({path:`.impeccable/review/demonstratives-makna-${w}-${theme}.png`,animations:'disabled'});
  await panel.screenshot({path:`.impeccable/review/demonstratives-makna-${w}-${theme}-body.png`,animations:'disabled'});
 }
 await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();
 await expect(panel.locator('.lesson-meaning-example .lesson-ja')).not.toContainText(/\p{Script=Han}/u);
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
 await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('authored concept and seven panels teach decisions and comparisons without changing progress',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(page.locator('.grammar-concept[data-kind="position"]')).toBeVisible();await expect(page.locator('.grammar-concept-form')).toHaveText(['これ','それ','あれ']);
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.demonstrative-numbered:not(.demonstrative-summary) li')).toHaveCount(3);await expect(page.locator('.lesson-borderline')).toContainText('menyerahkan buku');await expect(page.locator('.lesson-usage-case')).toHaveCount(0);
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.lesson-comparison-table tbody tr')).toHaveCount(3);await expect(page.locator('.lesson-comparison-table')).toContainText('それ');await expect(page.locator('.lesson-comparison-table')).toContainText('この');
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`)).toBeVisible();await expect(page.locator('[data-lesson-panel]:visible')).toHaveCount(1);}
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('four scored questions and ungraded production preserve actual completion and writing across Settings',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('Empat soal');await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.learn-question')).toContainText('SOAL 1 / 4');
 const practice=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G007'));expect(practice.questions).toHaveLength(4);expect(practice.questions.map(q=>q.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7']);expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 for(let n=0;n<4;n++){await page.locator('.learn-options button').first().click();await expect(page.locator('.learn-feedback')).toBeVisible();if(n<3)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();}
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await expect(page.locator('.demonstrative-summary li')).toHaveCount(3);await expect(page.locator('.demonstrative-production')).toContainText('jam tangan');await expect(page.locator('.lesson-production-given,.lesson-production-rubric')).toHaveCount(0);
 const progress=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));expect(progress.objectives.G007.completed).toBe(true);
 await page.getByLabel('Kalimatmu',{exact:true}).fill('これはペンです。');await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('これはペンです。');expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(progress);
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();
 await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);
 expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G007).toEqual(progress.objectives.G007);
});

test('pilot keeps seven sections readable in both themes and window sizes with saved Kanji/Kana',async()=>{
 await expect(page.locator('.grammar-concept')).toBeVisible();
 for(const [w,h]of [[1536,1024],[760,620]])for(const theme of ['light','dark']){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   await page.locator(`[data-lesson-step="${n}"]`).click();const region=page.getByRole('region',{name:'Learn Grammar',exact:true});expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
   if([0,4,6].includes(n))await page.screenshot({path:`.impeccable/review/grammar-v2-G007-${w}-${theme}-${n}.png`,animations:'disabled'});
   if(n===6){await page.locator('.demonstrative-production').scrollIntoViewIfNeeded();await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeInViewport();await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeInViewport();}
  }
 }
 await page.locator('[data-lesson-step="0"]').click();await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();await expect(page.locator('.grammar-concept-form')).toHaveText(['これ','それ','あれ']);await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();
});

test('six grammar shells keep all seven panels usable across themes and window sizes in Kanji and Kana',async()=>{
 test.setTimeout(180000);
 for(const [id,kind]of [['G007','position'],['G018','timeline'],['G033','focus'],['G040','anatomy'],['G103','formation'],['G115','frame']]){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator(`.grammar-concept[data-kind="${kind}"]`)).toBeVisible();await expect(page.locator('.grammar-concept-form')).not.toHaveCount(0);
  const lesson=await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n5',id),id);
  expect(lesson.questionCount).toBe(4);
  for(const [w,h]of [[1536,1024],[760,620]])for(const theme of ['light','dark']){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   for(let n=0;n<7;n++){
    const tab=page.locator(`[data-lesson-step="${n}"]`);await tab.focus();await page.keyboard.press('Enter');
    await expect(page.locator(`[data-lesson-panel="${n}"]`)).toBeVisible();
    await expect(page.locator(`[data-lesson-panel="${n}"] h2`).first()).toBeFocused();
    const region=page.getByRole('region',{name:'Learn Grammar',exact:true});
    expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    if(n===0&&((w===1536&&theme==='light')||(w===760&&theme==='dark'))){
     await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
     await page.screenshot({path:`.impeccable/review/grammar-shell-${id}-${w}-${theme}.png`,animations:'disabled'});
     if(w===760)await page.locator('.grammar-concept').screenshot({path:`.impeccable/review/grammar-shell-${id}-compact-model.png`,animations:'disabled'});
    }
   }
  }
  await page.locator('[data-lesson-step="0"]').click();
  await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();for(const form of await page.locator('.grammar-concept-form').all())await expect(form).not.toContainText(/\p{Script=Han}/u);
  await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.lesson-borderline')).toBeVisible();await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.lesson-comparison-table tbody tr')).not.toHaveCount(0);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
  await page.getByRole('switch',{name:'Gunakan kana',exact:true}).uncheck();
 }
});

test('existing existence and irregular-conjugation lessons keep the legacy shell without a forced v2 rewrite',async()=>{
 for(const id of ['G034','G055']){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.grammar-concept')).toHaveCount(0);
  expect((await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n5',id),id)).questionCount).toBe(3);
  for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`)).toBeVisible();}
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});
