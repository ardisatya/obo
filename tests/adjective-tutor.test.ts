import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {LearnScriptContext} from '../src/LearnJapanese';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const base=(await loadAuthoredLessons()).find(x=>x.id==='G040')!;
const source=(await import('../content/learn/grammar-v2/'+'G040.mjs')).default;
const noop=()=>{};
async function render(script:'kana'|'kanji'='kanji',legacy=false,practice:any=null){
 const patch:any=structuredClone(source);if(legacy){delete patch.adjectivePages;delete patch.meaningPage;}
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lesson={...composeLessonV2(base,patch),...inventory.grammar.find((x:any)=>x.id==='G040'),questionCount:4,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}
it('composes adjective tutor pages with synced multi-format practice headings',()=>{
 const composed=composeLessonV2(base,source);
 const tutor=(composed.teaching as any).adjectivePages?.tutor;
 expect(tutor).toBeDefined();
 expect(composed.questions.map(q=>q.kind??'mcq')).toEqual(['mcq','mcq','star-order','production','production']);
 expect(tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(composed.questions.map(q=>q.id));
});
it('renders the seven-page tutor, four adjective rows, two form corrections and an ungraded task',async()=>{
 const html=await render(),text=html.replace(/<[^>]+>/gu,'');
 expect(html).toContain('data-adjective-tutor');expect(text).toContain('Ceritakan sifatnya dengan sopan.');expect(text).toContain('Predikat sopan');
 expect(text).toContain('Sopan atau akrab, sifatnya tetap utuh.');expect(html.match(/<del>/gu)).toHaveLength(2);expect(html).toContain('data-tone="sand"');
 expect(text).toContain('Deskripsikan rumah dan jendelanya.');expect(text).toContain('Unsur bantuan');expect(text).not.toContain('L1 pilih');
});
it('converts every adjective tutor field to Kana',async()=>{
 const html=await render('kana');expect(html).toContain('data-adjective-tutor');expect(html).not.toMatch(/\p{Script=Han}/u);
});
it('retains the legacy adjective composition when optional reference pages are absent',async()=>{
 const html=await render('kanji',true);expect(html).toContain('lesson-meaning-function');expect(html).not.toContain('data-adjective-tutor');
});
it('retains the prompt and count from a historical three-question snapshot',async()=>{
 const questions=base.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const html=await render('kanji',false,{id:'old',contextId:'G040',title:'Judul tersimpan',questions,answers:[],completed:false,score:null});
 expect(html).toContain('Soal 1 dari 3');expect(html).toContain('Jawab seluruh 3 soal');expect(html).toContain(questions[0].prompt);expect(html).not.toContain('Nyatakan harga tas.</h2>');
});
it.each([1,6])('accepts %i formula slots and decisions without fixed explanation quotas',n=>{
 const p:any=structuredClone(source);expect(p.adjectivePages).toBeDefined();const pages=p.adjectivePages,t=pages.tutor;
 t.formation.parts=Array.from({length:n},()=>structuredClone(t.formation.parts[0]));t.formation.worked.parts=Array.from({length:n},()=>t.formation.worked.parts[0]);
 pages.usage.steps=Array.from({length:n},()=>pages.usage.steps[0]);t.usage.titles=Array.from({length:n},()=>t.usage.titles[0]);
 t.usage.examples=[];t.summary.given=[];pages.comparison.mistakes=[];
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it.each([
 (p:any)=>p.meaningPage.layout='particles',
 (p:any)=>p.adjectivePages.tutor.formation.worked.parts.pop(),
 (p:any)=>p.adjectivePages.tutor.formation.headers.example='',
 (p:any)=>p.adjectivePages.tutor.usage.titles.pop(),
 (p:any)=>p.adjectivePages.tutor.practice.headings[0].questionId='G040-Q1',
 (p:any)=>p.adjectivePages.tutor.meaning.example.ja='この本は面白いです。',
 (p:any)=>p.adjectivePages.tutor.comparison.closingHeading='',
])('rejects malformed adjective authoring (%#)',damage=>{
 const p:any=structuredClone(source);expect(p.adjectivePages).toBeDefined();damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
