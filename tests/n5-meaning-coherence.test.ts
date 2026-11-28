import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFile} from 'node:fs/promises';
import {expect,test,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {LearnScriptContext} from '../src/LearnJapanese';
import {LanguageProvider} from '../src/language';
import {loadGrammarLessons} from '../scripts/grammar-v2.mjs';

vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));

const {auditN5GrammarQuality}=await import('../scripts/'+'audit-n5-grammar-quality.mjs') as {
 auditN5GrammarQuality:()=>Promise<{stats:{total:number;byStrand:Record<string,number>};issues:string[]}>;
};

const lessons=await loadGrammarLessons();
const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
const metaById=new Map<string,any>(inventory.grammar.map((item:any)=>[item.id,item]));
const noop=()=>{};

function renderLesson(id:string,language:'id'|'en'='id'){
 const source=lessons.find(item=>item.id===id)!;
 const lesson={...source,...metaById.get(id),questionCount:4,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(
  LanguageProvider,
  {language,children:createElement(LearnScriptContext.Provider,{value:'kanji',children:createElement(GuidedLesson,{
   lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice:null,focusRequest:0,script:'kanji',scriptBusy:false,
   onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
  })})},
 ));
}

test('passes the full 132-lesson N5 grammar quality audit across all 6 strands (ID + EN)',async()=>{
 const {stats,issues}=await auditN5GrammarQuality();
 expect(stats.total).toBe(132);
 expect(Object.keys(stats.byStrand).sort()).toEqual([
  'Adjectives',
  'Demonstratives',
  'Particles',
  'Sentence patterns',
  'Time & counters',
  'Verb forms / syntax',
 ]);
 expect(issues).toEqual([]);
});

test('keeps G111 and G112 Meaning examples as complete sentences matching their explanations',()=>{
 for(const [id,expectedPhrase] of [['G111','選[えら]びました。'],['G112','勉強[べんきょう]します。']] as const){
  const lesson=lessons.find(item=>item.id===id)!;
  const pages=(lesson.teaching as any).adjectivePages;
  expect(pages.tutor.meaning.example.ja).toContain(expectedPhrase);
  expect((lesson.teaching as any).meaningPage.example.ja).toBe(pages.tutor.meaning.example.ja);
  expect(pages.tutor.meaning.explanation).toContain('Pada contoh di atas');
 }
});

test('renders concise Japanese header pills without raw formula brackets across all 6 N5 strands',()=>{
 for(const id of ['G007','G015','G018','G040','G057','G103']){
  const html=renderLesson(id);
  const pill=html.match(/<p class="strand-pattern">([\s\S]*?)<\/p>/u)?.[1]??'';
  const plain=pill.replace(/<rt>[^<]*<\/rt>/gu,'').replace(/<[^>]+>/gu,'').trim();
  expect(plain.length).toBeGreaterThan(0);
  expect(plain.length).toBeLessThan(32);
  expect(plain).not.toMatch(/[\[\]{}]/u);
 }
});

test('unifies Meaning explanation boxes and 2-column Summary grids across all 6 N5 strands',async()=>{
 for(const id of ['G007','G015','G018','G040','G057','G103']){
  const html=renderLesson(id);
  const meaningPanel=html.match(/<section[^>]*data-lesson-panel="0"[\s\S]*?<\/section>/u)?.[0]??'';
  expect(meaningPanel).toMatch(/lesson-meaning-example[\s\S]*?<div class="tutor-note/u);
  expect(html).toContain('tutor-summary-grid');
  expect(html).toContain('tutor-summary-recap');
 }
 const particleCss=await readFile('src/particle-pages.css','utf8');
 expect(particleCss).toContain('.guided-lesson[data-particle-tutor] .tutor-examples article>.tutor-quote');
 expect(particleCss).toContain('background:var(--sky)');
});
