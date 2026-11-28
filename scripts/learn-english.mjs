import {createHash} from 'node:crypto';
import {mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadAuthoredLessons} from './learn-sources.mjs';

const groups=['grammar','vocabulary','kanji','legacy-prompts'];
const sourceDirectory='content/learn/n5/en';
const digest=value=>createHash('sha256').update(value).digest('hex');
const fixed=new Set(['id','ids','unitId','objectiveId','contextId','courseId','version','source','editorial','titleJa','scenarioEn','objectiveEn','sourceMeaningEn','meaningEn','term','word','reading','on','kun','ja','otherKanji','layout','kind','skill','strand','track','textbook','workbook','prerequisite','readingPolicy','reference','correctOptionId','correctOrder','starSlot','blank','mode','accepted','patterns','sample','speaker','before','after','targetText','readyUnits','objectiveIds','vocabularyIds','kanjiIds','questionIds','unitIds']);
const japanese=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[ぁ-ゖァ-ヺー・\s]+\])?/gu;
const latin=/[a-z]{2}/i;
const formattingTokens=/\*\*|&(?:amp;)*(?:[a-z][a-z0-9]+|#\d+|#x[\da-f]+);|<\/?[a-z][^<>]*>/giu;
const strayCharacters=/[\u25aa\u25ef\u2581\u0561-\u058f]/gu;
// Reject broken machine-translation placeholders and mismatched brackets.
const brokenTranslation=/\uFFFD|PLACEHOLDER|TODO|\[\s*#?\d+[\s,\d]*[\])]|[(]\s*\d+\s*\]|\[\d+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])|\{[^}]*\]|\[[^\]]*\}|(?<![A-Z])&[a-z]{2,}\]/iu;
// Match the inline bold delimiters understood by LessonText.
const inlineBold=/(?<!\*)\*\*(?![\s*])(?:[^*]|\*(?!\*))+?(?<!\s)\*\*(?!\*)/gu;
const formatting=text=>JSON.stringify([
 text.match(formattingTokens),
 text.match(strayCharacters),
 text.match(inlineBold)?.filter(pair=>!/[\r\n]/u.test(pair)).length??0,
 text.replace(/\r\n?/gu,'\n').match(/\n+/gu),
]);

function mapText(value,translate,key){
 // Lexicon readings are fixed text. Grammar short readings contain translatable fields.
 if(fixed.has(key)&&(key!=='reading'||typeof value==='string'))return value;
 if(typeof value==='string'){
  const prose=value.replace(japanese,'');
  return latin.test(prose)?translate(value):value;
 }
 if(Array.isArray(value))return value.map(item=>mapText(item,translate,key));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([name,item])=>[name,mapText(item,translate,name)]));
 return value;
}

function localize(course,lexicon,translate){
 const grammar=value=>translate(value,'grammar');
 return [
  {...course,units:mapText(course.units,grammar),objectives:mapText(course.objectives,grammar),reviews:mapText(course.reviews,grammar),...(course.unitReviews?{unitReviews:mapText(course.unitReviews,grammar)}:{})},
  {...lexicon,items:lexicon.items.map(item=>mapText(item,value=>translate(value,item.track)))},
 ];
}

async function readCoursePair(directory){
 return Promise.all(['n5','n5-lexicon'].map(name=>readFile(path.join(directory,'learn',name+'.json'),'utf8').then(JSON.parse)));
}

async function legacyPracticePrompts(){
 return new Set((await loadAuthoredLessons()).flatMap(lesson=>lesson.questions.map(question=>question.prompt)));
}

export async function exportEnglishWork(directory,workDirectory){
 const [course,lexicon]=await readCoursePair(directory);
 const tasks=Object.fromEntries(groups.map(group=>[group,new Map()]));
 localize(course,lexicon,(text,group)=>{tasks[group].set(digest(text),text);return text;});
 for(const prompt of await legacyPracticePrompts())tasks['legacy-prompts'].set(digest(prompt),prompt);
 await mkdir(workDirectory,{recursive:true});
 for(const group of groups){
  await writeFile(path.join(workDirectory,group+'.source.json'),JSON.stringify(Object.fromEntries(tasks[group]),null,2)+'\n');
  console.log(`N5 English ${group}: ${tasks[group].size} distinct source strings`);
 }
}

