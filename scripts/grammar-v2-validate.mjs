export const visualKinds=['position','focus','anatomy','formation','frame','timeline'];
const skills=['context','nuance','correction','exam'];
const validSkills=new Set(['form','meaning','application','context','nuance','correction','exam']);
const requireText=(value,label)=>{if(typeof value!=='string'||!value.trim()||/TODO|PLACEHOLDER|lorem ipsum|\uFFFD|\?{2,}|<[^>]+>/iu.test(value))throw Error(label+' tidak lengkap.');};
const texts=(object,keys,label)=>{for(const key of keys)requireText(object?.[key],label+' '+key);};
const list=(value,min,max,label)=>{if(!Array.isArray(value)||value.length<min||value.length>max)throw Error(label+' jumlah tidak valid.');return value;};
// Presentation lists follow the authored explanation, rather than a mockup quota.
const items=(value,label,min=1)=>list(value,min,Infinity,label);
const textItems=(value,label,min=1)=>{const result=items(value,label,min);for(const text of result)requireText(text,label);return result;};

export function validateLessonV2Shape(lesson,validateAnnotated){
 const id=lesson.id,teaching=lesson.teaching;
 if(teaching?.version!==2)throw Error(id+' teaching version tidak valid.');
 texts(teaching.concept,['heading','definition','indonesianContrast'],id+' concept');
 if(Object.hasOwn(teaching,'meaningPage')){
  const page=teaching.meaningPage;
  if(page?.layout==='demonstratives'&&teaching.concept.visual?.kind==='position'){
   validateAnnotated(page.example?.ja,id+' meaning page example');requireText(page.example?.translation,id+' meaning page translation');
  }else if(page?.layout==='sentence-patterns'&&teaching.concept.visual?.kind==='frame'){
   texts(page.example,['ja','translation'],id+' sentence meaning example');validateReferenceText(page,id,validateAnnotated);
  }else if(page?.layout==='adjectives'&&teaching.concept.visual?.kind==='anatomy'){
   texts(page.example,['ja','translation'],id+' adjective meaning example');validateReferenceText(page,id,validateAnnotated);
  }else if(page?.layout==='time-counters'&&teaching.concept.visual?.kind==='timeline'){
   texts(page.example,['ja','translation'],id+' time-counter meaning example');validateReferenceText(page,id,validateAnnotated);
  }else if(page?.layout==='particles'&&teaching.concept.visual?.kind==='focus'){
   for(const example of items(page.examples,id+' particle meaning examples'))texts(example,['label','description','ja','translation'],id+' particle meaning example');
   requireText(page.note,id+' particle meaning note');validateReferenceText(page,id,validateAnnotated);
  }else if(page?.layout==='verb-forms'&&teaching.concept.visual?.kind==='formation'){
   for(const part of items(page.parts,id+' verb meaning parts')){texts(part,['form','label'],id+' verb meaning part');if(Object.hasOwn(part,'note'))requireText(part.note,id+' verb meaning part note');}
   requireText(page.caption,id+' verb meaning caption');texts(page.example,['ja','translation'],id+' verb meaning example');validateReferenceText(page,id,validateAnnotated);
  }else throw Error(id+' meaning page layout tidak valid.');
 }
 if(Object.hasOwn(teaching,'demonstrativePages')){
  if(teaching.meaningPage?.layout!=='demonstratives')throw Error(id+' demonstrative pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.demonstrativePages,id,validateAnnotated);
  if(teaching.demonstrativePages.tutor)validateTutorQuestionIds(teaching.demonstrativePages.tutor,lesson);
 }
 if(Object.hasOwn(teaching,'particlePages')){
  if(teaching.meaningPage?.layout!=='particles')throw Error(id+' particle pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.particlePages,id,validateAnnotated,'particles');
  if(teaching.particlePages.tutor)validateTutorQuestionIds(teaching.particlePages.tutor,lesson);
 }
 if(Object.hasOwn(teaching,'verbPages')){
  if(teaching.meaningPage?.layout!=='verb-forms')throw Error(id+' verb pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.verbPages,id,validateAnnotated,'verb-forms');
  if(teaching.verbPages.tutor){
   validateTutorQuestionIds(teaching.verbPages.tutor,lesson);
  }
 }
 if(Object.hasOwn(teaching,'sentencePages')){
  if(teaching.meaningPage?.layout!=='sentence-patterns')throw Error(id+' sentence pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.sentencePages,id,validateAnnotated,'sentence-patterns');
  if(teaching.sentencePages.tutor)validateTutorQuestionIds(teaching.sentencePages.tutor,lesson);
 }
 if(Object.hasOwn(teaching,'adjectivePages')){
  if(teaching.meaningPage?.layout!=='adjectives')throw Error(id+' adjective pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.adjectivePages,id,validateAnnotated,'adjectives');
  validateTutorQuestionIds(teaching.adjectivePages.tutor,lesson);
 }
 if(Object.hasOwn(teaching,'timeCounterPages')){
  if(teaching.meaningPage?.layout!=='time-counters')throw Error(id+' time-counter pages require their explicit meaning layout.');
  const pages=teaching.timeCounterPages,label=id+' time-counter reference pages';
  validateDemonstrativePages(pages,id,validateAnnotated,'time-counters');
  validateCommonTutor(pages.tutor,label);validateFrameMeaning(pages.tutor.meaning,label);
  for(const role of ['start','duration','end'])texts(pages.tutor.meaning.timeline?.[role],['ja','translation'],label+' timeline '+role);
  const form=pages.tutor.formation;
  texts(form,['intro','rowsHeading','noteHeading','closing'],label+' tutor formation');
  texts(form?.headers,['type','example','translation'],label+' tutor formation headers');
  for(const frame of items(form.frames,label+' tutor formula groups')){
   texts(frame,['heading','base','marker','translation'],label+' tutor formula group');
   texts(frame.example,['base','marker'],label+' tutor worked example');
  }
  if(pages.usage.steps.length!==pages.tutor.usage.titles.length)throw Error(label+' usage titles must match the number of steps.');
  texts(pages.tutor.summary.reminder,['ja','translation'],label+' tutor summary reminder');
  validateTutorQuestionIds(pages.tutor,lesson);
 }
 const visual=teaching.concept.visual;
 if(!visualKinds.includes(visual?.kind))throw Error(id+' visual kind tidak valid.');
 requireText(visual.caption,id+' visual caption');
 for(const item of items(visual.items,id+' visual items')){texts(item,['label','description'],id+' visual item');validateAnnotated(item.form,id+' visual form');}
 const decisions=teaching.decisions;
 textItems(decisions?.steps,id+' decisions');
 texts(decisions.borderline,['situation','choice','reason'],id+' borderline');
 const comparison=teaching.comparison;
 texts(comparison,['title','leftLabel','rightLabel'],id+' comparison');
 for(const row of items(comparison.rows,id+' comparison rows'))texts(row,['aspect','left','right'],id+' comparison row');
 const dialogue=teaching.examples[1],reading=teaching.examples[2];
 const turns=dialogue.ja.match(/(?:^|\n)\s*[A-ZＡ-Ｚ]\s*[:：]/gu)??[];
 if(turns.length<2)throw Error(id+' dialogue needs at least 2 turns.');
 const sentences=reading.ja.split(/[。！？]/u).filter(text=>text.trim());
 if(sentences.length<2)throw Error(id+' reading needs at least 2 sentences.');
 for(const key of ['given','rubric'])textItems(teaching.production[key],id+' production '+key,key==='given'?0:1);
 list(lesson.questions,4,6,id+' questions').forEach((question,index)=>{
  const validSkill=lesson.questions.length===4?question.skill===skills[index]:validSkills.has(question.skill);
  if(question.id!==`${id}-Q${index+4}`||!validSkill)throw Error(id+' question identity/skill tidak valid.');
  const kind=question.kind??'mcq';
  requireText(question.prompt,question.id+' prompt');if(typeof question.stem!=='string')throw Error(question.id+' missing stem');
  if(question.stem)validateAnnotated(question.stem,question.id+' stem');
  if(kind==='production'){
   const prod=question.productionKey;
   if(!prod||question.options.length!==0||question.correctOptionId!==''||!prod.template?.length||!prod.accepted?.length)throw Error(question.id+' production tidak valid.');
   requireText(question.explanation,question.id+' explanation');
   validateAnnotated(prod.sample,question.id+' sample');
   for(const part of prod.template){if(part.before)validateAnnotated(part.before,question.id+' before');if(part.after)validateAnnotated(part.after,question.id+' after');}
   for(const turn of prod.dialogue??[])validateAnnotated(turn.text,question.id+' dialogue');
   for(const cue of prod.cues)validateAnnotated(cue,question.id+' cue');
   for(const tuple of prod.accepted)for(const item of tuple)validateAnnotated(item,question.id+' accepted');
   for(const trap of prod.traps??[]){for(const pattern of trap.patterns)validateAnnotated(pattern,question.id+' trap');requireText(trap.feedback,question.id+' trap feedback');}
   return;
  }
  const options=list(question.options,4,4,question.id+' options');
  if(options.map(option=>option.id).join(',')!=='a,b,c,d'||new Set(options.map(option=>option.text)).size!==4||!options.some(option=>option.id===question.correctOptionId))throw Error(question.id+' options/key tidak valid.');
  if(Object.keys(question.optionFeedback??{}).sort().join(',')!=='a,b,c,d'||new Set(Object.values(question.optionFeedback)).size!==4)throw Error(question.id+' actual feedback tidak lengkap.');
  for(const option of options){validateAnnotated(option.text,question.id+' option');requireText(question.optionFeedback[option.id],question.id+' feedback');
   if(option.id!==question.correctOptionId&&/^(Tepat|Benar)[.!]/u.test(question.optionFeedback[option.id]))throw Error(question.id+' incorrect option praised.');}
  if(kind==='star-order'){
   if(!question.starOrder||!question.correctOrder||question.correctOrder.length!==4||question.correctOrder[question.starOrder.starSlot]!==question.correctOptionId)throw Error(question.id+' star-order tidak valid.');
   if(question.starOrder.before)validateAnnotated(question.starOrder.before,question.id+' star before');
   if(question.starOrder.after)validateAnnotated(question.starOrder.after,question.id+' star after');
  }
 });
}

function validateDemonstrativePages(pages,id,validateAnnotated,variant='demonstratives'){
 const label=id+' '+variant+' reference pages';
 texts(pages?.formation,['heading','pattern','note'],label+' formation');
 if(Object.hasOwn(pages.formation,'explanation'))requireText(pages.formation.explanation,label+' formation explanation');
 if(variant==='verb-forms'){
  for(const row of items(pages.formation.groups,label+' formation groups',0))texts(row,['group','verb','stem','result'],label+' formation group');
  for(const row of items(pages.formation.variants,label+' formation variants',0))texts(row,['use','ja','translation'],label+' formation variant');
  if(Object.hasOwn(pages.formation,'headers'))texts(pages.formation.headers,['verb','stem','result'],label+' formation headers');
  if(Object.hasOwn(pages,'tutor')){
   validateVerbTutor(pages.tutor,label);
   if(pages.usage?.steps?.length!==pages.tutor.usage.titles.length)throw Error(label+' usage titles must match the number of steps.');
  }
 }else {
  for(const row of items(pages.formation.rows,label+' formation rows'))texts(row,['use','ja','translation'],label+' formation row');
  if(variant==='adjectives'||variant==='demonstratives'&&Object.hasOwn(pages,'tutor')){
   validateCommonTutor(pages.tutor,label);
   validateFrameMeaning(pages.tutor.meaning,label);
   validateFrameFormation(pages.tutor.formation,label);
   if(pages.usage?.steps?.length!==pages.tutor.usage.titles.length)throw Error(label+' usage titles must match the number of steps.');
  }
  if(variant==='particles'&&Object.hasOwn(pages,'tutor')){
   validateCommonTutor(pages.tutor,label,false);
   texts(pages.tutor.summary.reminder,['ja','translation'],label+' tutor summary reminder');
   if(pages.usage?.steps?.length!==pages.tutor.usage.titles.length)throw Error(label+' usage titles must match the number of steps.');
   if(Object.hasOwn(pages.tutor,'meaning'))validateFrameMeaning(pages.tutor.meaning,label);
   if(Object.hasOwn(pages.tutor,'formation'))validateFrameFormation(pages.tutor.formation,label);
  }
  if(variant==='sentence-patterns'&&Object.hasOwn(pages,'tutor')){
   validateCommonTutor(pages.tutor,label);
   const form=pages.tutor.formation;
   texts(form,['intro','rowsHeading','typeNote','questionHeading','noteHeading'],label+' tutor formation');
   for(const part of items(form.parts,label+' tutor formula parts'))texts(part,['form','label'],label+' tutor formula part');
   textItems(form.worked?.parts,label+' tutor worked parts');requireText(form.worked?.translation,label+' tutor worked translation');
   for(const turn of items(form.turns,label+' tutor formation turns'))texts(turn,['label','ja','translation'],label+' tutor formation turn');
   if(pages.usage?.steps?.length!==pages.tutor.usage.titles.length)throw Error(label+' usage titles must match the number of steps.');
  }
 }
 texts(pages?.examples,['heading'],label+' examples');
 for(const key of ['sentence','reading'])texts(pages.examples[key],['label','ja','translation'],label+' '+key);
 texts(pages.examples.dialogue,['label','note'],label+' dialogue');
 for(const turn of items(pages.examples.dialogue.turns,label+' dialogue turns',2))texts(turn,['ja','translation'],label+' dialogue turn');
 texts(pages?.usage,['heading','borderlineTitle'],label+' usage');
 if(variant==='particles'){
  for(const entry of items(pages.usage.cases,label+' boundary cases'))texts(entry,['ja','description'],label+' boundary case');
  requireText(pages.usage.note,label+' usage note');
 }else requireText(pages.usage.borderline,label+' borderline');
 textItems(pages.usage.steps,label+' usage steps');
 texts(pages?.comparison,['heading','leftLabel','rightLabel','mistakesHeading'],label+' comparison');
 if(Object.hasOwn(pages.comparison,'note'))requireText(pages.comparison.note,label+' comparison note');
 for(const row of items(pages.comparison.rows,label+' comparison rows'))texts(row,['aspect','left','right'],label+' comparison row');
 for(const row of items(pages.comparison.mistakes,label+' corrections',0)){
  texts(row,['wrong','right','reason'],label+' correction');
  if(Object.hasOwn(row,'label'))requireText(row.label,label+' correction label');
  if(Object.hasOwn(row,'context'))requireText(row.context,label+' correction context');
  if(Object.hasOwn(row,'kind')&&!['form','context','alternative'].includes(row.kind))throw Error(label+' correction kind tidak valid.');
 }
 texts(pages?.practice,['heading','intro'],label+' practice');
 texts(pages?.summary,['heading'],label+' summary');textItems(pages.summary.points,label+' summary points');
 texts(pages.summary.production,['heading','prompt'],label+' production');
 validateReferenceText(pages,label,validateAnnotated);
}

function validateVerbTutor(tutor,label){
 validateCommonTutor(tutor,label);
 texts(tutor?.formation,['intro','translation','rowsHeading','variantsHeading','noteHeading'],label+' tutor formation');
 for(const step of items(tutor.formation.worked,label+' tutor worked steps'))texts(step,['form','label'],label+' tutor worked step');
 for(const row of items(tutor.formation.rows,label+' tutor stem rows'))texts(row,['verb','stem','result'],label+' tutor stem row');
 if(Object.hasOwn(tutor.formation,'headers'))texts(tutor.formation.headers,['verb','stem','result'],label+' tutor formation headers');
}

function validateCommonTutor(tutor,label,meaning=true){
 if(meaning){texts(tutor?.meaning,['explanation','conclusion'],label+' tutor meaning');texts(tutor?.meaning?.note,['heading','body'],label+' tutor meaning note');}
 texts(tutor?.examples,['intro','sentenceNote','readingNote'],label+' tutor examples');
 for(const key of ['sentenceContext','dialogueContext','readingContext'])if(Object.hasOwn(tutor.examples,key))requireText(tutor.examples[key],label+' tutor '+key);
 texts(tutor?.usage,['intro','examplesHeading'],label+' tutor usage');textItems(tutor.usage.titles,label+' tutor usage titles');
 for(const example of items(tutor.usage.examples,label+' tutor usage examples',0))texts(example,['label','ja','translation'],label+' tutor usage example');
 texts(tutor?.comparison,['intro'],label+' tutor comparison');
 if(Object.hasOwn(tutor.comparison,'closing'))requireText(tutor.comparison.closing,label+' tutor comparison closing');
 if(Object.hasOwn(tutor.comparison,'closingHeading')){requireText(tutor.comparison.closingHeading,label+' tutor comparison closing heading');requireText(tutor.comparison.closing,label+' tutor comparison closing');}
 if(Object.hasOwn(tutor.comparison,'closingExamples'))for(const example of items(tutor.comparison.closingExamples,label+' tutor comparison closing examples',0))texts(example,['ja','translation'],label+' tutor comparison closing example');
 for(const key of ['usage','comparison'])if(Object.hasOwn(tutor[key],'context'))requireText(tutor[key].context,label+' tutor '+key+' context');
 for(const item of items(tutor?.practice?.headings,label+' tutor question headings',0))texts(item,['questionId','heading'],label+' tutor question heading');
 texts(tutor?.summary,['writingHint'],label+' tutor summary');
 for(const item of items(tutor.summary.given,label+' tutor writing aids',0))texts(item,['ja','translation'],label+' tutor writing aid');
 textItems(tutor.summary.rubric,label+' tutor rubric');
}

function validateFrameMeaning(meaning,label){
 texts(meaning,['explanation','conclusion'],label+' tutor meaning');texts(meaning?.note,['heading','body'],label+' tutor meaning note');
 texts(meaning?.example,['ja','translation'],label+' tutor meaning example');texts(meaning?.contrast,['heading','body'],label+' tutor meaning contrast');
}
function validateFrameFormation(form,label){
 texts(form,['intro','rowsHeading','questionHeading','noteHeading'],label+' tutor formation');
 for(const key of ['typeHeading','typeNote','answerNote','questionContext'])if(Object.hasOwn(form,key))requireText(form[key],label+' tutor formation '+key);
 if(Object.hasOwn(form,'headers'))texts(form.headers,['type','example','translation'],label+' tutor formation headers');
 for(const part of items(form.parts,label+' tutor formula parts'))texts(part,['form','label'],label+' tutor formula part');
 textItems(form.worked?.parts,label+' tutor worked parts');requireText(form.worked?.translation,label+' tutor worked translation');
 if(form.parts.length!==form.worked.parts.length)throw Error(label+' tutor worked parts must match the formula parts.');
 for(const turn of items(form.turns,label+' tutor formation turns'))texts(turn,['label','ja','translation'],label+' tutor formation turn');
}

function validateTutorQuestionIds(tutor,lesson){
 const ids=tutor.practice.headings.map(item=>item.questionId);
 if(new Set(ids).size!==ids.length||ids.some(value=>!lesson.questions.some(question=>question.id===value)))throw Error(lesson.id+' tutor question headings must reference distinct current question IDs.');
}

function validateReferenceText(value,label,validateAnnotated){
 if(typeof value==='string'){requireText(value,label+' text');if(/\p{Script=Han}/u.test(value))validateAnnotated(value,label+' Japanese');}
 else if(Array.isArray(value))value.forEach(entry=>validateReferenceText(entry,label,validateAnnotated));
 else if(value&&typeof value==='object')Object.values(value).forEach(entry=>validateReferenceText(entry,label,validateAnnotated));
}

