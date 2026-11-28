import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,test,vi} from 'vitest';
import {AbilityPlansFormation} from '../src/AbilityPlansPanels';
import {LanguageProvider} from '../src/language';
import type {LearnLesson} from '../src/learn-shared';
import {informationParts} from '../src/SourceTracePanels';
import {TimeAspectMeaning} from '../src/TimeAspectPanels';

vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));

type Entry=Omit<LearnLesson,'questionCount'|'previousId'|'nextId'>&{questions:unknown[];strand:string};
const {default:grammar}=await import('../content/learn/n4/'+'grammar.mjs') as {default:Record<'id'|'en',Entry[]>};

const stripRuby=(text='')=>text.replace(/\[[^\]]+\]/gu,'');
const normalizeJa=(text='')=>stripRuby(text).replace(/[。！？、]/gu,'');
const firstQuotedClause=(text='')=>{
 const matches=[...stripRuby(text).matchAll(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー、。！？「」]{6,}/gu)]
  .map(match=>match[0].replace(/^[、。！？「」]+|[、。！？「」]+$/gu,''))
  .filter(clause=>clause.length>=6&&!clause.includes('〜'));
 return matches[0]??null;
};

for(const language of ['id','en'] as const){
 test(`keeps Time, Aspect & Change Meaning examples synced with timelines (${language})`,()=>{
  const issues:string[]=[];
  for(const entry of grammar[language].filter(item=>item.strand==='Time, Aspect & Change')){
   const guide=entry.teaching?.timeAspect;
   if(!guide?.meaningExample){issues.push(`${entry.id}: missing timeAspect.meaningExample`);continue;}
   const rendered=renderToStaticMarkup(createElement(LanguageProvider,{language,children:createElement(TimeAspectMeaning,{guide,teaching:entry.teaching!})}));
   const expectedJa=stripRuby(guide.meaningExample.ja);
   const strippedRendered=rendered.replace(/<rt>[^<]*<\/rt>/gu,'').replace(/<[^>]+>/gu,'');
   if(!strippedRendered.includes(expectedJa))issues.push(`${entry.id}: rendered Meaning missing meaningExample`);
   if(guide.meaningExample.ja===entry.teaching!.examples[0].ja)issues.push(`${entry.id}: meaningExample should stay distinct from Examples[0]`);
  }
  expect(issues).toEqual([]);
 });

 test(`keeps Interaction & Politeness and Verb Forms & Voice Meaning notes synced with cards (${language})`,()=>{
  const issues:string[]=[];
  for(const entry of grammar[language].filter(item=>item.strand==='Interaction & Politeness'||item.strand==='Verb Forms & Voice')){
   const t=entry.teaching!;
   const displayed=t.politeness?t.politeness.tones.map(tone=>tone.ja):[t.contrast.left.ja,t.contrast.right.ja];
   const joined=displayed.map(normalizeJa).join(' || ');
   const leadQuote=firstQuotedClause(t.meaning);
   if(leadQuote&&!joined.includes(normalizeJa(leadQuote))){
    issues.push(`${entry.id}: meaning quotes "${leadQuote}" not in Meaning cards`);
   }
  }
  expect(issues).toEqual([]);
 });

 test(`keeps Information & Sentence Structure TraceFlow, examples[0], and meaning synced (${language})`,()=>{
  const issues:string[]=[];
  for(const entry of grammar[language].filter(item=>item.strand==='Information & Sentence Structure')){
   const t=entry.teaching!;
   if(t.sourceTrace)continue;
   const parts=informationParts[entry.id];
   const ex0=normalizeJa(t.examples[0].ja);
   if(!parts){issues.push(`${entry.id}: missing informationParts`);continue;}
   for(const [field,val] of [['basis',parts.basis],['content',parts.content],['marker',parts.marker]] as const){
    if(val&&!ex0.includes(normalizeJa(val)))issues.push(`${entry.id}: informationParts.${field} ("${stripRuby(val)}") not in examples[0]`);
   }
   const leadQuote=firstQuotedClause(t.meaning);
   if(leadQuote&&!ex0.includes(normalizeJa(leadQuote))){
    issues.push(`${entry.id}: meaning quotes "${leadQuote}" not in examples[0]`);
   }
  }
  expect(issues).toEqual([]);
 });

 test(`keeps Feelings & Perception Meaning highlights and quotes synced (${language})`,()=>{
  const issues:string[]=[];
  for(const entry of grammar[language].filter(item=>item.strand==='Feelings & Perception')){
   const t=entry.teaching!,guide=t.wordChange!;
   const ja=guide.meaning.ja;
   const hasCtx=guide.highlights.context.some(phrase=>ja.includes(phrase));
   const hasFoc=guide.highlights.focus.some(phrase=>ja.includes(phrase));
   if(!hasCtx||!hasFoc)issues.push(`${entry.id}: highlight missing on wordChange.meaning.ja`);
   const leadQuote=firstQuotedClause(t.meaning);
   if(leadQuote&&!normalizeJa(ja).includes(normalizeJa(leadQuote))){
    issues.push(`${entry.id}: meaning quotes "${leadQuote}" not in wordChange.meaning`);
   }
  }
  expect(issues).toEqual([]);
 });

 test(`keeps Ability, Plans & Intentions Meaning quotes and Formation branch counts synced (${language})`,()=>{
  const issues:string[]=[];
  for(const entry of grammar[language].filter(item=>item.strand==='Ability, Plans & Intentions')){
   const t=entry.teaching!,guide=t.abilityPlans!;
   if(guide.formation.labels.length!==t.formation.rows.length){
    issues.push(`${entry.id}: formation labels (${guide.formation.labels.length}) != rows (${t.formation.rows.length})`);
   }
   const rendered=renderToStaticMarkup(createElement(LanguageProvider,{language,children:createElement(AbilityPlansFormation,{guide,teaching:t})}));
   if(!rendered.includes(`data-branches="${t.formation.rows.length}"`)){
    issues.push(`${entry.id}: Formation missing data-branches="${t.formation.rows.length}"`);
   }
   const leadQuote=firstQuotedClause(t.meaning);
   if(leadQuote&&!normalizeJa(t.examples[0].ja).includes(normalizeJa(leadQuote))){
    issues.push(`${entry.id}: meaning quotes "${leadQuote}" not in examples[0]`);
   }
  }
  expect(issues).toEqual([]);
 });
}
