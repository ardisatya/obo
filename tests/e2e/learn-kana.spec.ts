import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function launch(){app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');}
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-kana-'));await launch();});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
async function openLesson(){await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G001'));await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
test('Kana replaces kanji across seven sections, preserves writing and saved grading, and follows Settings',async()=>{
 await openLesson();const mode=page.getByRole('switch',{name:'Gunakan kana',exact:true});await expect(mode).not.toBeChecked();
 await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText('私は学生です。');await expect(page.locator('.guided-lesson ruby,.guided-lesson rt')).toHaveCount(0);
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.locator('[data-lesson-step="6"]').click();await page.getByLabel('Kalimatmu',{exact:true}).fill('私は学生です。');
 await mode.focus();await page.keyboard.press('Space');await expect(mode).toBeChecked();await expect.poll(()=>page.evaluate(()=>window.obo.settings().then(s=>s.learnScript))).toBe('kana');
 for(let step=0;step<7;step++){
  await page.locator(`[data-lesson-step="${step}"]`).click();
  if(step===5){expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();}
  const visibleText=await page.locator(`[data-lesson-panel="${step}"]`).evaluate(el=>{const clone=el.cloneNode(true) as HTMLElement;clone.querySelectorAll('textarea').forEach(n=>n.remove());return clone.textContent??'';});
  expect(visibleText,`section ${step} contains kana, not kanji`).not.toMatch(/\p{Script=Han}/u);
 }
 await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual({...before,objectives:{...before.objectives,G001:{...before.objectives.G001,read:true}}});
 await page.locator('[data-lesson-step="0"]').click();await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText('わたし は がくせい です。');
 const spacing=await page.locator('.lesson-meaning-example .learn-japanese').evaluate(el=>{const style=getComputedStyle(el);return {letters:style.letterSpacing,words:parseFloat(style.wordSpacing),features:style.fontFeatureSettings};});expect(['normal','0px']).toContain(spacing.letters);expect(spacing.words).toBeGreaterThan(0);expect(spacing.features).toContain('palt');
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();const choice=page.getByRole('group',{name:'Tulisan materi grammar',exact:true});await expect(choice.getByRole('button',{name:'Kana',exact:true})).toHaveAttribute('aria-pressed','true');await choice.getByRole('button',{name:'Kanji',exact:true}).click();await expect(choice.getByRole('button',{name:'Kanji',exact:true})).toHaveAttribute('aria-pressed','true');await page.keyboard.press('Escape');await expect(mode).not.toBeChecked();await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText('私は学生です。');
 await page.locator('[data-lesson-step="5"]').click();const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')),question=course.objectives[0].questions[0];await page.locator(`[data-option-id="${question.correctOptionId}"]`).click();await expect(page.locator('.learn-feedback strong')).toHaveText('Tepat.');const saved=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'));
 await mode.check();await expect(mode).toBeChecked();await expect(page.locator('.learn-feedback')).not.toContainText(/\p{Script=Han}/u);expect(await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'))).toEqual(saved);
 for(const button of await page.locator('.learn-options button').all())await expect(button).toBeDisabled();
 await page.locator('[data-lesson-step="0"]').click();await page.evaluate(async()=>document.fonts.ready);await page.screenshot({path:'.impeccable/review/learn-kana-desktop.png',animations:'disabled'});
 const win=await app.browserWindow(page);await win.evaluate(window=>window.setContentSize(760,620));await page.getByRole('button',{name:'Tema gelap',exact:true}).click();await page.screenshot({path:'.impeccable/review/learn-kana-compact-dark.png',animations:'disabled'});
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await choice.scrollIntoViewIfNeeded();expect(await choice.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.screenshot({path:'.impeccable/review/learn-kana-settings.png',animations:'disabled'});
});
test('Kana persists after restart, rejects invalid preferences, and a failed save retains the previous mode',async()=>{
 await page.evaluate(()=>window.obo.saveSettings({learnScript:'kana'}));await app.close();await launch();await openLesson();const mode=page.getByRole('switch',{name:'Gunakan kana',exact:true});await expect(mode).toBeChecked();await expect(page.locator('.lesson-meaning-example .lesson-ja')).toHaveText('わたし は がくせい です。');
 await page.evaluate(async()=>{try{await window.obo.saveSettings({learnScript:'romaji'} as any);throw Error('Invalid mode was accepted');}catch(error){if(String(error).includes('Invalid mode was accepted'))throw error;}});expect((await page.evaluate(()=>window.obo.settings())).learnScript).toBe('kana');
 await page.locator('[data-lesson-step="6"]').click();await page.getByLabel('Kalimatmu',{exact:true}).fill('私は学生です。');
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers;(globalThis as any).__kanaSave=handlers.get('obo:saveSettings');handlers.set('obo:saveSettings',()=>{throw Error('Tes gagal menyimpan mode.');});});
 await mode.click();await expect(page.getByRole('alert')).toContainText('Tes gagal menyimpan mode.');await expect(mode).toBeChecked();await expect(mode).toBeEnabled();
 await app.evaluate(({ipcMain})=>(ipcMain as any)._invokeHandlers.set('obo:saveSettings',(globalThis as any).__kanaSave));await page.getByRole('button',{name:'Coba simpan lagi',exact:true}).click();await expect(mode).not.toBeChecked();await expect(page.getByRole('alert')).toHaveCount(0);await expect(page.locator('[data-lesson-step="6"]')).toHaveAttribute('aria-current','step');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');
});
test('Kana reaches grammar previews, list titles and canonical pattern labels with contextual readings',async()=>{
 await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeEnabled();
 for(const id of ['G013','G023','G039','G044','G087','G088','G096']){
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();
  await expect(page.locator('.curriculum-preview-pattern')).not.toContainText(/\p{Script=Han}/u);await expect(page.locator('.curriculum-preview-description')).not.toContainText(/\p{Script=Han}/u);
  await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();expect((await page.locator('.unit-objective-label').allTextContents()).join(' ')).not.toMatch(/\p{Script=Han}/u);await expect(page.locator('.unit-preview-pattern')).not.toContainText(/\p{Script=Han}/u);await expect(page.locator('.unit-preview-explanation')).not.toContainText(/\p{Script=Han}/u);
  await page.getByRole('button',{name:'Buka materi',exact:true}).click();await expect(page.locator('.lesson-heading')).not.toContainText(/\p{Script=Han}/u);
  if(id==='G039')await expect(page.locator('.lesson-header-row .learn-pattern')).toContainText('にん');
  if(id==='G087'||id==='G088'){await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.lesson-formation-table')).not.toContainText('く memakai bacaan こ');}
 }
});
test('Kana reading groups remain intact and long examples scale within desktop and compact columns',async()=>{
 const win=await app.browserWindow(page);await win.evaluate(window=>window.setContentSize(1536,1024));
 // G003 retains a short sentence and an actual long reading in content1.1.1.
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G003'));await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();
 await page.locator('[data-lesson-step="2"]').click();await page.evaluate(async()=>document.fonts.ready);
 const examples=page.locator('.lesson-example .lesson-ja>.learn-japanese'),short=examples.first(),long=examples.nth(2);
 await expect(long).toHaveAttribute('data-reading-length',/long/);
 await expect(long).not.toHaveAttribute('aria-busy','true');const original=await long.textContent();expect(original).toMatch(/\S \S/u);expect(original).toContain('かいしゃいん');
 const shortSize=await short.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
 for(const [width,height,theme]of [[1536,1024,'light'],[760,620,'dark']] as const){
  await win.evaluate((window,[w,h])=>window.setContentSize(w,h),[width,height]);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  const size=await long.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));expect(size).toBeGreaterThanOrEqual(16);expect(size).toBeLessThan(shortSize);
  const wordLines=await long.evaluate(el=>{const node=el.firstChild as Text,word='かいしゃいん',at=node.textContent!.indexOf(word),range=document.createRange();range.setStart(node,at);range.setEnd(node,at+word.length);return range.getClientRects().length;});expect(wordLines,'a reading group that fits the column stays on one line').toBe(1);
  await expect(long).toHaveText(original!);const region=page.getByRole('region',{name:'Learn Grammar',exact:true});expect(await region.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.locator('.lesson-example').nth(2).scrollIntoViewIfNeeded();await page.screenshot({path:`.impeccable/review/learn-kana-spacing-long-${width}-${theme}.png`,animations:'disabled'});
 }
});
test('offline word loading failures retry without losing section, writing or the selected mode',async()=>{
 await page.evaluate(()=>window.obo.saveSettings({learnScript:'kanji'}));await app.close();await launch();
 const remote:string[]=[];page.context().on('request',request=>{if(/^https?:/u.test(request.url()))remote.push(request.url());});
 await page.evaluate(()=>{const NativeWorker=window.Worker;let once=true;window.Worker=class extends NativeWorker{constructor(url:URL|string,options?:WorkerOptions){const fail=once&&String(url).includes('learn-tokenizer');if(fail)once=false;super(fail?new URL('./missing-word-worker.js',document.baseURI):url,options);}};});
 await openLesson();await page.locator('[data-lesson-step="6"]').click();await page.getByLabel('Kalimatmu',{exact:true}).fill('私は学生です。');await page.getByRole('switch',{name:'Gunakan kana',exact:true}).check();
 await expect(page.getByRole('alert')).toContainText('Pemisahan kata belum tersedia');await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');
 await page.getByRole('button',{name:'Coba pisahkan lagi',exact:true}).click();await expect(page.locator('.lesson-summary-reminder .lesson-ja')).toHaveText('わたし は がくせい です。');await expect(page.getByRole('alert')).toHaveCount(0);await expect(page.locator('[data-lesson-step="6"]')).toHaveAttribute('aria-current','step');await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');expect(remote).toEqual([]);
});
