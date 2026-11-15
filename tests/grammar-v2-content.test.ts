import {expect,it} from 'vitest';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
import {loadGrammarLessons,composeLessonV2,validateLessonV2,grammarSourceIdentity} from '../scripts/grammar-v2.mjs';
import {compileCourse} from '../scripts/learn-content.mjs';
import {buildLearnPreview} from '../scripts/build-learn-preview.mjs';
import {displayLearnText} from '../src/learn-script';

it('composes sentence-pattern reference pages and rejects missing or unannotated nested content',async()=>{
 const lesson=(await loadGrammarLessons()).find(x=>x.id==='G115')!;
 expect(lesson.title).toBe('Membandingkan dengan AはBより～');
 const teaching=lesson.teaching as any,pages=teaching.sentencePages;
 expect(teaching.meaningPage.layout).toBe('sentence-patterns');expect(teaching.concept.visual.items.map((x:any)=>x.form)).toEqual(['東京[とうきょう]は','北海道[ほっかいどう]より','暑[あつ]いです']);
 expect(pages.formation.rows).toHaveLength(3);expect(pages.formation.explanation).toContain('どちら');expect(pages.usage.steps).toHaveLength(4);expect(pages.comparison.mistakes).toHaveLength(3);
 const patch=(await import('../content/learn/grammar-v2/G115.mjs')).default,base=(await loadAuthoredLessons()).find(x=>x.id==='G115')!;
 for(const damage of [(x:any)=>x.meaningPage.layout='unknown',(x:any)=>x.visual.kind='formation',(x:any)=>x.meaningPage.example.ja='東京は北海道より暑いです。',(x:any)=>x.sentencePages.formation.rows=[],(x:any)=>x.sentencePages.formation.explanation='',(x:any)=>x.sentencePages.comparison.mistakes[0].right='東京は北海道より暑いです。',(x:any)=>delete x.sentencePages.summary]){
  const broken=structuredClone(patch);damage(broken);expect(()=>composeLessonV2(base,broken)).toThrow();
 }
 expect(lesson.questions.map(q=>q.id)).toEqual(['G115-Q4','G115-Q5','G115-Q6','G115-Q7']);
});

it('composes all verb reference pages and rejects malformed formation tables and nested copy',async()=>{
 const lesson=(await loadGrammarLessons()).find(x=>x.id==='G103')!;
 expect(lesson.title).toBe('Menyatakan keinginan dengan Vたいです');
 const teaching=lesson.teaching as any,pages=teaching.verbPages;
 expect(teaching.meaningPage.layout).toBe('verb-forms');expect(teaching.meaningPage.parts).toHaveLength(3);
 expect(pages.formation.groups).toHaveLength(3);expect(pages.formation.variants).toHaveLength(3);
 expect(pages.usage.steps).toHaveLength(4);expect(pages.comparison.note).toContain('membeli');
 const patch=(await import('../content/learn/grammar-v2/G103.mjs')).default,base=(await loadAuthoredLessons()).find(x=>x.id==='G103')!;
 for(const damage of [(x:any)=>x.meaningPage.layout='unknown',(x:any)=>x.meaningPage.parts=[],(x:any)=>x.meaningPage.example.ja='日本へ行きたいです。',(x:any)=>x.verbPages.formation.groups=[],(x:any)=>x.verbPages.formation.variants[0].ja='行きたくないです。',(x:any)=>x.verbPages.comparison.note='',(x:any)=>delete x.verbPages.summary]){
  const broken=structuredClone(patch);damage(broken);expect(()=>composeLessonV2(base,broken)).toThrow();
 }
 expect(lesson.questions.map(q=>q.id)).toEqual(['G103-Q4','G103-Q5','G103-Q6','G103-Q7']);
});

it('composes the seven particle reference pages and rejects incomplete or unannotated nested data',async()=>{
 const lesson=(await loadGrammarLessons()).find(x=>x.id==='G033')!;
 expect(lesson.title).toBe('Menandai subjek dengan ～が');
 expect((lesson.teaching as any).meaningPage?.layout).toBe('particles');
 const pages=(lesson.teaching as any).particlePages;expect(pages).toBeDefined();
 expect(pages.formation.rows).toHaveLength(3);expect(pages.usage.steps).toHaveLength(4);expect(pages.usage.cases).toHaveLength(2);expect(pages.comparison.rows).toHaveLength(4);
 const patch=(await import('../content/learn/grammar-v2/G033.mjs')).default,base=(await loadAuthoredLessons()).find(x=>x.id==='G033')!;
 for(const damage of [(x:any)=>x.meaningPage.layout='unknown',(x:any)=>x.meaningPage.examples[0].ja='猫がいます。',(x:any)=>x.particlePages.usage.cases=[],(x:any)=>x.particlePages.formation.explanation='',(x:any)=>delete x.particlePages.summary]){
  const broken=structuredClone(patch);damage(broken);expect(()=>composeLessonV2(base,broken)).toThrow();
 }
 expect(lesson.questions.map(q=>q.id)).toEqual(['G033-Q4','G033-Q5','G033-Q6','G033-Q7']);
});

