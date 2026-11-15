import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const root='E:/Project/Obo';
const source=await fs.readFile(`${root}/docs/mockups/grammar-lesson/grammar-lesson-structure.html`,'utf8');
for(const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
if(source.includes('\\"')||source.includes('\\n'))throw Error('Escaped markup');
const browser=await chromium.launch({headless:true,channel:'chrome'});
const page=await browser.newPage({viewport:{width:1100,height:980}});
await page.emulateMedia({reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(`file:///${root}/.impeccable/review/grammar-lesson-preview.html`);
const inner=await page.locator('iframe').getAttribute('srcdoc');
await page.setContent(inner,{waitUntil:'load'});
const app=page.locator('#obo-grammar-preview');
await app.waitFor();
await app.evaluate(async()=>{await document.fonts.ready;});
async function capture(name){
 await page.evaluate(()=>scrollTo(0,0));
 await app.screenshot({path:`${root}/.impeccable/review/grammar-lesson-${name}.png`});
}
const captures=[];
for(const [width,theme,name] of [[1100,'light','desktop'],[390,'light','compact'],[1100,'dark','dark']]){
 await page.setViewportSize({width,height:980});await page.emulateMedia({colorScheme:theme});
 await capture(name);
 const overflow=await app.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth}));
 if(overflow.scroll>overflow.width+1)throw Error(`Overflow ${name}: ${JSON.stringify(overflow)}`);
 captures.push({name,...overflow});
}
await page.setViewportSize({width:1100,height:980});await page.emulateMedia({colorScheme:'light'});
await app.locator('[data-step="1"]').click();
if(!await app.locator('[data-panel="1"]').isVisible()||await app.locator('[data-panel="0"]').isVisible())throw Error('Navigation failed');
await app.locator('#ob-ruby-toggle').uncheck();
if(!await app.evaluate(el=>el.classList.contains('ob-no-ruby')))throw Error('Furigana toggle failed');
await app.locator('#ob-ruby-toggle').check();
await app.locator('[data-step="5"]').click();
await app.locator('[data-question="0"] [data-answer="0"]').click();
if(!await app.locator('[data-question="0"] .ob-feedback').innerText().then(x=>x.includes('Belum tepat.')))throw Error('Incorrect feedback failed');
for(const [q,a]of [[0,1],[1,2],[2,0]])await app.locator(`[data-question="${q}"] [data-answer="${a}"]`).click();
if(!await app.locator('#ob-quiz-progress').innerText().then(x=>x.includes('3 dari 3')))throw Error('Quiz count failed');
await capture('practice');
await app.locator('[data-step="6"]').click();
await app.locator('#ob-own-sentence').fill('このページを読んでください。');
await app.getByText('Bandingkan dengan contoh jawaban',{exact:true}).click();
if(!await app.locator('[data-panel="6"] details').getAttribute('open').then(x=>x!==null))throw Error('Sample answer failed');
await app.locator('#ob-view-all').click();
if(await app.locator('.ob-panel:visible').count()!==7)throw Error('All sections failed');
for(const width of [320,760,1024]){
 await page.setViewportSize({width,height:980});
 const report=await app.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,overflow:[...el.querySelectorAll('*')].filter(x=>x.clientWidth>0&&x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline').map(x=>({tag:x.tagName,cls:x.className,w:x.clientWidth,s:x.scrollWidth}))}));
 if(report.scroll>report.width+1||report.overflow.length)throw Error(`All sections overflow ${width}: ${JSON.stringify(report)}`);
}
await page.setViewportSize({width:1100,height:980});await capture('full');
if(errors.length)throw Error(errors.join('\n'));
console.log(JSON.stringify({passed:true,captures,checks:['seven sections','responsive 320/390/760/1024','light/dark','furigana toggle','wrong and correct feedback','three quiz answers','free writing/sample answer','all sections view'],bytes:Buffer.byteLength(source)},null,2));
await browser.close();
