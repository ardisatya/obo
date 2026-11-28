import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const base=await loadAuthoredLessons(),inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8')),noop=()=>{};
it.each(['G013','G018'])('keeps %s Time & counters out of the shared single-row policy',async id=>{
 const patch=(await import('../content/learn/grammar-v2/'+id+'.mjs')).default;
 const lesson={...composeLessonV2(base.find(x=>x.id===id)!,patch),...inventory.grammar.find((x:any)=>x.id===id),questionCount:4,previousId:null,nextId:null};
 const html=renderToStaticMarkup(createElement(GuidedLesson,{lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice:null,focusRequest:0,script:'kanji',scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop}));
 expect(html).not.toContain('single-row-track');expect(html).not.toContain('sequence-scroll-hint');
 expect(html).toContain('time-tutor-timeline');
});
