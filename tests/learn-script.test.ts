import {expect,it} from 'vitest';
import {displayLearnText,learnDisplayParts} from '../src/learn-script';
import {loadAuthoredLessons} from '../scripts/learn-sources.mjs';

it('switches authored Japanese spellings to readings while retaining kana and Indonesian',()=>{
 const text='私[わたし]は学生[がくせい]です。エンジニアです。';
 expect(displayLearnText(text,'kanji')).toBe('私は学生です。エンジニアです。');
 expect(displayLearnText(text,'kana')).toBe('わたしはがくせいです。エンジニアです。');
 expect(displayLearnText('Pada contoh ini, 学生 berarti pelajar.','kana')).toBe('Pada contoh ini, がくせい berarti pelajar.');
});
it('preserves explicit contextual or deliberately contrasting readings instead of guessing characters',()=>{
 expect(displayLearnText('四時[よじ] / 四時[よんじ]','kana')).toBe('よじ / よんじ');
 expect(displayLearnText('来ます、来ない、来る、後ろ、後で、インドネシア人','kana')).toBe('きます、こない、くる、うしろ、あとで、インドネシアじん');
 expect(displayLearnText('入力の文字 <script> と 🐱','kanji')).toBe('入力の文字 <script> と 🐱');
 expect(displayLearnText('電話 / 電話[でんは]','kana')).toBe('でんわ / でんは');
});
it('uses counter and irregular-verb context for bare explanatory references',()=>{
 for(const id of ['G039','G056','G057','G058'])expect(displayLearnText('人 menghitung orang.','kana',id)).toBe('にん menghitung orang.');
 for(const id of ['G087','G088'])expect(displayLearnText('来 memakai bacaan こ. 来る → 来[こ]ない。','kana',id)).toBe('こ memakai bacaan こ. くる → こない。');
 expect(displayLearnText('あの人[ひと] / 二人[ふたり]','kana','G039')).toBe('あのひと / ふたり');
});
it('renders complete grammar terminology rather than leaving partially converted compounds',()=>{
 expect(displayLearnText('普通形・辞書形・い形容詞・選択・新情報・結果状態・疑問文','kana')).toBe('ふつうけい・じしょけい・いけいようし・せんたく・しんじょうほう・けっかじょうたい・ぎもんぶん');
 expect(displayLearnText('普通形[ふつうけい] / 形[かたち]','kana')).toBe('ふつうけい / かたち');
});
it('reads mixed-spelling words in authored prose without duplicating their kana',async()=>{
 const lesson=(await loadAuthoredLessons()).find(lesson=>lesson.id==='G070');
 expect(displayLearnText(lesson!.teaching.usage.nuance,'kana','G070')).toBe('Kata benda aktivitas tertentu juga bisa dipakai, misalnya かいものにいく.');
 expect(learnDisplayParts(lesson!.teaching.usage.nuance,'G070').map(part=>part.display).join('')).toBe('Kata benda aktivitas tertentu juga bisa dipakai, misalnya かいものにいく.');
 expect(displayLearnText(lesson!.teaching.usage.nuance,'kanji','G070')).toContain('買い物に行く');
});
it('covers Japanese references in every current grammar guide and question without modifying source data',async()=>{
 const lessons=await loadAuthoredLessons(),before=JSON.stringify(lessons);
 const strings=(value:unknown):string[]=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
 const missing:string[]=[];
 for(const lesson of lessons)for(const text of strings({title:lesson.title,formation:lesson.formation,teaching:lesson.teaching,questions:lesson.questions})){
  const kana=displayLearnText(text,'kana');if(/\p{Script=Han}/u.test(kana))missing.push(`${lesson.id}: ${kana}`);
 }
 expect(missing).toEqual([]);expect(JSON.stringify(lessons)).toBe(before);
});
