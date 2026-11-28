import {createElement,type ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {Japanese,LessonText,LearnScriptContext} from '../src/LearnJapanese';
import Practice from '../src/LearnPractice';
import type {LearnPractice,LearnQuestion} from '../src/learn-shared';

vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));

function withFurigana(child:ReactNode){
 return renderToStaticMarkup(createElement(LearnScriptContext.Provider,{value:'furigana'},child));
}

it('renders authored ruby inside bold prose while preserving okurigana and unannotated text',()=>{
 const html=withFurigana(createElement(LessonText,{text:'Pilih **食[た]べる** atau 学生. <img src=x>'}));
 expect(html).toContain('<ruby>食<rt>た</rt></ruby>べる</span></strong>');
 expect(html).toContain('>学生</span>. &lt;img src=x&gt;');
});

it('places an explicit vocabulary reading above the kanji, with the authored kana outside the ruby',()=>{
 const html=withFurigana(createElement(Japanese,{text:'買い物',reading:'かいもの'}));
 expect(html).toContain('<ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>');
});

const question:LearnQuestion={id:'K001-Q2',prompt:'Pilih bacaan kata berikut. **日[ひ]**',stem:'朝日[あさひ]',options:[{id:'a',text:'あさひ'},{id:'b',text:'日[にち]'}]};
const submitted={questionId:question.id,optionId:'b',correct:false,correctOptionId:'a',explanation:'朝日[あさひ] dibaca あさひ.'};
function renderPractice(q:LearnQuestion,answers:LearnPractice['answers']=[],tutor=false,stemReading?:string){
 const practice:LearnPractice={id:'session',contextId:'K001',title:'Kanji',questions:[q],answers,completed:false,score:null};
 return withFurigana(createElement(Practice,{practice,focusRequest:0,busy:false,onAnswer:()=>{},onRestart:()=>{},
  tutor:tutor?{headings:[{questionId:q.id,heading:'Bacaan 朝[あさ]'}]}:undefined,stemReading:()=>stemReading}));
}

it('conceals ruby across the reading question and reveals it after a saved incorrect answer',()=>{
 const unanswered=renderPractice(question,[],true);
 expect(unanswered).not.toContain('<rt>');
 expect(unanswered).toContain('>朝日</span>');
 expect(unanswered).toContain('>あさひ</span>');
 const answered=renderPractice(question,[submitted],true);
 for(const value of ['あさ','ひ','あさひ','にち'])expect(answered).toContain(`<rt>${value}</rt>`);
 expect(answered).toContain('Belum tepat.');
});

it('uses quiz metadata before the prompt heuristic and keeps comprehension prompts annotated',()=>{
 const comprehension={...question,prompt:'Kamu membaca catatan. Apa arti kata berikut?'};
 expect(renderPractice({...comprehension,hideFurigana:true})).not.toContain('<rt>');
 expect(renderPractice({...question,hideFurigana:false})).toContain('<rt>あさひ</rt>');
 expect(renderPractice(comprehension)).toContain('<rt>あさひ</rt>');
});

it('withholds an authored lexicon reading for an English reading prompt until submission',()=>{
 const localized={...question,prompt:'How is this word pronounced?',stem:'朝日'};
 expect(renderPractice(localized,[],false,'あさひ')).not.toContain('<rt>');
 expect(renderPractice(localized,[submitted],false,'あさひ')).toContain('<p class="learn-stem"><span lang="ja" class="learn-japanese" data-script="furigana" data-reading-length="short"><ruby>朝日<rt>あさひ</rt></ruby>');
});
