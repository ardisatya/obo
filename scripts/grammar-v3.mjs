import {unitFiles} from '../content/learn/grammar-v3/index.mjs';
import {unitFiles as n4UnitFiles} from '../content/learn/n4-grammar-v3/index.mjs';
import {unitFiles as n3UnitFiles} from '../content/learn/n3-grammar-v3/index.mjs';
import {validateAnnotated} from './learn-content.mjs';

const requireText=(value,label)=>{
 if(typeof value!=='string'||!value.trim()||/TODO|PLACEHOLDER|lorem ipsum|\uFFFD|\?{2,}|<[^>]+>/iu.test(value)){
  throw Error(`${label} is missing or invalid.`);
 }
};

function stripHighlights(text,label){
 const matches=text.match(/==/gu);
 if(matches&&matches.length%2!==0)throw Error(`${label} has unbalanced == highlight markers.`);
 if(/====/u.test(text))throw Error(`${label} has an empty ==== highlight.`);
 if(/\[[^\]]*==[^\]]*\]|==\[/u.test(text))throw Error(`${label} splits a kanji[reading] annotation with ==.`);
 for(const chunk of text.split(/(==[^=]+==)/u)){
  const bolds=chunk.match(/\*\*/gu);
  if(bolds&&bolds.length%2!==0)throw Error(`${label} wraps **bold** across ==highlight== markers (keep them separate).`);
 }
 return text.replace(/==/gu,'');
}

function checkAnnotated(text,label){
 requireText(text,label);
 const plain=stripHighlights(text,label);
 validateAnnotated(plain,label);
}

function visibleJapaneseLength(text){
 return text.replace(/==/gu,'').replace(/\[[^\]]+\]/gu,'').replace(/\s+/gu,'').length;
}

