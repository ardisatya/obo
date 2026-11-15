import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it,vi} from 'vitest';
import {LessonText,LearnScriptContext} from '../src/LearnJapanese';

// Browser Worker tokenization is covered by the desktop test. Keep the real
// Japanese rendering/readings here without requiring browser-only subscriptions.
vi.mock('../src/learn-tokenizer',()=>({useLearnWords:()=>({words:undefined,pending:false})}));
const render=(text:string,script:'kanji'|'kana'='kanji')=>renderToStaticMarkup(
 createElement(LearnScriptContext.Provider,{value:script},createElement(LessonText,{text,objectiveId:'G040'})),
);

it('renders multiple authored bold phrases without changing the surrounding prose',()=>{
 expect(render('Sifat **tetap lengkap** sebelum penutup **sopan**.')).toBe('Sifat <strong class="learn-inline-strong">tetap lengkap</strong> sebelum penutup <strong class="learn-inline-strong">sopan</strong>.');
});

it('keeps authored Japanese readings inside the same bold phrase in Kanji and Kana',()=>{
 const text='Pertahankan **学生[がくせい] sebagai topik**.';
 expect(render(text)).toBe('Pertahankan <strong class="learn-inline-strong"><span lang="ja" class="learn-japanese" data-script="kanji" data-reading-length="short">学生</span> sebagai topik</strong>.');
 expect(render(text,'kana')).toBe('Pertahankan <strong class="learn-inline-strong"><span lang="ja" class="learn-japanese" data-script="kana" data-reading-length="short">がくせい</span> sebagai topik</strong>.');
});

it.each(['Tanda **belum ditutup.','****','**   **','** teks**','**teks **','***teks***','**dua\nbaris**','*teks* dan __teks__'])('leaves unsupported or incomplete markup literal: %s',text=>{
 expect(render(text)).toBe(text);
});

it('escapes HTML and keeps links literal inside authored bold phrases',()=>{
 const result=render('**<img src=x onerror=alert(1)>** dan **[tautan](https://example.com)**');
 expect(result).toBe('<strong class="learn-inline-strong">&lt;img src=x onerror=alert(1)&gt;</strong> dan <strong class="learn-inline-strong">[tautan](https://example.com)</strong>');
});

it('keeps a malformed multiline pair literal without stealing a later valid pair',()=>{
 expect(render('**dua\nbaris** dan **benar**')).toBe('**dua\nbaris** dan <strong class="learn-inline-strong">benar</strong>');
});

it('keeps single stars literal inside bold without consuming later pairs',()=>{
 expect(render('**satu * dua** dan **benar**')).toBe('<strong class="learn-inline-strong">satu * dua</strong> dan <strong class="learn-inline-strong">benar</strong>');
});

it('leaves an unmatched opener literal before valid bold on the next line',()=>{
 expect(render('**belum ditutup.\n**benar**')).toBe('**belum ditutup.\n<strong class="learn-inline-strong">benar</strong>');
});
