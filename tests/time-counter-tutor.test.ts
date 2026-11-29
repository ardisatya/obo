import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import GuidedLesson from '../src/LearnLesson';
import {TimeCounterMeaning} from '../src/TimeCounterPanels';
import {LearnScriptContext} from '../src/LearnJapanese';
import {composeLessonV2} from '../scripts/grammar-v2.mjs';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const source=(await import('../content/learn/grammar-v2/'+'G018.mjs')).default;
const clockSource=(await import('../content/learn/grammar-v2/'+'G013.mjs')).default;
const authored=await loadAuthoredLessons();
const base=authored.find(x=>x.id==='G018')!;
const noop=()=>{};
async function render(script:'kana'|'kanji'='kanji',legacy=false,practice:any=null){
 const patch:any=structuredClone(source);if(legacy){delete patch.timeCounterPages;delete patch.meaningPage;}
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 const composed=composeLessonV2(base,patch);
 const lesson={...composed,...inventory.grammar.find((x:any)=>x.id==='G018'),questionCount:composed.questions.length,previousId:null,nextId:null};
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:script},createElement(GuidedLesson,{
  lesson,progress:{read:false,completed:false,latest:null,best:null},busy:false,active:true,practice,focusRequest:0,script,scriptBusy:false,onScriptChange:noop,onStart:noop,onRestart:noop,onAnswer:noop,onLesson:noop,onBack:noop,
 })));
}
it('composes the seven time-counter pages with synced multi-format practice headings',()=>{
 const composed=composeLessonV2(base,source);
 const tutor=(composed.teaching as any).timeCounterPages.tutor;
 expect(tutor).toBeDefined();
 expect(composed.questions.map(q=>q.kind??'mcq')).toEqual(['mcq','mcq','star-order','production','production']);
 expect(tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(composed.questions.map(q=>q.id));
});
it('describes the exact clock times in G013 as a time diagram',()=>{
 const html=renderToStaticMarkup(createElement(TimeCounterMeaning,{data:clockSource.timeCounterPages.tutor.meaning}));
 expect(html).toContain('aria-label="Skema waktu"');
 expect(html).toContain('Jam sekarang, 09.15');
 expect(html).toContain('Kelas dimulai pukul 09.30');
 const clockComposed=composeLessonV2(authored.find(x=>x.id==='G013')!,clockSource);
 expect(clockComposed.questions.map(q=>q.kind??'mcq')).toEqual(['mcq','mcq','star-order','production','production']);
 expect((clockComposed.teaching as any).timeCounterPages.tutor.practice.headings.map((h:any)=>h.questionId)).toEqual(clockComposed.questions.map(q=>q.id));
});
it('renders two clock endpoints and an interval without treating duration as a third clock point',async()=>{
 const html=await render(),text=html.replace(/<[^>]+>/gu,'');
 expect(html).toContain('data-time-counter-tutor');expect(text).toContain('Sekitar pukul berapa, atau selama berapa lama?');
 const timeline=html.match(/<figure[^>]*time-tutor-timeline[\s\S]*?<\/figure>/u)?.[0];expect(timeline).toBeDefined();
 for(const role of ['start','duration','end'])expect(timeline).toContain(`data-time-role="${role}"`);
 expect(timeline).not.toContain('<svg');expect(timeline).not.toContain('ditambah');
 expect(text).toContain('Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam.');
 expect(text).toContain('Belajar sekitar satu jam');expect(text).toContain('Pulang sekitar pukul tiga');
});
it('renders both formula groups, correct units, a real form correction and an uncrossed grammatical alternative',async()=>{
 const html=await render(),text=html.replace(/<[^>]+>/gu,'');
 expect((html.match(/class="time-tutor-frame"/gu)??[])).toHaveLength(2);
 expect(text).toContain('Jumlah peserta');expect(text).toContain('Sekitar tiga orang.');
 expect(html).toMatch(/data-correction-kind="form"[\s\S]*?<del>/u);
 const alternative=html.match(/<article[^>]*data-correction-kind="alternative"[\s\S]*?<\/article>/u)?.[0];
 expect(alternative).toBeDefined();expect(alternative).not.toContain('<del>');expect(text).toContain('dapat dipakai dalam percakapan');
 expect(text).toContain('Saya bangun sekitar pukul tujuh.');expect(text).toContain('Kirim perkiraan jadwal belajarmu.');
 expect(text).not.toContain('Lihat contoh jawaban');
});
it('keeps all new content readable in Kana including semantic timeline and formula bases',async()=>{
 const html=await render('kana');expect(html).toContain('data-time-counter-tutor');expect(html).not.toMatch(/\p{Script=Han}/u);
});
it('preserves the prior generic renderer when time-counter reference pages are absent',async()=>{
 const html=await render('kanji',true);expect(html).not.toContain('data-time-counter-tutor');expect(html).toContain('grammar-concept');
});
it('keeps a historical three-question snapshot prompt and actual completion count',async()=>{
 const questions=base.questions.map(({correctOptionId,explanation,optionFeedback,...safe})=>safe);
 const html=await render('kanji',false,{id:'old',contextId:'G018',title:'Judul tersimpan',questions,answers:[],completed:false,score:null});
 expect(html).toContain('Soal 1 dari 3');expect(html).toContain('Jawab seluruh 3 soal');expect(html).toContain(questions[0].prompt);
 expect(html).not.toContain('Berapa lama belajarnya?</h2>');
});
it.each([1,6])('accepts %i authored formula groups and decisions without arbitrary list quotas',n=>{
 const p:any=structuredClone(source);expect(p.timeCounterPages).toBeDefined();const pages=p.timeCounterPages,t=pages.tutor;
 t.formation.frames=Array.from({length:n},()=>structuredClone(t.formation.frames[0]));
 pages.usage.steps=Array.from({length:n},()=>pages.usage.steps[0]);t.usage.titles=Array.from({length:n},()=>t.usage.titles[0]);
 t.usage.examples=[];t.summary.given=[];pages.comparison.mistakes=[];
 expect(()=>composeLessonV2(base,p)).not.toThrow();
});
it.each([
 (p:any)=>p.timeCounterPages.tutor.meaning.timeline.duration.ja='一時間ぐらい',
 (p:any)=>delete p.timeCounterPages.tutor.meaning.timeline.start,
 (p:any)=>p.timeCounterPages.tutor.formation.frames=[],
 (p:any)=>p.timeCounterPages.tutor.formation.frames[0].example.base='',
 (p:any)=>p.timeCounterPages.tutor.formation.frames[0].marker='',
 (p:any)=>p.timeCounterPages.tutor.usage.titles.pop(),
 (p:any)=>p.timeCounterPages.tutor.practice.headings[0].questionId='G018-Q1',
 (p:any)=>p.timeCounterPages.tutor.summary.reminder.ja='七時ごろ起きます。',
 (p:any)=>p.meaningPage.layout='adjectives',
 (p:any)=>p.timeCounterPages.tutor.comparison.closing='',
 (p:any)=>p.timeCounterPages.tutor.comparison.closingHeading='Catatan penutup',
])('rejects malformed time-counter authoring (%#)',damage=>{
 const p:any=structuredClone(source);expect(p.timeCounterPages).toBeDefined();damage(p);expect(()=>composeLessonV2(base,p)).toThrow();
});