export function validateGuide(guide,locale,warnings=[]){
 const tag=`${locale}/${guide?.id??'unknown'}`;
 requireText(guide?.id,`${tag} id`);
 requireText(guide?.strandLabel,`${tag} strandLabel`);

 // Meaning
 requireText(guide.meaning?.heading,`${tag} meaning.heading`);
 checkAnnotated(guide.meaning?.lead,`${tag} meaning.lead`);
 if(guide.meaning?.paraphrase!==undefined){
  checkAnnotated(guide.meaning.paraphrase.ja,`${tag} meaning.paraphrase.ja`);
  requireText(guide.meaning.paraphrase.translation,`${tag} meaning.paraphrase.translation`);
 }
 const vis=guide.meaning?.visual;
 const ba=guide.meaning?.beforeAfter;
 if(vis){
  if(vis.mode==='clause-bridge'){
   requireText(vis.leftLabel,`${tag} visual.leftLabel`);
   checkAnnotated(vis.leftJa,`${tag} visual.leftJa`);
   checkAnnotated(vis.leftSub,`${tag} visual.leftSub`);
   checkAnnotated(vis.bridgeJa,`${tag} visual.bridgeJa`);
   checkAnnotated(vis.bridgeLabel,`${tag} visual.bridgeLabel`);
   requireText(vis.rightLabel,`${tag} visual.rightLabel`);
   checkAnnotated(vis.rightJa,`${tag} visual.rightJa`);
   checkAnnotated(vis.rightSub,`${tag} visual.rightSub`);
   if(!/==[^=]+==/u.test(vis.bridgeJa+vis.leftJa+vis.rightJa))throw Error(`${tag} meaning.visual (clause-bridge) must include a ==highlight==.`);
  }else if(vis.mode==='perspective'){
   requireText(vis.actorRole,`${tag} visual.actorRole`);
   checkAnnotated(vis.actorJa,`${tag} visual.actorJa`);
   checkAnnotated(vis.actorSub,`${tag} visual.actorSub`);
   checkAnnotated(vis.actionJa,`${tag} visual.actionJa`);
   if(!/==[^=]+==/u.test(vis.actionJa))throw Error(`${tag} meaning.visual.actionJa must include a ==highlight==.`);
   checkAnnotated(vis.actionLabel,`${tag} visual.actionLabel`);
   requireText(vis.targetRole,`${tag} visual.targetRole`);
   checkAnnotated(vis.targetJa,`${tag} visual.targetJa`);
   checkAnnotated(vis.targetSub,`${tag} visual.targetSub`);
  }else{
   throw Error(`${tag} meaning.visual.mode must be clause-bridge or perspective.`);
  }
 }else{
  requireText(ba?.beforeLabel,`${tag} beforeLabel`);
  checkAnnotated(ba?.beforeText,`${tag} beforeText`);
  checkAnnotated(ba?.beforeSub,`${tag} beforeSub`);
  requireText(ba?.afterLabel,`${tag} afterLabel`);
  checkAnnotated(ba?.afterJa,`${tag} afterJa`);
  if(!/==[^=]+==/u.test(ba.afterJa))throw Error(`${tag} meaning.beforeAfter.afterJa must include a ==highlight==.`);
  checkAnnotated(ba?.afterSub,`${tag} afterSub`);
 }
 requireText(guide.meaning?.breakdownTitle,`${tag} breakdownTitle`);
 if(!Array.isArray(guide.meaning?.tokens)||guide.meaning.tokens.length<2)throw Error(`${tag} meaning.tokens requires at least 2 tokens.`);
 guide.meaning.tokens.forEach((tok,i)=>{
  checkAnnotated(tok.ja,`${tag} token[${i}].ja`);
  requireText(tok.role,`${tag} token[${i}].role`);
  requireText(tok.literal,`${tag} token[${i}].literal`);
 });
 if(guide.meaning.contextSignals!==undefined){
  if(!Array.isArray(guide.meaning.contextSignals)||guide.meaning.contextSignals.length<1)throw Error(`${tag} meaning.contextSignals must be a non-empty array.`);
  guide.meaning.contextSignals.forEach((sig,i)=>checkAnnotated(sig,`${tag} meaning.contextSignals[${i}]`));
 }

 // Formation
 checkAnnotated(guide.formation?.heading,`${tag} formation.heading`);
 checkAnnotated(guide.formation?.lead,`${tag} formation.lead`);
 requireText(guide.formation?.chainTitle,`${tag} formation.chainTitle`);
 if(!['transform','formula','compare'].includes(guide.formation?.chainKind))throw Error(`${tag} formation.chainKind must be transform, formula, or compare.`);
 if(!Array.isArray(guide.formation?.steps)||guide.formation.steps.length<2)throw Error(`${tag} formation.steps requires at least 2 slots.`);
 guide.formation.steps.forEach((slot,i)=>{
  checkAnnotated(slot.form,`${tag} formation.steps[${i}].form`);
  checkAnnotated(slot.label,`${tag} formation.steps[${i}].label`);
 });
 if(guide.formation.workedParts){
  if(guide.formation.workedParts.length!==guide.formation.steps.length)throw Error(`${tag} formation.workedParts length must match steps.`);
  guide.formation.workedParts.forEach((part,i)=>checkAnnotated(part,`${tag} formation.workedParts[${i}]`));
 }
 if(!Array.isArray(guide.formation?.tables)||guide.formation.tables.length<1)throw Error(`${tag} formation.tables requires at least 1 table.`);
 guide.formation.tables.forEach((table,ti)=>{
  checkAnnotated(table.heading,`${tag} table[${ti}].heading`);
  if(!Array.isArray(table.headers)||table.headers.length<2)throw Error(`${tag} table[${ti}].headers invalid.`);
  table.headers.forEach((h,hi)=>checkAnnotated(h,`${tag} table[${ti}].headers[${hi}]`));
  if(!Array.isArray(table.rows)||table.rows.length<1)throw Error(`${tag} table[${ti}].rows empty.`);
  table.rows.forEach((row,ri)=>{
   if(!Array.isArray(row.cells)||row.cells.length!==table.headers.length)throw Error(`${tag} table[${ti}].rows[${ri}] column mismatch.`);
   row.cells.forEach((cell,ci)=>checkAnnotated(cell,`${tag} table[${ti}].rows[${ri}].cells[${ci}]`));
  });
 });
 if(guide.formation.constraintNote!==undefined){
  checkAnnotated(guide.formation.constraintNote,`${tag} formation.constraintNote`);
 }
 if(guide.formation.qa){
  guide.formation.qa.forEach((turn,i)=>{
   checkAnnotated(turn.ja,`${tag} formation.qa[${i}].ja`);
   requireText(turn.translation,`${tag} formation.qa[${i}].translation`);
  });
 }

 // Examples, Comparison & Traps
 checkAnnotated(guide.examples?.heading,`${tag} examples.heading`);
 checkAnnotated(guide.examples?.lead,`${tag} examples.lead`);
 checkAnnotated(guide.examples?.sentence?.ja,`${tag} examples.sentence.ja`);
 if(!/==[^=]+==/u.test(guide.examples.sentence.ja))throw Error(`${tag} examples.sentence.ja must include a ==highlight==.`);
 requireText(guide.examples?.sentence?.translation,`${tag} examples.sentence.translation`);
 checkAnnotated(guide.examples?.sentence?.note,`${tag} examples.sentence.note`);
 if(!Array.isArray(guide.examples?.dialogue?.turns)||guide.examples.dialogue.turns.length<2)throw Error(`${tag} examples.dialogue.turns requires at least 2 turns.`);
 guide.examples.dialogue.turns.forEach((turn,i)=>{
  checkAnnotated(turn.ja,`${tag} examples.dialogue.turns[${i}].ja`);
  requireText(turn.translation,`${tag} examples.dialogue.turns[${i}].translation`);
 });
 checkAnnotated(guide.examples?.dialogue?.note,`${tag} examples.dialogue.note`);
 checkAnnotated(guide.examples?.reading?.ja,`${tag} examples.reading.ja`);
 requireText(guide.examples?.reading?.translation,`${tag} examples.reading.translation`);
 checkAnnotated(guide.examples?.reading?.note,`${tag} examples.reading.note`);

 const cmp=guide.examples?.comparison;
 checkAnnotated(cmp?.heading,`${tag} comparison.heading`);
 if(Array.isArray(cmp?.columns)){
  if(cmp.columns.length<2||cmp.columns.length>4)throw Error(`${tag} comparison.columns requires 2 to 4 columns.`);
  cmp.columns.forEach((col,ci)=>{
   checkAnnotated(col.label,`${tag} comparison.columns[${ci}].label`);
   if(col.tone!==undefined&&!['neutral','mint','sky','sand'].includes(col.tone))throw Error(`${tag} comparison.columns[${ci}].tone invalid.`);
  });
  if(!Array.isArray(cmp.rows)||cmp.rows.length<2)throw Error(`${tag} comparison.rows requires at least 2 rows.`);
  cmp.rows.forEach((row,i)=>{
   checkAnnotated(row.aspect,`${tag} comparison.rows[${i}].aspect`);
   if(!Array.isArray(row.cells)||row.cells.length!==cmp.columns.length)throw Error(`${tag} comparison.rows[${i}] column mismatch.`);
   row.cells.forEach((cell,ci)=>checkAnnotated(cell,`${tag} comparison.rows[${i}].cells[${ci}]`));
  });
 }else{
  checkAnnotated(cmp?.leftLabel,`${tag} comparison.leftLabel`);
  checkAnnotated(cmp?.rightLabel,`${tag} comparison.rightLabel`);
  if(!Array.isArray(cmp?.rows)||cmp.rows.length<2)throw Error(`${tag} comparison.rows requires at least 2 rows.`);
  cmp.rows.forEach((row,i)=>{
   checkAnnotated(row.aspect,`${tag} comparison.rows[${i}].aspect`);
   checkAnnotated(row.left,`${tag} comparison.rows[${i}].left`);
   checkAnnotated(row.right,`${tag} comparison.rows[${i}].right`);
  });
 }

 if(!Array.isArray(guide.examples?.traps)||guide.examples.traps.length<1)throw Error(`${tag} traps requires at least 1 trap.`);
 guide.examples.traps.forEach((trap,i)=>{
  requireText(trap.badge,`${tag} traps[${i}].badge`);
  checkAnnotated(trap.wrong,`${tag} traps[${i}].wrong`);
  if(trap.right){
   checkAnnotated(trap.right,`${tag} traps[${i}].right`);
   const pairLen=visibleJapaneseLength(trap.wrong)+visibleJapaneseLength(trap.right);
   if(trap.stacked===false&&pairLen>30)warnings.push(`${tag} traps[${i}] pair length (${pairLen} chars) may wrap on desktop.`);
  }
  checkAnnotated(trap.reason,`${tag} traps[${i}].reason`);
 });

 // Writing
 checkAnnotated(guide.writing?.heading,`${tag} writing.heading`);
 checkAnnotated(guide.writing?.prompt,`${tag} writing.prompt`);
 if(guide.writing?.starter!==undefined){
  checkAnnotated(guide.writing.starter,`${tag} writing.starter`);
 }
 if(!Array.isArray(guide.writing?.aids)||guide.writing.aids.length<2)throw Error(`${tag} writing.aids requires at least 2 aids.`);
 guide.writing.aids.forEach((aid,i)=>{
  checkAnnotated(aid.ja,`${tag} writing.aids[${i}].ja`);
  requireText(aid.meaning,`${tag} writing.aids[${i}].meaning`);
 });
 requireText(guide.writing?.placeholder,`${tag} writing.placeholder`);
 if(!Array.isArray(guide.writing?.rubric)||guide.writing.rubric.length<1)throw Error(`${tag} writing.rubric requires at least 1 item.`);
 guide.writing.rubric.forEach((item,i)=>checkAnnotated(item,`${tag} writing.rubric[${i}]`));

 // Cheat Sheet
 if(!Array.isArray(guide.cheatSheet?.rules)||guide.cheatSheet.rules.length<2)throw Error(`${tag} cheatSheet.rules requires at least 2 rules.`);
 guide.cheatSheet.rules.forEach((rule,i)=>{
  requireText(rule.key,`${tag} cheatSheet.rules[${i}].key`);
  checkAnnotated(rule.value,`${tag} cheatSheet.rules[${i}].value`);
 });
 requireText(guide.cheatSheet?.exceptionTitle,`${tag} cheatSheet.exceptionTitle`);
 checkAnnotated(guide.cheatSheet?.exceptionBody,`${tag} cheatSheet.exceptionBody`);
 checkAnnotated(guide.cheatSheet?.reminder?.ja,`${tag} cheatSheet.reminder.ja`);
 if(!/==[^=]+==/u.test(guide.cheatSheet.reminder.ja))throw Error(`${tag} cheatSheet.reminder.ja must include a ==highlight==.`);
 requireText(guide.cheatSheet?.reminder?.translation,`${tag} cheatSheet.reminder.translation`);
 checkAnnotated(guide.cheatSheet?.relatedTitle,`${tag} cheatSheet.relatedTitle`);
 if(!Array.isArray(guide.cheatSheet?.related)||guide.cheatSheet.related.length<1)throw Error(`${tag} cheatSheet.related requires at least 1 item.`);
 guide.cheatSheet.related.forEach((rel,i)=>{
  checkAnnotated(rel.ja,`${tag} cheatSheet.related[${i}].ja`);
  requireText(rel.meaning,`${tag} cheatSheet.related[${i}].meaning`);
 });

 checkAnnotated(guide.practiceLead,`${tag} practiceLead`);
}

