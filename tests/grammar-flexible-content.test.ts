import {expect,it} from 'vitest';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import source from '../content/learn/grammar-v2/G103.mjs';
const base=(await loadAuthoredLessons()).find(x=>x.id==='G103')!;
const repeated=<T>(item:T,n:number)=>Array.from({length:n},()=>structuredClone(item));

it.each([1,2,5,12])('accepts %i explanatory items without inheriting G103 quotas',n=>{
 const p=structuredClone(source) as any,v=p.verbPages,t=v.tutor;
 p.meaningPage.parts=repeated(p.meaningPage.parts[0],n);
 p.visual.items=repeated(p.visual.items[0],n);p.decisions.steps=repeated(p.decisions.steps[0],n);
 p.comparison.rows=repeated(p.comparison.rows[0],n);
 p.formation.rows=repeated(p.formation.rows[0],n);
 p.summary=Array.from({length:n},(_,i)=>`Poin bermakna ${i+1}.`);
 p.production.given=repeated(p.production.given[0],n);p.production.rubric=repeated(p.production.rubric[0],n);
 v.formation.groups=repeated(v.formation.groups[0],n);v.formation.variants=repeated(v.formation.variants[0],n);
 t.formation.worked=repeated(t.formation.worked[0],n);t.formation.rows=repeated(t.formation.rows[0],n);
 v.usage.steps=repeated(v.usage.steps[0],n);t.usage.titles=repeated(t.usage.titles[0],n);
 t.usage.examples=repeated(t.usage.examples[0],n);v.comparison.rows=repeated(v.comparison.rows[0],n);v.comparison.mistakes=repeated(v.comparison.mistakes[0],n);
 v.summary.points=repeated(v.summary.points[0],n);t.summary.given=repeated(t.summary.given[0],n);t.summary.rubric=repeated(t.summary.rubric[0],n);
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});

it('allows optional sections to be empty without manufacturing filler',()=>{
 const p=structuredClone(source) as any,v=p.verbPages;
 v.formation.groups=[];v.formation.variants=[];v.comparison.mistakes=[];
 v.tutor.usage.examples=[];v.tutor.summary.given=[];p.mistakes=[];
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});

it('accepts longer coherent readings and dialogue while keeping three example kinds',()=>{
 const p=structuredClone(source) as any;
 p.examples[1].ja+='\nA：何[なに]をしたいですか。\nB：本[ほん]を読[よ]みたいです。\nA：いいですね。';
 p.examples[2].ja+='本[ほん]を読[よ]みたいです。';
 p.verbPages.examples.dialogue.turns=repeated(p.verbPages.examples.dialogue.turns[0],6);
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});

it('composes the actual G019 draft with ten formation rows',async()=>{
 const file='../content/learn/grammar-v2/G019.mjs',p=(await import(file)).default;
 const prior=(await loadAuthoredLessons()).find(x=>x.id==='G019')!;
 expect(p.verbPages.tutor.formation.rows.length).toBeGreaterThan(8);
 expect(()=>composeLessonV2(prior,p)).not.toThrow();
});

it.each([
 (p:any)=>p.questions.pop(),(p:any)=>p.questions[0].options.pop(),(p:any)=>p.questions[0].feedback.pop(),
 (p:any)=>p.examples.pop(),(p:any)=>p.examples[1].kind='sentence',
 (p:any)=>p.verbPages.tutor.usage.titles.pop(),(p:any)=>p.verbPages.tutor.formation.worked=[],
 (p:any)=>p.verbPages.formation.variants[0].ja='行きたいです。',
 (p:any)=>p.verbPages.tutor.summary.rubric[0]=7,
])('still rejects malformed content or changed learning contracts (%#)',damage=>{
 const p=structuredClone(source);damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
