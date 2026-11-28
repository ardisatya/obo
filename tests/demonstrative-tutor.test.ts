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
const source=(await import('../content/learn/grammar-v2/'+'G007.mjs')).default;
const authored=await loadAuthoredLessons();
const base=authored.find(x=>x.id==='G007')!;
const noop=()=>{};
async function render(script:'kana'|'kanji'='kanji',legacy=false,practice:any=null,id='G007'){
 const patch:any=structuredClone(id==='G007'?source:(await import('../content/learn/grammar-v2/'+id+'.mjs')).default);
 if(legacy)delete patch.demonstrativePages.tutor;
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const lesson={...composeLessonV2(authored.find(lesson=>lesson.id===id)!,patch),...inventory.grammar.find((x:any)=>x.id===id),questionCount:4,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}
it('composes demonstrative tutor pages without changing any scored question',()=>{
 expect((composeLessonV2(base,source).teaching as any).demonstrativePages.tutor).toBeDefined();
 expect(createHash('sha256').update(JSON.stringify(source.questions)).digest('hex')).toBe('120341e4ed56f7fa035c5d8ed2e030cd7625589d2768fee8024b8c9fc05d4813');
});
it.each([
 ['G009','acbb5644c93aa22e1b6480089c5f3921eb8311551bc8238d781e16249d2eabc2'],
 ['G010','8fd6a2785838af34926f674248837955cbe05b8171fe9d6f889ffccec1650ad2'],
 ['G012','e0d0b9d5780047700e47430ccae3d38764b73d140ea7647a0014b192253732b9'],
 ['G055','e0430ec2dcb9f9ee976aaa7d2c0a4993d637d391bbf1b9c31381f9693fb69a9f'],
 ['G130','7ecd07906cb05c7bbe2253bbbb50d0b1097e8b8a417bd1e9cd276e687acbdbbd'],
])('composes the balanced tutor and preserves the scored questions for %s',async(id,questionHash)=>{
 const patch=(await import('../content/learn/grammar-v2/'+id+'.mjs')).default;
 const lesson=composeLessonV2(authored.find(lesson=>lesson.id===id)!,patch);
 const tutor=lesson.teaching.version===2?lesson.teaching.demonstrativePages?.tutor:undefined;
 expect(tutor).toBeDefined();
 expect(tutor?.practice.headings.map(heading=>heading.questionId)).toEqual(lesson.questions.map(question=>question.id));
 expect(createHash('sha256').update(JSON.stringify(patch.questions)).digest('hex')).toBe(questionHash);
});
it('renders alternative spatial choices without addition operators and preserves grammatical context alternatives',async()=>{
 const html=await render(),text=html.replace(/<[^>]+>/gu,'');
 expect(html).toContain('data-demonstrative-tutor');expect(text).toContain('Pilih kata tunjuk dari posisimu.');
 const concept=html.match(/<ol[^>]*demonstrative-tutor-concept[\s\S]*?<\/ol>/u)?.[0];expect(concept).toBeDefined();expect(concept).not.toContain('<svg');
 expect(html).not.toContain('<del>');expect(text).toContain('Kalimat awal gramatikal untuk posisi lain.');expect(text).toContain('Buku tidak berpindah.');
 expect(html).toContain('tutor-closing-examples');expect(text).toContain('Kenalkan dua barang dari posisimu.');expect(text).not.toContain('L1 pilih');
});
it('converts question context and closing examples along with all tutor content to Kana',async()=>{
 const html=await render('kana');expect(html).toContain('data-demonstrative-tutor');expect(html).not.toMatch(/\p{Script=Han}/u);
});
it.each([
 ['G010','どのノートですか。','Buku catatan yang mana?','このノートです。','Buku catatan ini.'],
 ['G012','教室はどこですか。','Ruang kelasnya di mana?','あそこです。','Di sana.'],
])('pairs each speaker’s line and translation in the meaning and summary of %s',async(id,question,questionTranslation,answer,answerTranslation)=>{
 const html=await render('kanji',false,null,id);
 const dialogues=html.match(/<ol class="tutor-quote tutor-quote-dialogue [^"]+"[^>]*>[\s\S]*?<\/ol>/gu)??[];
 expect(dialogues).toHaveLength(2);
 for(const dialogue of dialogues){
  const turns=dialogue.match(/<li[^>]*>[\s\S]*?<\/li>/gu)??[];
  expect(turns).toHaveLength(2);
  expect(turns[0]).toContain(question);
  expect(turns[0]).toContain(questionTranslation);
  expect(turns[1]).toContain(answer);
  expect(turns[1]).toContain(answerTranslation);
  expect(dialogue).not.toMatch(/[AB][:：]/u);
 }
});
it('keeps the original demonstrative reference renderer when tutor is absent',async()=>{
 const html=await render('kanji',true);expect(html).toContain('demonstrative-formation-table');expect(html).not.toContain('data-demonstrative-tutor');
});
it('keeps a historical three-question snapshot prompt and its real count',async()=>{
 const questions=base.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const html=await render('kanji',false,{id:'old',contextId:'G007',title:'Judul tersimpan',questions,answers:[],completed:false,score:null});
 expect(html).toContain('Soal 1 dari 3');expect(html).toContain('Jawab seluruh 3 soal');expect(html).toContain(questions[0].prompt);expect(html).not.toContain('Di tangan siapa payungnya?</h2>');
});
it.each([1,6])('accepts %i authored slots/decisions and empty optional closing examples',n=>{
 const p:any=structuredClone(source);expect(p.demonstrativePages.tutor).toBeDefined();const pages=p.demonstrativePages,t=pages.tutor;
 t.formation.parts=Array.from({length:n},()=>structuredClone(t.formation.parts[0]));t.formation.worked.parts=Array.from({length:n},()=>t.formation.worked.parts[0]);
 pages.usage.steps=Array.from({length:n},()=>pages.usage.steps[0]);t.usage.titles=Array.from({length:n},()=>t.usage.titles[0]);
 t.usage.examples=[];t.summary.given=[];t.comparison.closingExamples=[];pages.comparison.mistakes=[];
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it.each([
 (p:any)=>p.demonstrativePages.tutor.formation.worked.parts.pop(),
 (p:any)=>p.demonstrativePages.tutor.formation.questionContext='',
 (p:any)=>p.demonstrativePages.tutor.usage.titles.pop(),
 (p:any)=>p.demonstrativePages.tutor.practice.headings[0].questionId='G007-Q1',
 (p:any)=>p.demonstrativePages.tutor.meaning.example.ja='これは先生のペンです。',
 (p:any)=>p.demonstrativePages.tutor.comparison.closingExamples[0].ja='これは本です。',
 (p:any)=>p.demonstrativePages.tutor.comparison.closingExamples[0].translation='',
])('rejects malformed demonstrative tutor authoring (%#)',damage=>{
 const p:any=structuredClone(source);expect(p.demonstrativePages.tutor).toBeDefined();damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