export async function buildEnglishN5(directory,{draft=false}={}){
 const [course,lexicon]=await readCoursePair(directory);
 const courseFile=path.join(directory,'learn/n5.en.json'),lexiconFile=path.join(directory,'learn/n5-lexicon.en.json');
 const skipDraft=async()=>{
  await Promise.all([courseFile,lexiconFile].map(filename=>rm(filename,{force:true})));
  return false;
 };
 const translations={};
 for(const group of groups){
  try{translations[group]=JSON.parse(await readFile(path.join(sourceDirectory,group+'.json'),'utf8'));}
  catch(error){
   if(error.code==='ENOENT'&&draft)return skipDraft();
   if(error.code==='ENOENT')throw Error('N5 English translation is missing: '+group);
   throw error;
  }
 }
 const missing=new Set(),badJapanese=new Set(),badFormatting=new Set();
 const translate=(source,group)=>{
  const key=digest(source),english=translations[group][key];
  if(typeof english!=='string'||!english.trim()||brokenTranslation.test(english)){
   missing.add(group+':'+key);return source;
  }
  if(JSON.stringify(source.match(japanese))!==JSON.stringify(english.match(japanese))){
   badJapanese.add(group+':'+key);return source;
  }
  if(formatting(source)!==formatting(english)){
   badFormatting.add(group+':'+key);return source;
  }
  return english;
 };
 const [englishCourse,englishLexicon]=localize(course,lexicon,translate);
 // Exact source text lets a saved question keep its identity, options and grading.
 const practicePrompts=new Map();
 for(const prompt of await legacyPracticePrompts())practicePrompts.set(digest(prompt),translate(prompt,'legacy-prompts'));
 for(const [index,objective] of course.objectives.entries()){
  for(const [number,question] of objective.questions.entries()){
   practicePrompts.set(digest(question.prompt),englishCourse.objectives[index].questions[number].prompt);
  }
 }
 englishCourse.englishPracticePrompts=Object.fromEntries(practicePrompts);
 if(missing.size||badJapanese.size||badFormatting.size){
  const details=`${missing.size} missing, ${badJapanese.size} changed Japanese, and ${badFormatting.size} with changed formatting. First: ${[...missing,...badJapanese,...badFormatting][0]}`;
  if(draft){console.log(`N5 English draft skipped: ${details}`);return skipDraft();}
  throw Error(`N5 English coverage failed: ${details}`);
 }
 for(const item of [...englishCourse.objectives,...(englishCourse.unitReviews??[]),...englishLexicon.items]){
  for(const question of item.questions){
   if((question.kind??'mcq')!=='production'&&new Set(question.options.map(option=>option.text.trim())).size!==4)throw Error('N5 English question has duplicate choices: '+question.id);
  }
 }
 const reviewedBytes=[course,lexicon,englishCourse,englishLexicon].map(({editorial,...resource})=>resource);
 const contentSha256=digest(JSON.stringify(reviewedBytes));
 let approval;
 if(!draft){
  const review=JSON.parse(await readFile(path.join(sourceDirectory,'editorial-review.json'),'utf8').catch(error=>{
   if(error.code==='ENOENT')throw Error('Documented editorial approval is required for all English N5 materials.');
   throw error;
  }));
  const report=await readFile(path.join(sourceDirectory,'review.md'),'utf8');
  if(review.status!=='approved'||!['independent-agent','independent-human','project-owner'].includes(review.reviewerType)||review.contentSha256!==contentSha256||review.sourceSha256!==course.source.sha256||review.reportSha256!==digest(report)||!report.includes(contentSha256)||!review.reviewedAt)throw Error('English approval must match the exact bilingual N5 release.');
  approval=review;
 }
 const status=draft?'draft':'approved';
 const method=draft?'Local translation draft':approval.reviewerType==='project-owner'?'Project-owner release authorization with translation QA':'Independent editorial review';
 const editorial={status,contentSha256,method,...(approval?{reviewedAt:approval.reviewedAt}:{})};
 englishCourse.editorial={...englishCourse.editorial,...editorial};
 englishLexicon.editorial=editorial;
 await Promise.all([
  writeFile(courseFile,JSON.stringify(englishCourse)),
  writeFile(lexiconFile,JSON.stringify(englishLexicon)),
 ]);
 console.log(`N5 English: ${status} ${contentSha256}`);
 return true;
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const [, ,command,directory='resources',workDirectory='.obo-preview/translations']=process.argv;
 if(command==='export')await exportEnglishWork(directory,workDirectory);
 else if(command==='build')await buildEnglishN5(directory,{draft:process.argv.includes('--draft')});
 else throw Error('Expected export or build.');
}
