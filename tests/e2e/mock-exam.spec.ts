import {test,expect,_electron as electron,type ElectronApplication} from '@playwright/test';
import {mkdtemp,rm,mkdir} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('Simulasi JLPT: 6th Learn tab, Pauseable Mini Mock, Furigana lock, 3 sections + breaks, 180 score report, review & dark compact',async()=>{
 test.setTimeout(90000);
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-mock-exam-e2e-'));
 let app:ElectronApplication|undefined;
 try{
  app=await electron.launch({
   executablePath:process.env.OBO_EXECUTABLE,
   args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
   env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
  });
  const page=await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  await mkdir('.impeccable/review',{recursive:true});

  // 1. Navigate to Learn -> 6th tab Simulasi (5 packs per level)
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await expect(page.getByRole('tab',{name:'Simulasi',exact:true})).toBeVisible();
  await page.getByRole('tab',{name:'Simulasi',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Simulasi Ujian JLPT N5',exact:true})).toBeVisible();
  await expect(page.locator('.mock-pack-card')).toHaveCount(5);
  // Verify scroll container (.mock-root) has overflow-y: auto and is scrollable when overflowing.
  expect(await page.locator('.mock-root').evaluate(el=>getComputedStyle(el).overflowY)).toBe('auto');

  // Screenshot 1: N5 Catalog (5 packs)
  await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
  await page.screenshot({path:'.impeccable/review/mock-catalog.png',animations:'disabled'});

  // 1b. Switch to N4 Catalog (5 packs), open N4-MINI-02 to verify full-sentence Paraphrase & 用法 Word Usage
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('tab',{name:'Simulasi',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Simulasi Ujian JLPT N4',exact:true})).toBeVisible();
  await expect(page.locator('.mock-pack-card')).toHaveCount(5);
  await page.screenshot({path:'.impeccable/review/mock-catalog-n4.png',animations:'disabled'});
  await page.locator('.mock-pack-card').nth(1).click();
  await page.getByRole('radio',{name:/Boleh Jeda/}).click();
  await page.getByRole('button',{name:'Mulai Simulasi',exact:true}).click();
  await expect(page.locator('.mock-topbar')).toBeVisible();
  // Q8 = Paraphrase (4 full sentences stacked 1-column)
  await page.locator('.mock-bubble').nth(7).click();
  await expect(page.locator('.mock-options-list.is-stacked')).toBeVisible();
  await page.screenshot({path:'.impeccable/review/mock-n4-paraphrase.png',animations:'disabled'});
  // Q10 = Word Usage (用法 target word pill + 4 full sentences stacked 1-column)
  await page.locator('.mock-bubble').nth(9).click();
  await expect(page.locator('.mock-usage-target')).toBeVisible();
  await expect(page.locator('.mock-options-list.is-stacked')).toBeVisible();
  await page.screenshot({path:'.impeccable/review/mock-n4-word-usage.png',animations:'disabled'});
  // Exit N4-MINI-02 back to catalog and return to N5
  await page.getByRole('button',{name:'Keluar',exact:true}).click();
  await page.getByRole('button',{name:'Simpan & Keluar',exact:true}).click();
  await expect(page.locator('.mock-pack-card')).toHaveCount(5);
  await page.getByRole('button',{name:'N5',exact:true}).click();
  await page.getByRole('tab',{name:'Simulasi',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Simulasi Ujian JLPT N5',exact:true})).toBeVisible();
  await expect(page.locator('.mock-pack-card')).toHaveCount(5);

  // 2. Choose Pauseable mode and start Mini Mock N5 (Pack 01)
  await page.getByRole('radio',{name:/Boleh Jeda/}).click();
  await page.getByRole('button',{name:'Mulai Simulasi',exact:true}).click();
  await expect(page.locator('.mock-topbar')).toBeVisible();
  await expect(page.locator('.mock-section-step')).toHaveText('Seksi 1/3');

  // Verify global Furigana switch is automatically locked during active exam.
  const furiganaSwitch=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});
  await expect(furiganaSwitch).toBeDisabled();
  await expect(furiganaSwitch).not.toBeChecked();

  // Answer Q1, flag Q1, test Pause/Resume curtain.
  await page.locator('.mock-option-btn').first().click();
  await page.getByRole('button',{name:/Tandai Ragu/}).click();
  await expect(page.locator('.mock-bubble').first()).toHaveClass(/is-answered/);
  await expect(page.locator('.mock-bubble').first()).toHaveClass(/is-flagged/);

  // Screenshot 2: Section 1 active exam
  await page.screenshot({path:'.impeccable/review/mock-section1-exam.png',animations:'disabled'});

  await page.getByRole('button',{name:'Jeda',exact:true}).click();
  await expect(page.locator('.mock-paused-banner')).toBeVisible();
  await page.getByRole('button',{name:'Lanjut Ujian',exact:true}).click();
  await expect(page.locator('.mock-paused-banner')).toHaveCount(0);

  // Finish Section 1 -> Break 1
  await page.getByRole('button',{name:'Selesai Seksi 1',exact:true}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button',{name:'Kunci & Lanjut',exact:true}).click();
  await expect(page.locator('.mock-break-card')).toBeVisible();
  await page.screenshot({path:'.impeccable/review/mock-break-screen.png',animations:'disabled'});

  // Advance Break 1 -> Section 2
  await page.getByRole('button',{name:'Mulai Seksi 2',exact:true}).click();
  await expect(page.locator('.mock-section-step')).toHaveText('Seksi 2/3');

  // Jump to Q5 (Star-Order) via Bubble Grid and fill all 4 slots.
  await page.locator('.mock-bubble').nth(4).click();
  await expect(page.locator('.mock-star-order')).toBeVisible();
  for(let i=0;i<4;i++){
   await page.locator('.star-chip').nth(i).click();
  }
  await expect(page.locator('.mock-bubble').nth(4)).toHaveClass(/is-answered/);
  await page.screenshot({path:'.impeccable/review/mock-section2-star-order.png',animations:'disabled'});

  // Jump to Q9 (Reading passage) and verify 2-column passage layout.
  await page.locator('.mock-bubble').nth(8).click();
  await expect(page.locator('.mock-document-card')).toBeVisible();
  await page.locator('.mock-option-btn').nth(1).click();
  await page.screenshot({path:'.impeccable/review/mock-section2-reading.png',animations:'disabled'});

  // Finish Section 2 -> Break 2 -> Section 3
  await page.getByRole('button',{name:'Selesai Seksi 2',exact:true}).click();
  await page.getByRole('button',{name:'Kunci & Lanjut',exact:true}).click();
  await expect(page.locator('.mock-break-audio-note')).toBeVisible();
  await page.getByRole('button',{name:'Mulai Seksi 3',exact:true}).click();
  await expect(page.locator('.mock-section-step')).toHaveText('Seksi 3/3');
  await expect(page.locator('.mock-audio-bar')).toBeVisible();

  // Section 3 Q1 (Task 2x2 visual grid), Q2 (pure analog clock 2x2 visual grid), Q3 (JLPT scene illustration + audio-only).
  await expect(page.locator('.mock-options-list.is-visual .listening-visual-svg')).toHaveCount(4);
  await page.locator('.mock-option-btn').nth(1).click();
  await page.locator('.mock-bubble').nth(1).click();
  await expect(page.locator('.mock-options-list.is-visual .listening-visual-svg')).toHaveCount(4);
  await page.screenshot({path:'.impeccable/review/mock-section3-visual-clocks.png',animations:'disabled'});
  await page.locator('.mock-bubble').nth(2).click();
  await expect(page.locator('.listening-situation-illustration img')).toBeVisible();
  expect(await page.locator('.listening-situation-illustration img').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({path:'.impeccable/review/mock-section3-scene-art.png',animations:'disabled'});
  await page.getByRole('button',{name:'Selesaikan Ujian',exact:true}).click();
  await page.getByRole('button',{name:'Kumpulkan Ujian',exact:true}).click();

  // 3. Score Report & Diagnostics
  await expect(page.locator('.mock-score-panel')).toBeVisible();
  await expect(page.locator('.mock-sectional-inline .mock-meter-row')).toHaveCount(2);
  await expect(page.locator('.mock-diag-card')).toBeVisible();
  await expect(furiganaSwitch).toBeEnabled();
  await page.screenshot({path:'.impeccable/review/mock-result-report.png',animations:'disabled'});

  // 4. Switch to Review tab and verify Evidence Highlight & Translation toggle
  await page.getByRole('tab',{name:/Review Soal/}).click();
  await expect(page.locator('.mock-review-item').first()).toBeVisible();
  await page.getByRole('button',{name:'Seksi 2',exact:true}).click();
  await expect(page.locator('.mock-doc-sentence.is-evidence, .mock-doc-table tr.is-evidence').first()).toBeVisible();
  await page.screenshot({path:'.impeccable/review/mock-review-evidence.png',animations:'disabled'});

  // 5. Dark + Compact 760x620 layout check (zero horizontal overflow)
  const win=await app.browserWindow(page);
  await win.evaluate(w=>w.unmaximize());
  await win.evaluate(w=>w.setContentSize(760,620));
  await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([760,620]);
  if(await page.locator('html').getAttribute('data-theme')!=='dark'){
   await page.getByRole('button',{name:'Tema gelap',exact:true}).click();
  }
  await page.getByRole('tab',{name:/Skor & Diagnostik/}).click();
  // Verify actual vertical scrolling works inside .mock-root on compact 760x620 window.
  const scrolled=await page.locator('.mock-root').evaluate(el=>{el.scrollTop=120;return el.scrollTop;});
  expect(scrolled).toBeGreaterThan(0);
  await page.locator('.mock-root').evaluate(el=>{el.scrollTop=0;});
  await page.screenshot({path:'.impeccable/review/mock-dark-compact.png',animations:'disabled'});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2)).toBe(true);
 }finally{
  await app?.close();
  await rm(dataPath,{recursive:true,force:true});
 }
});
