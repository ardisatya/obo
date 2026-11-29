import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readInventory} from './read-learn-inventory.mjs';
import {buildCumulativeReviews,validateAnnotated,validatePracticeQuestion,validateTeaching,validateUnitReviews} from './learn-content.mjs';
import {compileLexicon} from './lexicon-content.mjs';
import grammar from '../content/learn/n4/grammar.mjs';
import {loadN4Lexicon} from '../content/learn/n4/lexicon.mjs';
import unitReviews from '../content/learn/n4/unit-reviews.mjs';

const sourceFile='resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx';
const version='1.1.0';
const lexiconVersion='1.2.0';
const languages=['id','en'];
const skills=new Set(['form','meaning','application','context','nuance','correction','exam']);
const n5Workbook='resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx';
const unitTitles=[
 ['Perubahan dalam keseharian','Changes in everyday life'],
 ['Rencana dan keputusan','Plans and decisions'],
 ['Kemampuan dan cara melakukan sesuatu','Abilities and methods'],
 ['Saling membantu','Helping each other'],
 ['Aturan dan kewajiban','Rules and obligations'],
 ['Belanja dan perbandingan','Shopping and comparisons'],
 ['Syarat dan pengandaian I','Conditions and hypotheticals I'],
 ['Syarat dan pengandaian II','Conditions and hypotheticals II'],
 ['Waktu dan urutan','Time and sequence'],
 ['Alasan dan tujuan','Reasons and purposes'],
 ['Perasaan dan harapan','Feelings and wishes'],
 ['Dugaan dan kabar','Inference and hearsay'],
 ['Pengalaman dan kenangan','Experiences and memories'],
 ['Perjalanan dan perubahan','Travel and change'],
 ['Persiapan dan hasil','Preparations and results'],
 ['Pendapat dan informasi','Opinions and information'],
 ['Bentuk pasif dan kejadian','Passive forms and events'],
 ['Bentuk kausatif dan instruksi','Causatives and instructions'],
 ['Ragam hormat dan percakapan sopan','Honorifics and polite conversation'],
 ['Pengumuman dan bahasa Jepang praktis','Notices and practical Japanese'],
];
const validText=value=>typeof value==='string'&&value.trim()&&!/TODO|PLACEHOLDER|\uFFFD/u.test(value);
const digest=value=>createHash('sha256').update(value).digest('hex');

function validateTimeAspect(data,id){
 if(!data||!validText(data.heading)||data.phases.length<2||!data.phases[data.focus]||data.comparison.length!==2||!data.comparison[data.comparisonFocus])throw Error('N4 time and aspect guide incomplete: '+id);
 for(const phase of [...data.phases,...(data.change?.usage??[])]){
  if(![phase.label,phase.note].every(validText))throw Error('N4 time and aspect phase incomplete: '+id);
  validateAnnotated(phase.ja,id+' timeline');
 }
 for(const side of data.comparison)if(!validText(side.label)||(side.context!==undefined&&!validText(side.context)))throw Error('N4 time and aspect comparison incomplete: '+id);
 if(data.change){
  validateAnnotated(data.change.worked,id+' worked form');
  if(![data.change.meaningNote,data.change.usageNote].every(validText)||!data.change.forms.length||!data.change.usage.length)throw Error('N4 change guide incomplete: '+id);
  for(const form of data.change.forms){
   if(![form.label,form.form,form.note].every(validText))throw Error('N4 change form incomplete: '+id);
   validateAnnotated(form.base,id+' base form');
   validateAnnotated(form.formed,id+' result form');
  }
 }
}

function validateAbilityPlans(teaching,id){
 const data=teaching.abilityPlans;
 if(!data||data.path.length<2||!data.cases.length||data.formation.labels.length!==teaching.formation.rows.length||data.comparison.labels.length!==2)throw Error('N4 decision map incomplete: '+id);
 const text=[data.meaningHeading,data.meaningNote,data.formation.lead,data.formation.question,data.formation.note,...data.formation.labels,
  data.usageClue,data.comparison.heading,data.comparison.lead,...data.comparison.labels,data.summaryHeading,data.writingHeading,data.summaryCheck];
 if(!text.every(validText)||data.path.some(({label,text})=>![label,text].every(validText)))throw Error('N4 decision map text incomplete: '+id);
 for(const {ja,label,translation} of data.cases){
  if(![label,translation].every(validText))throw Error('N4 decision map case incomplete: '+id);
  validateAnnotated(ja,id+' decision map case');
 }
}

