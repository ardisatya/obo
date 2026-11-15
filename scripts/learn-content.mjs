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
 list(formation?.rows,2,label+' rows').forEach(row=>{validateAnnotated(row.base,label+' base');validateAnnotated(row.formed,label+' formed');fields(row,['note'],label+' row');});
 const examples=list(teaching.examples,3,label+' examples');
 if(examples.length!==3||examples.some((example,i)=>example.kind!==['sentence','dialogue','reading'][i])||new Set(examples.map(example=>example.ja)).size!==3)throw Error(label+' example sequence');
 examples.forEach(example=>{fields(example,['context','translation','note'],label+' example');validateAnnotated(example.ja,label+' example ja');});
 if(!/[AＡ][:：]/u.test(examples[1].ja)||!/[BＢ][:：]/u.test(examples[1].ja))throw Error(label+' dialogue requires A/B');
 fields(teaching.usage,['when','nuance'],label+' usage');
 list(teaching.mistakes,1,label+' mistakes').forEach(mistake=>{validateAnnotated(mistake.wrong,label+' wrong');validateAnnotated(mistake.right,label+' right');fields(mistake,['reason'],label+' mistake');if(mistake.wrong===mistake.right)throw Error(label+' identical correction');});
 const contrast=teaching.contrast;fields(contrast,['title','takeaway'],label+' contrast');
 for(const side of ['left','right']){fields(contrast?.[side],['translation','note'],label+' contrast '+side);validateAnnotated(contrast?.[side]?.ja,label+' contrast ja');}
 if(contrast.left.ja===contrast.right.ja)throw Error(label+' identical contrast');
 const summary=list(teaching.summary,3,label+' summary');if(summary.length!==3||new Set(summary).size!==3)throw Error(label+' summary must have three distinct points');summary.forEach(point=>required(point,label+' summary'));
 fields(teaching.production,['prompt','translation','note'],label+' production');validateAnnotated(teaching.production?.sample,label+' production sample');
}
export function compileCourse(inventory,lessons,editorial,{version=LEARN_CONTENT_VERSION}={}){
 if(lessons.length!==132||new Set(lessons.map(l=>l.id)).size!==132)throw Error('Expected132 unique authored lessons');
 const objectives=inventory.grammar.map(source=>{
  const lesson=lessons.find(l=>l.id===source.id);if(!lesson)throw Error('Missing '+source.id);
  for(const field of ['title','formation','explanation'])required(lesson[field],source.id+' '+field);
  validateAnnotated(lesson.formation,source.id+' formation');
  if(lesson.explanation.length<150)throw Error('Insufficient explanation '+source.id);
  const enhanced=lesson.teaching?.version===2;
  if(!lesson.pitfalls?.length||lesson.examples?.length!==3||lesson.questions?.length!==(enhanced?4:3))throw Error('Incomplete '+source.id);
  validateTeaching(lesson.teaching,source.id);
  if(enhanced)validateLessonV2Shape(lesson,validateAnnotated);
  lesson.pitfalls.forEach(p=>required(p,source.id+' pitfall'));
  lesson.examples.forEach((e,i)=>{validateAnnotated(e.ja,`${source.id} example${i+1}`);required(e.translation,source.id+' translation');});
  lesson.questions.forEach((q,i)=>{
   if(q.id!==`${source.id}-Q${i+(enhanced?4:1)}`||q.options.length!==4||q.options.some(o=>!['a','b','c','d'].includes(o.id))||new Set(q.options.map(o=>o.id)).size!==4||new Set(q.options.map(o=>o.text)).size!==4||!q.options.some(o=>o.id===q.correctOptionId))throw Error('Invalid question '+q.id);
   required(q.prompt,q.id+' prompt');if(typeof q.stem!=='string')throw Error('Missing stem '+q.id);if(q.stem)validateAnnotated(q.stem,q.id+' stem');required(q.explanation,q.id+' feedback');
   q.options.forEach(o=>validateAnnotated(o.text,q.id+' '+o.id));
   if(q.skill!==(enhanced?['context','nuance','correction','exam']:['form','meaning','application'])[i]||!q.optionFeedback||Object.keys(q.optionFeedback).sort().join(',')!=='a,b,c,d')throw Error('Incomplete question feedback '+q.id);
   for(const option of q.options)required(q.optionFeedback[option.id],q.id+' '+option.id+' feedback');
   if(new Set(Object.values(q.optionFeedback)).size!==4)throw Error('Generic question feedback '+q.id);
  });
  if(/TODO|PLACEHOLDER|lorem ipsum/i.test(JSON.stringify(lesson)))throw Error('Placeholder '+source.id);
  if(/\?{2,}|\uFFFD/u.test(JSON.stringify(lesson)))throw Error('Encoding corruption '+source.id);
  return {...lesson,...source};
 });
 const reviews=[5,10,15,20].map((count,index)=>{
  const units=inventory.units.slice(0,count),questionIds=[];
  for(let pick=0;pick<20;pick++){
   const unit=units[pick%count],round=Math.floor(pick/count),objectiveId=unit.objectiveIds[round%unit.objectiveIds.length];
   const objective=objectives.find(o=>o.id===objectiveId);questionIds.push(objective.questions[(round+pick%count)%objective.questions.length].id);
  }
  if(new Set(questionIds).size!==20)throw Error('Duplicate review question');
  return {id:`R0${index+1}`,title:`Review ${index+1} · Unit01–${String(count).padStart(2,'0')}`,unitIds:units.map(u=>u.id),questionIds};
 });
 return {courseId:inventory.courseId,version,source:inventory.source,editorial,units:inventory.units,objectives,vocabulary:inventory.vocabulary,kanji:inventory.kanji,reviews};
}
