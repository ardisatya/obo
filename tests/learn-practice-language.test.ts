import {expect,it} from 'vitest';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import Practice from '../src/LearnPractice';
import {LanguageProvider} from '../src/language';
import type {LearnPractice} from '../src/learn-shared';

it('uses the saved prompt as the heading when the current tutor heading is in another language',()=>{
 const practice:LearnPractice={
  id:'saved-attempt',contextId:'G001',title:'Latihan lama',language:'id',completed:false,score:null,answers:[],
  questions:[{id:'G001-Q4',prompt:'Pilih pernyataan sopan.',stem:'',options:[{id:'a',text:'Saya seorang pelajar.'}]}],
 };
 const tutor={headings:[{questionId:'G001-Q4',heading:'A polite statement'}]};
 const html=renderToStaticMarkup(createElement(LanguageProvider,{language:'en',children:createElement(Practice,{
  practice,tutor,focusRequest:0,busy:false,onAnswer:()=>{},onRestart:()=>{},
 })}));
 expect(html).toContain('lang="id"');
 expect(html).toMatch(/<h2[^>]*>Pilih pernyataan sopan\.<\/h2>/);
 expect(html).not.toContain(tutor.headings[0].heading);
});
