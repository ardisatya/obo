import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const root='E:/Project/Obo';
const source=await fs.readFile(`${root}/docs/mockups/grammar-makna/grammar-makna-options.html`,'utf8');
for(const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
if(Buffer.byteLength(source)>1_000_000||source.includes('\\"'))throw Error('Fragment format');
const browser=await chromium.launch({headless:true,channel:'chrome'}),page=await browser.newPage({viewport:{width:1024,height:1000}}),errors=[];
page.on('pageerror',error=>errors.push(error.message));
await page.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});
await page.goto(`file:///${root}/.impeccable/review/grammar-makna-preview.html`);
const inner=await page.locator('iframe').getAttribute('srcdoc');await page.setContent(inner,{waitUntil:'load'});await page.evaluate(async()=>document.fonts.ready);
const carousel=page.locator('.viz-carousel'),next=carousel.getByRole('button',{name:'Berikutnya',exact:true}),names=['Guided Flow','Context Workspace','Reading Notes'],reports=[];
for(const [i,name] of names.entries()){
 if(i)await next.click();
 const variant=carousel.locator(`[data-variant="${name}"]`),surface=variant.locator('.mk-stage');
 if(!await variant.isVisible())throw Error('Carousel switch');
 if(await surface.locator('.mk-index li').count()!==7||await surface.locator('.mk-goal h3').count()!==1)throw Error('Menu / goal');
 if(/Target:|Fokus kalimat|Gambaran pola|bentuk kamus|bentuk て|＋/.test(await surface.locator('.mk-article').innerText()))throw Error('Makna section boundary');
 for(const [width,theme,label]of [[1024,'light','desktop'],[390,'light','compact'],[1024,'dark','dark']]){
  await page.setViewportSize({width,height:1000});await page.emulateMedia({colorScheme:theme});await page.evaluate(()=>scrollTo(0,0));
  const metrics=await surface.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,height:el.clientHeight,overflow:[...el.querySelectorAll('*')].filter(n=>n.clientWidth>0&&n.scrollWidth>n.clientWidth+2&&getComputedStyle(n).display!=='inline').map(n=>n.className)}));
  if(metrics.scroll>metrics.width+1||metrics.overflow.length)throw Error(name+' '+label+' '+JSON.stringify(metrics));
  await surface.screenshot({path:`${root}/.impeccable/review/grammar-makna-${i+1}-${label}.png`});reports.push({name,label,...metrics});
 }
 const checkbox=surface.getByRole('checkbox',{name:'Furigana',exact:true});await checkbox.uncheck();if(await surface.locator('rt').first().evaluate(el=>getComputedStyle(el).visibility)!=='hidden')throw Error('Furigana');await checkbox.check();
 await surface.locator('summary').click();if(!await surface.locator('details').evaluate(el=>el.open))throw Error('Disclosure');await surface.locator('summary').click();
 await page.setViewportSize({width:320,height:1000});if(await surface.evaluate(el=>el.scrollWidth>el.clientWidth+1))throw Error('320 overflow');
}
await fs.writeFile(`${root}/.impeccable/review/grammar-makna-layout.json`,JSON.stringify(reports,null,2));
if(errors.length)throw Error(errors.join('\n'));
console.log(JSON.stringify({passed:true,variants:names,checks:['carousel','seven agreed menu labels','one goal','Makna content boundary','furigana','nuance disclosure','320/390/1024 no overflow','light and dark'],reports},null,2));await browser.close();
