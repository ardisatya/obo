import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {VerbTutorMeaning,VerbTutorFormation,VerbTutorUsage,VerbTutorComparison,VerbTutorSummary} from '../src/VerbTutorPanels';
import {VerbFormation,VerbMeaning} from '../src/VerbPanels';
import source from '../content/learn/grammar-v2/G103.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const render=renderToStaticMarkup;

it.each([1,2,4,5,8,12])('keeps all %i authored explanation/transformation items in one uncapped sequence',n=>{
 const data=structuredClone(source) as any,v=data.verbPages;
 data.meaningPage.parts=Array.from({length:n},(_,i)=>({form:`${i+1}`,label:`Makna ${i+1}`}));
 v.tutor.formation.worked=Array.from({length:n},(_,i)=>({form:`${i+1}`,label:`Langkah ${i+1}`}));
 for(const html of [render(createElement(VerbTutorMeaning,{data:data.meaningPage,tutor:v.tutor})),render(createElement(VerbMeaning,{data:data.meaningPage}))]){
  expect(html).toContain(`Makna ${n}`);expect(html).toContain(`--verb-columns:${n}`);expect(html).toContain('single-row-track');
 }
 const html=render(createElement(VerbTutorFormation,{data:v}));
 expect(html).toContain(`Langkah ${n}`);expect(html.match(/aria-label="menjadi"/g)??[]).toHaveLength(n-1);
 expect(html).not.toContain('data-flow="stacked"');expect(html).toContain('single-row-track');
});

it('omits optional empty sections and their headings instead of rendering empty furniture',()=>{
 const data=structuredClone(source) as any,v=data.verbPages;
 v.formation.groups=[];v.formation.variants=[];v.comparison.mistakes=[];v.tutor.usage.examples=[];v.tutor.summary.given=[];
 for(const html of [render(createElement(VerbFormation,{data:v.formation})),render(createElement(VerbTutorFormation,{data:v}))])expect(html).not.toContain('verb-variant-table');
 expect(render(createElement(VerbTutorFormation,{data:v}))).not.toContain(v.tutor.formation.variantsHeading);
 expect(render(createElement(VerbTutorComparison,{data:v}))).not.toContain(v.comparison.mistakesHeading);
 expect(render(createElement(VerbTutorUsage,{data:v}))).not.toContain(v.tutor.usage.examplesHeading);
 const summary=render(createElement(VerbTutorSummary,{data:v,meaning:data.meaningPage,id:data.id,draft:'',onDraft:()=>{},completed:false,questionCount:4}));
 expect(summary).not.toContain('Unsur bantuan');expect(summary).toContain('Kalimatmu');expect(summary).toContain('Periksa sendiri');
});

it('uses neutral or authored formation headers instead of assuming ます or たい',()=>{
 const data=structuredClone(source) as any,v=data.verbPages;
 expect(render(createElement(VerbFormation,{data:v.formation}))).not.toContain('＋ たいです');
 expect(render(createElement(VerbTutorFormation,{data:v}))).toContain('Bentuk awal');
 v.tutor.formation.headers={verb:'Bentuk kamus',stem:'Dasar yang dipakai',result:'Bentuk sopan'};
 const html=render(createElement(VerbTutorFormation,{data:v}));
 for(const text of Object.values(v.tutor.formation.headers))expect(html).toContain(text as string);
});