function validateComparisonQuantity(lesson){
 const data=lesson.teaching.comparisonQuantity;
 const id=lesson.id;
 if(!data||!Object.hasOwn(data.scales,data.mainScale)||data.formationRows.length<2||!data.uses.length)throw Error('N4 parallel scales incomplete: '+id);
 for(const scale of Object.values(data.scales)){
  if(![scale.title,scale.unit].every(validText)||!Number.isFinite(scale.max)||scale.max<=0||scale.rows.length<2||scale.rows.some(row=>!validText(row.label)||!Number.isFinite(row.value)||row.value<0||row.value>scale.max))throw Error('N4 parallel scale invalid: '+id);
 }
 for(const row of data.formationRows){
  if(![row.context,row.translation].every(validText))throw Error('N4 comparison formation row incomplete: '+id);
  for(const form of [row.reference,row.subject,row.predicate])validateAnnotated(form,id+' comparison formation');
 }
 for(const use of data.uses){
  if(!Object.hasOwn(data.scales,use.scale)||![use.heading,use.translation].every(validText))throw Error('N4 comparison usage incomplete: '+id);
  validateAnnotated(use.ja,id+' comparison usage');
 }
 for(const [question,scale] of Object.entries(data.practiceScales))if(!Object.hasOwn(data.scales,scale)||!lesson.questions.some(q=>q.id===question))throw Error('N4 comparison practice scale invalid: '+id);
}

function validateClausePairs(data,id){
 const headings=['meaning','formation','examples','usage','practice','summary'];
 const validRoles=roles=>[roles?.left,roles?.right].every(validText);
 if(!data||!validRoles(data.roles)||!headings.every(key=>validText(data.headings[key]))||![data.examplesNote,data.writingHeading].every(validText)||data.forms.length<2||data.examples.length!==3||!data.uses.length||data.comparison.length!==2)throw Error('N4 clause pairs incomplete: '+id);
 for(const pair of [data.meaning,...data.examples,...data.uses,...data.comparison]){
  if(!validText(pair.translation)||(pair!==data.meaning&&!validText(pair.label))||(pair.roles&&!validRoles(pair.roles)))throw Error('N4 clause pair text incomplete: '+id);
  for(const clause of [pair.left,pair.right])validateAnnotated(clause,id+' clause');
 }
 for(const {label,base,past,result} of data.forms){
  if(!validText(label))throw Error('N4 clause formation label incomplete: '+id);
  for(const form of [base,past,result])validateAnnotated(form,id+' clause formation');
 }
}

function validateWordChange(data,id){
 const headings=['meaning','formation','examples','usage','practice','summary'];
 if(!data||!headings.every(key=>validText(data.headings[key]))||!validText(data.contextNote)||!data.forms[0]||!data.forms[data.summaryForm]||!data.checklist.length)throw Error('N4 word change guide incomplete: '+id);
 const phrases=[...data.highlights.context,...data.highlights.focus];
 for(const text of phrases)validateAnnotated(text,id+' highlighted phrase');
 if(new Set(phrases).size!==phrases.length||!['context','focus'].every(role=>data.highlights[role].some(phrase=>data.meaning.ja.includes(phrase))))throw Error('N4 word change highlights invalid: '+id);
 for(const quote of [data.meaning,data.withObject,data.withoutObject]){
  validateAnnotated(quote.ja,id+' word change quotation');
  if(!validText(quote.translation))throw Error('N4 word change translation incomplete: '+id);
 }
 for(const {label,gloss,base,stem,plain,polite} of data.forms){
  if(![label,gloss].every(validText)||!base.startsWith(stem)||base===stem)throw Error('N4 word change form invalid: '+id);
  for(const text of [base,stem,plain,polite])validateAnnotated(text,id+' word change form');
 }
 if(data.checklist.some(({label,note})=>![label,note].every(validText)))throw Error('N4 word change checklist invalid: '+id);
}

