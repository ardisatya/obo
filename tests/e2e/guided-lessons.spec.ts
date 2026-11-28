import {displayLearnText} from '../../src/learn-script';
import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
import type {LearnCourse} from '../../src/learn-shared';
let app:ElectronApplication,page:Page,dataPath:string;
test.beforeAll(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-guided-lessons-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterAll(async()=>{await app?.close();await rm(dataPath,{recursive:true,force:true});});
async function size(width:number,height:number){const win=await app.browserWindow(page);await win.evaluate((window,[w,h])=>window.setContentSize(w,h),[width,height]);}
async function openFirst(){await page.getByRole('button',{name:'Learn',exact:true}).click();await page.locator('.curriculum-unit').first().click();await page.getByRole('button',{name:'Lihat 6 materi',exact:true}).click();await page.locator('.unit-objective').first().click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
test('approved guided lesson exposes all seven sections with specific content without marking completion',async()=>{
 await openFirst();await expect(page.getByRole('navigation',{name:'Isi materi',exact:true}).getByRole('button')).toHaveCount(7);
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await expect(page.locator('.lesson-meaning-purpose')).not.toBeEmpty();
 await page.locator('[data-lesson-step="1"]').click();await expect(page.locator('.lesson-formation-steps')).toBeVisible();
 await page.locator('[data-lesson-step="2"]').click();await expect(page.locator('.learn-examples>div')).toHaveCount(3);await expect(page.locator('.learn-examples')).toBeVisible();
 await expect(page.locator('.learn-examples .learn-japanese').first()).toBeVisible();await expect(page.locator('.learn-examples ruby')).toHaveCount(0);await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).check();await expect(page.locator('.learn-examples rt').first()).toBeVisible();
 await page.locator('[data-lesson-step="4"]').click();await expect(page.locator('.lesson-section:visible')).toHaveCount(1);
 await expect(page.locator('.lesson-mistakes')).toBeVisible();await expect(page.locator('.lesson-contrast')).toBeVisible();await page.locator('[data-lesson-step="6"]').click();await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
});
test('writing, section selection, furigana and scroll survive Settings without grading or AI',async()=>{
 await app.evaluate(({ipcMain})=>{const main=globalThis as any;main.__guideAiCalls=0;for(const name of ['obo:explain','obo:study:translate']){const handlers=(ipcMain as any)._invokeHandlers,original=handlers.get(name);handlers.set(name,(...args:any[])=>{main.__guideAiCalls++;return original(...args);});}});
 await page.locator('[data-lesson-step="6"]').click();
 await page.getByLabel('Kalimatmu',{exact:true}).fill('私は学生です。');await expect(page.getByText('Lihat contoh jawaban',{exact:true})).toHaveCount(0);
 const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5')),region=page.getByRole('region',{name:'Learn Grammar',exact:true});const scroll=await region.evaluate(el=>el.scrollTop);
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
 await expect(page.getByLabel('Kalimatmu',{exact:true})).toHaveValue('私は学生です。');await expect(page.locator('[data-lesson-step="6"]')).toHaveAttribute('aria-current','step');await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeChecked();expect(await region.evaluate(el=>el.scrollTop)).toBe(scroll);expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 await page.locator('[data-lesson-step="5"]').click();await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();await expect(page.getByRole('region',{name:'Latihan grammar',exact:true})).toBeVisible();await expect(page.locator('.learn-question')).toHaveCount(1);
 const session=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','G001'));expect(JSON.stringify(session.questions)).not.toContain('optionFeedback');expect(JSON.stringify(session.questions)).not.toContain('correctOptionId');
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse;const question=course.objectives[0].questions[0];const wrong=question.options.find(option=>option.id!==question.correctOptionId)!;
 await page.locator('.learn-question').first().locator(`[data-option-id="${wrong.id}"]`).click();await expect.poll(()=>page.locator('.learn-feedback').first().evaluate(el=>{const copy=el.cloneNode(true) as HTMLElement;copy.querySelectorAll('rt').forEach(rt=>rt.remove());return (copy.textContent??'').replace(/\s/gu,'');})).toContain(displayLearnText(question.optionFeedback![wrong.id],'furigana').replace(/\s/gu,''));
 await expect(page.locator('.learn-feedback').first()).toBeFocused();
 expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001.read).toBe(true);
 expect(await app.evaluate(()=>(globalThis as any).__guideAiCalls)).toBe(0);
});
test('long real lesson sections remain reachable at desktop and minimum windows in both themes',async()=>{
 await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G088'));await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();await expect(page.locator('.learn-breadcrumb')).toContainText('G088');
 for(const [width,height]of [[1536,1024],[760,620]])for(const theme of ['light','dark']){
  await size(width,height);const actual=await page.locator('html').getAttribute('data-theme');if(actual!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();
  await page.locator('[data-lesson-step="0"]').click();const region=page.getByRole('region',{name:'Learn Grammar',exact:true});await region.evaluate(el=>el.scrollTop=0);
  await page.screenshot({path:`.impeccable/review/guided-lesson-${width}-${theme}.png`,animations:'disabled'});
  for(const [index,label]of [[2,'examples'],[4,'contrast'],[1,'formation']] as const){await page.locator(`[data-lesson-step="${index}"]`).click();await page.screenshot({path:`.impeccable/review/guided-lesson-${label}-${width}-${theme}.png`,animations:'disabled'});}
  await page.locator('[data-lesson-step="6"]').click();await page.locator('.lesson-section').last().scrollIntoViewIfNeeded();await expect(page.getByLabel('Kalimatmu',{exact:true})).toBeVisible();
  await page.locator('[data-lesson-step="6"]').click();await page.getByRole('button',{name:'Materi berikutnya',exact:true}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:'Materi berikutnya',exact:true})).toBeInViewport({ratio:1});
  const metrics=await region.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,font:getComputedStyle(el.querySelector('.lesson-example .learn-japanese')!).fontFamily,sections:el.querySelectorAll('.lesson-section').length}));expect(metrics.scroll).toBeLessThanOrEqual(metrics.width);expect(metrics.font).toContain('Noto Serif JP');expect(metrics.sections).toBe(7);
  await writeFile(`.impeccable/review/guided-lesson-layout-${width}-${theme}.json`,JSON.stringify(metrics,null,2));
  
 }
});
test('all132 exact authored guides reach safe lesson IPC without changing progress',async()=>{
 const course=JSON.parse(await readFile('resources/learn/n5.json','utf8')) as LearnCourse;
 const snapshot=await page.evaluate(async ids=>{const before=await window.obo.learn.progress('jlpt-n5'),lessons=[];for(const id of ids)lessons.push(await window.obo.learn.previewLesson('jlpt-n5',id));return {before,after:await window.obo.learn.progress('jlpt-n5'),lessons};},course.objectives.map(objective=>objective.id));
 expect(snapshot.after).toEqual(snapshot.before);expect(snapshot.lessons).toHaveLength(132);
 for(const [i,lesson]of snapshot.lessons.entries()){expect(lesson.teaching).toEqual(course.objectives[i].teaching);expect(lesson.questionCount).toBe(3);expect(lesson).not.toHaveProperty('questions');expect(JSON.stringify(lesson)).not.toMatch(/correctOptionId|optionFeedback|questionFeedback/);}
});
