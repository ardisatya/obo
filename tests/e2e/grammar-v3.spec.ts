import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;

async function openLesson(id:string,lang:'id'|'en'='id'){
 await page.getByRole('button',{name:lang==='en'?'Library':'Perpustakaan',exact:true}).click();
 await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:lang==='en'?/^View \d+ lessons$/u:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:lang==='en'?'Open lesson':'Buka materi',exact:true}).click();
}

async function size(w:number,h:number){
 const win=await app.browserWindow(page);
 await win.evaluate(win=>win.unmaximize());
 await expect.poll(async()=>{
  await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);
  return page.evaluate(()=>[innerWidth,innerHeight]);
 }).toEqual([w,h]);
}

test.beforeEach(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-v3-'));
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
});

test.afterEach(async()=>{
 await app?.close();
 if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-grammar-v3-')))throw Error('Unexpected profile');
 await rm(dataPath,{recursive:true,force:true});
});

test('grammar-v3 renders bilingual 2-column lesson view cleanly across all rollout phases, themes, Furigana, and viewports',async()=>{
 test.setTimeout(180000);
 // Representative lessons across all 4 rollout phases (U01-U20)
 const sample=['G008','G021','G041','G075','G103','G132'];
 for(const id of sample){
  await openLesson(id,'id');
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-lesson-step]')).toHaveCount(4);
  await expect(page.locator('.grammar-guide-side')).toBeVisible();
  await expect(page.locator('.grammar-guide-hl').first()).toBeVisible();
  // Single Start Practice CTA in study mode (no duplicate in footer nav)
  await expect(page.getByRole('button',{name:/^Mulai Latihan/u})).toHaveCount(1);
  await expect(page.locator('.lesson-section-nav').getByRole('button',{name:/^Mulai Latihan/u})).toHaveCount(0);

  for(const [w,h,theme] of [[1440,900,'light'],[760,620,'dark']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme){
    await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   for(const step of [0,1,2,3]){
    await page.locator(`[data-lesson-step="${step}"]`).click();
    const panel=page.locator(`[data-lesson-panel="${step}"]`);
    await expect(panel.locator(':scope>h2')).toBeFocused();
    await expect(page.locator(`[data-lesson-step="${step}"]`)).toHaveAttribute('aria-current','step');
    expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
    if(step===1)await expect(panel.locator('.single-row-track')).toHaveCount(1);
   }
   expect(await page.locator('.grammar-guide-lesson').evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }

  await size(1440,900);
  if(await page.locator('html').getAttribute('data-theme')!=='light'){
   await page.getByRole('button',{name:'Tema terang',exact:true}).click();
  }
  // Scroll-spy follows actual scroll position (including scrolling back up from Examples & Traps to Core & Contrast)
  const scroller=page.getByRole('region',{name:'Learn Grammar',exact:true});
  await page.locator('[data-lesson-step="2"]').click();
  await expect(page.locator('[data-lesson-step="2"]')).toHaveAttribute('aria-current','step');
  await scroller.evaluate(el=>{el.scrollTop=0;});
  await expect(page.locator('[data-lesson-step="0"]')).toHaveAttribute('aria-current','step');
  await page.locator('[data-lesson-panel="1"]').evaluate(el=>{
   const s=el.closest('.learn-page')!;
   s.scrollTop+=el.getBoundingClientRect().top-s.getBoundingClientRect().top-24;
  });
  await expect(page.locator('[data-lesson-step="1"]')).toHaveAttribute('aria-current','step');
  await page.locator('[data-lesson-panel="2"]').evaluate(el=>{
   const s=el.closest('.learn-page')!;
   s.scrollTop+=el.getBoundingClientRect().top-s.getBoundingClientRect().top-24;
  });
  await expect(page.locator('[data-lesson-step="2"]')).toHaveAttribute('aria-current','step');
  await scroller.evaluate(el=>{el.scrollTop=el.scrollHeight;});
  await expect(page.locator('[data-lesson-step="3"]')).toHaveAttribute('aria-current','step');
  await scroller.evaluate(el=>{el.scrollTop=0;});
  await expect(page.locator('[data-lesson-step="0"]')).toHaveAttribute('aria-current','step');
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();
  await expect(page.locator('.grammar-guide-lesson .learn-japanese[data-script="kanji"]')).toHaveCount(0);
  await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).uncheck();

  await page.getByRole('tab',{name:/^Latihan/u}).click();
  await expect(page.locator('.grammar-guide-practice-wrap')).toBeVisible();
  await page.getByRole('tab',{name:'Materi',exact:true}).click();
  await expect(page.locator('.grammar-guide-workspace')).toBeVisible();
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }

 // Verify English bilingual guide renders natively when switching app language to English
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
 await expect(page.locator('.grammar-guide-side')).toContainText('Quick Cheat Sheet');
 await expect(page.locator('[data-lesson-panel="0"]>h2')).toContainText('という');

 // Verify G014 How to Form table preserves both column-0 text and row badge
 await openLesson('G014','en');
 const firstRowCell=page.locator('[data-lesson-panel="1"] .grammar-guide-table tbody tr').first().locator('td').first();
 await expect(firstRowCell).toContainText('Hours, dates, months, years');
 await expect(firstRowCell.locator('.grammar-guide-row-badge')).toHaveText('Fixed time');
 const thirdRowCell=page.locator('[data-lesson-panel="1"] .grammar-guide-table tbody tr').nth(2).locator('td').first();
 await expect(thirdRowCell).toContainText('今日');
 await expect(thirdRowCell.locator('.grammar-guide-row-badge')).toHaveText('Relative time');

 // Verify G018 and G025 compare tracks use 'vs' operator and equal-sized boxes
 for(const cmpId of ['G018','G025']){
  await openLesson(cmpId,'en');
  const track=page.locator('[data-lesson-panel="1"] .grammar-guide-flow-track');
  await expect(track).toHaveAttribute('data-kind','compare');
  await expect(track.locator('.grammar-guide-flow-op.is-vs')).toHaveText('vs');
  await expect(track.locator('svg.grammar-guide-flow-op')).toHaveCount(0);
  const boxDiffs=await track.evaluate(el=>{
   const cards=[...el.querySelectorAll('.grammar-guide-flow-card')].map(n=>n.getBoundingClientRect());
   const worked=[...el.querySelectorAll('.grammar-guide-flow-worked')].map(n=>n.getBoundingClientRect());
   const vs=el.querySelector('.grammar-guide-flow-op.is-vs')!.getBoundingClientRect();
   return {
    cardWidthDiff:Math.abs(cards[0].width-cards[1].width),
    cardHeightDiff:Math.abs(cards[0].height-cards[1].height),
    workedWidthDiff:Math.abs(worked[0].width-worked[1].width),
    workedHeightDiff:Math.abs(worked[0].height-worked[1].height),
    cardGap:cards[1].left-cards[0].right,
    vsInsideGap:vs.left>=cards[0].right-0.5&&vs.right<=cards[1].left+0.5,
   };
  });
  expect(boxDiffs.cardWidthDiff).toBeLessThanOrEqual(1.5);
  expect(boxDiffs.cardHeightDiff).toBeLessThanOrEqual(1.5);
  expect(boxDiffs.workedWidthDiff).toBeLessThanOrEqual(1.5);
  expect(boxDiffs.workedHeightDiff).toBeLessThanOrEqual(1.5);
  expect(boxDiffs.cardGap).toBeGreaterThanOrEqual(36);
  expect(boxDiffs.vsInsideGap).toBe(true);
 }

 // Verify G057 counter table keeps inline badges next to numbers with uniform row height
 await openLesson('G057','en');
 const rowHeights=await page.locator('[data-lesson-panel="1"] .grammar-guide-table tbody tr').evaluateAll(rows=>rows.slice(0,10).map(r=>r.getBoundingClientRect().height));
 expect(Math.max(...rowHeights)-Math.min(...rowHeights)).toBeLessThanOrEqual(2);
});