function checkBilingualParity(idGuide,enGuide){
 const id=idGuide.id;
 if((idGuide.meaning.visual?.mode??'before-after')!==(enGuide.meaning.visual?.mode??'before-after'))throw Error(`${id}: meaning visual mode mismatch between id and en.`);
 if((idGuide.meaning.contextSignals?.length??0)!==(enGuide.meaning.contextSignals?.length??0))throw Error(`${id}: contextSignals count mismatch between id and en.`);
 if(idGuide.formation.chainKind!==enGuide.formation.chainKind)throw Error(`${id}: chainKind mismatch between id and en.`);
 if(idGuide.meaning.tokens.length!==enGuide.meaning.tokens.length)throw Error(`${id}: token count mismatch between id and en.`);
 if(idGuide.formation.steps.length!==enGuide.formation.steps.length)throw Error(`${id}: formation.steps count mismatch between id and en.`);
 if(Boolean(idGuide.formation.workedParts)!==Boolean(enGuide.formation.workedParts))throw Error(`${id}: workedParts presence mismatch between id and en.`);
 if(Boolean(idGuide.formation.constraintNote)!==Boolean(enGuide.formation.constraintNote))throw Error(`${id}: constraintNote presence mismatch between id and en.`);
 if(idGuide.formation.tables.length!==enGuide.formation.tables.length)throw Error(`${id}: formation.tables count mismatch between id and en.`);
 idGuide.formation.tables.forEach((t,i)=>{
  if(t.rows.length!==enGuide.formation.tables[i].rows.length)throw Error(`${id}: table[${i}] row count mismatch between id and en.`);
 });
 const idCols=idGuide.examples.comparison.columns?.length??2;
 const enCols=enGuide.examples.comparison.columns?.length??2;
 if(idCols!==enCols)throw Error(`${id}: comparison column count mismatch between id and en.`);
 if(idGuide.examples.comparison.rows.length!==enGuide.examples.comparison.rows.length)throw Error(`${id}: comparison row count mismatch between id and en.`);
 if(idGuide.examples.traps.length!==enGuide.examples.traps.length)throw Error(`${id}: traps count mismatch between id and en.`);
 if(Boolean(idGuide.writing.starter)!==Boolean(enGuide.writing.starter))throw Error(`${id}: writing.starter presence mismatch between id and en.`);
 if(idGuide.cheatSheet.rules.length!==enGuide.cheatSheet.rules.length)throw Error(`${id}: cheatSheet.rules count mismatch between id and en.`);
}

