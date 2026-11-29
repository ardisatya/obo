import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';import {UPGRADED_N5_UNITS} from '../../scripts/rollout-status.mjs';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id='G007'){
 await page.getByRole('button',{name:/^(Perpustakaan|Library)$/u}).click();
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^(Lihat \d+ materi|View \d+ lessons)$/u}).click();await page.getByRole('button',{name:/^(Buka materi|Open lesson)$/u}).click();
}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-revamp-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');await open();});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-grammar-revamp-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('seven demonstrative tutor pages follow the approved mockups without recording study',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 const headings=['Pilih kata tunjuk dari posisimu.','Penunjuknya sudah mewakili benda.','Satu benda, sudut pandang bisa berbeda.','Mulai dari siapa yang sedang berbicara.','Dua “itu”, dua posisi berbeda.','Cek pemahamanmu.','Yang perlu diingat.'];
 for(let n=0;n<7;n++){
  await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]>h2`)).toHaveText(headings[n]);
  await expect(page.locator('[data-lesson-panel]:visible')).toHaveCount(1);
 }
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.sentence-tutor-type-table tbody tr')).toHaveCount(3);await expect(page.locator('.sentence-tutor-question-table')).toContainText('はい、これは本です。');await expect(page.locator('.lesson-formation-steps')).toHaveCount(0);
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.tutor-examples>article')).toHaveCount(3);await expect(page.locator('.tutor-turn')).toHaveCount(2);await expect(page.locator('.tutor-dialogue')).toContainText('はい、それは私のノートです。');
 await page.locator('[data-lesson-step="5"]').click();await expect(page.locator('.lesson-practice-start')).toContainText('Pembahasan muncul setelah kamu menjawab.');
 await page.locator('[data-lesson-step="6"]').click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(3);await expect(page.locator('.tutor-production')).toContainText('kamera di tanganmu');await expect(page.locator('.tutor-writing-aids>div')).toHaveCount(2);await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('each remaining Demonstratives lesson opens all seven tutor panels',async()=>{
 await size(760,620);
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 const lessons=[
  ['G009','Pulpen guru yang mana?'],
  ['G010','Penghapus yang mana?'],
  ['G012','Mejanya berada di sisi siapa?'],
  ['G055','Pesan dua roti polos.'],
  ['G130','Apakah B membeli sesuatu?'],
 ];
 const selectors=['.demonstrative-tutor-concept','.sentence-frame-grid[data-worked]','.tutor-examples','.tutor-decisions','.tutor-comparison-table','.tutor-question-prompt h2','.tutor-writing-aids'];
 for(const [id,heading] of lessons){
  await open(id);
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-demonstrative-tutor','true');
  for(const [step,selector] of selectors.entries()){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   if(step===5){
    await panel.getByRole('button',{name:'Mulai latihan',exact:true}).click();
    await expect(panel.locator(selector)).toHaveText(heading);
    const expectedCount=(await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n5',id),id)).questionCount;await expect(panel.locator('.tutor-question-count')).toHaveText(`Soal 1 dari ${expectedCount}`);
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
 await expect(page.locator('.lesson-meaning-example .lesson-translation')).toHaveText('Is anyone at reception?');
 await expect(page.locator('.demonstrative-tutor-concept')).toBeVisible();
 await expect(page.getByRole('switch',{name:'Show furigana',exact:true})).toBeChecked();
});

test('dialogue examples keep each speaker next to the matching line and translation',async()=>{
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 for(const [id,w,h,translations] of [
  ['G010',1440,940,['Which notebook?','This notebook.']],
  ['G012',760,620,['Where is the classroom?','Over there.']],
 ] as const){
  await size(w,h);
  await open(id);
  if(id==='G012'){
   await page.getByRole('button',{name:'Dark theme',exact:true}).click();
   await page.getByRole('switch',{name:'Show furigana',exact:true}).check();
  }
  for(const step of [0,6]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   const quote=page.locator(`[data-lesson-panel="${step}"] .tutor-quote-dialogue`);
   await expect(quote.locator('.tutor-quote-speaker')).toHaveText(['A','B']);
   await expect(quote.locator('.lesson-translation')).toHaveText([...translations]);
   await expect(quote).not.toContainText(/[AB][:：]/u);
   if(id==='G012')await expect(quote.locator('ruby').first()).toBeVisible();
   expect(await quote.evaluate(el=>{
    const lines=[...el.querySelectorAll('.lesson-ja,.lesson-translation')];
    return getComputedStyle(el).textAlign==='start'
     && lines.every(line=>Math.abs(line.getBoundingClientRect().left-lines[0].getBoundingClientRect().left)<1)
     && el.scrollWidth<=el.clientWidth+1;
   })).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
   await quote.screenshot({path:`.impeccable/review/demonstrative-dialogue-${id}-${step}.png`,animations:'disabled'});
  }
 }
});

test('demonstrative meaning separates spatial alternatives, ownership and the current speaker',async()=>{
 const panel=page.locator('[data-lesson-panel="0"]'),before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(panel.locator('.lesson-meaning-purpose,.lesson-meaning-situation,.lesson-meaning-columns')).toHaveCount(0);
 await expect(panel.locator('.lesson-concept-definition')).toContainText('pena pinjaman milik guru');
 await expect(panel.locator('.demonstrative-tutor-concept .lesson-ja')).toHaveText(['これ','それ','あれ']);await expect(panel.locator('.demonstrative-tutor-concept svg')).toHaveCount(0);
 await expect(panel.locator('.demonstrative-tutor-concept .sentence-frame-part p:last-child')).toHaveText(['Dekat pembicara','Dekat lawan bicara','Jauh dari keduanya']);
 await expect(panel.locator('.lesson-meaning-example .lesson-ja')).toHaveText('これは先生のペンです。');await expect(panel.locator('.lesson-meaning-example .lesson-translation')).toHaveText('Ini pena milik guru.');
 await expect(panel).toContainText('Kata tunjuk tidak berarti “milik saya” atau “milik kamu”.');await expect(panel).toContainText('Bendanya tetap di tempat; yang berubah adalah orang yang berbicara.');
 for(const [w,h,theme]of [[1141,900,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  const tops=await panel.locator('.demonstrative-tutor-concept li').evaluateAll(elements=>elements.map(el=>el.getBoundingClientRect().top));expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/demonstratives-makna-${w}-${theme}.png`,animations:'disabled'});
 }
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('usage and comparison preserve grammatical context alternatives and ungraded writing',async()=>{
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('.tutor-decisions li')).toHaveCount(4);await expect(page.locator('.tutor-usage-pair')).toContainText('それは本ですか。');await expect(page.locator('.tutor-usage-pair')).toContainText('はい、これは本です。');await expect(page.locator('[data-lesson-panel="3"]')).toContainText('Buku tidak dipindahkan.');await expect(page.locator('[data-lesson-panel="3"] .tutor-note')).toContainText('Tidak ada batas jarak tetap dalam meter');
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.tutor-comparison-table tbody tr')).toHaveCount(3);await expect(page.locator('.tutor-comparison-table')).toContainText('それ');await expect(page.locator('.tutor-comparison-table')).toContainText('あれ');
 const alternative=page.locator('[data-correction-kind="alternative"]');await expect(alternative).toContainText('Kalimat awal gramatikal untuk posisi lain.');await expect(alternative.locator('del')).toHaveCount(0);await expect(page.locator('.tutor-corrections article')).toHaveCount(1);await expect(page.locator('.tutor-closing-examples .tutor-quote')).toHaveCount(2);
 expect(await alternative.locator('h4').evaluate(el=>{const probe=document.createElement('span');probe.style.background='var(--sky)';el.append(probe);const expected=getComputedStyle(probe).backgroundColor;probe.remove();return getComputedStyle(el).backgroundColor===expected;})).toBe(true);
 await page.locator('[data-lesson-step="6"]').click();await page.getByLabel('Kalimatmu',{exact:true}).fill('これは先生のカメラです。');await page.locator('[data-lesson-step="0"]').click();await page.locator('[data-lesson-step="6"]').click();await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('これは先生のカメラです。');await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeDisabled();
 for(const name of ['Lihat contoh jawaban','Tandai sudah dipelajari'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});

test('four saved demonstrative answers control completion and writing survives Settings',async()=>{
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
 await expect(page.locator('.tutor-question-count')).toHaveText('Soal 1 dari 5');await expect(page.locator('.tutor-question-prompt')).toContainText('Di tangan siapa payungnya?');await expect(page.locator('.learn-feedback')).toHaveCount(0);await expect(page.locator('.learn-options .correct')).toHaveCount(0);await expect(page.getByRole('button',{name:'Soal berikutnya',exact:true})).toBeDisabled();
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  expect(await page.locator('.learn-options').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(w>850?2:1);await page.locator('[data-lesson-panel="5"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/demonstratives-practice-${w}-${theme}.png`,animations:'disabled'});await page.locator('.learn-practice-footer').scrollIntoViewIfNeeded();await expect(page.locator('.learn-practice-footer')).toBeInViewport({ratio:0.99});
 }
 const practice=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G007'));expect(practice.questions.map(q=>q.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7','G007-Q8']);expect(JSON.stringify(practice.questions)).not.toContain('correctOptionId');
 for(let n=0;n<5;n++){
  if(await page.locator('.learn-options button').count()>0){
   await page.locator('.learn-options button').first().click();
  }else if(await page.locator('.star-order-tray button').count()>0){
   for(let k=0;k<4;k++)await page.locator('.star-order-tray button').nth(k).click();
   await page.locator('.star-order .primary-button').click();
  }else{
   const inputs=page.locator('.production-input');
   const count=await inputs.count();
   for(let k=0;k<count;k++)await inputs.nth(k).fill('これはほんです');
   await page.locator('button[type="submit"]').click();
  }
  await expect(page.locator('.learn-feedback')).toBeVisible();expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G007.completed).toBe(n===4);if(n<4)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lanjut ke Ringkasan',exact:true}).click();await expect(page.locator('.tutor-summary-points li')).toHaveCount(3);await expect(page.locator('.tutor-production')).toContainText('kamera di tanganmu');
 const progress=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));await page.getByLabel('Kalimatmu',{exact:true}).fill('これは先生のカメラです。それは私の傘です。');await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('これは先生のカメラです。それは私の傘です。');
 await expect(page.getByRole('button',{name:'Selesai',exact:true})).toBeEnabled();await page.getByRole('button',{name:'Selesai',exact:true}).click();await expect(page.locator('.guided-lesson')).toHaveCount(0);expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G007).toEqual(progress.objectives.G007);
});

