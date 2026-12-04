import {_electron as electron,expect,test} from '@playwright/test';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const executablePath=process.env.OBO_RELEASE_EXECUTABLE;

test('bundles Obo 2.1.0 bilingual N5 and N4 tracks with Grammar v3, 40/40 Unit Labs, Vocab v2, offline Grammar+Labs MP3s, and omits Speak',async()=>{
 test.skip(!executablePath,'Requires the Windows release executable');
 const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-learn-packaged-'));
 try{
  const app=await electron.launch({executablePath,args:[`--user-data-dir=${dataPath}`],env:{...process.env,OBO_DATA_DIR:dataPath,OBO_LEARN_PREVIEW:'0'}});
  try{
   const page=await app.firstWindow();
   expect(await app.evaluate(({app})=>app.isPackaged)).toBe(true);
   expect(await app.evaluate(({app})=>app.getVersion())).toBe('2.1.0');
   expect(await page.evaluate(()=>typeof window.obo.speaking)).toBe('undefined');
   await expect(page.getByRole('button',{name:'Percakapan',exact:true})).toHaveCount(0);

   // Editorial Reading Desk empty library
   await expect(page.getByRole('button',{name:'Pilih file EPUB',exact:true})).toBeVisible();
   await expect(page.getByText('森の帰り道').first()).toBeVisible();

   await page.getByRole('button',{name:'Learn',exact:true}).click();
   await expect(page.getByRole('button',{name:'N4',exact:true})).toBeEnabled();
   await expect(page.getByRole('switch',{name:'Tampilkan furigana',exact:true})).toBeVisible();
   await expect(page.getByRole('tab',{name:'Membaca',exact:true})).toBeVisible();
   await expect(page.getByRole('tab',{name:'Mendengarkan',exact:true})).toBeVisible();
   await expect(page.getByRole('tab',{name:'Simulasi',exact:true})).toBeVisible();

   const initial=await page.evaluate(async()=>{
    const n5=await window.obo.learn.catalog('jlpt-n5');
    const lesson=await window.obo.learn.previewLesson('jlpt-n5','G007');
    const n4=await window.obo.learn.previewLesson('jlpt-n4','G140');
    const n5Practice=await window.obo.learn.startPractice('jlpt-n5','G007');
    const n4Practice=await window.obo.learn.startPractice('jlpt-n4','G140');
    const n5Vocabulary=await window.obo.lexicon.start('vocabulary','V001',false,'jlpt-n5');
    const readingN5=await window.obo.reading.catalog('jlpt-n5');
    const readingN4=await window.obo.reading.catalog('jlpt-n4');
    const listeningN5=await window.obo.listening.catalog('jlpt-n5');
    const listeningN4=await window.obo.listening.catalog('jlpt-n4');
    const mockN5=await window.obo.mock.catalog('jlpt-n5');
    const mockN4=await window.obo.mock.catalog('jlpt-n4');
    const listenSession=await window.obo.listening.start('jlpt-n5',listeningN5.sets[0].id,'practice',true);
    const listenAudio=await window.obo.listening.audio({
     sessionId:listenSession.id,
     courseId:'jlpt-n5',
     questionId:listenSession.questions[0].id,
     turnId:listenSession.questions[0].turns[0].id,
    });
    const mockSession=await window.obo.mock.start({courseId:'jlpt-n4',examId:'N4-FULL-03',timerMode:'pauseable',fresh:true});
    const s1=await window.obo.mock.submitSection({sessionId:mockSession.id,courseId:'jlpt-n4',sectionIndex:0,remainingSec:0,elapsedSec:1,drafts:{}});
    const b1=await window.obo.mock.advanceBreak(s1.id,'jlpt-n4');
    const s2=await window.obo.mock.submitSection({sessionId:b1.id,courseId:'jlpt-n4',sectionIndex:1,remainingSec:0,elapsedSec:1,drafts:{}});
    const s3=await window.obo.mock.advanceBreak(s2.id,'jlpt-n4');
    const listenQ=s3.questions.find(question=>question.listening?.turns.length)!;
    const mockAudio=await window.obo.mock.audio({
     sessionId:s3.id,
     courseId:'jlpt-n4',
     questionId:listenQ.id,
     turnId:listenQ.listening!.turns[0].id,
    });
    const n5Unit01=await window.obo.learn.unit('jlpt-n5','U01');
    const n4Unit19=await window.obo.learn.unit('jlpt-n4','U19');
    const n5VocabItem=await window.obo.lexicon.item('vocabulary','V001','jlpt-n5');
    const grammarAudioN5=await window.obo.learn.grammarAudio({
     courseId:'jlpt-n5',
     objectiveId:'G007',
     slotId:'sentence',
     role:'narrator',
     text:'これは私のペンです。',
    });
    const labAudioN4=await window.obo.learn.grammarAudio({
     courseId:'jlpt-n4',
     objectiveId:'G127',
     slotId:'scenario-model-u19',
     role:'narrator',
     text:'山田先生、ご連絡ありがとうございます。',
    });
    return {n5,lesson,n4,n4Practice,n5Practice,n5Vocabulary,readingN5,readingN4,listeningN5,listeningN4,mockN5,mockN4,listenAudio,mockAudio,n5Unit01,n4Unit19,n5VocabItem,grammarAudioN5,labAudioN4};
   });
   expect(initial.n5.version).toBe('1.2.0');
   expect(initial.n5.editorial.status).toBe('approved');
   expect(initial.n5.unitReviews).toHaveLength(20);
   expect(initial.n5.reviews.every(review=>review.questionIds.length===25)).toBe(true);
   expect(initial.lesson.teaching?.version).toBe(2);
   expect(Boolean(initial.lesson.teaching?.guide)).toBe(true);
   expect(Boolean(initial.n4.teaching?.guide)).toBe(true);
   expect(initial.n5Unit01.shunkan?.cards.length).toBeGreaterThanOrEqual(6);
   expect(Boolean(initial.n5Unit01.scenario?.starterFrame)).toBe(true);
   expect(initial.n4Unit19.shunkan?.cards.length).toBe(7);
   expect(initial.n4Unit19.scenario?.format).toBe('email');
   expect(Boolean(initial.n5VocabItem.guide?.pos)).toBe(true);
   expect(initial.lesson.questionCount).toBe(5);
   expect(initial.n4Practice.language).toBe('id');
   expect(initial.n5Practice.language).toBe('id');
   expect(initial.n5Vocabulary.language).toBe('id');
   expect(initial.readingN5.passages).toHaveLength(12);
   expect(initial.readingN4.passages).toHaveLength(12);
   expect(initial.listeningN5.sets).toHaveLength(8);
   expect(initial.listeningN4.sets).toHaveLength(8);
   expect(initial.mockN5.exams).toHaveLength(5);
   expect(initial.mockN4.exams).toHaveLength(5);
   expect(initial.mockN5.exams.reduce((sum,exam)=>sum+exam.totalQuestions,0)).toBe(246);
   expect(initial.mockN4.exams.reduce((sum,exam)=>sum+exam.totalQuestions,0)).toBe(284);
   expect(initial.listenAudio).toMatchObject({available:true,source:'bundled',mimeType:'audio/mpeg'});
   expect(initial.mockAudio).toMatchObject({available:true,source:'bundled',mimeType:'audio/mpeg'});
   expect(initial.grammarAudioN5).toMatchObject({available:true,source:'bundled',mimeType:'audio/mpeg'});
   expect(initial.labAudioN4).toMatchObject({available:true,source:'bundled',mimeType:'audio/mpeg'});
   if(initial.listenAudio.available)expect(initial.listenAudio.dataBase64.length).toBeGreaterThan(1000);
   if(initial.mockAudio.available)expect(initial.mockAudio.dataBase64.length).toBeGreaterThan(1000);
   if(initial.grammarAudioN5.available)expect(initial.grammarAudioN5.dataBase64.length).toBeGreaterThan(1000);
   if(initial.labAudioN4.available)expect(initial.labAudioN4.dataBase64.length).toBeGreaterThan(1000);

   await page.getByRole('button',{name:'Pengaturan',exact:true}).click();
   await expect(page.getByText('Suara & Percakapan',{exact:true})).toHaveCount(0);
   await expect(page.getByText('Model',{exact:true})).toHaveCount(0);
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
    readingN5:await window.obo.reading.catalog('jlpt-n5'),
    listeningN4:await window.obo.listening.catalog('jlpt-n4'),
    mockN4:await window.obo.mock.catalog('jlpt-n4'),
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
   expect(english.readingN5.passages[0].title).not.toBe(initial.readingN5.passages[0].title);
   expect(english.listeningN4.sets[0].title).not.toBe(initial.listeningN4.sets[0].title);
   expect(english.mockN4.exams[0].title).not.toBe(initial.mockN4.exams[0].title);
  }finally{await app.close();}
 }finally{await rm(dataPath,{recursive:true,force:true});}
});
