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
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-lesson-step]')).toHaveCount(4);
  await page.locator('[data-lesson-step="2"]').click();
  await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
  await expect(page.locator('[data-lesson-panel="2"] ruby').first()).toBeVisible();
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
  await expect(page.locator('.learn-options button')).toHaveCount(4);
  await page.locator('[data-option-id="a"]').click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('tab',{name:'Materi',exact:true}).click();
  await page.getByRole('navigation',{name:'Navigasi materi'}).getByRole('button',{name:'Kembali ke unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Pengumuman dan bahasa Jepang praktis',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

for(const sample of [
 {unit:'U12',id:'G078',visual:'before-after',cols:2,meaning:'おいしそう'},
 {unit:'U20',id:'G140',visual:'perspective',cols:2,meaning:'くださる'},
 {unit:'U02',id:'G007',visual:'before-after',cols:3,meaning:'行こう'},
]){
 test(`uses the approved N4 grammar-v3 two-column layout across all four sections of ${sample.id}`,async()=>{
  const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-strand-'));
  const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
  try{
   const page=await app.firstWindow();
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await page.getByRole('button',{name:'N4',exact:true}).click();
   await openN4Lesson(page,sample.unit,sample.id);
   const lesson=page.locator('.guided-lesson[data-grammar-guide="true"]');
   await expect(lesson).toBeVisible();
   await expect(lesson.locator(`[data-visual-mode="${sample.visual}"]`)).toBeVisible();
   await expect(lesson.locator(`.grammar-guide-compare-table[data-columns="${sample.cols}"]`)).toBeVisible();
   await expect(lesson).toContainText(sample.meaning);
   const mainBox=await lesson.locator('.grammar-guide-main').boundingBox();
   const sideBox=await lesson.locator('.grammar-guide-side').boundingBox();
   expect(mainBox!.x+mainBox!.width).toBeLessThanOrEqual(sideBox!.x+2);
   for(const step of [0,1,2,3]){
    await lesson.locator(`[data-lesson-step="${step}"]`).click();
    await expect(lesson.locator(`[data-lesson-panel="${step}"] > h2`)).toBeFocused();
   }
   await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
   const practicePanel=page.locator('.grammar-guide-practice-wrap');
   await expect(practicePanel).toBeVisible();
   await practicePanel.locator('.learn-options button').first().click();
   await expect(practicePanel.locator('.learn-feedback')).toBeVisible();
  }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
 });
}

test('renders all Unit 01 lessons in N4 grammar-v3 with writing draft persistence and practice',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-time-aspect-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await page.getByRole('button',{name:'Mulai materi',exact:true}).click();
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-visual-mode="before-after"]')).toContainText('読めるようになりました');
  await expect(page.locator('[data-lesson-step]')).toHaveCount(4);
  await expect(page.locator('.grammar-guide-trap-stack')).toHaveCount(2);
  await page.getByLabel('Kalimatmu').fill('日本語の本が読めるようになりました。');
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
  await expect(page.locator('.learn-options button')).toHaveCount(4);
  await page.locator('.learn-options button[data-option-id="b"]').click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('tab',{name:'Materi',exact:true}).click();
  await expect(page.getByLabel('Kalimatmu')).toHaveValue('日本語の本が読めるようになりました。');
  for(const [id,form] of [['G002','ようにしています'],['G003','読み始めました'],['G004','続けて'],['G005','終わりました'],['G006','出しました']] as const){
   await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
   await page.evaluate(id=>window.obo.learn.lesson('jlpt-n4',id),id);
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
   await page.getByRole('button',{name:'Buka materi',exact:true}).click();
   await expect(page.locator('.learn-breadcrumb')).toContainText(id);
   await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
   await expect(page.locator('.grammar-guide-main')).toContainText(form);
  }
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('opens G002 in N4 grammar-v3 with bilingual switch and draft persistence',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-ability-plans-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U01','G002');
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  for(const step of [0,1,2,3]){
   await page.locator(`[data-lesson-step="${step}"]`).click();
   await expect(page.locator(`[data-lesson-panel="${step}"] > h2`)).toBeFocused();
  }
  const draft=page.getByLabel('Kalimatmu');
  await draft.fill('毎晩、日本語を勉強するようにしています。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G002.read).toBe(false);
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
  const practicePanel=page.locator('.grammar-guide-practice-wrap');
  const answer=practicePanel.locator('.learn-options button[data-option-id="c"]');
  await answer.click();
  await expect(practicePanel.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(practicePanel.locator('.learn-question h2')).toContainText('make an effort to get up at six');
  await expect(answer).toHaveAttribute('aria-pressed','true');
  await page.getByRole('tab',{name:'Lesson',exact:true}).click();
  await expect(page.getByLabel('Your sentence')).toHaveValue('毎晩、日本語を勉強するようにしています。');
  await page.getByRole('navigation',{name:'Lesson navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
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

test('opens G035 through Unit 06 in N4 grammar-v3 and completes bilingual multi-format practice',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-parallel-scale-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U06','G035');
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-visual-mode="before-after"]')).toBeVisible();
  await expect(page.locator('.grammar-guide-trap-stack')).toHaveCount(2);
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill('バスより電車のほうが早く着きます。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G035.read).toBe(false);
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
  const panel=page.locator('.grammar-guide-practice-wrap');
  const answer=panel.locator('[data-option-id="a"]');
  await answer.click();
  await expect(panel.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(answer).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await panel.locator('[data-option-id="b"]').click();
  await expect(panel.locator('.learn-feedback')).toContainText('Correct.');
  await submitMultiFormatRest(page,panel,['c','a','b','d'],['布のかばんのほうが軽いです','歩くほうが早いです','黒いほうが暖かいです']);
  await panel.getByRole('button',{name:'View summary',exact:true}).click();
  await expect(panel.locator('.learn-recap')).toContainText('100%');
  await page.getByRole('tab',{name:'Lesson',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('バスより電車のほうが早く着きます。');
  await page.getByRole('navigation',{name:'Lesson navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Shopping and comparisons',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('opens G043 from Unit 07 in N4 grammar-v3 clause-bridge layout with bilingual practice',async()=>{
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-n4-clause-pairs-'));
 const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
 try{
  const page=await app.firstWindow();
  await page.getByRole('button',{name:'Learn',exact:true}).click();
  await page.getByRole('button',{name:'N4',exact:true}).click();
  await openN4Lesson(page,'U07','G043');
  await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
  await expect(page.locator('[data-visual-mode="clause-bridge"]')).toBeVisible();
  await expect(page.locator('.grammar-guide-compare-table[data-columns="4"]')).toBeVisible();
  await expect(page.locator('.grammar-guide-trap-stack')).toHaveCount(2);
  await expect(page.locator('.grammar-guide-starter-box')).toBeVisible();
  const browserWindow=await app.browserWindow(page);
  await browserWindow.evaluate(win=>{win.unmaximize();win.setContentSize(760,620);});
  await expect.poll(()=>page.evaluate(()=>innerWidth)).toBe(760);
  for(const [step,text] of [
   [0,'駅に着いた'],[1,'寒かったら'],[2,'Peta Pilih Cepat'],[3,'Kerangka opsional'],
  ] as const){
   const tab=page.locator(`[data-lesson-step="${step}"]`);
   await tab.click();
   await expect(tab).toHaveAttribute('aria-current','step');
   const panel=page.locator(`[data-lesson-panel="${step}"]`);
   await expect(panel).toContainText(text);
   await expect(panel.locator(':scope > h2')).toBeFocused();
   expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
  }
  await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill('雨が降ったら、家で勉強しましょう。');
  expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives.G043.read).toBe(false);
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
  const practicePanel=page.locator('.grammar-guide-practice-wrap');
  await practicePanel.locator('[data-option-id="b"]').click();
  await expect(practicePanel.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
  await page.getByRole('button',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.keyboard.press('Escape');
  await expect(practicePanel.locator('[data-option-id="b"]')).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await practicePanel.locator('[data-option-id="b"]').click();
  await expect(practicePanel.locator('.learn-feedback')).toContainText('Correct.');
  await submitMultiFormatRest(page,practicePanel,['a','b','d','c'],['降ったら','分からなかったら','終わったら']);
  await practicePanel.getByRole('button',{name:'View summary',exact:true}).click();
  await expect(practicePanel.locator('.learn-recap')).toContainText('100%');
  await page.getByRole('tab',{name:'Lesson',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue('雨が降ったら、家で勉強しましょう。');
  await page.getByRole('navigation',{name:'Lesson navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Conditions and hypotheticals I',exact:true})).toBeVisible();
 }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
});

test('opens G071, G079, G114, and G139 in N4 grammar-v3 with bilingual multi-format practice',async()=>{
 test.setTimeout(180000);
 const cases=[
  {unit:'U11',id:'G071',visual:'before-after',cols:3,draft:'友達は犬を怖がります。',q1:'a',q1Text:'Belum tepat.',q2:'d',star:['b','a','d','c'],prod:['怖がります','恥ずかしがります','嫌がります'],score:'83%',unitHeading:'Feelings and wishes'},
  {unit:'U12',id:'G079',visual:'before-after',cols:3,draft:'明日、図書館は休みだそうです。',q1:'a',q1Text:'Belum tepat.',q2:'d',star:['d','a','b','c'],prod:['止まっているそうです','おいしいそうです','休みだそうです'],score:'83%',unitHeading:'Inference and hearsay'},
  {unit:'U17',id:'G114',visual:'perspective',cols:2,draft:'ケンさんは先生に選ばれました。',q1:'a',q1Text:'Belum tepat.',q2:'c',star:['c','d','b','a'],prod:['招待されました','ほめられます','呼ばれました'],score:'83%',unitHeading:'Passive forms and events'},
  {unit:'U20',id:'G139',visual:'perspective',cols:2,draft:'イベントの日程をメールで送っていただけませんか。',q1:'b',q1Text:'Tepat.',q2:'a',star:['c','d','a','b'],prod:['書いていただけませんか','確認していただけませんか','教えていただけませんか'],score:'83%',unitHeading:'Notices and practical Japanese'},
 ] as const;
 for(const item of cases){
  const dataPath=await mkdtemp(path.join(os.tmpdir(),`obo-n4-${item.id.toLowerCase()}-`));
  const app=await electron.launch({args:['.'],env:{...process.env,OBO_LEARN_PREVIEW:'1',OBO_DATA_DIR:dataPath}});
  try{
   const page=await app.firstWindow();
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await page.getByRole('button',{name:'N4',exact:true}).click();
   await openN4Lesson(page,item.unit,item.id);
   await expect(page.locator('.guided-lesson')).toHaveAttribute('data-grammar-guide','true');
   await expect(page.locator(`[data-visual-mode="${item.visual}"]`)).toBeVisible();
   await expect(page.locator(`.grammar-guide-compare-table[data-columns="${item.cols}"]`)).toBeVisible();
   await expect(page.locator('.grammar-guide-trap-stack')).toHaveCount(2);
   await page.getByRole('switch',{name:'Tampilkan furigana'}).check();
   await expect(page.locator('[data-lesson-panel="0"] ruby').first()).toBeVisible();
   await page.getByRole('switch',{name:'Tampilkan furigana'}).uncheck();
   await page.getByRole('textbox',{name:'Kalimatmu',exact:true}).fill(item.draft);
   expect((await page.evaluate(()=>window.obo.learn.progress('jlpt-n4'))).objectives[item.id].read).toBe(false);
   await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
   const panel=page.locator('.grammar-guide-practice-wrap');
   await panel.locator(`[data-option-id="${item.q1}"]`).click();
   await expect(panel.locator('.learn-feedback')).toContainText(item.q1Text);
   await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
   await page.getByRole('button',{name:'English',exact:true}).click();
   await expect(page.locator('html')).toHaveAttribute('lang','en');
   await page.keyboard.press('Escape');
   await expect(panel.locator(`[data-option-id="${item.q1}"]`)).toHaveAttribute('aria-pressed','true');
   await page.getByRole('button',{name:'Next question',exact:true}).click();
   await panel.locator(`[data-option-id="${item.q2}"]`).click();
   await expect(panel.locator('.learn-feedback')).toBeVisible();
   await submitMultiFormatRest(page,panel,item.star,item.prod);
   await panel.getByRole('button',{name:'View summary',exact:true}).click();
   await expect(panel.locator('.learn-recap')).toContainText(item.score);
   await page.getByRole('tab',{name:'Lesson',exact:true}).click();
   await expect(page.getByRole('textbox',{name:'Your sentence',exact:true})).toHaveValue(item.draft);
   await page.getByRole('navigation',{name:'Lesson navigation'}).getByRole('button',{name:'Back to unit',exact:true}).click();
   await expect(page.getByRole('heading',{name:item.unitHeading,exact:true})).toBeVisible();
  }finally{await app.close();await rm(dataPath,{recursive:true,force:true});}
 }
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
  await expect(page.locator('[data-lesson-panel="0"] ruby').first()).toBeVisible();
  await page.getByRole('button',{name:/^Mulai Latihan/u}).click();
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