function resolvedQuestionText(question){
 const kind=question.kind??'mcq';
 if(kind==='mcq')return question.options.find(option=>option.id===question.correctOptionId)?.text??'';
 if(kind==='star-order'&&question.starOrder&&Array.isArray(question.correctOrder)){
  const byId=new Map(question.options.map(option=>[option.id,option.text]));
  return (question.starOrder.before??'')+question.correctOrder.map(oid=>byId.get(oid)??'').join('')+(question.starOrder.after??'');
 }
 if(kind==='production')return question.productionKey?.sample??question.production?.sample??'';
 return '';
}

function validateSourceTrace({id,teaching,questions}){
 const data=teaching.sourceTrace;
 const headings=['meaning','formation','examples','usage','practice','summary'];
 if(!data||!headings.every(key=>validText(data.headings[key]))||!data.uses.length||data.formLabels.length!==teaching.formation.rows.length||!data.formLabels.every(validText)||teaching.formation.steps.length!==2)throw Error('N4 source trace guide incomplete: '+id);
 validateAnnotated(data.marker,id+' source trace marker');
 const ending=data.marker+'。';
 if(teaching.formation.rows.some(({base,formed})=>formed!==base+ending))throw Error('N4 source trace form invalid: '+id);
 for(const {label,translation,source,lead,clause} of data.uses){
  if(![label,translation].every(validText))throw Error('N4 source trace usage incomplete: '+id);
  for(const part of [source,lead,clause])validateAnnotated(part,id+' source trace usage');
 }
 const sources=Object.entries(data.practiceSources);
 if(sources.length!==questions.length)throw Error('N4 source trace practice sources incomplete: '+id);
 for(const [questionId,source] of sources){
  const question=questions.find(q=>q.id===questionId);
  if(!question||!resolvedQuestionText(question).endsWith(ending))throw Error('N4 source trace practice source invalid: '+questionId);
  validateAnnotated(source,questionId+' source');
 }
}

function validatePoliteness({id,teaching,questions}){
 const data=teaching.politeness;
 const headings=['meaning','formation','examples','usage','practice','summary'];
 const tones=['neutral','sky','mint'];
 if(!data||!headings.every(key=>validText(data.headings[key]))||data.tones.length!==tones.length||data.examples.length!==3||teaching.formation.steps.length!==2)throw Error('N4 politeness guide incomplete: '+id);
 for(const [index,tone] of data.tones.entries()){
  if(tone.tone!==tones[index]||!validText(tone.note))throw Error('N4 politeness tone invalid: '+id);
  validateAnnotated(tone.pattern,id+' politeness pattern');
 }
 for(const {label,context,ja,translation} of [...data.tones,...data.examples]){
  if(![label,context,translation].every(validText))throw Error('N4 politeness example incomplete: '+id);
  validateAnnotated(ja,id+' politeness example');
 }
 const cases=Object.keys(data.practiceCases);
 if(cases.length!==questions.length||questions.some(({id})=>{
  const context=data.practiceCases[id];
  return ![context?.relationship,context?.goal].every(validText);
 }))throw Error('N4 politeness practice context incomplete: '+id);
}

function validatePassiveVoice({id,teaching,questions}){
 const data=teaching.passiveVoice;
 const headings=['meaning','formation','examples','usage','practice','summary'];
 if(!data||!headings.every(key=>validText(data.headings[key]))||data.forms.length<2||data.uses.length!==2||!data.forms.some(({base})=>base===data.summaryForm))throw Error('N4 passive voice guide incomplete: '+id);
 const forms=new Set();
 for(const {base,plain,polite,past,group,meaning} of data.forms){
  if(![group,meaning].every(validText)||forms.has(base))throw Error('N4 passive voice form invalid: '+id);
  for(const text of [base,plain,polite,past])validateAnnotated(text,id+' passive form');
  const stem=plain.slice(0,-1);
  if(!plain.endsWith('れる')||polite!==stem+'ます'||past!==stem+'ました')throw Error('N4 passive voice tense mismatch: '+id);
  forms.add(base);
 }
 for(const {ja,label,context,translation} of data.uses){
  if(![label,context,translation].every(validText))throw Error('N4 passive voice use incomplete: '+id);
  validateAnnotated(ja,id+' passive example');
 }
 for(const question of questions){
  const answer=resolvedQuestionText(question);
  if(!data.forms.some(({polite,past})=>answer.endsWith(polite+'。')||answer.endsWith(past+'。')))throw Error('N4 passive voice answer has no worked form: '+question.id);
 }
}