it('loads the complete demonstratives reference pages and validates nested copy before preview',async()=>{
 const lesson=(await loadGrammarLessons()).find(x=>x.id==='G007')!;
 const pages=(lesson.teaching as any).demonstrativePages;
 expect(pages).toBeDefined();
 expect(pages.formation.rows).toHaveLength(3);
 expect(pages.examples.dialogue.turns).toHaveLength(2);
 expect(pages.usage.steps).toHaveLength(3);
 expect(pages.comparison.mistakes).toHaveLength(3);
 const patch=(await import('../content/learn/grammar-v2/G007.mjs')).default,base=(await loadAuthoredLessons()).find(x=>x.id==='G007')!;
 for(const damage of [(x:any)=>delete x.demonstrativePages.formation,(x:any)=>x.demonstrativePages.examples.dialogue.turns=[],(x:any)=>x.demonstrativePages.comparison.mistakes[0].right='この本は高いです。',(x:any)=>x.demonstrativePages.practice.intro='']){
  const broken=structuredClone(patch);damage(broken);expect(()=>composeLessonV2(base,broken)).toThrow();
 }
});

it('composes and validates an explicit mockup meaning page without changing scored questions',async()=>{
 const base=(await loadAuthoredLessons()).find(x=>x.id==='G007')!,patch=(await import('../content/learn/grammar-v2/G007.mjs')).default;
 const page={layout:'demonstratives',example:{ja:'これは私[わたし]の本[ほん]です。',translation:'Ini buku saya.'}};
 const lesson=composeLessonV2(base,{...patch,meaningPage:page});
 expect((lesson.teaching as any).meaningPage).toEqual(page);
 expect(lesson.questions).toEqual(composeLessonV2(base,patch).questions);
 for(const damage of [(x:any)=>x.meaningPage.layout='unknown',(x:any)=>x.meaningPage.example.ja='これは私の本です。',(x:any)=>x.meaningPage.example.translation='']){
  const broken=structuredClone({...patch,meaningPage:page});damage(broken);
  expect(()=>composeLessonV2(base,broken)).toThrow();
 }
});

it('covers all six canonical grammar strands with reusable shell representatives only',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const current=await loadGrammarLessons();
 const enhanced=current.filter(lesson=>lesson.teaching.version===2);
 const representatives=[['G007','Demonstratives','position'],['G018','Time & counters','timeline'],['G033','Particles','focus'],['G040','Adjectives','anatomy'],['G103','Verb forms / syntax','formation'],['G115','Sentence patterns','frame']];
 for(const [id,strand,kind]of representatives){
  const lesson=enhanced.find(lesson=>lesson.id===id)!;
  expect(inventory.grammar.find((objective:any)=>objective.id===id).strand).toBe(strand);
  expect(lesson.teaching.version).toBe(2);
  if(lesson.teaching.version===2)expect(lesson.teaching.concept.visual.kind).toBe(kind);
 }
 expect(new Set(representatives.map(([,strand])=>strand))).toEqual(new Set(inventory.grammar.map((objective:any)=>objective.strand)));
 expect(enhanced).toHaveLength(6);
});

