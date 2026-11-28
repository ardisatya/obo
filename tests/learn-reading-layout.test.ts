import {beforeAll,expect,it} from 'vitest';
import kuromoji from 'kuromoji';
import {readableLearnText as renderLearnText,learnTextLength} from '../src/learn-reading-layout';
import {displayLearnText} from '../src/learn-script';
import type {LearnScript} from '../src/learn-script';
import type {LearnMorphTokenizer} from '../src/learn-morphology';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';
let tokenizer:LearnMorphTokenizer;
beforeAll(async()=>{tokenizer=await new Promise((resolve,reject)=>kuromoji.builder({dicPath:'node_modules/kuromoji/dict'}).build((error,result)=>error?reject(error):resolve(result)));});
const readableLearnText=(text:string,script:LearnScript,id?:string)=>renderLearnText(text,script,id,tokenizer.tokenize(displayLearnText(text,'kanji',id)));

it('spaces kana reading groups without splitting annotated words or polite verb endings',()=>{
 expect(readableLearnText('私[わたし]は学生[がくせい]です。','kana')).toBe('わたし は がくせい です。');
 expect(readableLearnText('これは先生[せんせい]の本[ほん]です。','kana')).toBe('これ は せんせい の ほん です。');
 expect(readableLearnText('これは先生の本です。','kana')).toBe('これ は せんせい の ほん です。');
 expect(readableLearnText('私[わたし]は学生[がくせい]です。','kanji')).toBe('私は学生です。');
 expect(readableLearnText('食[た]べます。待[ま]ってください。','kana')).toBe('たべます。まって ください。');
 expect(readableLearnText('私[わたし]は学生[がくせい]ではありません。','kana')).toBe('わたし は がくせい で は ありません。');
 expect(readableLearnText('エンジニアです。\nA: 四時[よんじ]です。','kana')).toBe('エンジニア です。\nA: よんじ です。');
});
it('classifies actual displayed lines rather than counting annotation markup or dialogue totals',()=>{
 expect(learnTextLength('がくせいです。')).toBe('short');
 expect(learnTextLength('あ'.repeat(48))).toBe('long');
 expect(learnTextLength('あ'.repeat(96))).toBe('very-long');
 expect(learnTextLength(('あ'.repeat(24)+'\n').repeat(5))).toBe('short');
});
it('keeps actual course verb groups and honorific prefixes together',()=>{
 expect(readableLearnText('辞書[じしょ]がありますか。','kana','G037')).toBe('じしょ が あります か。');
 expect(readableLearnText('休[やす]みましょう。','kana','G125')).toBe('やすみましょう。');
 expect(readableLearnText('日本語[にほんご]を勉強[べんきょう]していますか。','kana','G108')).toBe('にほんご を べんきょうしています か。');
 expect(readableLearnText('理由[りゆう]を知[し]りたいです。','kana','G108')).toBe('りゆう を しりたい です。');
 expect(readableLearnText('お仕事[しごと]は？お店[みせ]で。','kana')).toBe('おしごと は？おみせ で。');
 expect(readableLearnText('リナさんは大学生[だいがくせい]です。','kana')).toBe('リナさん は だいがくせい です。');
});
it('uses dictionary word classes for lexical kana endings and true particles',()=>{
 expect(readableLearnText('静[しず]かです。','kana')).toBe('しずか です。');
 expect(readableLearnText('妹[いもうと]がいます。','kana')).toBe('いもうと が います。');
 expect(readableLearnText('先生[せんせい]がいます。','kana')).toBe('せんせい が います。');
 expect(readableLearnText('書[か]かなくてもいいです。','kana')).toBe('かかなくて も いい です。');
 expect(readableLearnText('好きですから。','kana')).toBe('すき です から。');
 expect(readableLearnText('あげます。分[わ]からない。ございました。','kana')).toBe('あげます。わからない。ございました。');
});
it('changes spacing only, retaining readings, punctuation, katakana and source data across all grammar',async()=>{
 const lessons=await loadAuthoredLessons();const before=JSON.stringify(lessons);
 const strings=(value:unknown):string[]=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
 for(const lesson of lessons)for(const text of strings({formation:lesson.formation,teaching:lesson.teaching,questions:lesson.questions})){
  expect(readableLearnText(text,'kana',lesson.id).replace(/\s/gu,''),lesson.id).toBe(displayLearnText(text,'kana',lesson.id).replace(/\s/gu,''));
 }
 expect(JSON.stringify(lessons)).toBe(before);
},20_000);
