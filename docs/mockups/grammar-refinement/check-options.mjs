import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const root='E:/Project/Obo';
const source=await fs.readFile(`${root}/docs/mockups/grammar-refinement/grammar-refinement-options.html`,'utf8');
for(const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
if(Buffer.byteLength(source)>1_000_000)throw Error('Oversized preview');
const browser=await chromium.launch({headless:true,channel:'chrome'});
const page=await browser.newPage({viewport:{width:1056,height:1050}});await page.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
await page.goto(`file:///${root}/.impeccable/review/grammar-refinement-preview.html`);const inner=await page.locator('iframe').getAttribute('srcdoc');await page.setContent(inner,{waitUntil:'load'});
await page.locator('#obo-grammar-refinement .gr-app').first().waitFor();await page.evaluate(async()=>document.fonts.ready);
const carousel=page.locator('.viz-carousel');
console.log('Carousel controls',await carousel.locator('button').evaluateAll(elements=>elements.filter(el=>!el.closest('.gr-app')).map(el=>({label:el.getAttribute('aria-label'),text:el.textContent}))));
const names=['Lesson Outline','Guided Steps','Context Notes'];
const next=carousel.getByRole('button',{name:'Berikutnya',exact:true});
if(await next.count()!==1)throw Error('Missing carousel next');
const reports=[];
for(const [n,name]of names.entries()){
 if(n)await next.click();
 const variant=carousel.locator(`[data-variant="${name}"]`),app=variant.locator('.gr-app');
 if(!await variant.isVisible())throw Error('Carousel not switching '+name);
 for(const [width,theme,label]of [[1056,'light','desktop'],[390,'light','compact'],[1056,'dark','dark']]){
  await page.setViewportSize({width,height:1050});await page.emulateMedia({colorScheme:theme});await page.evaluate(()=>scrollTo(0,0));
  await app.screenshot({path:`${root}/.impeccable/review/grammar-refinement-${n+1}-${label}.png`});
  const metrics=await app.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,height:el.clientHeight,overflow:[...el.querySelectorAll('*')].filter(node=>node.clientWidth>0&&node.scrollWidth>node.clientWidth+2&&getComputedStyle(node).display!=='inline').map(node=>node.className)}));
  if(metrics.scroll>metrics.width+1||metrics.overflow.length)throw Error('Overflow '+name+' '+label+' '+JSON.stringify(metrics));reports.push({name,label,...metrics});
 }
 await page.setViewportSize({width:1056,height:1050});await page.emulateMedia({colorScheme:'light'});
 const checkbox=app.locator('[data-furigana]');await checkbox.uncheck();if(await app.locator('rt').first().evaluate(el=>getComputedStyle(el).visibility)!=='hidden')throw Error('Furigana toggle');await checkbox.check();
 const key=await app.getAttribute('data-design');
 if(key==='outline'){await app.locator('[data-outline="pattern"]').click();if(!await app.locator('.gr-table').isVisible())throw Error('Outline formation');await app.locator('[data-outline="practice"]').click();}
 if(key==='guided'){await app.locator('[data-guided="1"]').click();if(!await app.locator('.gr-table').isVisible())throw Error('Guided formation');await app.locator('[data-guided="4"]').click();}
 if(key==='context'){await app.locator('[data-context="examples"]').click();if(!await app.getByRole('heading',{name:'Contoh penggunaan',exact:true}).isVisible())throw Error('Context examples');await app.locator('[data-context="practice"]').click();}
 await app.locator('[data-answer="a"]').click();if(!await app.locator('.gr-feedback').innerText().then(t=>t.includes('Belum tepat.')))throw Error('Wrong feedback');await app.locator('[data-answer="b"]').click();if(!await app.locator('.gr-feedback').innerText().then(t=>t.includes('Tepat.')))throw Error('Correct feedback');
 await page.setViewportSize({width:320,height:1050});const overflow=await app.evaluate(el=>el.scrollWidth>el.clientWidth+1);if(overflow)throw Error('320px practice overflow '+name);
 if(key==='outline')await app.locator('[data-outline="meaning"]').click();if(key==='guided')await app.locator('[data-guided="0"]').click();if(key==='context')await app.locator('[data-context="material"]').click();
}
if(errors.length)throw Error(errors.join('\n'));
await fs.writeFile(`${root}/.impeccable/review/grammar-refinement-layout.json`,JSON.stringify(reports,null,2));
console.log(JSON.stringify({passed:true,variants:names,checks:['real carousel','all three reading topologies','furigana','local practice feedback','320px practice','desktop/compact/dark no overflow'],reports},null,2));
await browser.close();