it('composes manifested v2 lessons without changing canonical metadata or untouched reviewed objects',async()=>{
 const base=await loadAuthoredLessons(),current=await loadGrammarLessons();
 expect(current).toHaveLength(132);expect(new Set(current.map(x=>x.id)).size).toBe(132);
 const pilot=current.find(x=>x.id==='G007')!;expect(pilot.teaching.version).toBe(2);
 expect(pilot.questions.map(x=>x.id)).toEqual(['G007-Q4','G007-Q5','G007-Q6','G007-Q7']);
 expect(pilot.questions.map(x=>x.skill)).toEqual(['context','nuance','correction','exam']);
 expect(pilot.explanation).toBe(pilot.teaching.meaning);expect(pilot.examples).toEqual(pilot.teaching.examples.map(({ja,translation})=>({ja,translation})));
 for(const lesson of current){
  const prior=base.find(x=>x.id===lesson.id)!;
  for(const key of ['id','unitId','pattern','strand','track','prerequisite'] as const)expect(lesson[key]).toEqual(prior[key]);
  if(lesson.teaching.version!==2)expect(lesson).toEqual(prior);
 }
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8')),course=compileCourse(inventory,current,{method:'test',nativeHumanReviewed:false},{version:'1.2.0'});
 expect(course.version).toBe('1.2.0');expect(course.reviews).toHaveLength(4);
 for(const review of course.reviews){expect(review.questionIds).toHaveLength(20);expect(new Set(review.questionIds).size).toBe(20);for(const id of review.questionIds)expect(course.objectives.some(l=>l.questions.some(q=>q.id===id))).toBe(true);}
});

it('validates concept, decisions, examples, rubric and actual option feedback rather than padding content',async()=>{
 const lesson=(await loadGrammarLessons()).find(x=>x.id==='G007')!;
 expect(()=>validateLessonV2(lesson)).not.toThrow();
 for(const damage of [
  (x:any)=>x.teaching.concept.visual.kind='unknown',
  (x:any)=>x.teaching.concept.visual.items[0].form='辞書',
  (x:any)=>x.teaching.decisions.steps=[],
  (x:any)=>x.teaching.decisions.borderline.reason='',
  (x:any)=>x.teaching.comparison.rows=[],
  (x:any)=>x.teaching.production.rubric=[],
  (x:any)=>x.teaching.examples[2].ja=x.teaching.examples[0].ja,
  (x:any)=>x.questions[0].options[1].text=x.questions[0].options[0].text,
  (x:any)=>x.questions[0].optionFeedback.b=x.questions[0].optionFeedback.a,
  (x:any)=>x.questions[0].id='G008-Q4',
 ]){const broken=structuredClone(lesson);damage(broken);expect(()=>validateLessonV2(broken)).toThrow();}
});

it('blocks malformed enhanced teaching at the compiler boundary too',async()=>{
 const lessons=await loadGrammarLessons(),inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const broken=structuredClone(lessons);(broken.find(x=>x.id==='G007')!.teaching as any).decisions.steps=[];
 expect(()=>compileCourse(inventory,broken,{method:'test',nativeHumanReviewed:false})).toThrow(/decision/i);
});

it('keeps the new authored content fully readable in Kana including inline Indonesian explanations',async()=>{
 const strings=(value:any):string[]=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
 const missing:string[]=[];
 for(const lesson of await loadGrammarLessons())if(lesson.teaching.version===2)for(const text of strings({title:lesson.title,formation:lesson.formation,teaching:lesson.teaching,questions:lesson.questions}))if(/\p{Script=Han}/u.test(displayLearnText(text,'kana',lesson.id)))missing.push(`${lesson.id}: ${displayLearnText(text,'kana',lesson.id)}`);
 expect(missing).toEqual([]);
});

it('rejects unknown or repeated overlay identity and binds active base dependencies to review identity',async()=>{
 const base=(await loadAuthoredLessons()).find(x=>x.id==='G007')!,patch=(await import('../content/learn/grammar-v2/G007.mjs')).default;
 expect(()=>composeLessonV2(base,{...patch,id:'G008'})).toThrow(/identity|identitas/i);
 const first=await grammarSourceIdentity(),second=await grammarSourceIdentity();expect(second).toEqual(first);
 expect(first.lessons.G007).toMatch(/^[a-f0-9]{64}$/u);expect(first.base).toMatch(/^[a-f0-9]{64}$/u);
});

it('previews the current active lesson while preserving released bytes and all source approvals',async()=>{
 const files=['resources/learn/n5.json','content/learn/n5/editorial-review.json'],before=await Promise.all(files.map(f=>readFile(f)));
 const folder=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-v2-preview-'));
 try{await buildLearnPreview(folder);const preview=JSON.parse(await readFile(path.join(folder,'learn/n5.json'),'utf8'));
  expect(preview.objectives.find((x:any)=>x.id==='G007').teaching.version).toBe(2);expect(preview.editorial.status).toBe('draft');
  for(const [i,file]of files.entries())expect(await readFile(file)).toEqual(before[i]);
 }finally{if(!path.resolve(folder).startsWith(path.join(os.tmpdir(),'obo-grammar-v2-preview-')))throw Error('Unexpected preview folder');await rm(folder,{recursive:true,force:true});}
});