test('grammar-v3 aligns AI explanation button cleanly in header without shifting mode switch',async()=>{
 await app.close();
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1',OPENROUTER_API_KEY:'test-only-no-network'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
 await size(1440,900);
 await openLesson('G021','id');
 const trigger=page.getByRole('button',{name:'Penjelasan AI',exact:true});
 await expect(trigger).toBeVisible();
 const geom=await page.evaluate(()=>{
  const header=document.querySelector('.grammar-guide-header')?.getBoundingClientRect();
  const ai=document.querySelector('.grammar-guide-header .grammar-ai-trigger')?.getBoundingClientRect();
  const sw=document.querySelector('.grammar-guide-header .grammar-guide-mode-switch')?.getBoundingClientRect();
  if(!header||!ai||!sw)return null;
  return {
   centerDiff:Math.abs((ai.top+ai.height/2)-(sw.top+sw.height/2)),
   heightDiff:Math.abs(ai.height-sw.height),
   aiBeforeSwitch:ai.right<=sw.left+1,
   rightInset:Math.abs(header.right-sw.right),
  };
 });
 expect(geom).not.toBeNull();
 expect(geom!.centerDiff).toBeLessThanOrEqual(2);
 expect(geom!.heightDiff).toBeLessThanOrEqual(2);
 expect(geom!.aiBeforeSwitch).toBe(true);
 expect(geom!.rightInset).toBeLessThanOrEqual(2);

 // Mode switch stays anchored at header right edge when switching to Practice (AI trigger hides)
 await page.getByRole('tab',{name:/^Latihan/u}).click();
 await expect(trigger).toHaveCount(0);
 const practiceRightInset=await page.evaluate(()=>{
  const header=document.querySelector('.grammar-guide-header')?.getBoundingClientRect();
  const sw=document.querySelector('.grammar-guide-header .grammar-guide-mode-switch')?.getBoundingClientRect();
  return header&&sw?Math.abs(header.right-sw.right):999;
 });
 expect(practiceRightInset).toBeLessThanOrEqual(2);

 // Compact viewport keeps header controls cleanly aligned with zero overflow
 await page.getByRole('tab',{name:'Materi',exact:true}).click();
 await size(760,620);
 await expect(trigger).toBeVisible();
 expect(await page.locator('.grammar-guide-lesson').evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
});

test('N4 grammar-v3 full rollout renders all visual modes, multi-column maps, and stacked X/V traps across all 5 waves',async()=>{
 test.setTimeout(180000);
 const openN4=async(id:string,lang:'id'|'en'='id')=>{
  await page.getByRole('button',{name:lang==='en'?'Library':'Perpustakaan',exact:true}).click();
  await page.evaluate(id=>window.obo.learn.lesson('jlpt-n4',id),id);
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('button',{name:lang==='en'?/^View \d+ lessons$/u:/^Lihat \d+ materi$/u}).click();
  await page.getByRole('button',{name:lang==='en'?'Open lesson':'Buka materi',exact:true}).click();
 };
 const cases=[
  {id:'G001',mode:'before-after',cols:2},
  {id:'G022',mode:'perspective',cols:3},
  {id:'G043',mode:'clause-bridge',cols:4},
  {id:'G079',mode:'before-after',cols:3},
  {id:'G114',mode:'perspective',cols:2},
  {id:'G140',mode:'perspective',cols:2},
 ] as const;
 for(const {id,mode,cols} of cases){
  await openN4(id,'id');
  const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'));
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('.grammar-guide-meta-row > p:first-child')).toContainText('JLPT N4 · ');
  await expect(page.locator(`[data-visual-mode="${mode}"]`)).toBeVisible();
  await expect(page.locator('.grammar-guide-signals-row')).toBeVisible();
  await expect(page.locator('.grammar-guide-constraint-note')).toBeVisible();
  await expect(page.locator(`.grammar-guide-compare-table[data-columns="${cols}"]`)).toBeVisible();
  await expect(page.locator('.grammar-guide-trap-stack')).toHaveCount(2);
  await expect(page.locator('.grammar-guide-trap-mark.is-wrong')).toHaveCount(2);
  await expect(page.locator('.grammar-guide-trap-mark.is-right')).toHaveCount(2);
  await expect(page.locator('.grammar-guide-starter-box')).toBeVisible();

  for(const [w,h,theme] of [[1440,900,'light'],[760,620,'dark']] as const){
   await size(w,h);
   if(await page.locator('html').getAttribute('data-theme')!==theme){
    await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
   }
   for(const step of [0,1,2,3]){
    await page.locator(`[data-lesson-step="${step}"]`).click();
    const panel=page.locator(`[data-lesson-panel="${step}"]`);
    await expect(panel.locator(':scope>h2')).toBeFocused();
    expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
   }
   expect(await page.locator('.grammar-guide-lesson').evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
  await size(1440,900);
  if(await page.locator('html').getAttribute('data-theme')!=='light'){
   await page.getByRole('button',{name:'Tema terang',exact:true}).click();
  }
  const after=await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'));
  expect(after).toEqual(before);
 }

 // Switch to English and verify perspective & clause-bridge localize cleanly
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('[data-lesson-step="0"]')).toContainText('1. Core, Nuance & Perspective');
 await expect(page.locator('.grammar-guide-starter-label')).toHaveText('Optional frame');
 await openN4('G022','en');
 await expect(page.locator('[data-visual-mode="perspective"]')).toContainText('Favor flows inward toward me');
});

test('P1 grammar-v3 practice renders progress segments, post-answer Cheat Sheet peek, Star Order translation, Production diff + Active Correction, and end Recap',async()=>{
 test.setTimeout(120000);
 await size(1280,860);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText('G001');
 await page.getByRole('button',{name:/^Mulai Latihan/u}).click();

 // Progress segments visible in guideMode, footer label says "Kembali ke Materi" (not "Kembali ke Perbandingan")
 await expect(page.locator('.learn-progress-segment')).toHaveCount(6);
 await expect(page.locator('.learn-practice-footer')).toContainText('Kembali ke Materi');
 await expect(page.locator('.learn-practice-footer')).not.toContainText('Kembali ke Perbandingan');

 // Cheat Sheet peek must NOT be shown before submitting
 await expect(page.getByRole('button',{name:'Intip Kartu Pegangan',exact:true})).toHaveCount(0);

 // Q1: MCQ correct
 await page.locator('.learn-options button[data-option-id="b"]').click();
 await expect(page.locator('.learn-feedback')).toContainText('Tepat.');

 // Post-answer Cheat Sheet peek appears and opens dialog cleanly
 const peekBtn=page.getByRole('button',{name:'Intip Kartu Pegangan',exact:true});
 await expect(peekBtn).toBeVisible();
 await peekBtn.click();
 await expect(page.locator('.grammar-cheat-peek-dialog')).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(page.locator('.grammar-cheat-peek-dialog')).toHaveCount(0);
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();

 // Q2: MCQ correct
 await page.locator('.learn-options button[data-option-id="d"]').click();
 await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();

 // Q3: Star-Order -> verify full sentence translation appears after submit
 await expect(page.locator('.star-order')).toBeVisible();
 for(const id of ['b','d','a','c']){
  await page.locator(`.star-order-tray button[data-option-id="${id}"]`).click();
 }
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await expect(page.locator('.star-order-solution-translation')).toContainText('koran Jepang');
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();

 // Q4: Production -> submit intentionally wrong answer to test visual diff + Active Correction
 const input4=page.locator('.production-input').first();
 await input4.fill('話せますようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await expect(page.locator('.learn-feedback')).toContainText('Belum tepat.');
 await expect(page.locator('.production-diff-card')).toBeVisible();
 await expect(page.locator('.production-diff-seg.is-wrong, .production-diff-seg.is-extra').first()).toBeVisible();
 const retype=page.locator('.production-retype-input');
 await retype.fill('はなせるようになりました');
 await expect(page.locator('.production-retype-ok')).toBeVisible();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();

 // Q5 & Q6: Complete remaining questions
 await page.locator('.production-input').first().fill('たべないようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();

 await page.locator('.production-input').first().fill('のれるようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();

 // Final button opens Recap screen (not throwing back to Lesson)
 await page.getByRole('button',{name:'Lihat rekapitulasi',exact:true}).click();
 await expect(page.locator('.learn-recap')).toBeVisible();
 await expect(page.locator('.learn-recap')).toContainText('5/6');
 await expect(page.locator('.review-diagnostics')).toContainText('Soal 4');
 await expect(page.locator('.learn-recap').getByRole('button',{name:'Materi berikutnya',exact:true})).toBeVisible();
});

test('P2 grammar-v3 supports hide-translations toggle, persistent writing draft + interactive rubric + sample disclosure, and clickable related pills',async()=>{
 test.setTimeout(90000);
 await size(1280,860);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText('G001');

 // Section 3: Hide translations toggle hides translation and lets learner reveal one by one
 const transToggle=page.locator('.grammar-guide-trans-toggle');
 await expect(transToggle).toHaveAttribute('aria-checked','false');
 await transToggle.click();
 await expect(transToggle).toHaveAttribute('aria-checked','true');
 const revealBtns=page.locator('.grammar-guide-reveal-btn');
 expect(await revealBtns.count()).toBeGreaterThanOrEqual(3);
 await revealBtns.first().click();
 expect(await revealBtns.count()).toBeGreaterThanOrEqual(2);
 await transToggle.click();
 await expect(transToggle).toHaveAttribute('aria-checked','false');

 // Section 4: Persistent draft + interactive rubric + collapsed sample answer
 const sampleBtn=page.locator('.grammar-guide-sample-toggle');
 await expect(sampleBtn).toHaveAttribute('aria-expanded','false');
 await expect(page.locator('.grammar-guide-sample-card')).toHaveCount(0);
 await sampleBtn.click();
 await expect(sampleBtn).toHaveAttribute('aria-expanded','true');
 await expect(page.locator('.grammar-guide-sample-card')).toBeVisible();

 const draftBox=page.getByLabel('Kalimatmu');
 await draftBox.fill('日本語が話せるようになりました。');
 const firstRubric=page.locator('.grammar-guide-rubric-item input[type="checkbox"]').first();
 await firstRubric.check();
 await expect(firstRubric).toBeChecked();

 // Related pattern pill is clickable and jumps to the related lesson, and returning keeps G001 draft
 const relatedLink=page.locator('.grammar-guide-related-pill.is-link').first();
 await expect(relatedLink).toBeVisible();
 await relatedLink.click();
 await expect(page.locator('.learn-breadcrumb')).not.toContainText('G001');

 // Return to G001 and verify draft + rubric checkbox persisted across navigation
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.evaluate(()=>window.obo.learn.lesson('jlpt-n4','G001'));
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText('G001');
 await expect(page.getByLabel('Kalimatmu')).toHaveValue('日本語が話せるようになりました。');
 await expect(page.locator('.grammar-guide-rubric-item input[type="checkbox"]').first()).toBeChecked();
});

test('P3 grammar-v3 renders audio speed controls & buttons, Wrong-Question Drill without mutating score, and Review-suggested unit badge',async()=>{
 test.setTimeout(120000);
 await size(1280,860);
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText('G001');

 // Audio controls visible in Section 3 and Sidebar reminder
 await expect(page.locator('.grammar-audio-speed button')).toHaveCount(2);
 await page.locator('.grammar-audio-speed button', {hasText:'0.8×'}).click();
 await expect(page.locator('.grammar-audio-speed button', {hasText:'0.8×'})).toHaveAttribute('aria-pressed','true');
 expect(await page.locator('.grammar-audio-btn').count()).toBeGreaterThanOrEqual(5);

 // Complete practice with 2 intentional mistakes (<80% -> 67%) to test Wrong-Question Drill & Unit badge
 await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
 // Q1 wrong (a instead of b)
 await page.locator('.learn-options button[data-option-id="a"]').click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 // Q2 wrong (a instead of d)
 await page.locator('.learn-options button[data-option-id="a"]').click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 // Q3 star-order correct
 for(const id of ['b','d','a','c'])await page.locator(`.star-order-tray button[data-option-id="${id}"]`).click();
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 // Q4, Q5, Q6 production correct
 await page.locator('.production-input').first().fill('はなせるようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.production-input').first().fill('たべないようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.production-input').first().fill('のれるようになりました');
 await page.getByRole('button',{name:'Kirim jawaban',exact:true}).click();

 // Open Recap -> launch Wrong-Question Drill for 2 wrong questions
 await page.getByRole('button',{name:'Lihat rekapitulasi',exact:true}).click();
 await expect(page.locator('.learn-recap')).toContainText('67%');
 await page.getByRole('button',{name:/^Latih ulang soal salah \(2\)/u}).click();
 await expect(page.locator('.learn-drill-banner')).toBeVisible();
 await page.locator('.learn-options button[data-option-id="b"]').click();
 await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.learn-options button[data-option-id="d"]').click();
 await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
 await page.getByRole('button',{name:'Selesai drill',exact:true}).click();
 await expect(page.locator('.learn-drill-summary')).toContainText('Semua soal salah berhasil diperbaiki');

 // Verify saved SQLite score remained 67% and Unit page displays "Perlu ditinjau" badge
 const progressAfter=await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'));
 expect(progressAfter.objectives.G001.latest).toBe(67);
 await page.locator('.learn-breadcrumb').getByRole('button',{name:'Kembali ke unit',exact:true}).click();
 await expect(page.locator('.unit-objective .learn-badge.is-review-needed').first()).toContainText('Perlu ditinjau');
});

test('Unit Practice Labs (Shunkan Sakubun & Mini Scenario) work across N5 & N4 rollout with practiced badge, bilingual switch, and Keigo email scenario',async()=>{
 test.setTimeout(150000);
 await size(1280,860);
 await page.getByRole('button',{name:'Learn',exact:true}).click();

 // 1. N5 Unit 01: Launch Shunkan Sakubun, requeue, finish, and verify practiced indicator
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await expect(page.locator('[data-lab-launch="shunkan"]')).toBeVisible();
 await expect(page.locator('[data-lab-launch="scenario"]')).toBeVisible();
 const n5Before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.locator('[data-lab-launch="shunkan"]').click();
 await expect(page.locator('[data-unit-lab="shunkan"]')).toBeVisible();
 await expect(page.locator('.shunkan-prompt')).toContainText('mahasiswa');

 // Word hint toggle works without revealing full answer
 await page.locator('.shunkan-hint-btn').click();
 await expect(page.locator('.shunkan-hints-strip')).toBeVisible();

 // Reveal first card, requeue it ("Masih mikir"), then finish all cards smoothly
 await page.locator('.shunkan-reveal-btn').click();
 await expect(page.locator('.shunkan-answer-ja')).toContainText('学生');
 await page.locator('.shunkan-rate-retry').click();
 await expect(page.locator('.shunkan-requeue-count')).toContainText('1 diantrekan ulang');
 for(let i=0;i<6;i++){
  await page.locator('.shunkan-reveal-btn').click();
  await page.locator('.shunkan-rate-smooth').click();
 }
 await expect(page.locator('.shunkan-done-card')).toBeVisible();
 await expect(page.locator('.shunkan-review-patterns')).toContainText('G001');

 // Return to Unit 01 and verify "Pernah dilatih" badge appears while SQLite progress stays untouched
 await page.locator('.shunkan-done-card').getByRole('button',{name:'Kembali ke unit',exact:true}).click();
 await expect(page.locator('[data-lab-launch="shunkan"] [data-lab-practiced="true"]')).toContainText('Pernah dilatih');
 const n5After=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 expect(n5After).toEqual(n5Before);

 // Open N5 U01 Mini Writing Scenario
 await page.locator('[data-lab-launch="scenario"]').click();
 await expect(page.locator('[data-unit-lab="scenario"]')).toBeVisible();
 await page.getByRole('button',{name:'Buka kerangka kalimat',exact:true}).click();
 await expect(page.locator('.scenario-starter-ja')).toBeVisible();
 await page.locator('.scenario-textarea').fill('はじめまして。リナです。インドネシアの学生です。');
 await page.locator('.scenario-mission-list input[type="checkbox"]').first().check();
 await page.getByRole('button',{name:'Lihat contoh balasan',exact:true}).click();
 await expect(page.locator('.scenario-model-card')).toBeVisible();

 // Compact 760x620 viewport check with zero horizontal overflow
 await size(760,620);
 expect(await page.locator('.unit-lab-page').evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);

 // 2. N5 Unit 20 (newly rolled-out unit): verify Shunkan & Scenario exist and switch language ID -> EN -> ID
 await size(1280,860);
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:'N5',exact:true}).click();
 await page.getByRole('button',{name:/^Pilih Unit 20:/u}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await expect(page.locator('[data-lab-launch="shunkan"]')).toBeVisible();
 await expect(page.locator('[data-lab-launch="scenario"]')).toBeVisible();

 // 3. N4 Unit 19 (Keigo email scenario): verify email format + bilingual toggle ID <-> EN
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('button',{name:/^Pilih Unit 19:/u}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await expect(page.locator('[data-lab-launch="shunkan"]')).toBeVisible();
 await page.locator('[data-lab-launch="scenario"]').click();
 await expect(page.locator('[data-unit-lab="scenario"]')).toContainText('Profesor Yamada');
 await page.getByRole('button',{name:'Inspirasi pola Unit ini',exact:true}).click();
 await expect(page.locator('.scenario-unit-pills .grammar-guide-related-pill')).toHaveCount(7);

 // Switch to English via Settings and confirm scenario updates to EN cleanly, then switch back to ID
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.keyboard.press('Escape');
 await expect(page.locator('[data-unit-lab="scenario"]')).toContainText('Professor Yamada');
 await expect(page.locator('[data-unit-lab="scenario"]')).toContainText('Email');
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByRole('button',{name:'Bahasa Indonesia',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','id');
 await page.keyboard.press('Escape');
 await expect(page.locator('[data-unit-lab="scenario"]')).toContainText('Profesor Yamada');
});
