import {_electron as electron,expect} from '@playwright/test';
import {strict as assert} from 'node:assert';
import {mkdtemp,rm,readFile,readdir,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {listPackage,extractFile} from '@electron/asar';
import path from 'node:path';
import os from 'node:os';

const root=process.cwd(),packageDir=path.resolve(process.argv[2]??'release/win-unpacked'),executable=path.join(packageDir,'Obo.exe');
const version=JSON.parse(await readFile(path.join(root,'package.json'),'utf8')).version;
const packagedResources=path.join(packageDir,'resources/resources');
const archive=path.join(packageDir,'resources/app.asar');
const expected=await readFile(path.join(root,'resources/learn/n5.json'));
const course=JSON.parse(expected),digest=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.equal(digest(await readFile(path.join(packagedResources,'learn/n5.json'))),digest(expected),'Packaged curriculum must match approved resource');
const lexicon=await readFile(path.join(root,'resources/learn/n5-lexicon.json'));
assert.equal(digest(await readFile(path.join(packagedResources,'learn/n5-lexicon.json'))),digest(lexicon),'Packaged lexicon must match approved resource');
const lexiconCourse=JSON.parse(lexicon),units=Array.from({length:20},(_,index)=>'U'+String(index+1).padStart(2,'0'));
assert.equal(lexiconCourse.items.length,900,'All900 reviewed vocabulary/kanji items must ship');
assert.equal(lexiconCourse.items.filter(item=>item.track==='vocabulary').length,800);
assert.equal(lexiconCourse.items.filter(item=>item.track==='kanji').length,100);
assert.equal(lexiconCourse.items.flatMap(item=>item.questions).length,1800);
assert.deepEqual(lexiconCourse.readyUnits,units);
assert.equal(lexiconCourse.editorial.status,'approved','Only reviewed lexicon may ship');
let sourceShipped=true;try{await access(path.join(packagedResources,'syllabus'));}catch{sourceShipped=false;}
assert.equal(sourceShipped,false,'Authoring workbook must not ship');
const resourceEntries=await readdir(packagedResources,{recursive:true});
assert.equal(resourceEntries.some(name=>/(?:^|[\\/])\.env(?:\.[^\\/]+)?(?:$|[\\/])|\.xlsx$/u.test(name)),false,'Secrets or authoring workbook found in external resources');
const entries=listPackage(archive).map(name=>name.replaceAll('\\','/'));
assert.equal(entries.some(name=>/(?:^|\/)\.env(?:\.[^/]+)?(?:$|\/)|\.obo-preview|\/content\/learn\//u.test(name)),false,'Secrets and authoring previews must not ship');
assert(entries.some(name=>/learn-tokenizer\.worker-[^/]+\.js$/u.test(name)),'Offline tokenizer worker missing');
assert(entries.some(name=>name.endsWith('.woff2')&&name.includes('jakarta')),'Offline UI font missing');
assert(entries.some(name=>name.endsWith('.woff2')&&name.includes('noto-serif-jp')),'Offline Japanese font missing');
const modelFiles=(await readdir(path.join(root,'public/learn-tokenizer'))).filter(name=>name.endsWith('.dat.gz'));
assert(modelFiles.length>0);
for(const name of modelFiles)assert.equal(digest(extractFile(archive,path.join('dist','learn-tokenizer',name))),digest(await readFile(path.join(root,'public/learn-tokenizer',name))),name+' differs in package');
for(const name of ['KUROMOJI-LICENSE.txt','KUROMOJI-IPADIC-NOTICE.md','async-LICENSE.txt','doublearray-LICENSE.txt','zlibjs-LICENSE.txt'])assert(extractFile(archive,path.join('dist','learn-tokenizer',name)).length>0,'Missing model notice '+name);
const strokeSource=JSON.parse(await readFile(path.join(root,'resources/kanjivg/source.json'),'utf8'));
assert.equal(Object.keys(strokeSource.sha256).filter(name=>name.endsWith('.svg')).length,100,'All canonical KanjiVG sources must be bundled');
for(const [name,expectedHash]of Object.entries(strokeSource.sha256))assert.equal(digest(await readFile(path.join(packagedResources,'kanjivg',name))),expectedHash,'Packaged stroke source differs: '+name);
assert((await readFile(path.join(packagedResources,'kanjivg/COPYING'))).length>0,'KanjiVG license missing');

const prefix=path.join(os.tmpdir(),'obo-learn-package-'),dataPath=await mkdtemp(prefix),external=[];
let app;
async function launch(){
 // Packaged apps must ignore the local preview flag and honor the isolated CLI profile.
 app=await electron.launch({executablePath:executable,args:[`--user-data-dir=${dataPath}`],env:{...process.env,OBO_LEARN_PREVIEW:'1'}});
 const page=await app.firstWindow();page.on('request',request=>{if(/^https?:/u.test(request.url()))external.push(request.url());});
 await page.waitForLoadState('domcontentloaded');
 assert.equal(await app.evaluate(({app})=>app.getVersion()),version);
 assert.equal(path.resolve((await page.evaluate(()=>window.obo.settings())).dataPath),path.resolve(dataPath));
 await app.evaluate(({ipcMain})=>{globalThis.__learnApiCalls=0;for(const name of ['obo:explain','obo:study:translate']){const handlers=ipcMain._invokeHandlers;if(!handlers.has(name))throw Error('Missing AI guard target: '+name);handlers.set(name,()=>{globalThis.__learnApiCalls++;throw Error('Live AI is disabled during packaged verification.');});}});
 return page;
}
async function openSavedLesson(page){
 await page.getByRole('button',{name:'Learn',exact:true}).click();
 await page.getByRole('heading',{name:'Grammar Jepang',exact:true}).waitFor();
 await page.getByRole('button',{name:/^Lihat \d+ materi$/u}).click();
 await page.getByRole('button',{name:'Buka materi',exact:true}).click();
 await expect(page.locator('.learn-breadcrumb')).toContainText('G005');
}
try{
 let page=await launch();
 const setup=await page.evaluate(async()=>{
  const deck=await window.obo.study.createDeck('Packaged vocabulary');await window.obo.study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'kucing'});
  const vocabulary=await window.obo.lexicon.catalog('vocabulary'),kanji=await window.obo.lexicon.catalog('kanji');
  const session=await window.obo.lexicon.start('vocabulary','U20-B08');await window.obo.lexicon.markRead('vocabulary',session.itemIds);
  const firstWordQuestion=session.questions[0];
  const partialWords=await window.obo.lexicon.answer({sessionId:session.id,questionId:firstWordQuestion.id,optionId:firstWordQuestion.options[0].id,submissionId:crypto.randomUUID()});
  await window.obo.lexicon.saveCards({track:'vocabulary',itemIds:session.itemIds,deckId:deck.id});
  const importedCards=await window.obo.study.cards(deck.id);
  const catalog=await window.obo.learn.catalog(),lesson=await window.obo.learn.previewLesson('jlpt-n5','G002');
  await window.obo.learn.markRead('jlpt-n5','G132');const practice=await window.obo.learn.startPractice('jlpt-n5','G132');
  if(JSON.stringify(practice.questions).includes('correctOptionId'))throw Error('Leaked key');
  for(const question of practice.questions)await window.obo.learn.answer({sessionId:practice.id,questionId:question.id,optionId:question.options[0].id,submissionId:crypto.randomUUID()});
  const review=await window.obo.learn.startPractice('jlpt-n5','R01');
  const first=review.questions[0];
  const partial=await window.obo.learn.answer({sessionId:review.id,questionId:first.id,optionId:first.options[0].id,submissionId:crypto.randomUUID()});
  await window.obo.learn.lesson('jlpt-n5','G005');
  return {deckId:deck.id,catalog,lesson,review:partial.practice,vocabulary,kanji,partialWords,importedCards};
 });
 assert.equal(setup.vocabulary.availableTotal,800);assert.equal(setup.kanji.availableTotal,100);
 assert(setup.vocabulary.units.every(unit=>unit.available)&&setup.kanji.units.every(unit=>unit.available));
 assert.equal(setup.partialWords.questions.length,10);assert.equal(setup.partialWords.answers.length,1);
 assert.equal(setup.importedCards.length,6);
 assert.equal(setup.catalog.courseId,'jlpt-n5');assert.equal(setup.catalog.version,course.version);assert.equal(setup.catalog.progress.total,132);
 assert.equal(setup.catalog.source.sha256,course.source.sha256);assert.equal(setup.catalog.editorial.contentSha256,course.editorial.contentSha256);
 assert.notEqual(setup.catalog.editorial.status,'draft');assert.deepEqual(setup.lesson.teaching,course.objectives.find(item=>item.id==='G002').teaching);
 assert.equal(JSON.stringify(setup.lesson).includes('optionFeedback'),false);
 assert.equal(setup.review.questions.length,20);assert.equal(setup.review.answers.length,1);assert.equal(setup.review.completed,false);
 await openSavedLesson(page);
 const fonts=await page.evaluate(async()=>{await document.fonts.ready;return {ui:getComputedStyle(document.querySelector('.lesson-heading h1')).fontFamily,japanese:getComputedStyle(document.querySelector('.lesson-meaning-example .learn-japanese')).fontFamily};});
 assert.match(fonts.ui,/Plus Jakarta Sans/u);assert.match(fonts.japanese,/Noto Serif JP/u);
 const mode=page.getByRole('switch',{name:'Gunakan kana',exact:true});await expect(mode).not.toBeChecked();
 await mode.check();await expect(mode).toBeEnabled();
 await expect(page.locator('.lesson-meaning-example .learn-japanese')).toHaveText('これ は せんせい の ほん です。',{timeout:30000});
 await expect(page.getByRole('alert')).toHaveCount(0);
 const nativeWindow=await app.browserWindow(page);
 await nativeWindow.evaluate(win=>win.setContentSize(760,620));
 await expect.poll(()=>page.evaluate(()=>[innerWidth,innerHeight])).toEqual([760,620]);
 await page.getByRole('button',{name:'Tema gelap',exact:true}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 assert.equal(await page.getByRole('region',{name:'Learn Grammar',exact:true}).evaluate(el=>el.scrollWidth<=el.clientWidth),true,'Compact Learn must not overflow horizontally');
 await page.screenshot({path:`.impeccable/review/release-${version}-packaged-kana-760-dark.png`,animations:'disabled'});
 await page.locator('[data-lesson-step="6"]').click();await page.getByLabel('Kalimatmu',{exact:true}).fill('わかりました。');
 const writingProgress=await page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
 await page.getByRole('button',{name:'Pengaturan',exact:true}).click();await page.keyboard.press('Escape');
 assert.equal(await page.getByLabel('Kalimatmu',{exact:true}).inputValue(),'わかりました。');
 assert.deepEqual(await page.evaluate(()=>window.obo.learn.progress('jlpt-n5')),writingProgress);
 assert.equal(await app.evaluate(()=>globalThis.__learnApiCalls),0);
 await app.close();app=undefined;page=await launch();
 const restored=await page.evaluate(async()=>({progress:await window.obo.learn.progress('jlpt-n5'),decks:await window.obo.study.decks(),books:await window.obo.books(),settings:await window.obo.settings()}));
 assert.equal(restored.progress.objectives.G132.completed,true);assert.equal(restored.progress.position.objectiveId,'G005');
 assert.equal(restored.settings.learnScript,'kana');assert.equal(restored.decks[0].id,setup.deckId);assert.equal(restored.books.length,0);
 assert.deepEqual(await page.evaluate(()=>window.obo.lexicon.start('vocabulary','U20-B08')),setup.partialWords,'Expanded-unit partial practice snapshot must survive restart');
 assert.deepEqual(await page.evaluate(id=>window.obo.study.cards(id),setup.deckId),setup.importedCards,'Imported expanded-unit cards/provenance/schedules must survive restart');
 await openSavedLesson(page);await expect(page.getByRole('switch',{name:'Gunakan kana',exact:true})).toBeChecked();
 await expect(page.locator('.lesson-meaning-example .learn-japanese')).toHaveText('これ は せんせい の ほん です。',{timeout:30000});
 const resumedReview=await page.evaluate(()=>window.obo.learn.startPractice('jlpt-n5','R01'));
 assert.equal(resumedReview.id,setup.review.id);assert.deepEqual(resumedReview,setup.review,'Partial review snapshot/feedback must survive restart');
 const reviewResult=await page.evaluate(async()=>{
  const review=await window.obo.learn.startPractice('jlpt-n5','R01');
  for(const question of review.questions)if(!review.answers.some(answer=>answer.questionId===question.id))await window.obo.learn.answer({sessionId:review.id,questionId:question.id,optionId:question.options[0].id,submissionId:crypto.randomUUID()});
  return {review:await window.obo.learn.startPractice('jlpt-n5','R01'),progress:await window.obo.learn.progress('jlpt-n5')};
 });
 assert.equal(reviewResult.review.id,setup.review.id);assert.equal(reviewResult.review.completed,true);assert.equal(reviewResult.review.answers.length,20);
 assert.deepEqual(reviewResult.review.answers[0],setup.review.answers[0]);assert.equal(reviewResult.progress.reviews.R01.completed,true);
 assert.equal(reviewResult.progress.objectives.G132.completed,true);assert.equal(reviewResult.progress.complete,false);
 assert.equal(await app.evaluate(()=>globalThis.__learnApiCalls),0);assert.deepEqual(external,[],'Offline Learn requested external assets');
 console.log(`Packaged Learn ${version} verified: approved content${course.version}, all20 vocabulary/Kanji units (900 items/1800 questions), local worker/${modelFiles.length} model assets/licenses/fonts and100 stroke sources, no authoring/secrets, exact Kana word gaps and persisted mode, writing/Settings without progress or AI side effects, G132 completion, Unit20 partial practice and imported cards/provenance/schedules survive restart, cumulative review resumes to completion.`);
}finally{
 await app?.close();if(!path.resolve(dataPath).startsWith(path.resolve(prefix)))throw Error('Unexpected temporary data path');await rm(dataPath,{recursive:true,force:true});
}