async function loadCourseGuides(baseDir,files){
 const byLocale={id:new Map(),en:new Map()};
 const warnings=[];
 for(const file of files){
  if(!/^u\d{2}\.mjs$/u.test(file))throw Error(`Invalid grammar-v3 unit filename: ${file}`);
  const name=file.slice(0,-4);
  const [idMod,enMod]=await Promise.all([
   import(`../content/learn/${baseDir}/id/${name}.mjs`),
   import(`../content/learn/${baseDir}/en/${name}.mjs`),
  ]);
  const idEntries=idMod.default??{},enEntries=enMod.default??{};
  const idKeys=Object.keys(idEntries).sort(),enKeys=Object.keys(enEntries).sort();
  if(JSON.stringify(idKeys)!==JSON.stringify(enKeys)){
   throw Error(`Bilingual lesson ID mismatch in ${baseDir}/${file}: id=[${idKeys.join(',')}] vs en=[${enKeys.join(',')}]`);
  }
  for(const key of idKeys){
   if(byLocale.id.has(key))throw Error(`Duplicate ${baseDir} lesson ID: ${key}`);
   if(idEntries[key]?.id!==key||enEntries[key]?.id!==key)throw Error(`Lesson ID key mismatch for ${key} in ${baseDir}/${file}`);
   validateGuide(idEntries[key],'id',warnings);
   validateGuide(enEntries[key],'en',warnings);
   checkBilingualParity(idEntries[key],enEntries[key]);
   byLocale.id.set(key,idEntries[key]);
   byLocale.en.set(key,enEntries[key]);
  }
 }
 return {id:byLocale.id,en:byLocale.en,unitCount:files.length,warnings};
}

