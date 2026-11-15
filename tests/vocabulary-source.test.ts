import { it, expect } from 'vitest';
import { canonicalVocabularySource } from '../electron/vocabulary-source';
const text='猫は歩いた。猫は眠った。';
const store={chapter:()=>({id:'c',path:'c.xhtml',title:'第一章',html:'<p data-block="b0">猫は歩いた。猫は眠った。</p>',text}),book:()=>({title:'猫の本'})};
const source={bookId:'book',range:{start:{chapter:'c.xhtml',block:'b0',offset:6,quote:''},end:{chapter:'c.xhtml',block:'b0',offset:7,quote:''},text:'偽の文字'}};
it('reconstructs the exact clicked occurrence and sentence from stored EPUB text',()=>{
  const canonical=canonicalVocabularySource(store as any,source,'猫');
  expect(canonical.range.text).toBe('猫');
  expect(canonical.range.start.offset).toBe(6);
  expect(canonical.context).toBe('猫は眠った。');
  expect(canonical.bookTitle).toBe('猫の本');
});
it('rejects a target not present in the real source instead of trusting renderer text',()=>{
  expect(()=>canonicalVocabularySource(store as any,source,'犬')).toThrow(/見つ|ditemukan|sumber/);
});
