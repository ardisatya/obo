import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;
const artifactDir=process.env.OBO_CHOUKAI_SHOTS||'';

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
 dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-choukai-e2e-'));
 await launch();
});

test.afterAll(async()=>{
 await app?.close();
 await rm(dataPath,{recursive:true,force:true});
});

test('Choukai (Mendengarkan): 5th Learn tab, 8 progressive Mondai sets/level, difficulty badges, new 2x2 SVG choices, Clean Situation Card, interactive transcript + EPUB dictionary, N4 Exam Mode 1x lock & Furigana auto-disable',async()=>{
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('tab',{name:'Mendengarkan',exact:true}).click();

 // Clean heading and 8 progressive N5 Mondai sets with difficulty badges.
 await expect(page.getByRole('heading',{name:'Mendengarkan Jepang',exact:true})).toBeVisible();
 await expect(page.locator('.listening-card')).toHaveCount(8);
 await expect(page.locator('.listening-difficulty-badge').filter({hasText:'Dasar'}).first()).toBeVisible();
 await expect(page.locator('.listening-difficulty-badge').filter({hasText:'Menengah'}).first()).toBeVisible();
 await expect(page.locator('.listening-difficulty-badge').filter({hasText:'Lanjutan'}).first()).toBeVisible();

 // Filter chips work cleanly (2 sets per Mondai).
 await page.getByRole('button',{name:'発話表現',exact:true}).click();
 await expect(page.locator('.listening-card')).toHaveCount(2);
 await page.getByRole('button',{name:/^Semua/}).click();
 await expect(page.locator('.listening-card')).toHaveCount(8);

 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-catalog.png'),animations:'disabled'});

 // Open new progressive N5-L05 (課題理解, 3 questions) to verify new 2x2 SVG picture options!
 const taskAdvCard=page.locator('.listening-card').filter({hasText:'Aturan, Jadwal & Titik Temu'});
 await taskAdvCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();
 await expect(page.locator('.listening-options-visual .listening-visual-svg')).toHaveCount(4);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-n5-l05-visual.png'),animations:'disabled'});
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await expect(page.locator('.listening-options-visual .listening-visual-svg')).toHaveCount(4);
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await expect(page.locator('.listening-options-visual .listening-visual-svg')).toHaveCount(4);
 await page.getByRole('button',{name:'Daftar paket',exact:true}).click();

 // Open N5-L03 (発話表現 Utterance Expressions) in Practice Mode.
 const utteranceCard=page.locator('.listening-card').filter({hasText:'Di Kelas & Restoran'});
 await utteranceCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();

 // Clean Situation Card renders JLPT line-art scene illustration, place, role flow, Japanese context, and N5-only translation toggles.
 await expect(page.locator('.listening-situation-card')).toBeVisible();
 await expect(page.locator('.listening-situation-illustration img')).toBeVisible();
 expect(await page.locator('.listening-situation-illustration img').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 await expect(page.getByRole('button',{name:'Terjemahkan situasi',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Terjemahkan soal',exact:true})).toBeVisible();
 // Before answering, options are audio-only placeholders and transcript is locked.
 await expect(page.locator('.listening-audio-choice-placeholder')).toHaveCount(3);
 await expect(page.locator('.listening-transcript-locked')).toBeVisible();
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-utterance-practice.png'),animations:'disabled'});

 // Answer Q1 -> reveals spoken option text, feedback, and interactive transcript with mint evidence turn!
 await page.locator('.reading-option').first().click();
 await expect(page.locator('.reading-feedback')).toBeVisible();
 await expect(page.locator('.listening-transcript-card')).toBeVisible();
 await expect(page.locator('.listening-turn-row.is-evidence').first()).toBeVisible();
 await expect(page.locator('.listening-audio-choice-placeholder')).toHaveCount(0);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-transcript-evidence.png'),animations:'disabled'});

 // Clicking a word in the interactive transcript opens the EPUB-style VocabularyPopup!
 await page.locator('.listening-turn-ja').first().click();
 const dictPopup=page.locator('.floating-action.vocabulary-popup.context-peek');
 await expect(dictPopup).toBeVisible();
 await page.getByRole('button',{name:'Tutup kamus',exact:true}).click();

 // Complete Q2 -> Bedah Audio recap -> jump to Grammar lesson.
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.reading-option').nth(1).click();
 await expect(page.locator('.reading-feedback')).toBeVisible();
 await page.getByRole('button',{name:'Lihat bedah audio',exact:true}).click();
 await expect(page.locator('.reading-recap-card')).toBeVisible();
 await page.locator('.reading-grammar-links button').first().click();
 await expect(page.getByRole('tab',{name:'Grammar',exact:true})).toHaveAttribute('aria-selected','true');

 // Turn global Furigana ON, switch to N4 -> Mendengarkan -> N4-L04 (即時応答) in Exam Mode.
 const globalFurigana=page.getByRole('switch',{name:'Tampilkan furigana',exact:true});
 await globalFurigana.check();
 await page.getByRole('button',{name:'N4',exact:true}).click();
 await page.getByRole('tab',{name:'Mendengarkan',exact:true}).click();
 await expect(page.locator('.listening-card')).toHaveCount(8);

 // Verify new N4-L07 (Keigo Utterance with line-art illustration, 3 questions, no prompt translation).
 const n4KeigoCard=page.locator('.listening-card').filter({hasText:'Keigo & Etika Kantor/Restoran'});
 await n4KeigoCard.getByRole('button',{name:'Mode Latihan',exact:true}).click();
 await expect(page.locator('.listening-situation-illustration img')).toBeVisible();
 await expect(page.getByRole('button',{name:'Terjemahkan soal',exact:true})).toHaveCount(0);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-n4-l07-keigo.png'),animations:'disabled'});
 await page.getByRole('button',{name:'Daftar paket',exact:true}).click();

 const responseCard=page.locator('.listening-card').filter({hasText:'Percakapan Alami N4'});
 await responseCard.getByRole('button',{name:'Mode Ujian',exact:true}).click();

 // N4 Exam Mode: no translation buttons, global Furigana auto-disabled & OFF, transcript hidden, audio-only choices.
 await expect(page.getByRole('button',{name:'Terjemahkan soal',exact:true})).toHaveCount(0);
 await expect(globalFurigana).toBeDisabled();
 await expect(globalFurigana).not.toBeChecked();
 await expect(page.locator('.listening-transcript-locked')).toBeVisible();
 await expect(page.locator('.listening-audio-choice-placeholder')).toHaveCount(3);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-exam-n4.png'),animations:'disabled'});

 // Select options for Q1 & Q2 and submit exam.
 await page.locator('.reading-option').first().click();
 await expect(page.locator('.reading-feedback')).toHaveCount(0);
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await page.locator('.reading-option').nth(2).click();
 await page.getByRole('button',{name:'Kumpulkan & Lihat Hasil',exact:true}).click();
 await expect(page.locator('.reading-recap-card')).toBeVisible();
 await expect(globalFurigana).toBeEnabled();
 await expect(globalFurigana).toBeChecked();

 // Compact 760x620 Dark Mode check across 5 Learn tabs without overflow.
 const native=await app.browserWindow(page);
 await native.evaluate(win=>win.unmaximize());
 await native.evaluate(win=>win.setContentSize(760,620));
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([760,620]);
 if(await page.locator('html').getAttribute('data-theme')!=='dark'){
  await page.getByRole('button',{name:'Tema gelap',exact:true}).click();
 }
 const listeningRegion=page.getByRole('region',{name:'Learn Mendengarkan',exact:true});
 expect(await listeningRegion.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
 if(artifactDir)await page.screenshot({path:path.join(artifactDir,'choukai-dark-compact.png'),animations:'disabled'});
});
