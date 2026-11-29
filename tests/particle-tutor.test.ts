import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {LearnScriptContext} from '../src/LearnJapanese';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import source from '../content/learn/grammar-v2/G033.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const base=(await loadAuthoredLessons()).find(x=>x.id==='G033')!;
const noop=()=>{};
async function render(script:'kana'|'kanji'='kanji',legacy=false,practice:any=null,alternative=false){
 const patch:any=structuredClone(source);if(legacy)delete patch.particlePages.tutor;
 if(alternative)patch.particlePages.comparison.mistakes.push({kind:'alternative',label:'Penyesuaian konteks',wrong:'母[はは]は来[き]ます。',right:'母[はは]が来[き]ます。',reason:'Gunakan が untuk memperkenalkan orang yang ditanyakan.'});
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lesson={...composeLessonV2(base,patch),...inventory.grammar.find((x:any)=>x.id==='G033'),questionCount:4,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}
it('loads the particles tutor without changing any scored question',()=>{
 const lesson=composeLessonV2(base,source);
 expect((lesson.teaching as any).particlePages.tutor).toBeDefined();
 expect(lesson.questions.map(q=>q.kind??'mcq')).toEqual(['mcq','mcq','star-order','production','production']);
 expect((lesson.teaching as any).particlePages.tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(lesson.questions.map(q=>q.id));
});
it('renders the missing meaning and formation pages from their new mockups',async()=>{
 const html=await render(),text=html.replace(/<[^>]+>/gu,'');
 expect(text).toContain('Ibu saya yang akan datang.');expect(html).toContain('particle-tutor-concept');
 expect(text).toContain('Subjek adalah orang yang melakukan tindakan pada contoh ini.');
 expect(html).toContain('sentence-tutor-worked');expect(text).not.toContain('LAMPU RUANGAN');expect(text).not.toContain('Selalu 誰');
});
it('still accepts the five-page tutor when the optional meaning and formation are absent',()=>{
 const p:any=structuredClone(source);delete p.particlePages.tutor.meaning;delete p.particlePages.tutor.formation;
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it('shows a valid contextual alternative without marking its sentence wrong',async()=>{
 const html=await render('kanji',false,null,true);
 const alternative=html.match(/<article[^>]*data-correction-kind="alternative"[\s\S]*?<\/article>/u)?.[0];
 expect(alternative).toContain('Penyesuaian konteks');expect(alternative).not.toContain('<del>');expect(alternative).not.toContain('Keliru');
 expect(html).toContain('Unsur bantuan');expect(html).toContain('orang yang melakukan tugas');expect(html).not.toContain('L1 pilih');
});
it('converts all five particles tutor pages to Kana',async()=>{
 const html=await render('kana');expect(html).toContain('data-particle-tutor');expect(html).not.toMatch(/\p{Script=Han}/u);
});
it('keeps the original particle renderer when tutor data is absent',async()=>{
 const html=await render('kanji',true);expect(html).toContain('particle-boundary-cases');expect(html).not.toContain('data-particle-tutor');
});
it.each([1,6])('accepts %i authored decisions and optional empty teaching lists',n=>{
 const p:any=structuredClone(source),t=p.particlePages.tutor;
 p.particlePages.usage.steps=Array.from({length:n},()=>p.particlePages.usage.steps[0]);t.usage.titles=Array.from({length:n},()=>t.usage.titles[0]);
 t.usage.examples=[];t.summary.given=[];p.particlePages.comparison.mistakes=[];
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it('retains a historical snapshot prompt and its three-question count',async()=>{
 const questions=base.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const html=await render('kanji',false,{id:'old',contextId:'G033',title:'Judul tersimpan',questions,answers:[],completed:false,score:null});
 expect(html).toContain('Soal 1 dari 3');expect(html).toContain('Jawab seluruh 3 soal');expect(html).toContain(questions[0].prompt);expect(html).not.toContain('Siapa yang akan datang?</h2>');
});
it.each([
 (p:any)=>p.particlePages.tutor.usage.titles.pop(),
 (p:any)=>p.particlePages.tutor.practice.headings[0].questionId='G033-Q1',
 (p:any)=>p.particlePages.tutor.summary.reminder.ja='母が来ます。',
 (p:any)=>p.particlePages.tutor.summary.given[0].translation='',
 (p:any)=>p.particlePages.comparison.mistakes.push({kind:'invalid',wrong:'あ',right:'い',reason:'Contoh.'}),
 (p:any)=>p.particlePages.tutor.meaning.contrast.body='',
 (p:any)=>p.particlePages.tutor.meaning.example.ja='母が来ます。',
 (p:any)=>p.particlePages.tutor.formation.parts=[],
 (p:any)=>p.particlePages.tutor.formation.worked.parts.pop(),
])('rejects malformed particles tutor data (%#)',damage=>{
 const p:any=structuredClone(source);expect(p.particlePages.tutor).toBeDefined();damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
