import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {ParticleMeaning} from '../src/ParticlePanels';
import GrammarConcept from '../src/GrammarConcept';
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));

it.each([1,4,8,12])('keeps %i legacy particle/concept boxes in the shared row',count=>{
 const visual={kind:'anatomy' as const,caption:'Keterangan',items:Array.from({length:count},(_,i)=>({form:String(i+1),label:`Unsur ${i+1}`,description:`Penjelasan ${i+1}`}))};
 for(const component of [createElement(ParticleMeaning,{visual,data:{layout:'particles',examples:[],note:'Catatan'} as any}),createElement(GrammarConcept,{visual})]){
  const html=renderToStaticMarkup(component);
  expect(html).toContain('single-row-track');expect(html).toContain(`--verb-columns:${count}`);expect(html).toContain(`Penjelasan ${count}`);
 }
});
