import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {readFile} from 'node:fs/promises';
import GuidedLesson from '../src/LearnLesson';
import {LearnScriptContext} from '../src/LearnJapanese';
import {loadGrammarLessons} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import type {LearnLesson,LearnPractice} from '../src/learn-shared';

vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const noop=()=>{};
async function render(practice:LearnPractice|null=null,script:'kanji'|'kana'='kanji',legacy=false){
 const source=(await loadGrammarLessons()).find(x=>x.id==='G103')!;
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lesson:LearnLesson={...source,...inventory.grammar.find((x:{id:string})=>x.id==='G103'),questionCount:4,previousId:null,nextId:null};
 if(legacy&&lesson.teaching.version===2)delete lesson.teaching.verbPages?.tutor;
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,
  onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}

it('keeps a historical three-question snapshot and its own unanswered position/count',async()=>{
 const old=(await loadAuthoredLessons()).find(x=>x.id==='G103')!;
 const questions=old.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const practice:LearnPractice={id:'historical',contextId:'G103',title:'Judul lama',questions,answers:[{questionId:questions[0].id,optionId:questions[0].options[0].id,correct:true,correctOptionId:questions[0].options[0].id,explanation:'Pembahasan tersimpan.'}],completed:false,score:null};
 const html=await render(practice);
 expect(questions).toHaveLength(3);expect(html).toContain('Soal 2 dari 3');expect(html).toContain(questions[1].prompt);
 expect(html).toContain('Jawab seluruh 3 soal di Latihan');expect(html).not.toContain('Soal 1 dari 4');expect(html).not.toContain('Keinginanmu untuk liburan');
 expect(html).not.toContain('Pembahasan tersimpan.');
});

it('renders authored tutor prose and writing aids in Kana without leaking readings markup',async()=>{
 const html=await render(null,'kana');
 expect(html).toContain('しょうせつ');expect(html).toContain('りゅうがくする');expect(html).not.toMatch(/\p{Script=Han}/u);
 expect(html).not.toContain('[しょうせつ]');expect(html).toContain('learn-inline-strong');expect(html).toContain('Karena ini catatan pribadi');
});

it('retains the old verb reference composition when optional tutor data is absent',async()=>{
 const html=await render(null,'kanji',true);
 expect(html).toContain('verb-group-table');expect(html).not.toContain('data-verb-tutor');expect(html).not.toContain('tutor-worked');
});