function compileGrammar(inventory,entries){
 const byId=new Map(entries.map(entry=>[entry.id,entry]));
 const expected=new Set(inventory.grammar.map(entry=>entry.id));
 const missing=[...expected].filter(id=>!byId.has(id));
 const extra=[...byId.keys()].filter(id=>!expected.has(id));
 if(missing.length||extra.length||byId.size!==entries.length)throw Error('N4 grammar coverage mismatch. Missing: '+missing.join(', ')+'. Unexpected: '+extra.join(', '));
 return inventory.grammar.map(source=>{
  const lesson=byId.get(source.id);
  if(['unitId','pattern','objectiveEn','strand'].some(key=>lesson[key]!==source[key]))throw Error('N4 grammar identity mismatch: '+source.id);
  if(![lesson.title,lesson.explanation,...lesson.pitfalls].every(validText)||lesson.examples.length!==3||lesson.questions.length<4||lesson.questions.length>6)throw Error('N4 grammar lesson incomplete: '+source.id);
  validateAnnotated(lesson.formation,source.id+' formation');
  validateTeaching(lesson.teaching,source.id);
  if(source.strand==='Time, Aspect & Change')validateTimeAspect(lesson.teaching.timeAspect,source.id);
  if(source.strand==='Ability, Plans & Intentions')validateAbilityPlans(lesson.teaching,source.id);
  if(source.strand==='Comparison & Quantity')validateComparisonQuantity(lesson);
  if(source.strand==='Conditions, Reasons & Purpose')validateClausePairs(lesson.teaching.clausePairs,source.id);
  if(source.strand==='Feelings & Perception')validateWordChange(lesson.teaching.wordChange,source.id);
  if(lesson.teaching.sourceTrace||source.id==='G079')validateSourceTrace(lesson);
  if(lesson.teaching.politeness||source.id==='G139')validatePoliteness(lesson);
  if(lesson.teaching.passiveVoice||source.id==='G114')validatePassiveVoice(lesson);
  for(const example of lesson.examples){
   validateAnnotated(example.ja,source.id+' example');
   if(!validText(example.translation))throw Error('N4 example translation missing: '+source.id);
  }
  for(const [index,question] of lesson.questions.entries()){
   if(question.id!==source.id+'-Q'+(index+1))throw Error('N4 question identity mismatch: '+question.id);
   if(typeof question.stem!=='string'||!skills.has(question.skill))throw Error('N4 question has invalid practice metadata: '+question.id);
   validatePracticeQuestion(question,question.id);
  }
  const comparison=lesson.teaching.comparisonQuantity;
  const questions=lesson.questions.map(question=>{
   const scale=comparison?.scales[comparison.practiceScales[question.id]];
   return scale?{...question,contextScale:scale}:question;
  });
  return {...lesson,...source,questions};
 });
}

function verifyQuestionParity(left,right){
 const identities=items=>items.flatMap(item=>item.questions.map(question=>[question.id,question.kind??'mcq',question.correctOptionId,question.correctOrder??null,question.options.map(option=>option.id).join(''),question.productionKey?.template.length??null]));
 if(JSON.stringify(identities(left))!==JSON.stringify(identities(right)))throw Error('N4 question identities differ across languages.');
}

function verifyReviewParity(left,right){
 const shape=items=>items.map(({id,unitIds,questionIds})=>({id,unitIds,questionIds}));
 if(JSON.stringify(shape(left))!==JSON.stringify(shape(right)))throw Error('N4 cumulative reviews differ across languages.');
}