export async function loadGrammarV3Guides(){
 return loadCourseGuides('grammar-v3',unitFiles);
}

export async function loadN4GrammarV3Guides(){
 return loadCourseGuides('n4-grammar-v3',n4UnitFiles);
}

export async function loadN3GrammarV3Guides(){
 return loadCourseGuides('n3-grammar-v3',n3UnitFiles);
}

async function attachGuides(loader,course,locale='id'){
 const guides=await loader();
 const map=guides[locale];
 if(!map)throw Error(`Unsupported grammar-v3 locale: ${locale}`);
 let attached=0;
 const objectives=course.objectives.map(objective=>{
  const guide=map.get(objective.id);
  if(!guide)return objective;
  attached++;
  return {...objective,teaching:{...objective.teaching,guide:structuredClone(guide)}};
 });
 return {course:{...course,objectives},attached,warnings:guides.warnings};
}

export async function attachGrammarV3Guides(course,locale='id'){
 return attachGuides(loadGrammarV3Guides,course,locale);
}

export async function attachN4GrammarV3Guides(course,locale='id'){
 return attachGuides(loadN4GrammarV3Guides,course,locale);
}

export async function attachN3GrammarV3Guides(course,locale='id'){
 return attachGuides(loadN3GrammarV3Guides,course,locale);
}
