import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;
const artifactDir=process.env.OBO_DOKKAI_SHOTS||'';

async function launch(){
 app=await electron.launch({
  executablePath:process.env.OBO_EXECUTABLE,
  args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],
  env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'},
 });
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
}

test.beforeAll(async()=>{
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-dokkai-e2e-'));
 await launch();
});

test.afterAll(async()=>{
 await app?.close();
 await rm(dataPath,{recursive:true,force:true});
});

test('Dokkai v2: clean Japanese Reading heading, 12 passages/level, format badges, Newspaper Article card, EPUB-style dictionary & floating glossary popovers, N5-only prompt translation, and single auto-disabled Furigana in Exam Mode',async()=>{
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('tab',{name:'Membaca',exact:true}).click();

 // Clean heading without subtitle paragraph, and 12 N5 passages with format badges.
 await expect(page.getByRole('heading',{name:'Membaca Jepang',exact:true})).toBeVisible();
 await expect(page.locator('.reading-catalog-header p')).toHaveCount(0);
 await expect(page.locator('.reading-card')).toHaveCount(12);
 await expect(page.locator('.reading-format-badge').filter({hasText:'Berita Koran'})).toBeVisible();

 // Genre filter works cleanly (4 per genre).
 await page.getByRole('button',{name:'Pencarian Informasi',exact:true}).click();
 await expect(page.locator('.reading-card')).toHaveCount(4);
 await page.getByRole('button',{name:/^Semua/}).click();
 await expect(page.locator('.reading-card')).toHaveCount(12);

 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'dokkai-v2-catalog.png'),animations:'disabled'});

 // Open N5-R02 (Medium Essay) in Practice Mode.
 const mediumCard=page.locator('.reading-card').filter({hasText:'Hari Minggu di Taman Midori'});
 await mediumCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();
 await expect(page.locator('.reading-document-card')).toBeVisible();

 // N5 Practice Mode shows optional "Terjemahkan soal" button; clicking toggles prompt translation.
 const translateBtn=page.getByRole('button',{name:'Terjemahkan soal',exact:true});
 await expect(translateBtn).toBeVisible();
 await translateBtn.click();
 await expect(page.locator('.reading-prompt-translation')).toBeVisible();

 // Q1 underlines 「そこ」 (u1) in the left passage.
 await expect(page.locator('.reading-span[data-span-id="u1"].is-underlined')).toBeVisible();

 // Floating Glossary popover opens without pushing workspace down, and closes on Escape.
 const docTopBefore=await page.locator('.reading-document-card').evaluate(el=>el.getBoundingClientRect().top);
 await page.getByRole('button',{name:/^Glosarium/}).click();
 await expect(page.locator('.reading-glossary-popover')).toBeVisible();
 const docTopAfter=await page.locator('.reading-document-card').evaluate(el=>el.getBoundingClientRect().top);
 expect(Math.abs(docTopAfter-docTopBefore)).toBeLessThan(2);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'dokkai-v2-glossary-popover.png'),animations:'disabled'});
 await page.keyboard.press('Escape');
 await expect(page.locator('.reading-glossary-popover')).toHaveCount(0);

 // Clicking a glossary-highlighted word opens EPUB-style floating VocabularyPopup with Passage Glossary + JMdict entries.
 await page.locator('.reading-glossary-hit').first().click();
 const dictPopup=page.locator('.floating-action.vocabulary-popup.context-peek');
 await expect(dictPopup).toBeVisible();
 await expect(dictPopup.locator('.reading-popup-glossary')).toBeVisible();
 await expect(dictPopup.locator('.lookup-term')).toBeVisible({timeout:10000});
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'dokkai-v2-epub-popup.png'),animations:'disabled'});
 await page.getByRole('button',{name:'Tutup kamus',exact:true}).click();
 await expect(dictPopup).toHaveCount(0);

 // Finish N5-R02 Practice Mode & verify evidence highlight + translation toggle + Grammar jump.
 for(let i=0;i<3;i++){
  await page.locator('.reading-option').first().click();
  await expect(page.locator('.reading-feedback')).toBeVisible();
  await expect(page.locator('.reading-span.is-evidence').first()).toBeVisible();
  if(i<2)await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 }
 await page.getByRole('button',{name:'Lihat bedah bacaan',exact:true}).click();
 await expect(page.locator('.reading-recap-card')).toBeVisible();
 await page.locator('.reading-recap-card').getByRole('button',{name:'Tampilkan terjemahan',exact:true}).click();
 await expect(page.locator('.reading-block-translation').first()).toBeVisible();
 await page.locator('.reading-grammar-links button').first().click();
 await expect(page.getByRole('tab',{name:'Grammar',exact:true})).toHaveAttribute('aria-selected','true');
 await expect(page.locator('.learn-breadcrumb')).toContainText('G012');

 // Turn global Furigana ON, then switch to N4 -> Membaca.
 const globalFurigana=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});
 await globalFurigana.check();
 await expect(globalFurigana).toBeChecked();

 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('tab',{name:'Membaca',exact:true}).click();
 await expect(page.locator('.reading-card')).toHaveCount(12);

 // Verify new N4 Newspaper Article format (N4-R08) renders editorial header & underline cleanly.
 const articleCard=page.locator('.reading-card').filter({hasText:'Berita Koran: Kebangkitan Kerajinan Keramik Tradisional'});
 await expect(articleCard).toBeVisible();
 await articleCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();
 await expect(page.locator('.reading-document-card.is-article')).toBeVisible();
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'dokkai-n4-newspaper.png'),animations:'disabled'});
 await page.getByRole('button',{name:'Daftar bacaan',exact:true}).click();

 // N4 Practice Mode must NOT show "Terjemahkan soal".
 const jobCard=page.locator('.reading-card').filter({hasText:'Lowongan Kerja Paruh Waktu Kafe & Toko Buku'});
 await jobCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();
 await expect(page.getByRole('button',{name:'Terjemahkan soal',exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Daftar bacaan',exact:true}).click();

 // N4 Exam Mode on N4-R06 (Part-time Job Flyer): single Furigana switch auto-disabled & OFF, 100% Japanese document labels.
 await jobCard.getByRole('button',{name:'Mode Ujian',exact:true}).click();
 await expect(page.locator('.reading-info-table')).toBeVisible();
 await expect(page.locator('.reading-notes-block')).toBeVisible();
 await expect(globalFurigana).toBeDisabled();
 await expect(globalFurigana).not.toBeChecked();
 await expect(page.getByRole('button',{name:/Furigana/})).toHaveCount(0);
 await expect(page.locator('.reading-document-card')).not.toContainText(/Date|Tanggal|Terms|Weekend/i);

 // Select options across all 3 questions without immediate feedback; submit exam.
 await page.locator('.reading-option').nth(0).click();
 await page.locator('.reading-option').nth(1).click();
 await expect(page.locator('.reading-feedback')).toHaveCount(0);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'dokkai-v2-exam-n4-job.png'),animations:'disabled'});

 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.reading-option').first().click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.reading-option').first().click();

 await page.getByRole('button',{name:'Kumpulkan & Lihat Hasil',exact:true}).click();
 await expect(page.locator('.reading-recap-card')).toBeVisible();
 // After Exam Mode completes, the global Furigana switch unlocks and restores the user's saved ON state!
 await expect(globalFurigana).toBeEnabled();
 await expect(globalFurigana).toBeChecked();

 // Compact dark mode layout (760x620) has no horizontal overflow.
 const native=await app.browserWindow(page);
 await native.evaluate(win=>win.unmaximize());
 await native.evaluate(win=>win.setContentSize(760,620));
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([760,620]);
 if(await page.locator('html').getAttribute('data-theme')!=='dark'){
  await page.getByRole('button',{name:'Tema gelap',exact:true}).click();
 }
 const readingRegion=page.getByRole('region',{name:'Learn Membaca',exact:true});
 expect(await readingRegion.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
});
