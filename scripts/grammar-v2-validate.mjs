export const visualKinds=['position','focus','anatomy','formation','frame','timeline'];
const skills=['context','nuance','correction','exam'];
const requireText=(value,label)=>{if(typeof value!=='string'||!value.trim()||/TODO|PLACEHOLDER|lorem ipsum|\uFFFD|\?{2,}|<[^>]+>/iu.test(value))throw Error(label+' tidak lengkap.');};
const texts=(object,keys,label)=>{for(const key of keys)requireText(object?.[key],label+' '+key);};
const list=(value,min,max,label)=>{if(!Array.isArray(value)||value.length<min||value.length>max)throw Error(label+' jumlah tidak valid.');return value;};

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
  }else if(page?.layout==='particles'&&teaching.concept.visual?.kind==='focus'){
   for(const example of list(page.examples,2,2,id+' particle meaning examples'))texts(example,['label','description','ja','translation'],id+' particle meaning example');
   requireText(page.note,id+' particle meaning note');validateReferenceText(page,id,validateAnnotated);
  }else if(page?.layout==='verb-forms'&&teaching.concept.visual?.kind==='formation'){
   for(const part of list(page.parts,3,3,id+' verb meaning parts')){texts(part,['form','label'],id+' verb meaning part');if(Object.hasOwn(part,'note'))requireText(part.note,id+' verb meaning part note');}
   requireText(page.caption,id+' verb meaning caption');texts(page.example,['ja','translation'],id+' verb meaning example');validateReferenceText(page,id,validateAnnotated);
  }else throw Error(id+' meaning page layout tidak valid.');
 }
 if(Object.hasOwn(teaching,'demonstrativePages')){
  if(teaching.meaningPage?.layout!=='demonstratives')throw Error(id+' demonstrative pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.demonstrativePages,id,validateAnnotated);
 }
 if(Object.hasOwn(teaching,'particlePages')){
  if(teaching.meaningPage?.layout!=='particles')throw Error(id+' particle pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.particlePages,id,validateAnnotated,'particles');
 }
 if(Object.hasOwn(teaching,'verbPages')){
  if(teaching.meaningPage?.layout!=='verb-forms')throw Error(id+' verb pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.verbPages,id,validateAnnotated,'verb-forms');
 }
 if(Object.hasOwn(teaching,'sentencePages')){
  if(teaching.meaningPage?.layout!=='sentence-patterns')throw Error(id+' sentence pages require their explicit meaning layout.');
  validateDemonstrativePages(teaching.sentencePages,id,validateAnnotated,'sentence-patterns');
 }
 const visual=teaching.concept.visual;
 if(!visualKinds.includes(visual?.kind))throw Error(id+' visual kind tidak valid.');
 requireText(visual.caption,id+' visual caption');
 for(const item of list(visual.items,2,5,id+' visual items')){texts(item,['label','description'],id+' visual item');validateAnnotated(item.form,id+' visual form');}
 const decisions=teaching.decisions;
 list(decisions?.steps,3,5,id+' decisions').forEach(step=>requireText(step,id+' decision step'));
 texts(decisions.borderline,['situation','choice','reason'],id+' borderline');
 const comparison=teaching.comparison;
 texts(comparison,['title','leftLabel','rightLabel'],id+' comparison');
 for(const row of list(comparison.rows,2,5,id+' comparison rows'))texts(row,['aspect','left','right'],id+' comparison row');
 const dialogue=teaching.examples[1],reading=teaching.examples[2];
 const turns=dialogue.ja.match(/(?:^|\n)\s*[A-ZＡ-Ｚ]\s*[:：]/gu)??[];
 if(turns.length<2||turns.length>4)throw Error(id+' dialogue needs2–4 turns.');
 const sentences=reading.ja.split(/[。！？]/u).filter(text=>text.trim());
 if(sentences.length<2||sentences.length>3)throw Error(id+' reading needs2–3 sentences.');
 for(const key of ['given','rubric'])list(teaching.production[key],key==='given'?1:2,8,id+' production '+key).forEach(text=>requireText(text,id+' '+key));
 list(lesson.questions,4,4,id+' questions').forEach((question,index)=>{
  if(question.id!==`${id}-Q${index+4}`||question.skill!==skills[index])throw Error(id+' question identity/skill tidak valid.');
  requireText(question.prompt,question.id+' prompt');if(typeof question.stem!=='string')throw Error(question.id+' missing stem');
  if(question.stem)validateAnnotated(question.stem,question.id+' stem');
  const options=list(question.options,4,4,question.id+' options');
  if(options.map(option=>option.id).join(',')!=='a,b,c,d'||new Set(options.map(option=>option.text)).size!==4||!options.some(option=>option.id===question.correctOptionId))throw Error(question.id+' options/key tidak valid.');
  if(Object.keys(question.optionFeedback??{}).sort().join(',')!=='a,b,c,d'||new Set(Object.values(question.optionFeedback)).size!==4)throw Error(question.id+' actual feedback tidak lengkap.');
  for(const option of options){validateAnnotated(option.text,question.id+' option');requireText(question.optionFeedback[option.id],question.id+' feedback');
   if(option.id!==question.correctOptionId&&/^(Tepat|Benar)[.!]/u.test(question.optionFeedback[option.id]))throw Error(question.id+' incorrect option praised.');}
 });
}

function validateDemonstrativePages(pages,id,validateAnnotated,variant='demonstratives'){
 const label=id+' '+variant+' reference pages';
 texts(pages?.formation,['heading','pattern','note'],label+' formation');
 if(Object.hasOwn(pages.formation,'explanation'))requireText(pages.formation.explanation,label+' formation explanation');
 if(variant==='verb-forms'){
  for(const row of list(pages.formation.groups,3,3,label+' formation groups'))texts(row,['group','verb','stem','result'],label+' formation group');
  for(const row of list(pages.formation.variants,3,3,label+' formation variants'))texts(row,['use','ja','translation'],label+' formation variant');
 }else for(const row of list(pages.formation.rows,1,8,label+' formation rows'))texts(row,['use','ja','translation'],label+' formation row');
 texts(pages?.examples,['heading'],label+' examples');
 for(const key of ['sentence','reading'])texts(pages.examples[key],['label','ja','translation'],label+' '+key);
 texts(pages.examples.dialogue,['label','note'],label+' dialogue');
 for(const turn of list(pages.examples.dialogue.turns,2,4,label+' dialogue turns'))texts(turn,['ja','translation'],label+' dialogue turn');
 texts(pages?.usage,['heading','borderlineTitle'],label+' usage');
 if(variant==='particles'){
  for(const entry of list(pages.usage.cases,2,2,label+' boundary cases'))texts(entry,['ja','description'],label+' boundary case');
  requireText(pages.usage.note,label+' usage note');
 }else requireText(pages.usage.borderline,label+' borderline');
 list(pages.usage.steps,3,5,label+' usage steps');
 texts(pages?.comparison,['heading','leftLabel','rightLabel','mistakesHeading'],label+' comparison');
 if(Object.hasOwn(pages.comparison,'note'))requireText(pages.comparison.note,label+' comparison note');
 for(const row of list(pages.comparison.rows,2,5,label+' comparison rows'))texts(row,['aspect','left','right'],label+' comparison row');
 for(const row of list(pages.comparison.mistakes,1,5,label+' corrections'))texts(row,['wrong','right','reason'],label+' correction');
 texts(pages?.practice,['heading','intro'],label+' practice');
 texts(pages?.summary,['heading'],label+' summary');list(pages.summary.points,3,3,label+' summary points');
 texts(pages.summary.production,['heading','prompt'],label+' production');
 validateReferenceText(pages,label,validateAnnotated);
}

function validateReferenceText(value,label,validateAnnotated){
 if(typeof value==='string'){requireText(value,label+' text');if(/\p{Script=Han}/u.test(value))validateAnnotated(value,label+' Japanese');}
 else if(Array.isArray(value))value.forEach(entry=>validateReferenceText(entry,label,validateAnnotated));
 else if(value&&typeof value==='object')Object.values(value).forEach(entry=>validateReferenceText(entry,label,validateAnnotated));
}

