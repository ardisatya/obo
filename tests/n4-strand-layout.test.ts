import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,test,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {LanguageProvider} from '../src/language';
import type {LearnLesson} from '../src/learn-shared';

vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));

type Entry=Omit<LearnLesson,'questionCount'|'previousId'|'nextId'>&{questions:unknown[];strand:string};
const {default:grammar}=await import('../content/learn/n4/'+'grammar.mjs') as {default:Record<'id'|'en',Entry[]>};

const layouts:Record<string,string>={
 'Time, Aspect & Change':'time-aspect',
 'Ability, Plans & Intentions':'ability-plans',
 'Comparison & Quantity':'comparison-quantity',
 'Conditions, Reasons & Purpose':'clause-pairs',
 'Feelings & Perception':'word-change',
 'Information & Sentence Structure':'source-trace',
 'Interaction & Politeness':'politeness',
 'Verb Forms & Voice':'passive-voice',
};

const panelMarkers:Record<string,readonly string[]>={
 'source-trace':['source-trace-flow','source-trace-table','strand-example-grid','source-trace-uses','source-trace-comparison','source-trace-practice','source-trace-summary'],
 'politeness':['politeness-cards','politeness-form-table','politeness-context-rows','politeness-context-rows','politeness-matrix','politeness-practice','politeness-summary'],
 'passive-voice':['passive-perspectives','passive-form-flow','strand-example-grid','passive-context-rows','passive-context-rows','passive-voice-practice','passive-summary'],
};

const noop=()=>{};
const catalogs=(['id','en'] as const).flatMap(language=>Object.entries(layouts).map(([strand,layout])=>({language,strand,layout})));

test.each(catalogs)('renders the seven $layout pages for $strand ($language)',({language,strand,layout})=>{
 const mismatches:string[]=[];
 for(const entry of grammar[language].filter(entry=>entry.strand===strand)){
  const {questions,...objective}=entry;
  const lesson={...objective,questionCount:questions.length,previousId:null,nextId:null};
  const markup=renderToStaticMarkup(createElement(LanguageProvider,{language,children:createElement(GuidedLesson,{
   lesson,level:'N4',progress:{read:false,completed:false,best:null,latest:null},
   busy:false,active:true,practice:null,focusRequest:0,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
  })}));
  const panels=markup.split(/(?=<section [^>]*data-lesson-panel="[0-6]")/u).slice(1);
  const markers=panelMarkers[layout];
  if(!markup.includes(`data-strand-lesson="${layout}"`)||!markup.includes(`${layout}-practice`)||panels.length!==7||
     markers?.some((marker,index)=>!panels[index].includes(marker))){
   mismatches.push(entry.id);
  }
 }
 expect(mismatches).toEqual([]);
});