test('demonstrative pages keep keyboard focus, aligned Pola, Furigana and readable desktop/compact themes',async()=>{
 for(const [w,h,theme]of [[1536,1024,'light'],[760,620,'dark']]as const){
  await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  for(let n=0;n<7;n++){
   await page.locator(`[data-lesson-step="${n}"]`).focus();await page.keyboard.press('Enter');const panel=page.locator(`[data-lesson-panel="${n}"]`);await expect(panel.locator(':scope>h2')).toBeFocused();expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);expect(await panel.evaluate(el=>[...el.querySelectorAll('p,td,th,dt,dd')].filter(node=>node.scrollWidth>node.clientWidth+2).length)).toBe(0);
   if(n===1)expect(await panel.evaluate(el=>{const top=[...el.querySelectorAll('.sentence-tutor-formula>li')],bottom=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')];return top.every((node,i)=>{const a=node.getBoundingClientRect(),b=bottom[i].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;});})).toBe(true);
   await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/demonstratives-page-${n}-${w}-${theme}-body.png`,animations:'disabled'});await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});await page.screenshot({path:`.impeccable/review/demonstratives-page-${n}-${w}-${theme}-end.png`,animations:'disabled'});
  }
 }
 await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
 for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`).locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);}
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
});


test('six grammar shells keep all seven panels usable across themes and window sizes in Kanji and Furigana',async()=>{
 test.setTimeout(180000);
 for(const [id,kind]of [['G007','position'],['G018','timeline'],['G033','focus'],['G040','anatomy'],['G103','formation'],['G115','frame']]){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  const model=page.locator(`.grammar-concept[data-kind="${kind}"],.tutor-meaning-strip,.particle-tutor-concept,.adjective-tutor-concept,.demonstrative-tutor-concept,.time-tutor-timeline`);
  await expect(model).toBeVisible();await expect(page.locator('.grammar-concept-form,.particle-tutor-concept .lesson-ja,.adjective-tutor-concept .lesson-ja,.demonstrative-tutor-concept .lesson-ja,.time-tutor-timeline dt')).not.toHaveCount(0);
  const lesson=await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n5',id),id);
  expect(lesson.questionCount).toBe(UPGRADED_N5_UNITS.has(lesson.unitId)?5:4);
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
     if(w===760)await model.screenshot({path:`.impeccable/review/grammar-shell-${id}-compact-model.png`,animations:'disabled'});
    }
   }
  }
  await page.locator('[data-lesson-step="0"]').click();
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();for(const form of await page.locator('.grammar-concept-form,.particle-tutor-concept .lesson-ja,.adjective-tutor-concept .lesson-ja,.demonstrative-tutor-concept .lesson-ja,.time-tutor-timeline dt').all())await expect(form.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
  await page.locator('[data-lesson-step="3"]').click();await expect(page.locator('[data-lesson-panel="3"] .lesson-borderline,[data-lesson-panel="3"] .tutor-note')).toBeVisible();await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.lesson-comparison-table tbody tr,.tutor-comparison-table tbody tr')).not.toHaveCount(0);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();
 }
});

test('existence and conjugation lessons use the current v2 material without marking study during browsing',async()=>{
 for(const id of ['G034','G091']){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.lesson-meaning-example')).toBeVisible();
  const lesson=await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n5',id),id);
  expect(lesson.questionCount).toBe(UPGRADED_N5_UNITS.has(lesson.unitId)?5:4);
  for(let n=0;n<7;n++){await page.locator(`[data-lesson-step="${n}"]`).click();await expect(page.locator(`[data-lesson-panel="${n}"]`)).toBeVisible();}
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
});
