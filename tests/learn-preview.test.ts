import {expect,it} from 'vitest';
import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cp,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {promisify} from 'node:util';
import {buildLearnPreview} from '../scripts/build-learn-preview.mjs';
import {loadGrammarLessons as loadAuthoredLessons} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons as loadLegacyLessons} from '../scripts/learn-sources.mjs';
import type {LexiconResource} from '../src/lexicon-shared';
// @ts-expect-error The workbook parser is an untyped build script.
import {readInventory} from '../scripts/read-learn-inventory.mjs';

it('previews current authored guides with draft provenance without changing released content or approval',async()=>{
 const outputRoot=await mkdtemp(path.join(os.tmpdir(),'obo-preview-'));
 const files=['resources/learn/n5.json','content/learn/n5/editorial-review.json'];
 const before=await Promise.all(files.map(file=>readFile(file)));
 try{
  await buildLearnPreview(outputRoot);
  const course=JSON.parse(await readFile(path.join(outputRoot,'learn/n5.json'),'utf8'));
  const authored=await loadAuthoredLessons();
  expect(course.objectives).toHaveLength(132);
  for(const lesson of authored){
   const {guide:_guide,...baseTeaching}=course.objectives.find((item:any)=>item.id===lesson.id).teaching;
   expect(baseTeaching).toEqual(lesson.teaching);
  }
  expect(course.editorial).toMatchObject({status:'draft',nativeHumanReviewed:false});
  expect(course.editorial.method).toContain('Pratinjau lokal');
  expect(course.editorial).not.toHaveProperty('reviewedAt');
  const english=JSON.parse(await readFile(path.join(outputRoot,'learn/n5.en.json'),'utf8'));
  const englishLexicon=JSON.parse(await readFile(path.join(outputRoot,'learn/n5-lexicon.en.json'),'utf8'));
  const n4=JSON.parse(await readFile(path.join(outputRoot,'learn/n4.en.json'),'utf8'));
  const n4Id=JSON.parse(await readFile(path.join(outputRoot,'learn/n4.json'),'utf8'));
  const n4Lexicon:LexiconResource=JSON.parse(await readFile(path.join(outputRoot,'learn/n4-lexicon.en.json'),'utf8'));
  const n4LexiconId:LexiconResource=JSON.parse(await readFile(path.join(outputRoot,'learn/n4-lexicon.json'),'utf8'));
  const exampleLesson=english.objectives.find((lesson:{id:string})=>lesson.id==='G003').teaching;
  expect(exampleLesson.particlePages.tutor.usage.examples.map(({label}:{label:string})=>label)).toEqual(['Everyone knows they are talking about Mika','A new participant needs to know who they mean']);
  expect(exampleLesson.decisions.borderline.reason).toContain('is enough');
  const translationArtifacts=/[\u25aa\u25ef\u2581\u0561-\u058f]|&(?:amp;)*(?:[a-z][a-z0-9]+|#\d+|#x[\da-f]+);/iu;
  expect(JSON.stringify(english).match(translationArtifacts)?.[0]).toBeUndefined();
  expect(JSON.stringify(englishLexicon).match(translationArtifacts)?.[0]).toBeUndefined();
  expect(english.objectives.map((lesson:{id:string})=>lesson.id)).toEqual(course.objectives.map((lesson:{id:string})=>lesson.id));
  const strands=['sentencePages','verbPages','particlePages','demonstrativePages','adjectivePages','timeCounterPages'];
  for(const [index,original] of course.objectives.entries()){
   const strand=strands.find(key=>original.teaching[key]?.examples?.reading)!;
   const source=original.teaching[strand].examples.reading;
   const localized=english.objectives[index].teaching[strand].examples.reading;
   expect(localized.ja,original.id).toBe(source.ja);
   expect(localized.label,original.id).not.toBe(source.label);
   expect(localized.translation,original.id).not.toBe(source.translation);
  }
  const intro=english.objectives.find((lesson:{id:string})=>lesson.id==='G002').teaching.verbPages.examples.reading;
  expect(intro.label).toMatch(/^An introduction for the organizers/);
  expect(intro.translation).toMatch(/^I[’']m Mika\. I[’']m not Japanese\. I work for a company\.$/);
  const umbrella=english.objectives.find((lesson:{id:string})=>lesson.id==='G011').teaching.sentencePages.examples.reading;
  expect(umbrella.label).toMatch(/^Looking for the umbrella[’']s owner$/);
  expect(umbrella.translation).toMatch(/^Someone left this behind\. Is this Yui[’']s umbrella or Mei[’']s\?$/);
  expect(english.editorial).toMatchObject({status:'draft'});
  const hash=(prompt:string)=>createHash('sha256').update(prompt).digest('hex');
  const legacy=(await loadLegacyLessons()).flatMap(lesson=>lesson.questions);
  for(const question of legacy)expect(english.englishPracticePrompts?.[hash(question.prompt)],question.id).toEqual(expect.any(String));
  const doctor=legacy.find(question=>question.id==='G002-Q3')!;
  expect(english.englishPracticePrompts[hash(doctor.prompt)]).toBe('Someone thinks you are a doctor. Choose the correction that means “No, I’m not a doctor.”');
  for(const [index,original] of course.objectives.entries()){
   for(const [number,question] of original.questions.entries())expect(english.englishPracticePrompts[hash(question.prompt)]).toBe(english.objectives[index].questions[number].prompt);
  }
  const n4Inventory=await readInventory('resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx','N4');
  expect(n4.objectives.map(({id,unitId,pattern,strand}:any)=>({id,unitId,pattern,strand})))
   .toEqual(n4Inventory.grammar.map(({id,unitId,pattern,strand}:any)=>({id,unitId,pattern,strand})));
  expect(n4.units.map(({id,objectiveIds}:any)=>({id,objectiveIds})))
   .toEqual(n4Inventory.units.map(({id,objectiveIds}:any)=>({id,objectiveIds})));
  for(const lesson of n4Id.objectives){expect(lesson.questions.length).toBeGreaterThanOrEqual(4);expect(lesson.questions.length).toBeLessThanOrEqual(6);}
  expect(n4Id.objectives.flatMap((lesson:any)=>lesson.questions).length).toBeGreaterThanOrEqual(560);
  expect(n4.objectives.flatMap((lesson:any)=>lesson.questions).length).toBe(n4Id.objectives.flatMap((lesson:any)=>lesson.questions).length);
  const comparison=n4.objectives.find((lesson:any)=>lesson.id==='G035');
  expect(comparison.teaching.comparisonQuantity.scales[comparison.teaching.comparisonQuantity.mainScale].title).toBe('Prices of Two Jackets');
  const condition=n4.objectives.find((lesson:any)=>lesson.id==='G043');
  expect(condition.teaching.clausePairs.meaning.right).toContain('体育館');
  const n4GuideG001Id=n4Id.objectives.find((lesson:any)=>lesson.id==='G001').teaching.guide;
  const n4GuideG022Id=n4Id.objectives.find((lesson:any)=>lesson.id==='G022').teaching.guide;
  const n4GuideG043En=condition.teaching.guide;
  const n4GuideG114Id=n4Id.objectives.find((lesson:any)=>lesson.id==='G114').teaching.guide;
  const n4GuideG140En=n4.objectives.find((lesson:any)=>lesson.id==='G140').teaching.guide;
  expect(n4Id.objectives.filter((lesson:any)=>Boolean(lesson.teaching.guide))).toHaveLength(140);
  expect(n4.objectives.filter((lesson:any)=>Boolean(lesson.teaching.guide))).toHaveLength(140);
  expect(n4GuideG001Id.meaning.beforeAfter.afterJa).toContain('ようになりました');
  expect(n4GuideG022Id.meaning.visual.mode).toBe('perspective');
  expect(n4GuideG022Id.examples.comparison.columns).toHaveLength(3);
  expect(n4GuideG043En.meaning.visual.mode).toBe('clause-bridge');
  expect(n4GuideG043En.examples.comparison.columns).toHaveLength(4);
  expect(n4GuideG043En.writing.starter).toContain('たら');
  expect(n4GuideG114Id.meaning.visual.mode).toBe('perspective');
  expect(n4GuideG140En.meaning.visual.mode).toBe('perspective');
  expect(n4GuideG140En.cheatSheet.reminder.ja).toContain('くださいませんか');
  const vocabulary=n4Lexicon.items.filter(({track})=>track==='vocabulary');
  const kanji=n4Lexicon.items.filter(({track})=>track==='kanji');
  expect(vocabulary.map(({id,unitId,term,reading})=>({id,unitId,term,reading})))
   .toEqual(n4Inventory.vocabulary.map(({id,unitId,term,reading}:any)=>({id,unitId,term,reading})));
  expect(kanji.map(({id,unitId,term})=>({id,unitId,character:term})))
   .toEqual(n4Inventory.kanji.map(({id,unitId,character}:any)=>({id,unitId,character})));
  expect(kanji.filter(({unitId})=>unitId!=='U01').map(({examples})=>examples[0].reading))
   .toEqual(n4Inventory.kanji.filter(({unitId}:any)=>unitId!=='U01').map(({reading}:any)=>reading));
  expect(kanji.filter(({unitId,questions})=>unitId!=='U01'&&questions[1].hideFurigana)).toHaveLength(192);
  for(const resource of [n4LexiconId,n4Lexicon]){
   expect(resource.version).toBe('1.2.0');
   expect(resource.readyUnits).toEqual(n4Inventory.units.map(({id}:any)=>id));
   expect(resource.items.flatMap(({questions})=>questions)).toHaveLength(1800);
   expect(resource.editorial?.contentSha256).toBe(n4.editorial.contentSha256);
  }
  const lexiconStructure=(resource:LexiconResource)=>resource.items.map(({id,examples,questions})=>({
   id,examples:examples.map(({ja,word,reading})=>({ja,word,reading})),
   questions:questions.map(({id,stem,correctOptionId,hideFurigana,options})=>({id,stem,correctOptionId,hideFurigana,optionIds:options.map(option=>option.id)})),
  }));
  expect(lexiconStructure(n4LexiconId)).toEqual(lexiconStructure(n4Lexicon));
  for(const [index,file] of files.entries())expect(await readFile(file)).toEqual(before[index]);
  await expect(readFile('resources/learn/n4.json')).rejects.toMatchObject({code:'ENOENT'});
  const fixtureTranslations=path.join(outputRoot,'content/learn/n5/en');
  await cp('content/learn/n5/en',fixtureTranslations,{recursive:true});
  const grammarFile=path.join(fixtureTranslations,'grammar.json');
  const translations=JSON.parse(await readFile(grammarFile,'utf8'));
  const sourceNote=course.objectives.find((lesson:{id:string})=>lesson.id==='G003').teaching.decisions.borderline.reason;
  const sourceBold=course.objectives.find((lesson:{id:string})=>lesson.id==='G008').teaching.sentencePages.tutor.meaning.explanation;
  const sourceParagraphs=course.objectives.find((lesson:{id:string})=>lesson.id==='G088').teaching.verbPages.tutor.meaning.note.body;
  translations[hash(sourceNote)]+=' &lt;i&gt;';
  translations[hash(sourceBold)]=translations[hash(sourceBold)].replace('**この本[ほん]**','** この本[ほん] **');
  translations[hash(sourceParagraphs)]=translations[hash(sourceParagraphs)].replace('\n\n',' ');
  await writeFile(grammarFile,JSON.stringify(translations));
  const {stdout}=await promisify(execFile)(process.execPath,[path.resolve('scripts/learn-english.mjs'),'build',outputRoot,'--draft'],{cwd:outputRoot});
  expect(stdout).toContain('3 with changed formatting');
  await expect(readFile(path.join(outputRoot,'learn/n5.en.json'))).rejects.toMatchObject({code:'ENOENT'});
 }finally{await rm(outputRoot,{recursive:true,force:true});}
},20_000);
