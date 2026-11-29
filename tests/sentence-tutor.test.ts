import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {LearnScriptContext} from '../src/LearnJapanese';
import {composeLessonV2,loadGrammarLessons} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import source from '../content/learn/grammar-v2/G115.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const base=(await loadAuthoredLessons()).find(x=>x.id==='G115')!;
const noop=()=>{};
async function render(script:'kana'|'kanji'='kanji',legacy=false,practice:any=null){
 const patch=structuredClone(source);if(legacy)delete patch.sentencePages.tutor;
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lesson={...composeLessonV2(base,patch),...inventory.grammar.find((x:any)=>x.id==='G115'),questionCount:4,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}
it('loads balanced tutor copy while preserving all scored questions',()=>{
 const lesson=composeLessonV2(base,source);
 expect(lesson.title).toBe('Membandingkan dua hal');
 expect((lesson.teaching as any).sentencePages.tutor).toBeDefined();
 expect((lesson.teaching as any).sentencePages.tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(lesson.questions.map(q=>q.id));
});
it('provides a complete tutor for every Sentence patterns lesson',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lessons=new Map((await loadGrammarLessons()).map(lesson=>[lesson.id,lesson.teaching]));
 const entries:( {id:string;strand:string} )[]=inventory.grammar;
 const ids=entries.filter(entry=>entry.strand==='Sentence patterns').map(entry=>entry.id);
 expect(ids.length).toBeGreaterThan(0);
 expect(ids.filter(id=>{
  const teaching=lessons.get(id);
  return teaching?.version!==2||teaching.meaningPage?.layout!=='sentence-patterns'||!teaching.sentencePages?.tutor;
 })).toEqual([]);
});
it.each(['G057','G072'])('keeps sentence tutor practice headings aligned for %s',async(id)=>{
 const patch=(await import('../content/learn/grammar-v2/'+id+'.mjs')).default;
 const authored=(await loadAuthoredLessons()).find(x=>x.id===id)!;
 const lesson=composeLessonV2(authored,patch);
 expect((lesson.teaching as any).sentencePages.tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(lesson.questions.map(q=>q.id));
 expect(lesson.questions.length).toBeGreaterThanOrEqual(4);
});
it('renders sentence-frame teaching, contextual corrections and writing aids in Kana',async()=>{
 const html=await render('kana');
 expect(html).toContain('sentence-tutor-formula');expect(html).toContain('data-correction-kind="alternative"');expect(html).toContain('data-correction-kind="context"');
 expect(html).toContain('Unsur bantuan');expect(html).not.toMatch(/\p{Script=Han}/u);expect(html).not.toContain('pemenang');expect(html).not.toContain('L1 pilih');
});
it('uses the original reference composition without the optional tutor payload',async()=>{
 const html=await render('kanji',true);expect(html).toContain('demonstrative-formation-table');expect(html).not.toContain('data-sentence-tutor');
});
it.each([1,5])('keeps sentence tutor lists flexible for %i items',n=>{
 const p=structuredClone(source),t=p.sentencePages.tutor;
 t.formation.parts=Array.from({length:n},()=>structuredClone(t.formation.parts[0]));
 t.formation.worked.parts=Array.from({length:n},()=>t.formation.worked.parts[0]);
 t.formation.turns=Array.from({length:n},()=>structuredClone(t.formation.turns[0]));
 p.sentencePages.usage.steps=Array.from({length:n},()=>p.sentencePages.usage.steps[0]);
 t.usage.titles=Array.from({length:n},()=>t.usage.titles[0]);
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it('keeps a historical three-question snapshot and its own saved prompt/count',async()=>{
 const questions=base.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const html=await render('kanji',false,{id:'old',contextId:'G115',title:'Judul tersimpan',questions,answers:[],completed:false,score:null});
 expect(html).toContain('Soal 1 dari 3');expect(html).toContain('Jawab seluruh 3 soal');expect(html).toContain(questions[0].prompt);expect(html).not.toContain('Suhu hari ini dan kemarin');
});
it.each([
 (p:any)=>p.sentencePages.tutor.formation.parts=[],(p:any)=>p.sentencePages.tutor.formation.worked.parts[0]='重いです。',
 (p:any)=>p.sentencePages.tutor.usage.titles.pop(),(p:any)=>p.sentencePages.tutor.practice.headings[0].questionId='G115-Q1',
 (p:any)=>p.sentencePages.comparison.mistakes[1].kind='invalid',
])('rejects malformed or unannotated tutor fields (%#)',damage=>{
 const p=structuredClone(source);damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