export async function buildN4(outputRoot,{draft=false}={}){
 const [inventory,n5]=await Promise.all([readInventory(sourceFile,'N4'),readInventory(n5Workbook)]);
 const lexicon=await loadN4Lexicon(inventory);
 const previouslyStudied=new Set(n5.kanji.map(item=>item.character));
 const outputs=languages.map((language,languageIndex)=>{
  const localizedUnits=inventory.units.map(unit=>({...unit,title:unitTitles[Number(unit.id.slice(1))-1][languageIndex]}));
  const compiledObjectives=compileGrammar(inventory,grammar[language]);
  const reviews=buildCumulativeReviews(localizedUnits,compiledObjectives,{reviewQuestionCount:25,titleFor:(index,count)=>`Review ${index+1} · Unit 01–${String(count).padStart(2,'0')}`});
  const compiledUnitReviews=validateUnitReviews(localizedUnits,compiledObjectives,unitReviews[language]);
  const course={courseId:inventory.courseId,version,source:inventory.source,units:localizedUnits,objectives:compiledObjectives,vocabulary:inventory.vocabulary,kanji:inventory.kanji,reviews,...(compiledUnitReviews.length?{unitReviews:compiledUnitReviews}:{})};
  const items={...compileLexicon(inventory,lexicon[language]),version:lexiconVersion};
  for(const item of items.items){
   const japanese=[...item.examples.map(example=>example.ja),...item.questions.flatMap(question=>[question.stem,...question.options.map(option=>option.text)])];
   for(const text of japanese){
    const plain=text.replace(/[\p{Script=Han}々]+\[[^\]]+\]/gu,'');
    if([...plain.matchAll(/[\p{Script=Han}々]/gu)].some(([character])=>!previouslyStudied.has(character)))throw Error('N4 furigana missing in '+item.id+': '+text);
   }
  }
  return {course,items};
 });
 verifyQuestionParity(outputs[0].course.objectives,outputs[1].course.objectives);
 verifyReviewParity(outputs[0].course.reviews,outputs[1].course.reviews);
 if(outputs[0].course.unitReviews?.length||outputs[1].course.unitReviews?.length)verifyQuestionParity(outputs[0].course.unitReviews??[],outputs[1].course.unitReviews??[]);
 verifyQuestionParity(outputs[0].items.items,outputs[1].items.items);
 const contentSha256=digest(JSON.stringify(outputs));
 let report;
 if(!draft){
  const approval=JSON.parse(await readFile('content/learn/n4/editorial-review.json','utf8').catch(error=>{
   if(error.code==='ENOENT')throw Error('Independent editorial review is required for bilingual N4 U01–U20.');
   throw error;
  }));
  report=await readFile('content/learn/n4/review-u01-u20.md','utf8');
  if(approval.status!=='approved'||!['independent-agent','independent-human','project-owner'].includes(approval.reviewerType)||approval.contentSha256!==contentSha256||approval.sourceSha256!==inventory.source.sha256||approval.reportSha256!==digest(report)||!report.includes(contentSha256)||!approval.reviewedAt)throw Error('N4 editorial approval must match the exact workbook and bilingual output.');
  report=approval;
 }
 const directory=path.join(outputRoot,'learn');
 await mkdir(directory,{recursive:true});
 for(const [index,{course,items}] of outputs.entries()){
  const status=draft?'draft':'approved',suffix=index===0?'':'.en';
  const editorial={status,contentSha256,...(report?{reviewedAt:report.reviewedAt}:{})};
  const method=draft?'Local editorial preview':report.reviewerType==='project-owner'?'Project-owner editorial approval':'Independent editorial review';
  await writeFile(path.join(directory,`n4${suffix}.json`),JSON.stringify({...course,editorial:{...editorial,method,nativeHumanReviewed:false}}));
  await writeFile(path.join(directory,`n4-lexicon${suffix}.json`),JSON.stringify({...items,editorial}));
 }
 console.log(`N4 ${inventory.units.length} units: ${inventory.grammar.length} grammar, ${outputs[0].items.items.length} authored vocabulary/kanji (id/en, ${draft?'draft':'reviewed'}, ${contentSha256}).`);
 return contentSha256;
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const draft=process.argv.includes('--draft');
 await buildN4(draft?'.obo-preview':'resources',{draft});
}
