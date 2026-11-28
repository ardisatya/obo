import {validateLessonV2Shape} from './grammar-v2-validate.mjs';
export const LEARN_CONTENT_VERSION='1.1.2';
const required=(value,label)=>{if(typeof value!=='string'||!value.trim())throw Error(label+' kosong');};
export function validateAnnotated(text,label){
 required(text,label);
 const plain=text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu,'');
 if(/[\p{Script=Han}々]/u.test(plain)||/[\[\]<>]/u.test(plain))throw Error('Furigana tidak lengkap: '+label+' — '+text);
}
export function validateTeaching(teaching,id){
 const label=id+' teaching';
 if(!teaching||typeof teaching!=='object')throw Error(label+' panduan kosong');
 if(/"(?:correctOptionId|optionFeedback|questionFeedback)"\s*:/u.test(JSON.stringify(teaching)))throw Error(label+' must not contain grading metadata');
 const fields=(object,names,context)=>{for(const name of names)required(object?.[name],context+' '+name);};
 const list=(value,min,context)=>{if(!Array.isArray(value)||value.length<min)throw Error(context+' tidak lengkap');return value;};
 fields(teaching,['goal','situation','meaning'],label);
 if(Object.hasOwn(teaching,'meaningSpotlight'))fields(teaching.meaningSpotlight,['heading','interpretation'],label+' spotlight');
 const formation=teaching.formation;fields(formation,['note'],label+' formation');
 list(formation?.steps,1,label+' steps').forEach(step=>{validateAnnotated(step.from,label+' from');validateAnnotated(step.to,label+' to');fields(step,['note'],label+' step');});
 list(formation?.rows,teaching.version===2?1:2,label+' rows').forEach(row=>{validateAnnotated(row.base,label+' base');validateAnnotated(row.formed,label+' formed');fields(row,['note'],label+' row');});
 const examples=list(teaching.examples,3,label+' examples');
 if(examples.length!==3||examples.some((example,i)=>example.kind!==['sentence','dialogue','reading'][i])||new Set(examples.map(example=>example.ja)).size!==3)throw Error(label+' example sequence');
 examples.forEach(example=>{fields(example,['context','translation','note'],label+' example');validateAnnotated(example.ja,label+' example ja');});
 if(!/[AＡ][:：]/u.test(examples[1].ja)||!/[BＢ][:：]/u.test(examples[1].ja))throw Error(label+' dialogue requires A/B');
 fields(teaching.usage,['when','nuance'],label+' usage');
 list(teaching.mistakes,teaching.version===2?0:1,label+' mistakes').forEach(mistake=>{validateAnnotated(mistake.wrong,label+' wrong');validateAnnotated(mistake.right,label+' right');fields(mistake,['reason'],label+' mistake');if(mistake.wrong===mistake.right)throw Error(label+' identical correction');});
 const contrast=teaching.contrast;fields(contrast,['title','takeaway'],label+' contrast');
 for(const side of ['left','right']){fields(contrast?.[side],['translation','note'],label+' contrast '+side);validateAnnotated(contrast?.[side]?.ja,label+' contrast ja');}
 if(contrast.left.ja===contrast.right.ja)throw Error(label+' identical contrast');
 const summary=list(teaching.summary,teaching.version===2?1:3,label+' summary');if((teaching.version!==2&&summary.length!==3)||new Set(summary).size!==summary.length)throw Error(label+' summary must have distinct points');summary.forEach(point=>required(point,label+' summary'));
 fields(teaching.production,['prompt','translation','note'],label+' production');validateAnnotated(teaching.production?.sample,label+' production sample');
}
const reviewSkills=new Set(['form','meaning','application','context','nuance','correction','exam']);
const optionSet=['a','b','c','d'];
export function validatePracticeQuestion(q,label=q.id){
 const kind=q.kind??'mcq';
 required(q.prompt,label+' prompt');
 if(typeof q.stem!=='string')throw Error('Missing stem '+label);
 if(q.stem)validateAnnotated(q.stem,label+' stem');
 if(q.targetText){validateAnnotated(q.targetText,label+' targetText');if(!q.stem.includes(q.targetText))throw Error('targetText not in stem '+label);}
 required(q.explanation,label+' feedback');
 if(kind==='production'){
  if(!Array.isArray(q.options)||q.options.length!==0||q.correctOptionId!=='')throw Error('Invalid production options '+label);
  const prod=q.productionKey;
  if(!prod||!['cued-completion','dialogue-response'].includes(prod.mode)||!Array.isArray(prod.template)||prod.template.length<1||prod.template.length>2||!Array.isArray(prod.cues)||!prod.cues.length||!Array.isArray(prod.accepted)||!prod.accepted.length)throw Error('Incomplete production question '+label);
  for(const part of prod.template){
   if(typeof part?.before!=='string'||typeof part?.after!=='string')throw Error('Invalid production template '+label);
   if(part.before)validateAnnotated(part.before,label+' template before');
   if(part.after)validateAnnotated(part.after,label+' template after');
  }
  for(const turn of prod.dialogue??[]){required(turn.speaker,label+' speaker');validateAnnotated(turn.text,label+' dialogue');}
  for(const cue of prod.cues)validateAnnotated(cue,label+' cue');
  if(prod.hint!==undefined)required(prod.hint,label+' hint');
  for(const tuple of prod.accepted){
   if(!Array.isArray(tuple)||tuple.length!==prod.template.length)throw Error('Invalid production accepted tuple '+label);
   for(const item of tuple)validateAnnotated(item,label+' accepted');
  }
  validateAnnotated(prod.sample,label+' sample');
  for(const trap of prod.traps??[]){
   if(!Array.isArray(trap.patterns)||!trap.patterns.length)throw Error('Invalid production trap '+label);
   for(const pattern of trap.patterns)validateAnnotated(pattern,label+' trap pattern');
   required(trap.feedback,label+' trap feedback');
  }
  return;
 }
 if(q.options?.length!==4||q.options.some(o=>!optionSet.includes(o.id))||new Set(q.options.map(o=>o.id)).size!==4||new Set(q.options.map(o=>o.text)).size!==4||!q.options.some(o=>o.id===q.correctOptionId))throw Error('Invalid question '+label);
 q.options.forEach(o=>validateAnnotated(o.text,label+' '+o.id));
 if(!q.optionFeedback||Object.keys(q.optionFeedback).sort().join(',')!=='a,b,c,d')throw Error('Incomplete feedback '+label);
 for(const option of q.options)required(q.optionFeedback[option.id],label+' '+option.id+' feedback');
 if(new Set(Object.values(q.optionFeedback)).size!==4)throw Error('Generic feedback '+label);
 if(kind==='star-order'){
  const star=q.starOrder;
  if(!star||![0,1,2,3].includes(star.starSlot)||!Array.isArray(q.correctOrder)||q.correctOrder.length!==4||new Set(q.correctOrder).size!==4||q.correctOrder.some(id=>!optionSet.includes(id))||q.correctOrder[star.starSlot]!==q.correctOptionId)throw Error('Invalid star-order '+label);
  if(star.before)validateAnnotated(star.before,label+' star before');
  if(star.after)validateAnnotated(star.after,label+' star after');
 }
 if(kind==='cloze'){
  const cloze=q.cloze;
  if(!cloze?.passage?.id||!Array.isArray(cloze.passage.segments)||cloze.passage.segments.length<2||!Number.isInteger(cloze.blank)||cloze.blank<1)throw Error('Invalid cloze '+label);
  if(cloze.passage.title!==undefined)required(cloze.passage.title,label+' cloze title');
  let foundBlank=false;
  for(const seg of cloze.passage.segments){
   if(typeof seg==='string'){if(seg.trim())validateAnnotated(seg,label+' cloze text');}
   else if(seg&&Number.isInteger(seg.blank)&&seg.blank>=1){if(seg.blank===cloze.blank)foundBlank=true;}
   else throw Error('Invalid cloze segment '+label);
  }
  if(!foundBlank)throw Error('Cloze blank missing from passage '+label);
 }
}
export function validateUnitReviews(units,objectives,unitReviews=[]){
 if(!Array.isArray(unitReviews))throw Error('Unit reviews must be a list.');
 const byUnit=new Map(units.map(u=>[u.id,u])),byObjective=new Map(objectives.map(o=>[o.id,o.unitId])),seenIds=new Set(),seenQuestions=new Set();
 for(const review of unitReviews){
  const unit=byUnit.get(review?.unitId);
  if(!unit||review.id!==`${unit.id}-MR`||seenIds.has(review.id))throw Error('Invalid unit review identity: '+review?.id);
  seenIds.add(review.id);required(review.title,review.id+' title');
  if(!Array.isArray(review.questions)||review.questions.length<10||review.questions.length>15)throw Error(review.id+' must have 10-15 questions');
  const covered=new Set();
  review.questions.forEach((q,index)=>{
   if(q.id!==`${review.id}-Q${index+1}`||seenQuestions.has(q.id))throw Error('Invalid unit review question id: '+q.id);
   seenQuestions.add(q.id);
   if(byObjective.get(q.objectiveId)!==unit.id)throw Error('Unit review objective mismatch: '+q.id);
   covered.add(q.objectiveId);
   if(!reviewSkills.has(q.skill))throw Error('Invalid unit review skill: '+q.id);
   validatePracticeQuestion(q,q.id);
  });
  for(const objectiveId of unit.objectiveIds)if(!covered.has(objectiveId))throw Error(`${review.id} must cover ${objectiveId}`);
  if(/TODO|PLACEHOLDER|lorem ipsum/i.test(JSON.stringify(review)))throw Error('Placeholder '+review.id);
  if(/\?{2,}|\uFFFD/u.test(JSON.stringify(review)))throw Error('Encoding corruption '+review.id);
 }
 return unitReviews;
}
export function buildCumulativeReviews(units,objectives,{reviewQuestionCount=20,milestones=[5,10,15,20],titleFor=(index,count)=>`Review ${index+1} · Unit01–${String(count).padStart(2,'0')}`}={}){
 const byObjective=new Map(objectives.map(o=>[o.id,o]));
 return milestones.filter(count=>units.length>=count).map((count,index)=>{
  const slice=units.slice(0,count),questionIds=[];
  for(let pick=0;pick<reviewQuestionCount;pick++){
   const unit=slice[pick%count],round=Math.floor(pick/count),objectiveId=unit.objectiveIds[round%unit.objectiveIds.length];
   const objective=byObjective.get(objectiveId);questionIds.push(objective.questions[(round+pick%count)%objective.questions.length].id);
  }
  if(new Set(questionIds).size!==reviewQuestionCount)throw Error('Duplicate review question');
  return {id:`R0${index+1}`,title:titleFor(index,count),unitIds:slice.map(u=>u.id),questionIds};
 });
}
export function compileCourse(inventory,lessons,editorial,{version=LEARN_CONTENT_VERSION,reviewQuestionCount=20,unitReviews=[]}={}){
 if(lessons.length!==132||new Set(lessons.map(l=>l.id)).size!==132)throw Error('Expected132 unique authored lessons');
 const objectives=inventory.grammar.map(source=>{
  const lesson=lessons.find(l=>l.id===source.id);if(!lesson)throw Error('Missing '+source.id);
  for(const field of ['title','formation','explanation'])required(lesson[field],source.id+' '+field);
  validateAnnotated(lesson.formation,source.id+' formation');
  if(lesson.explanation.length<150)throw Error('Insufficient explanation '+source.id);
  const enhanced=lesson.teaching?.version===2;
  if(!lesson.pitfalls?.length||lesson.examples?.length!==3||!lesson.questions||(enhanced?(lesson.questions.length<4||lesson.questions.length>6):lesson.questions.length!==3))throw Error('Incomplete '+source.id);
  validateTeaching(lesson.teaching,source.id);
  if(enhanced)validateLessonV2Shape(lesson,validateAnnotated);
  lesson.pitfalls.forEach(p=>required(p,source.id+' pitfall'));
  lesson.examples.forEach((e,i)=>{validateAnnotated(e.ja,`${source.id} example${i+1}`);required(e.translation,source.id+' translation');});
  lesson.questions.forEach((q,i)=>{
   if(q.id!==`${source.id}-Q${i+(enhanced?4:1)}`)throw Error('Invalid question '+q.id);
   const validSkill=enhanced?(lesson.questions.length===4?q.skill===['context','nuance','correction','exam'][i]:reviewSkills.has(q.skill)):q.skill===['form','meaning','application'][i];
   if(!validSkill)throw Error('Incomplete question feedback '+q.id);
   validatePracticeQuestion(q,q.id);
  });
  if(/TODO|PLACEHOLDER|lorem ipsum/i.test(JSON.stringify(lesson)))throw Error('Placeholder '+source.id);
  if(/\?{2,}|\uFFFD/u.test(JSON.stringify(lesson)))throw Error('Encoding corruption '+source.id);
  return {...lesson,...source};
 });
 const reviews=buildCumulativeReviews(inventory.units,objectives,{reviewQuestionCount});
 const validatedUnitReviews=validateUnitReviews(inventory.units,objectives,unitReviews);
 return {courseId:inventory.courseId,version,source:inventory.source,editorial,units:inventory.units,objectives,vocabulary:inventory.vocabulary,kanji:inventory.kanji,reviews,...(validatedUnitReviews.length?{unitReviews:validatedUnitReviews}:{})};
}
