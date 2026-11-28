import {_electron as electron,expect,test} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const executablePath=process.env.OBO_RELEASE_EXECUTABLE;

test('bundles both languages for N5 and N4 and omits Speak',async()=>{
 test.skip(!executablePath,'Requires the Windows release executable');
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-packaged-'));
 try{
  const app=await electron.launch({executablePath,args:[`--user-data-dir=${dataPath}`],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'0'}});
  try{
   const page=await app.firstWindow();
   expect(await app.evaluate(({app})=>app.isPackaged)).toBe(true);
   expect(await page.evaluate(()=>typeof window.obo.speaking)).toBe('undefined');
   await expect(page.getByRole('button',{name:'Percakapan',exact:true})).toHaveCount(0);
   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await expect(page.getByRole('button',{name:'N4',exact:true})).toBeEnabled();
   const initial=await page.evaluate(async()=>{
    const n5=await window.obo.learn.catalog('jlpt-n5');
    const lesson=await window.obo.learn.previewLesson('jlpt-n5','G007');
    const n4=await window.obo.learn.previewLesson('jlpt-n4','G140');
    const n5Practice=await window.obo.learn.startPractice('jlpt-n5','G007');
    const n4Practice=await window.obo.learn.startPractice('jlpt-n4','G140');
    const n5Vocabulary=await window.obo.lexicon.start('vocabulary','V001',false,'jlpt-n5');
    return {n5,lesson,n4,n4Practice,n5Practice,n5Vocabulary};
   });
   expect(initial.n5.version).toBe('1.2.0');
   expect(initial.n5.editorial.status).toBe('approved');
   expect(initial.n5.unitReviews).toHaveLength(20);
   expect(initial.n5.reviews.every(review=>review.questionIds.length===25)).toBe(true);
   expect(initial.lesson.teaching?.version).toBe(2);
   expect(initial.lesson.questionCount).toBe(4);
   expect(initial.n4Practice.language).toBe('id');
   expect(initial.n5Practice.language).toBe('id');
   expect(initial.n5Vocabulary.language).toBe('id');

   await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
   await expect(page.getByText('Suara & Percakapan',{exact:true})).toHaveCount(0);
   await page.getByRole('button',{name:'English',exact:true}).click();
   await expect(page.locator('html')).toHaveAttribute('lang','en');
   await expect(page.getByText('Voice & Speaking',{exact:true})).toHaveCount(0);
   await page.keyboard.press('Escape');
   await expect(page.getByRole('navigation',{name:'App navigation'}).getByRole('button',{name:'Learn',exact:true})).toBeVisible();
   await expect(page.getByRole('button',{name:'Speak',exact:true})).toHaveCount(0);
   const english=await page.evaluate(async sessionIds=>({
    n4:await window.obo.learn.previewLesson('jlpt-n4','G140'),
    n4Practice:await window.obo.learn.practice(sessionIds.n4,'jlpt-n4'),
    n4Vocabulary:await window.obo.lexicon.catalog('vocabulary','jlpt-n4'),
    n4Kanji:await window.obo.lexicon.start('kanji','K001',false,'jlpt-n4'),
    n5:await window.obo.learn.previewLesson('jlpt-n5','G007'),
    n5Practice:await window.obo.learn.practice(sessionIds.n5,'jlpt-n5'),
    n5Review:await window.obo.learn.startPractice('jlpt-n5',sessionIds.review),
    n5Vocabulary:await window.obo.lexicon.practice(sessionIds.vocabulary,'jlpt-n5'),
    n5Kanji:await window.obo.lexicon.start('kanji','K001',false,'jlpt-n5'),
   }),{n4:initial.n4Practice.id,n5:initial.n5Practice.id,vocabulary:initial.n5Vocabulary.id,review:initial.n5.unitReviews![0].id});
   expect(english.n4.title).not.toBe(initial.n4.title);
   expect(english.n4Practice).toMatchObject({id:initial.n4Practice.id,language:'en'});
   expect(english.n4Vocabulary.units).toHaveLength(20);
   expect(english.n4Kanji.language).toBe('en');
   expect(english.n5.title).not.toBe(initial.lesson.title);
   expect(english.n5Practice).toMatchObject({id:initial.n5Practice.id,language:'en'});
   expect(english.n5Review.language).toBe('en');
   expect(english.n5Vocabulary).toMatchObject({id:initial.n5Vocabulary.id,language:'en'});
   expect(english.n5Vocabulary.questions[0].prompt).not.toBe(initial.n5Vocabulary.questions[0].prompt);
   expect(english.n5Kanji.language).toBe('en');
  }finally{await app.close();}
 }finally{await rm(dataPath,{recursive:true,force:true});}
});
