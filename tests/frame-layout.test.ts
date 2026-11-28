import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {FrameFormula,FrameTutorFormation,FrameTutorMeaning} from '../src/SentenceTutorPanels';
import {verbSequence} from '../src/verb-layout';
import {frameColumnCount,frameDensityLayout,contentRowLayout} from '../src/frame-layout';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const g005=(await import('../content/learn/grammar-v2/'+'G005.mjs')).default;
const g022=(await import('../content/learn/grammar-v2/'+'G022.mjs')).default;
const g024=(await import('../content/learn/grammar-v2/'+'G024.mjs')).default;

it.each([4,5])('keeps %i short sentence slots side by side instead of applying the verb-transformation stack',n=>{
 const html=renderToStaticMarkup(createElement(FrameFormula,{parts:Array.from({length:n},()=>({form:'N',label:'Unsur'}))}));
 expect(html).toContain(`--verb-columns:${n}`);expect(html).not.toContain('data-flow="stacked"');
});
it('keeps the five G005 meaning slots intact in a compact row',()=>{
 const html=renderToStaticMarkup(createElement(FrameTutorMeaning,{visual:g005.visual,data:g005.particlePages.tutor.meaning}));
 expect(html).toContain('--verb-columns:5');expect(html).not.toContain('data-flow="stacked"');
 expect((html.match(/aria-label="ditambah"/gu)??[])).toHaveLength(4);
});
it('pairs each G022 formula slot with its own worked example in one shared grid',()=>{
 const html=renderToStaticMarkup(createElement(FrameTutorFormation,{data:g022.particlePages}));
 expect(html).toContain('--verb-columns:5');expect(html).not.toContain('data-flow="stacked"');
 const slots=html.match(/<li\b[\s\S]*?<\/li>/gu)??[];expect(slots).toHaveLength(5);expect(slots.every(slot=>slot.includes('sentence-tutor-worked'))).toBe(true);
});
it('does not force G024 into one tall stack merely because it has six slots',()=>{
 const html=renderToStaticMarkup(createElement(FrameTutorFormation,{data:g024.particlePages}));
 expect(html).toContain('--verb-columns:6');expect(html).not.toContain('data-flow="stacked"');
 const slots=html.match(/<li\b[\s\S]*?<\/li>/gu)??[];expect(slots).toHaveLength(6);expect(slots.every(slot=>slot.includes('sentence-tutor-worked'))).toBe(true);
 expect(verbSequence(5)['data-flow']).toBe('stacked');
});
it.each([
 [6,1070,128,32,6],[6,656,108,16,3],[5,656,108,16,5],
 [5,570,128,32,3],[4,570,128,32,2],[3,570,128,32,3],
 [8,656,108,16,4],[6,128,128,32,1],[1,656,108,16,1],
])('balances %i slots at width %i with minimum %i and gap %i into %i columns',(n,width,min,gap,columns)=>{
 expect(frameColumnCount(n,width,min,gap)).toBe(columns);
});
it.each([[1070,'compact'],[682,'dense'],[530,'dense']]as const)('keeps six slots in one row at width %i by choosing %s density',(width,density)=>{
 expect(frameDensityLayout(6,width,[{density:'normal',minimum:180,gap:32},{density:'compact',minimum:112,gap:16},{density:'dense',minimum:72,gap:12}])).toEqual({columns:6,density});
});
it('wraps only when the minimum readable dense slots cannot fit',()=>{
 expect(frameDensityLayout(8,430,[{density:'normal',minimum:180,gap:32},{density:'compact',minimum:112,gap:16},{density:'dense',minimum:72,gap:12}])).toEqual({columns:4,density:'dense'});
});
it('supports strict single-row mode even for a sequence wider than its viewport',()=>{
 expect(frameDensityLayout(12,430,[{density:'normal',minimum:180,gap:32},{density:'compact',minimum:112,gap:16},{density:'dense',minimum:72,gap:12}],true)).toEqual({columns:12,density:'dense'});
});

it('gives long forms more space while filling the available row',()=>{
 const row=contentRowLayout(1000,[{minimum:96,natural:140},{minimum:96,natural:100},{minimum:160,natural:260},{minimum:160,natural:400}],24);
 expect(row.widths[3]).toBeGreaterThan(row.widths[2]);expect(row.widths[2]).toBeGreaterThan(row.widths[0]);
 expect(row.widths.reduce((a,b)=>a+b,0)+72).toBeCloseTo(1000);expect(row.scrollable).toBe(false);
});
it('compresses columns towards their own minimum without equalizing their widths',()=>{
 const row=contentRowLayout(500,[{minimum:80,natural:100},{minimum:100,natural:200},{minimum:120,natural:400}],16);
 expect(row.widths[0]).toBeGreaterThanOrEqual(80);expect(row.widths[1]).toBeGreaterThanOrEqual(100);expect(row.widths[2]).toBeGreaterThanOrEqual(120);
 expect(row.widths[2]).toBeGreaterThan(row.widths[1]);expect(row.widths.reduce((a,b)=>a+b,0)+32).toBeCloseTo(500);
});
it('preserves readable minimums and reports scroll only when they cannot fit',()=>{
 const row=contentRowLayout(250,[{minimum:96,natural:150},{minimum:96,natural:200},{minimum:96,natural:400}],12);
 expect(row.widths).toEqual([96,96,96]);expect(row.width).toBe(312);expect(row.scrollable).toBe(true);
 expect(contentRowLayout(200,[{minimum:96,natural:100}],12).widths).toEqual([200]);
});
