import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const root='E:/Project/Obo',source=await fs.readFile(`${root}/docs/mockups/grammar-meaning/grammar-meaning-options.html`,'utf8');
for(const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
if(Buffer.byteLength(source)>1_000_000)throw Error('Oversized fragment');
const browser=await chromium.launch({headless:true,channel:'chrome'}),page=await browser.newPage({viewport:{width:736,height:900}}),errors=[];
await page.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});page.on('pageerror',error=>errors.push(error.message));
await page.goto(`file:///${root}/.impeccable/review/grammar-meaning-preview.html`);const inner=await page.locator('iframe').getAttribute('srcdoc');await page.setContent(inner,{waitUntil:'load'});await page.evaluate(async()=>document.fonts.ready);
const carousel=page.locator('.viz-carousel'),next=carousel.getByRole('button',{name:'Berikutnya',exact:true}),names=['Meaning First','Context Dialogue','Meaning Pair'],reports=[];
for(const [i,name]of names.entries()){
 if(i)await next.click();const variant=carousel.locator(`[data-variant="${name}"]`),surface=variant.locator('.gm-surface');if(!await variant.isVisible())throw Error('Carousel switch');
 const content=await surface.locator('.gm-content').innerText();if(/Target:|Fokus kalimat|Gambaran pola|bentuk kamus|bentuk て|Pola dan pembentukan|＋/i.test(content))throw Error('Out-of-scope Makna content '+name);
 if(await surface.locator('.gm-content table').count())throw Error('Formation table leaked');
 if(await surface.locator('.gm-menu [aria-current="page"]').innerText()!=='Makna'||await surface.locator('.gm-menu nav span').count()!==7)throw Error('Accepted menu changed');
 for(const [width,theme,label]of [[736,'light','desktop'],[390,'light','compact'],[736,'dark','dark']]){
  await page.setViewportSize({width,height:900});await page.emulateMedia({colorScheme:theme});await page.evaluate(()=>scrollTo(0,0));
  const metrics=await surface.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,height:el.clientHeight,bodyColor:getComputedStyle(el).color,explanationColor:getComputedStyle(el.querySelector('.gm-explanation')).color,overflow:[...el.querySelectorAll('*')].filter(node=>node.clientWidth>0&&node.scrollWidth>node.clientWidth+2&&getComputedStyle(node).display!=='inline').map(node=>node.className)}));
  if(metrics.scroll>metrics.width+1||metrics.overflow.length||metrics.bodyColor!==metrics.explanationColor)throw Error('Layout/body color '+name+' '+label+' '+JSON.stringify(metrics));
  await surface.screenshot({path:`${root}/.impeccable/review/grammar-meaning-${i+1}-${label}.png`});reports.push({name,label,...metrics});
 }
 await surface.getByRole('checkbox',{name:'Furigana',exact:true}).uncheck();if(await surface.locator('rt').first().evaluate(el=>getComputedStyle(el).visibility)!=='hidden')throw Error('Furigana toggle');await surface.getByRole('checkbox',{name:'Furigana',exact:true}).check();
 await page.setViewportSize({width:320,height:900});if(await surface.evaluate(el=>el.scrollWidth>el.clientWidth+1))throw Error('320px overflow '+name);
}
await fs.writeFile(`${root}/.impeccable/review/grammar-meaning-layout.json`,JSON.stringify(reports,null,2));
if(errors.length)throw Error(errors.join('\n'));console.log(JSON.stringify({passed:true,variants:names,checks:['actual carousel','accepted seven-item menu unchanged','Makna-only content boundary','consistent explanatory body color','furigana','320/390/736px no horizontal overflow','light/dark'],reports},null,2));await browser.close();
