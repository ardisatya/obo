import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id:string){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await expect.poll(async()=>{await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);return page.evaluate(()=>[innerWidth,innerHeight]);}).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-unified-sequence-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-unified-sequence-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('all non-Time grammar meaning/formation models use readable single rows without page overflow',async()=>{
 test.setTimeout(420000);const course=JSON.parse(await readFile('.obo-preview/learn/n5.json','utf8')),lessons=course.objectives.filter((x:any)=>x.strand!=='Time & counters'),failures:string[]=[],metrics:any[]=[];
 for(const lesson of lessons){
  await open(lesson.id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  for(const [w,h,theme,script]of [[1440,900,'light','kanji'],[1024,800,'dark','kanji'],[900,720,'light','furigana'],[760,620,'dark','furigana']]as const){
   await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).setChecked(script==='furigana');
   for(const step of [0,1]){
    await page.locator(`[data-lesson-step="${step}"]`).click();const panel=page.locator(`[data-lesson-panel="${step}"]`);await expect(panel.locator(':scope>h2')).toBeFocused();await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const m=await panel.evaluate(el=>({overflow:el.scrollWidth>el.clientWidth+2,models:[...el.querySelectorAll('.single-row-track')].map(track=>{const children=[...track.children],boxes=children.map(x=>x.getBoundingClientRect()),top=boxes[0]?.top??0;return {count:children.length,single:boxes.every(x=>Math.abs(x.top-top)<1),readable:[...track.querySelectorAll('.lesson-ja,.grammar-concept-form')].every(x=>parseFloat(getComputedStyle(x).fontSize)>=14),overflowing:[...track.querySelectorAll('p')].filter(x=>x.scrollWidth>x.clientWidth+2).length};})}));
    metrics.push({id:lesson.id,strand:lesson.strand,w,theme,script,step,...m});
    if(m.overflow||m.models.some(x=>!x.single||!x.readable||x.overflowing))failures.push(`${lesson.id}/${step}/${w}/${script}: ${JSON.stringify(m)}`);
    const teaching=lesson.teaching;
    const reference=teaching.demonstrativePages??teaching.particlePages??teaching.sentencePages??teaching.adjectivePages??teaching.verbPages;
    const expectsModel=reference?!!reference.tutor?.formation:!!teaching.formation.steps.length;
    if(step===1&&!m.models.length&&expectsModel)failures.push(`${lesson.id}: formation model missing shared policy`);
    if(script==='furigana')await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
    if(['G078','G110','G024','G040','G007','G004'].includes(lesson.id)&&(w===1440||w===760)){await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/unified-row-${lesson.id}-${step}-${w}.png`,animations:'disabled'});}
    await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});
   }
  }
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
 await writeFile('.impeccable/review/unified-row-audit.json',JSON.stringify({lessons:lessons.length,cases:metrics.length,failures,metrics},null,2));expect(failures).toEqual([]);
});

test('very long transformations stay on one row and can be scrolled with the keyboard',async()=>{
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers;for(const name of ['obo:learn:lesson','obo:learn:previewLesson']){const original=handlers.get(name);handlers.set(name,async(event:any,course:string,id:string)=>{const result=await original(event,course,id);if(id!=='G103')return result;const x=structuredClone(result);x.teaching.verbPages.tutor.formation.worked=Array.from({length:12},(_,i)=>({form:`${i+1}`,label:`Langkah ${i+1}`}));return x;});}});
 await open('G103');await size(900,720);await page.locator('[data-lesson-step="1"]').click();const viewport=page.getByRole('region',{name:'Urutan pembentukan',exact:true}),track=page.locator('.tutor-worked');
 await expect(viewport).toHaveAttribute('tabindex','0');await expect(track.locator(':scope>li')).toHaveCount(12);expect(await track.locator(':scope>li').evaluateAll(els=>{const tops=els.map(el=>el.getBoundingClientRect().top);return Math.max(...tops)-Math.min(...tops);})).toBeLessThan(1);
 await viewport.focus();await page.keyboard.press('ArrowRight');await expect.poll(()=>viewport.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);await track.locator(':scope>li').last().scrollIntoViewIfNeeded();await expect(track.locator(':scope>li').last()).toBeInViewport();await page.screenshot({path:'.impeccable/review/unified-row-keyboard-scroll.png',animations:'disabled'});
});

test('Time & counters keeps its dedicated timeline and formation layout',async()=>{
 for(const id of ['G013','G018']){
  await open(id);await size(760,620);
  for(const step of [0,1]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   await expect(page.locator(`[data-lesson-panel="${step}"] .single-row-track`)).toHaveCount(0);
  }
  await page.locator('[data-lesson-step="0"]').click();
  await expect(page.locator('.time-tutor-timeline [data-time-role]')).toHaveCount(3);
 }
});

test('legacy particles meaning also keeps long models in a contained single row',async()=>{
 await app.evaluate(({ipcMain})=>{const handlers=(ipcMain as any)._invokeHandlers;for(const name of ['obo:learn:lesson','obo:learn:previewLesson']){const original=handlers.get(name);handlers.set(name,async(event:any,course:string,id:string)=>{const result=await original(event,course,id);if(id!=='G033')return result;const x=structuredClone(result);delete x.teaching.particlePages.tutor.meaning;x.teaching.concept.visual.items=Array.from({length:12},(_,i)=>({form:String(i+1),label:`Unsur ${i+1}`,description:`Penjelasan ${i+1}`}));return x;});}});
 await open('G033');await size(760,620);const track=page.locator('.grammar-concept-particles .single-row-track');
 await expect(track.locator(':scope>div')).toHaveCount(12);expect(await track.locator(':scope>div').evaluateAll(items=>new Set(items.map(x=>x.getBoundingClientRect().top)).size)).toBe(1);
 expect(await track.locator('.grammar-concept-form').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBe(14);
 const viewport=page.getByRole('region',{name:'Model makna',exact:true});await viewport.focus();await page.keyboard.press('ArrowRight');await expect.poll(()=>viewport.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
 expect(await page.locator('[data-lesson-panel="0"]').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
});

test('content-sized columns give full verb sentences more space and keep paired frames aligned',async()=>{
 for(const id of ['G083','G078','G024','G007']){
  await open(id);await page.locator('[data-lesson-step="1"]').click();
  for(const [w,h]of [[1440,900],[760,620]]){
   await size(w,h);await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).setChecked(w===760);
   const track=page.locator('[data-lesson-panel="1"] .single-row-track').first();
   await expect.poll(()=>track.evaluate(el=>Boolean((el as HTMLElement).style.getPropertyValue('--sequence-columns')))).toBe(true);
   const boxes=await track.locator(':scope>*').evaluateAll(items=>items.map(x=>{const r=x.getBoundingClientRect();return {top:r.top,width:r.width};}));
   expect(boxes.every(x=>Math.abs(x.top-boxes[0].top)<1)).toBe(true);
   const contained=await track.evaluate(el=>{const viewport=el.parentElement!;return viewport.scrollWidth<=viewport.clientWidth+1||viewport.tabIndex===0;});expect(contained).toBe(true);
   if(id==='G083'&&w===1440){expect(boxes[3].width).toBeGreaterThan(boxes[0].width+100);const form=track.locator('li:last-child .lesson-ja');expect(await form.evaluate(el=>el.clientHeight-parseFloat(getComputedStyle(el).paddingTop)-parseFloat(getComputedStyle(el).paddingBottom))).toBeLessThan(45);}
   if(id==='G024'){const aligned=await track.locator(':scope>li').evaluateAll(items=>items.every(item=>{const a=item.querySelector('.sentence-frame-part')!.getBoundingClientRect(),b=item.querySelector('.sentence-tutor-worked')!.getBoundingClientRect();return Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1;}));expect(aligned).toBe(true);}
   expect(await page.locator('[data-lesson-panel="1"]').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
   if(id==='G083'){await page.locator('[data-lesson-panel="1"]>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/content-width-${id}-${w}.png`,animations:'disabled'});}
  }
 }
});
