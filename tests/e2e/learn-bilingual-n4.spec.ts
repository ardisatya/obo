import {test,expect,_electron as electron,type Page} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

async function openN4Lesson(page:Page,unitId:string,objectiveId:string){
 await page.getByRole('button',{name:new RegExp('^Pilih Unit '+unitId.slice(1)+':','u')}).click();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 const {title}=await page.evaluate(id=>window.obo.learn.previewLesson('jlpt-n4',id),objectiveId);
 await page.getByRole('button',{name:/^Pilih materi \d+:/u}).filter({hasText:title}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText(objectiveId);
}

test('opens the last N4 lesson from the complete catalog and returns to its unit',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-complete-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await expect(page.locator('.curriculum-unit')).toHaveCount(20);
  await openN4Lesson(page,'U20','G140');
  const nav=page.getByRole('navigation',{name:'Isi materi',exact:true});
  await expect(nav.getByRole('button')).toHaveCount(7);
  await nav.getByRole('button',{name:'Contoh',exact:true}).click();
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(page.locator('[data-lesson-panel]:not([hidden]) ruby').first()).toBeVisible();
  await nav.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(page.locator('.learn-options button')).toHaveCount(4);
  await page.locator('[data-option-id="a"]').click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await nav.getByRole('button',{name:'Ringkasan',exact:true}).click();
  await page.getByRole('navigation',{name:'Navigasi bagian'}).getByRole('button',{name:'Kembali ke unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Pengumuman dan bahasa Jepang praktis',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

for(const sample of [
 {unit:'U12',id:'G078',layout:'source-trace',overview:'.source-trace-flow li',count:3,
  panels:['.source-trace-flow','.source-trace-table','.strand-example-grid','.source-trace-uses','.source-trace-comparison','.lesson-practice-start','.source-trace-summary'],
  answer:'.source-trace-answer',meaning:'Petunjuk'},
 {unit:'U20',id:'G140',layout:'politeness',overview:'.politeness-cards article',count:2,
  panels:['.politeness-cards','.politeness-form-table','.politeness-context-rows','.politeness-context-rows[data-banded]','.politeness-matrix','.lesson-practice-start','.politeness-summary'],
  answer:'.politeness-answer',meaning:'くださる'},
 {unit:'U02',id:'G007',layout:'passive-voice',overview:'.passive-perspectives article',count:2,
  panels:['.passive-perspectives','.passive-form-flow','.strand-example-grid mark','.passive-context-rows','.passive-context-rows','.lesson-practice-start','.passive-summary'],
  answer:'.passive-answer',meaning:'行こう'},
]){
 test(`uses the approved layout for all seven pages of ${sample.id}`,async()=>{
  const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-strand-'));
  const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
  try{
   const page=await app.firstWindow();
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await page.getByRole('button',{name:'N4',exact:true}).click();
   await openN4Lesson(page,sample.unit,sample.id);
   const lesson=page.locator(`[data-strand-lesson="${sample.layout}"]`);
   const tabs=lesson.getByRole('navigation',{name:'Isi materi',exact:true}).getByRole('button');
   const panel=lesson.locator('[data-lesson-panel]:not([hidden])');
   await expect(panel.locator(sample.overview)).toHaveCount(sample.count);
   await expect(panel).toContainText(sample.meaning);
   const sidebar=await lesson.locator('.lesson-index').boundingBox();
   const body=await panel.boundingBox();
   expect(sidebar!.x+sidebar!.width).toBeLessThanOrEqual(body!.x);
   for(const [index,selector] of sample.panels.entries()){
    await tabs.nth(index).click();
    await expect(panel.locator(selector).first()).toBeVisible();
   }
   await tabs.nth(5).click();
   await expect(panel).toHaveClass(new RegExp(`${sample.layout}-practice`));
   await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
   await expect(panel.locator(sample.answer)).toHaveCount(0);
   await panel.locator('.learn-options button').first().click();
   await expect(panel.locator(sample.answer)).toBeVisible();
   await expect(panel.locator('.learn-feedback')).toBeVisible();
  }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
 });
}

test('renders the selected Time, Aspect & Change pages with lesson-specific timelines',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-time-aspect-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
  const timeline=page.locator('.time-aspect-timeline');
  await expect(timeline.locator('li')).toHaveCount(3);
  await expect(timeline.locator('li').last()).toContainText('読めるようになりました');
  const sections=[
   ['Pola','.time-aspect-formation'],['Contoh','.time-aspect-examples'],['Penggunaan','.time-aspect-usage'],
   ['Perbandingan','.time-aspect-comparison'],['Latihan','.time-aspect-practice'],['Ringkasan','.time-aspect-summary'],
  ];
  for(const [name,selector] of sections){
   await page.getByRole('button',{name,exact:true}).click();
   await expect(page.locator(selector)).toBeVisible();
  }
  await page.getByLabel('Kalimatmu').fill('日本語の本が読めるようになりました。');
  await page.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(page.locator('.time-aspect-practice .learn-options button')).toHaveCount(4);
  await page.locator('.time-aspect-practice .learn-options button[data-option-id="b"]').click();
  await expect(page.locator('.time-aspect-practice .learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Ringkasan',exact:true}).click();
  await expect(page.getByLabel('Kalimatmu')).toHaveValue('日本語の本が読めるようになりました。');
  for(const [id,form] of [['G003','読み始めました'],['G004','勉強し続けています'],['G005','読み終わりました'],['G006','笑い出しました'],['G002',null]] as const){
   await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
   await page.evaluate(id=>window.obo.learn.lesson('jlpt-n4',id),id);
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
   await page.getByRole('button',{name:'Buka materi',exact:true}).click();
   await expect(page.locator('.learn-breadcrumb')).toContainText(id);
   if(form)await expect(timeline.locator('[data-focus]')).toContainText(form);
   else await expect(timeline).toHaveCount(0);
  }
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('applies the decision map to all seven Ability, Plans & Intentions pages',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-ability-plans-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
  await page.getByRole('button',{name:/^Pilih materi \d+: Mengupayakan kebiasaan/u}).click();
  await page.getByRole('button',{name:'Buka materi',exact:true}).click();
  const contents=page.getByRole('navigation',{name:'Isi materi'});
  const panels=[
   ['Makna','.ability-plans-path','Menyiapkan botol setiap malam.'],
   ['Pola','.ability-plans-branches','見ないようにする'],
   ['Contoh','.strand-example-grid','Mengobrol tentang jam tidur'],
   ['Penggunaan','.ability-plans-decisions','Mulai berkomitmen'],
   ['Perbandingan','.ability-plans-contrast','毎朝歩くようになりました。'],
   ['Latihan','.ability-plans-practice','Mulai latihan'],
   ['Ringkasan','.ability-plans-summary','Tulis kebiasaanmu'],
  ];
  for(const [name,selector,content] of panels){
   await contents.getByRole('button',{name,exact:true}).click();
   await expect(page.locator(selector)).toContainText(content);
   await expect(page.locator('[data-lesson-panel]:not([hidden]) > h2')).toBeFocused();
  }
  const draft=page.getByLabel('Kalimatmu');
  await draft.fill('毎晩、日本語を勉強するようにしています。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G002.read).toBe(false);
  await contents.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(page.locator('.strand-practice-prompt')).toContainText('Soal 1 dari 6');
  const answer=page.locator('.learn-options button[data-option-id="c"]');
  await answer.click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(page.locator('.strand-practice-prompt')).toContainText('make an effort to get up at six');
  await expect(answer).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Summary',exact:true}).click();
  await expect(page.getByLabel('Your sentence')).toHaveValue('毎晩、日本語を勉強するようにしています。');
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('button',{name:'Open lesson',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

async function submitMultiFormatRest(page:Page,panel:ReturnType<Page['locator']>,starOrder:readonly string[],productions:readonly string[]){
 await page.getByRole('button',{name:'Next question',exact:true}).click();
 for(const id of starOrder)await panel.locator(`.star-order-tray button[data-option-id="${id}"]`).click();
 await panel.locator('.star-order .primary-button').click();
 await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
 for(const answer of productions){
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await panel.locator('.production-input').first().fill(answer);
  await panel.locator('button[type="submit"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
 }
}

test('opens G035 through Unit 06 and applies the parallel scale to all seven pages',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-parallel-scale-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U06','G035');
  const menu=page.getByRole('navigation',{name:'Isi materi'});
  const panel=page.locator('[data-lesson-panel]:not([hidden])');
  for(const [section,visibleText] of [
   ['Makna','Harga Dua Jaket'],['Pola','Predikat'],['Contoh','Jaket A 600 g'],
   ['Penggunaan','12.000 yen'],['Perbandingan','ほど'],
   ['Latihan','Mulai latihan'],['Ringkasan','Periksa kalimatmu'],
  ]){
   await menu.getByRole('button',{name:section,exact:true}).click();
   await expect(panel).toContainText(visibleText);
   await expect(panel.locator(':scope > h2')).toBeFocused();
  }
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill('バスより電車のほうが早く着きます。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G035.read).toBe(false);
  await menu.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.comparison-scale')).toHaveCount(0);
  const answer=panel.locator('[data-option-id="a"]');
  await answer.click();
  await expect(panel.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(answer).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.comparison-scale')).toContainText('7,000 yen');
  await panel.locator('[data-option-id="b"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await submitMultiFormatRest(page,panel,['c','a','b','d'],['布のかばんのほうが軽いです','歩くほうが早いです','黒いほうが暖かいです']);
  await expect(panel.locator('.comparison-scale')).toHaveCount(0);
  await expect(panel.locator('.learn-practice-result')).toContainText('100%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('バスより電車のほうが早く着きます。');
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Shopping and comparisons',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('opens G043 from Unit 07 and keeps the clause-pair navigation at the left',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-clause-pairs-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U07','G043');
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  const menu=page.getByRole('navigation',{name:'Isi materi'});
  await expect(page.locator('.lesson-index')).toHaveCSS('position','sticky');
  const panel=page.locator('[data-lesson-panel]:not([hidden])');
  for(const [section,text] of [
   ['Makna','雨が降ったら'],['Pola','寒かったら'],['Contoh','Bacaan singkat'],
   ['Penggunaan','Kasus A'],['Perbandingan','雨が降ると'],
   ['Latihan','Mulai latihan'],['Ringkasan','Menulis kalimat sendiri'],
  ]){
   const tab=menu.getByRole('button',{name:section,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   await expect(panel).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   const sidebar=await menu.boundingBox();
   expect(sidebar!.x+sidebar!.width).toBeLessThan((await panel.boundingBox())!.x);
  }
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill('雨が降ったら、家で勉強しましょう。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G043.read).toBe(false);
  await menu.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.clause-answer-detail')).toHaveCount(0);
  await panel.locator('[data-option-id="b"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Tepat.');
  await expect(panel.locator('.clause-answer-detail')).toHaveCount(0);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(panel.locator('[data-option-id="b"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.clause-answer-detail')).toHaveCount(0);
  await panel.locator('[data-option-id="b"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await expect(panel.locator('.clause-answer-detail')).toContainText('雨が降ったら');
  await submitMultiFormatRest(page,panel,['a','b','d','c'],['降ったら','分からなかったら','終わったら']);
  await expect(panel.locator('.learn-practice-result')).toContainText('100%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('雨が降ったら、家で勉強しましょう。');
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Conditions and hypotheticals I',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('applies the word-change mockup and annotates only the submitted option in G071',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-word-change-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U11','G071');
  const region=page.locator('.guided-lesson[data-strand-lesson="word-change"]');
  const panel=region.locator('[data-lesson-panel]:not([hidden])');
  const navigation=region.getByRole('navigation',{name:'Isi materi'});
  await expect(region).toBeVisible();
  await expect(panel.locator('mark[data-role="context"]')).toContainText('風が強い日によく');
  await expect(panel.locator('mark[data-role="focus"]')).toContainText('寒がります');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(panel.locator('mark[data-role="focus"] ruby rt')).toHaveText('さむ');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).uncheck();
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  await expect(region.locator('.lesson-index')).toHaveCSS('position','sticky');
  for(const [step,text] of [
   ['Makna','Konteks'],['Pola','嫌がる'],['Contoh','弟は大きな犬を怖がります。'],
   ['Penggunaan','Dengan objek'],['Perbandingan','寒がっています'],
   ['Latihan','Mulai latihan'],['Ringkasan','怖がります'],
  ]){
   const tab=navigation.getByRole('button',{name:step,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   await expect(panel).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   const sidebar=(await navigation.boundingBox())!;
   expect(sidebar.x+sidebar.width).toBeLessThan((await panel.boundingBox())!.x);
   expect(await panel.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  }
  const draft=page.getByRole('textbox',{name:'Kalimatmu',exact:true});
  await draft.fill('友達は犬を怖がります。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G071.read).toBe(false);
  await navigation.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.word-change-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="a"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Belum tepat.');
  await expect(panel.locator('.word-change-answer mark[data-role="focus"]')).toHaveText('寒いです');
  await expect(panel.locator('.word-change-answer')).not.toContainText('寒がります');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(panel.locator('.strand-practice-prompt')).toContainText('Mika’s usual reaction');
  await expect(panel.locator('.word-change-answer')).toContainText('Parts of your selected answer');
  await expect(panel.locator('[data-option-id="a"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.word-change-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="d"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await expect(panel.locator('.word-change-answer mark[data-role="focus"]')).toBeVisible();
  await submitMultiFormatRest(page,panel,['b','a','d','c'],['怖がります','恥ずかしがります','嫌がります']);
  await expect(panel.locator('.learn-practice-result')).toContainText('83%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('友達は犬を怖がります。');
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Feelings and wishes',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('applies all seven source-trace pages to G079 and traces submitted reports',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-source-trace-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U12','G079');
  const lesson=page.locator('.guided-lesson[data-strand-lesson="source-trace"]');
  const panel=lesson.locator('[data-lesson-panel]:not([hidden])');
  const navigation=lesson.getByRole('navigation',{name:'Isi materi'});
  await expect(panel.locator('.source-trace-flow li')).toHaveCount(3);
  await expect(panel.locator('.source-trace-reminder')).toContainText('天気予報によると、午後は雨が降るそうです。');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(panel.locator('.source-trace-flow rt').first()).toHaveText('てんきよほう');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).uncheck();
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  await expect(lesson.locator('.lesson-index')).toHaveCSS('position','sticky');
  for(const [section,selector,text] of [
   ['Makna','.source-trace-flow','天気予報'],['Pola','.source-trace-table','図書館は静かだそうです。'],
   ['Contoh','.strand-example-grid','リンクは明日の朝、学校から届きます。'],['Penggunaan','.source-trace-uses','ユイさんの話では、'],
   ['Perbandingan','.source-trace-comparison','雨が降りそうです。'],['Latihan','.lesson-practice-start','Mulai latihan'],
   ['Ringkasan','.source-trace-summary','Teruskan satu kabar'],
  ]){
   const tab=navigation.getByRole('button',{name:section,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   await expect(panel.locator(selector)).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   const sidebar=(await navigation.boundingBox())!;
   expect(sidebar.x+sidebar.width).toBeLessThan((await panel.boundingBox())!.x);
   expect(await panel.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  }
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill('明日、図書館は休みだそうです。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G079.read).toBe(false);
  await navigation.getByRole('button',{name:'Latihan',exact:true}).click();
  await expect(panel.locator('.strand-lead')).toContainText('Periksa bentuk sebelum そうです');
  await panel.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.source-trace-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="a"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Belum tepat.');
  await expect(panel.locator('.source-trace-selected')).toHaveText('午後は雨が降りそうです。');
  await expect(panel.locator('.source-trace-flow')).toHaveCount(0);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(panel.locator('.strand-practice-prompt')).toContainText('reports it will rain this afternoon');
  await expect(panel.locator('[data-option-id="a"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.source-trace-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="d"]').click();
  await expect(panel.locator('.source-trace-flow li')).toHaveCount(3);
  await expect(panel.locator('.source-trace-flow li').nth(1).locator('.learn-japanese')).toHaveText('明日は休みだ');
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await submitMultiFormatRest(page,panel,['d','a','b','c'],['止まっているそうです','おいしいそうです','休みだそうです']);
  await expect(panel.locator('.learn-practice-result')).toContainText('83%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('明日、図書館は休みだそうです。');
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Inference and hearsay',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('compares register across all seven G139 pages and reviews real answers',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-politeness-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();

  // Verify 2-tone Interaction & Politeness lesson (G128): borderless dialogue in Examples + concise heading & balanced columns in Comparison.
  await openN4Lesson(page,'U19','G128');
  const g128Lesson=page.locator('.guided-lesson[data-strand-lesson="politeness"]');
  const g128Panel=g128Lesson.locator('[data-lesson-panel]:not([hidden])');
  const g128Menu=g128Lesson.getByRole('navigation',{name:'Isi materi'});
  await g128Menu.getByRole('button',{name:'Contoh',exact:true}).click();
  const dialogue=g128Panel.locator('.politeness-quote.tutor-quote-dialogue');
  await expect(dialogue).toBeVisible();
  await expect(dialogue).toHaveCSS('border-top-width','0px');
  await expect(dialogue.locator('.tutor-quote-turn').nth(1)).toHaveCSS('border-top-width','0px');
  const shotDir=process.env.OBO_POLITENESS_SHOTS||'';
  if(shotDir)await page.screenshot({path:path.join(shotDir,'politeness-g128-examples.png'),animations:'disabled'});
  await g128Menu.getByRole('button',{name:'Perbandingan',exact:true}).click();
  await expect(g128Panel.locator(':scope > h2')).toHaveText('Bandingkan dua ungkapan');
  const colWidths=await g128Panel.locator('.politeness-matrix thead th').evaluateAll(ths=>ths.map(th=>th.getBoundingClientRect().width));
  expect(colWidths).toHaveLength(3);
  expect(Math.abs(colWidths[1]-colWidths[2])).toBeLessThanOrEqual(2);
  if(shotDir)await page.screenshot({path:path.join(shotDir,'politeness-g128-comparison.png'),animations:'disabled'});
  await page.getByRole('button',{name:'Kembali ke unit',exact:true}).click();
  await page.getByRole('button',{name:'Semua unit',exact:true}).click();

  await openN4Lesson(page,'U20','G139');
  const lesson=page.locator('.guided-lesson[data-strand-lesson="politeness"]');
  const panel=lesson.locator('[data-lesson-panel]:not([hidden])');
  const menu=lesson.getByRole('navigation',{name:'Isi materi'});
  await expect(panel.locator('.politeness-cards article')).toHaveCount(3);
  await expect(panel.locator('.politeness-cards article').last()).toContainText('この書類を確認していただけませんか。');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(panel.locator('.politeness-cards article').last().locator('rt').first()).toHaveText('しょるい');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).uncheck();
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  await expect(lesson.locator('.lesson-index')).toHaveCSS('position','sticky');
  for(const [section,selector,text] of [
   ['Makna','.politeness-cards','Instruksi sopan'],['Pola','.politeness-form-table','Silakan periksa berkas ini.'],
   ['Contoh','.politeness-context-rows','この用紙に名前を書いていただけませんか。'],['Penggunaan','.politeness-context-rows[data-banded]','Permintaan akrab'],
   ['Perbandingan','.politeness-matrix','〜てください'],['Latihan','.lesson-practice-start','Mulai latihan'],
   ['Ringkasan','.politeness-summary','Tulis permintaanmu'],
  ]){
   const tab=menu.getByRole('button',{name:section,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   await expect(panel.locator(selector)).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   const sidebar=(await menu.boundingBox())!;
   expect(sidebar.x+sidebar.width).toBeLessThan((await panel.boundingBox())!.x);
   expect(await panel.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  }
  const sentence='イベントの日程をメールで送っていただけませんか。';
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill(sentence);
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G139.read).toBe(false);
  await menu.getByRole('button',{name:'Latihan',exact:true}).click();
  await panel.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.politeness-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="b"]').click();
  await expect(panel.locator('.politeness-answer')).toContainText('Alasan pilihan');
  await expect(panel.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(panel.locator('.strand-practice-prompt')).toContainText('Choose the polite request');
  await expect(panel.locator('.politeness-answer')).toContainText('Why it fits');
  await expect(panel.locator('[data-option-id="b"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.politeness-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="a"]').click();
  await expect(panel.locator('.politeness-answer')).toContainText('Ask the organizers to send the materials.');
  await expect(panel.locator('.politeness-answer')).toContainText('Clues to the situation');
  await expect(panel.locator('.learn-feedback')).toContainText('Incorrect.');
  await submitMultiFormatRest(page,panel,['c','d','a','b'],['書いていただけませんか','確認していただけませんか','教えていただけませんか']);
  await expect(panel.locator('.learn-practice-result')).toContainText('83%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue(sentence);
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Notices and practical Japanese',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('mixes two perspectives with the six transformation pages for G114',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-passive-voice-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U17','G114');
  const lesson=page.locator('.guided-lesson[data-strand-lesson="passive-voice"]');
  const panel=lesson.locator('[data-lesson-panel]:not([hidden])');
  const menu=lesson.getByRole('navigation',{name:'Isi materi'});
  const perspectives=panel.locator('.passive-perspectives article');
  await expect(perspectives).toHaveCount(2);
  await expect(perspectives.first()).toContainText('先生がミカさんをほめました。');
  await expect(perspectives.last()).toContainText('ミカさんは先生にほめられました。');
  await expect(panel.locator('.passive-form-flow')).toHaveCount(0);
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(perspectives.last().locator('rt')).toHaveText('せんせい');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).uncheck();
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  await expect(lesson.locator('.lesson-index')).toHaveCSS('position','sticky');
  for(const [section,selector,text] of [
   ['Makna','.passive-perspectives','Mulai dari Mika'],['Pola','.passive-forms','招待されました'],
   ['Contoh','.strand-example-grid .tutor-quote-dialogue mark','られました'],['Penggunaan','.passive-context-rows mark[data-tone="mint"]','られます'],
   ['Perbandingan','.passive-context-rows mark[data-tone="sky"]','ました'],['Latihan','.lesson-practice-start','Mulai latihan'],
   ['Ringkasan','.passive-summary .passive-form-flow','選ばれました'],
  ]){
   const tab=menu.getByRole('button',{name:section,exact:true});
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   await expect(panel.locator(selector).first()).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   const sidebar=(await menu.boundingBox())!;
   expect(sidebar.x+sidebar.width).toBeLessThan((await panel.boundingBox())!.x);
   expect(await panel.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  }
  const sentence='ケンさんは先生に選ばれました。';
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill(sentence);
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G114.read).toBe(false);
  await menu.getByRole('button',{name:'Latihan',exact:true}).click();
  await panel.getByRole('button',{name:'Mulai latihan',exact:true}).click();
  await expect(panel.locator('.passive-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="a"]').click();
  await expect(panel.locator('.passive-selected')).toHaveText('先生はミカさんにほめられました。');
  await expect(panel.locator('.learn-feedback')).toContainText('Belum tepat.');
  await expect(panel.locator('.passive-form-flow')).toHaveCount(0);
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(panel.locator('.strand-practice-prompt')).toContainText('Choose the passive sentence with Mika');
  await expect(panel.locator('[data-option-id="a"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await expect(panel.locator('.passive-answer')).toHaveCount(0);
  await panel.locator('[data-option-id="c"]').click();
  await expect(panel.locator('.passive-form-flow li').last()).toContainText('Polite past passive');
  await expect(panel.locator('.passive-form-flow li').last().locator('.learn-japanese')).toHaveText('呼ばれました');
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await submitMultiFormatRest(page,panel,['c','d','b','a'],['招待されました','ほめられます','呼ばれました']);
  await expect(panel.locator('.learn-practice-result')).toContainText('83%');
  await page.getByRole('button',{name:'Continue to Summary',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue(sentence);
  await page.getByRole('navigation',{name:'Lesson section navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Passive forms and events',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('opens N4 in each track and changes language without restarting an attempt',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-bilingual-n4-'));
 const launch=()=>electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 let app=await launch();
 try{
  let page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await expect(page.locator('.curriculum-unit')).toHaveCount(20);
  await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
  await expect(page.locator('.lesson-heading')).toContainText('JLPT N4');
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(page.locator('.lesson-meaning-example ruby').first()).toBeVisible();
  await page.getByRole('button',{name:'Latihan',exact:true}).click();
  await page.getByRole('button',{name:'Mulai latihan'}).click();
  await page.locator('.learn-options button').first().click();
  await expect(page.locator('.learn-feedback')).toBeVisible();
  const before=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n4','G001'));
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(page.locator('.learn-question h2')).toHaveText(/ability|now/i);
  const after=await page.evaluate(id=>window.obo.learn.practice(id,'jlpt-n4'),before.id);
  expect(after).toMatchObject({id:before.id,language:'en'});
  expect(after.answers.map(({questionId,optionId,correct})=>[questionId,optionId,correct])).toEqual(before.answers.map(({questionId,optionId,correct})=>[questionId,optionId,correct]));
  expect(after.questions.map(question=>question.options.map(option=>option.id))).toEqual(before.questions.map(question=>question.options.map(option=>option.id)));
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).objectives.G001.read).toBe(false);
  await page.getByRole('tab',{name:'Vocabulary',exact:true}).click();
  await expect(page.locator('.vocabulary-session-row')).toHaveCount(7);
  await page.getByRole('tab',{name:'Kanji',exact:true}).click();
  await page.getByLabel('Session',{exact:true}).selectOption('U01-B02');
  await expect(page.locator('.kanji-catalog-row')).toHaveCount(3);
  const completed=await page.evaluate(async()=>{
   const courseId='jlpt-n4' as const;
   const answerInput=(sessionId:string,questionId:string,optionId:string)=>({sessionId,questionId,optionId,courseId,submissionId:crypto.randomUUID()});
   for(const objectiveId of (await window.obo.learn.catalog(courseId)).units[0].objectiveIds){
    const practice=await window.obo.learn.startPractice(courseId,objectiveId);
    await window.obo.learn.markRead(courseId,objectiveId);
    for(const question of practice.questions){
     if(!practice.answers.some(answer=>answer.questionId===question.id)){
      const payload=question.kind==='star-order'?{sessionId:practice.id,questionId:question.id,orderedOptionIds:question.options.map(o=>o.id),courseId,submissionId:crypto.randomUUID()}:question.kind==='production'?{sessionId:practice.id,questionId:question.id,inputs:['テスト'],courseId,submissionId:crypto.randomUUID()}:answerInput(practice.id,question.id,question.options[0].id);
      await window.obo.learn.answer(payload);
     }
    }
   }
   const sessionLengths:number[]=[];
   for(const track of ['vocabulary','kanji'] as const){
    const unit=await window.obo.lexicon.unit(track,'U01',courseId);
    for(const batch of unit.batches){
     const practice=await window.obo.lexicon.start(track,batch.id,false,courseId);
     sessionLengths.push(practice.questions.length);
     await window.obo.lexicon.markRead(track,batch.itemIds,courseId);
     for(const question of practice.questions){
      await window.obo.lexicon.answer(answerInput(practice.id,question.id,question.options[0].id));
     }
    }
   }
   const saved=await window.obo.lexicon.saveCards({courseId,track:'kanji',itemIds:['K006']});
   return {
    sessionLengths,
    grammar:(await window.obo.learn.progress(courseId)).completed,
    vocabulary:(await window.obo.lexicon.catalog('vocabulary',courseId)).completed,
    kanji:(await window.obo.lexicon.catalog('kanji',courseId)).completed,
    source:saved.cards[0].courseSources?.[0],
    n5Kanji:(await window.obo.lexicon.catalog('kanji','jlpt-n5')).completed,
   };
  });
  expect(completed).toMatchObject({
   sessionLengths:[10,10,10,10,10,10,10,10,6],grammar:6,vocabulary:35,kanji:8,n5Kanji:0,
   source:{courseId:'jlpt-n4',itemId:'K006'},
  });
  await page.getByRole('button',{name:'Study',exact:true}).click();
  await page.getByRole('button',{name:'Select deck Kanji N4',exact:true}).click();
  await page.getByRole('button',{name:'Edit card 習',exact:true}).click();
  await page.getByRole('button',{name:'Open lesson 習',exact:true}).click();
  await expect(page.locator('.kanji-workspace')).toBeVisible();
  await expect(page.getByRole('button',{name:'N4',exact:true})).toHaveAttribute('aria-pressed','true');
  await app.close();
  app=await launch();
  page=await app.firstWindow();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await expect(page.getByRole('button',{name:'N4',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('switch',{name:'Show furigana'})).toBeChecked();
 }finally{
  await app.close();
  await rm(dataPath,{recursive:true,force:true});
 }
});

test('studies the short N4 kanji session offline and confirms one flashcard',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-kanji-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  const remote:string[]=[];
  page.on('request',request=>{if(/^https?:/.test(request.url()))remote.push(request.url());});
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('tab',{name:'Kanji',exact:true}).click();
  await page.getByLabel('Unit kanji',{exact:true}).selectOption('U05');
  await page.getByLabel('Sesi',{exact:true}).selectOption('U05-B03');
  await expect(page.locator('.kanji-catalog-row')).toHaveCount(2);
  await expect(page.locator('.kanji-home-session')).toContainText('2 kanji · 4 soal');
  await page.getByRole('button',{name:'Mulai Sesi 3',exact:true}).click();
  const strokes=page.getByRole('group',{name:'Urutan goresan 険',exact:true});
  await expect(strokes.locator('[data-stroke]')).toHaveCount(11);
  await strokes.getByRole('button',{name:'Putar urutan goresan',exact:true}).click();
  await expect(strokes.locator('[data-drawing=true]')).toHaveCount(1);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(strokes.getByRole('button',{name:'Putar urutan goresan',exact:true})).toHaveCount(0);
  await strokes.getByRole('button',{name:'Ulangi urutan goresan',exact:true}).click();
  await strokes.getByRole('button',{name:'Goresan berikutnya',exact:true}).click();
  await expect(strokes.getByRole('status')).toHaveText('Goresan 1 dari 11');
  expect(await strokes.locator('svg.kanji-stroke-svg').evaluate(svg=>svg.getAnimations({subtree:true}).length)).toBe(0);

  await page.getByRole('button',{name:'Tambah ke Hafalan',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Tambah ke Hafalan',exact:true});
  await expect(dialog).toBeVisible();
  expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(0);
  await dialog.getByRole('button',{name:'Tambahkan 1 materi',exact:true}).click();
  await expect(dialog).toBeHidden();
  expect(await page.evaluate(()=>window.obo.study.decks())).toHaveLength(1);

  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await page.getByRole('button',{name:'Materi berikutnya',exact:true}).click();
  await page.getByRole('button',{name:'Latihan sesi',exact:true}).click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 4');
  await expect(page.locator('.learn-question[data-current] .learn-stem ruby').first()).toBeVisible();
  await page.locator('.learn-question[data-current] .learn-options button').first().click();
  await expect(page.locator('.learn-feedback')).toBeVisible();
  await page.getByRole('button',{name:'Soal berikutnya',exact:true}).click();
  const reading=page.locator('.learn-question[data-current]');
  await expect(reading.getByRole('heading')).toHaveText(/Pilih bacaan kata 険しい/u);
  await expect(reading.locator('ruby')).toHaveCount(0);
  expect(remote).toEqual([]);
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('resumes the N4 vocabulary snapshot in English and reaches both U20 catalogs',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-lexicon-'));
 const launch=()=>electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 let app=await launch();
 try{
  let page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('tab',{name:'Kosakata',exact:true}).click();
  await page.getByLabel('Unit kosakata',{exact:true}).selectOption('U02');
  await expect(page.locator('.vocabulary-session-row').first()).toContainText('見通し');
  const before=await page.evaluate(async()=>{
   const courseId='jlpt-n4' as const;
   const practice=await window.obo.lexicon.start('vocabulary','U01-B01',false,courseId);
   const question=practice.questions[0];
   return window.obo.lexicon.answer({sessionId:practice.id,questionId:question.id,optionId:question.options[0].id,courseId,submissionId:crypto.randomUUID()});
  });
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await app.close();
  app=await launch();
  page=await app.firstWindow();
  const after=await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U01-B01',false,'jlpt-n4'));
  expect(after).toMatchObject({id:before.id,language:'en',itemIds:before.itemIds});
  expect(after.answers[0]).toMatchObject({questionId:before.answers[0].questionId,optionId:before.answers[0].optionId,correct:before.answers[0].correct});
  const order=(practice:typeof before)=>practice.questions.map(question=>[question.id,question.options.map(option=>option.id)]);
  expect(order(after)).toEqual(order(before));

  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('tab',{name:'Vocabulary',exact:true}).click();
  await page.getByLabel('Vocabulary unit',{exact:true}).selectOption('U20');
  await expect(page.locator('.vocabulary-session-row')).toHaveCount(7);
  await expect(page.locator('.vocabulary-session-row').first()).toContainText('掲示');
  await page.getByRole('button',{name:'Start Session 1',exact:true}).click();
  await expect(page.locator('.spotlight-session-footer')).toBeVisible();
  await page.getByRole('tab',{name:'Kanji',exact:true}).click();
  await page.getByLabel('Kanji unit',{exact:true}).selectOption('U20');
  await expect(page.locator('.kanji-catalog-row').first()).toContainText('公');
  await page.getByRole('button',{name:'Start Session 1',exact:true}).click();
  await expect(page.getByRole('group',{name:'Stroke order for 公',exact:true}).locator('[data-stroke]')).toHaveCount(4);
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});
