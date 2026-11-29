import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){
 app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'0'}});
 page=await app.firstWindow();
 await page.waitForLoadState('domcontentloaded');
}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-furigana-'));await launch();});
test.afterEach(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});

const mode=()=>page.getByRole('switch',{name:'Tampilkan furigana',exact:true});
const learn=()=>page.getByRole('button',{name:'Learn',exact:true}).click();
async function openLesson(){
 await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G001'));
 await learn();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
}

test('the shared switch preserves grammar spellings, draft writing, and saved progress',async()=>{
 await openLesson();
 await expect(mode()).toHaveCount(1);
 const example=()=>page.locator('.lesson-meaning-example .lesson-ja');
 await expect(example()).toHaveText('私は学生です。');
 await expect(example().locator('ruby')).toHaveCount(0);
 const progress=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.locator('[data-lesson-step="6"]').click();
 const draft=page.getByLabel('Kalimatmu',{exact:true});
 await draft.fill('私は学生です。');
 await mode().focus();
 await page.keyboard.press('Space');
 await expect(mode()).toBeChecked();
 await expect.poll(()=>page.evaluate(()=>window.obo.settings().then(s=>s.learnScript))).toBe('furigana');
 await expect(draft).toHaveValue('私は学生です。');
 await page.locator('[data-lesson-step="0"]').click();
 await expect(example().locator('ruby rt')).toHaveText(['わたし','がくせい']);
 expect(await example().evaluate(el=>{
  const base=el.cloneNode(true) as HTMLElement;
  base.querySelectorAll('rt').forEach(rt=>rt.remove());
  return base.textContent;
 })).toBe('私は学生です。');
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(progress);

 await app.close();
 await launch();
 await expect(mode()).toHaveCount(0);
 await openLesson();
 await expect(page.locator('header.workspace-toolbar').getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();
 await expect(example().locator('ruby rt')).toHaveText(['わたし','がくせい']);
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
 await expect(page.getByRole('switch',{name:/Furigana/})).toHaveCount(0);
 await page.keyboard.press('Escape');
 await mode().uncheck();
 await expect(mode()).not.toBeChecked();
 await expect(example()).toHaveText('私は学生です。');
});

test('a failed global preference save rolls back and can be retried without remounting the lesson',async()=>{
 await openLesson();
 await page.locator('[data-lesson-step="6"]').click();
 const draft=page.getByLabel('Kalimatmu',{exact:true});
 await draft.fill('私は学生です。');
 await app.evaluate(({ipcMain})=>{
  const handlers=(ipcMain as any)._invokeHandlers;
  (globalThis as any).__furiganaSave=handlers.get('obo:saveSettings');
  handlers.set('obo:saveSettings',()=>{throw Error('Tes gagal menyimpan mode.');});
 });
 await mode().click();
 await expect(page.getByRole('alert')).toContainText('Tes gagal menyimpan mode.');
 await expect(mode()).not.toBeChecked();
 await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:saveSettings',(globalThis as any).__furiganaSave));
 await page.getByRole('button',{name:'Coba simpan lagi',exact:true}).click();
 await expect(mode()).toBeChecked();
 await expect(page.getByRole('alert')).toHaveCount(0);
 await expect(draft).toHaveValue('私は学生です。');
});

test('the setting reaches vocabulary and kanji and withholds a quiz reading until answer',async()=>{
 await page.evaluate(async()=>{
  await window.obo.lexicon.position('vocabulary',{view:'item',unitId:'U01',itemId:'V001'});
  await window.obo.lexicon.position('kanji',{view:'item',unitId:'U01',itemId:'K001'});
 });
 await learn();
 await page.getByRole('tab',{name:'Kosakata',exact:true}).click();
 await expect(page.locator('.spotlight-identity h1')).toHaveText('私');
 await mode().check();
 await expect(page.locator('.spotlight-identity h1 ruby rt')).toHaveText('わたし');
 await page.getByRole('tab',{name:'Kanji',exact:true}).click();
 await expect(mode()).toBeChecked();
 await expect(page.locator('.kanji-example-word h3 rt').first()).toHaveText('にほん');
 await expect(page.locator('.kanji-reference-readings')).toBeVisible();
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
 await page.evaluate(()=>window.obo.lexicon.position('kanji',{view:'practice',unitId:'U01',contextId:'K001'}));
 await learn();
 const question=page.locator('.learn-question'),stem=question.locator('.learn-stem');
 await question.locator('.learn-options button').first().click();
 await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
 await expect(question).toContainText(/bacaan/i);
 await expect(stem).toHaveText('日本');
 await expect(question.locator('rt')).toHaveCount(0);
 await question.locator('.learn-options button').first().click();
 await expect(question.locator('.learn-feedback')).toBeVisible();
 await expect(stem.locator('ruby rt')).toHaveText('にほん');
});
