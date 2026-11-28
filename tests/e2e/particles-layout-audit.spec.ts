import {test,expect,_electron as electron,type ElectronApplication,type Page} from '@playwright/test';
import {mkdtemp,rm,writeFile,readFile} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
let app:ElectronApplication,page:Page,dataPath:string;
async function open(id:string){await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();await page.evaluate(id=>window.obo.learn.lesson('jlpt-n5',id),id);await page.getByRole('button',{name:'Learn',exact:true}).click();await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();await page.getByRole('button',{name:'Buka materi',exact:true}).click();}
async function size(w:number,h:number){const win=await app.browserWindow(page);await win.evaluate(win=>win.unmaximize());await win.evaluate((win,[w,h])=>win.setContentSize(w,h),[w,h]);await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([w,h]);}
test.beforeEach(async()=>{dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-particles-layout-'));app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'1'}});page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');});
test.afterEach(async()=>{await app?.close();if(!path.resolve(dataPath).startsWith(path.join(os.tmpdir(),'obo-particles-layout-')))throw Error('Unexpected profile');await rm(dataPath,{recursive:true,force:true});});

test('responsive frame captures and resize settling',async()=>{
 for(const [id,step]of [['G024',0],['G024',1],['G017',1],['G060',0],['G060',1]]as const){
  await open(id);
  for(const [w,h,theme]of [[1440,900,'light'],[1024,800,'dark'],[760,620,'dark']]as const){
   await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();await page.locator(`[data-lesson-step="${step}"]`).click();
   const panel=page.locator(`[data-lesson-panel="${step}"]`),model=panel.locator('.sentence-tutor-formula');
   await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
   await expect.poll(()=>panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
   await expect.poll(()=>model.locator(':scope>li').evaluateAll(els=>{const tops=els.map(el=>el.getBoundingClientRect().top);return Math.max(...tops)-Math.min(...tops);})).toBeLessThan(1);
   expect(await model.locator('.lesson-ja .learn-japanese').evaluateAll(els=>els.every(el=>parseFloat(getComputedStyle(el).fontSize)>=14))).toBe(true);
   if(id==='G024'&&step===1)expect(await model.locator('.sentence-tutor-worked .learn-japanese').last().evaluate(el=>el.getBoundingClientRect().height<=parseFloat(getComputedStyle(el).lineHeight)*1.2)).toBe(true);
   await model.screenshot({path:`.impeccable/review/particles-responsive-${id}-${step}-${w}.png`,animations:'disabled'});
  }
 }
});

test('all active particles pages remain readable and sentence frames adapt to actual width in both scripts',async()=>{
 test.setTimeout(240000);const phase=process.env.OBO_PARTICLE_AUDIT_PHASE??'after',failures:string[]=[],metrics:any[]=[];
 const course=JSON.parse(await readFile('.obo-preview/learn/n5.json','utf8')),ids:string[]=course.objectives.filter((x:any)=>x.strand==='Particles'&&x.teaching.particlePages?.tutor).map((x:any)=>x.id);
 expect(ids).toContain('G024');
 for(const id of ids){
  await open(id);const before=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
  for(const [w,h,theme,script]of [[1440,900,'light','kanji'],[1024,800,'dark','kanji'],[900,720,'light','furigana'],[760,620,'dark','furigana']]as const){
   await size(w,h);if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang',exact:true}).click();await page.getByRole('switch',{name:'Tampilkan furigana',exact:true}).setChecked(script==='furigana');
   for(let step=0;step<7;step++){
    await page.locator(`[data-lesson-step="${step}"]`).click();const panel=page.locator(`[data-lesson-panel="${step}"]`);await expect(panel).toBeVisible();
    await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const m=await panel.evaluate(el=>{
     const form=el.querySelector('.sentence-tutor-formula'),items=[...el.querySelectorAll('.sentence-tutor-formula>li')],boxes=items.map(x=>x.getBoundingClientRect());
     const example=[...el.querySelectorAll('.sentence-tutor-worked .lesson-ja>span')].map(x=>x.getBoundingClientRect());
     const overflowing=[...el.querySelectorAll('p,td,th,dt,dd')].filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.textContent?.slice(0,75));
     return {overflow:el.scrollWidth>el.clientWidth+2,overflowing,slots:items.length,columns:boxes.length?boxes.filter(x=>Math.abs(x.top-boxes[0].top)<1).length:0,aligned:!example.length||example.length===boxes.length&&boxes.every((x,i)=>Math.abs(x.left-example[i].left)<1&&Math.abs(x.width-example[i].width)<1),frameHeight:form?.getBoundingClientRect().height??0};
    });metrics.push({id,step,w,theme,script,...m});
    if(m.overflow||m.overflowing.length)failures.push(`${id}/${step}/${w}/${script}: text overflow ${m.overflowing.join('; ')}`);
    if(!m.aligned)failures.push(`${id}/${step}/${w}: formula/example columns differ`);
    if(m.slots>1&&m.columns===1)failures.push(`${id}/${step}/${w}: all ${m.slots} slots form one tall stack`);
    if(script==='furigana')await expect(panel.locator('.learn-japanese[data-script="kanji"]')).toHaveCount(0);
    if(['G017','G024','G060','G107','G124'].includes(id)&&step<2&&(w===1440||w===760)){
     await page.evaluate(()=>document.fonts.ready.then(()=>undefined));await panel.locator(':scope>h2').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:`.impeccable/review/particles-audit-${phase}-${id}-${step}-${w}.png`,animations:'disabled'});
    }
    await page.locator('.lesson-section-nav').scrollIntoViewIfNeeded();await expect(page.locator('.lesson-section-nav')).toBeInViewport({ratio:0.99});
   }
  }
  expect(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(before);
 }
 await writeFile(`.impeccable/review/particles-audit-${phase}.json`,JSON.stringify({ids,cases:metrics.length,failures,metrics},null,2));expect(failures).toEqual([]);
});
