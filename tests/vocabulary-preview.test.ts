import { expect, it } from 'vitest';
import { sourcePreview, vocabularyRange, savedSourcePreview } from '../src/vocabulary-preview';

const loc={chapter:'c.xhtml',block:'b1',offset:0,quote:''};
const text='猫は歩いた。猫は眠った。';
const action={range:{start:loc,end:{...loc,offset:text.length},text},x:20,y:100,lookupText:text,sourceOffset:6};

it('uses the clicked occurrence for the saved range and context highlight',()=>{
  const range=vocabularyRange(action,{matched:'猫'});
  expect(range.start.offset).toBe(6);
  expect(range.end.offset).toBe(7);
  expect(sourcePreview(text,range.start.offset,range.end.offset)).toEqual({before:'',match:'猫',after:'は眠った。'});
});

it('retains the complete inflected surface around an interior click',()=>{
  const text='古い写真を見て、とても懐かしかった。';
  const range=vocabularyRange({...action,range:{start:loc,end:{...loc,offset:text.length},text},sourceOffset:text.indexOf('かし')},{matched:'懐かしかった'});
  expect(range.text).toBe('懐かしかった');
  const preview=sourcePreview(text,range.start.offset,range.end.offset);
  expect(preview.before+preview.match+preview.after).toBe(text);
});

it('bounds very long context without cutting a surrogate pair or losing the match',()=>{
  const text='𠮷'.repeat(120)+'猫'+'𠮷'.repeat(120);
  const preview=sourcePreview(text,240,241);
  expect(preview.match).toBe('猫');
  expect([...preview.before+preview.after].length).toBeLessThan(160);
  expect(preview.before).toMatch(/^…/);expect(preview.after).toMatch(/…$/);
  expect((preview.before+preview.after).replaceAll('𠮷','').replaceAll('…','')).toBe('');
});

it('keeps unknown supplementary glyphs whole and preserves explicit selections',()=>{
  const text='𠮷を読む。';
  expect(vocabularyRange({...action,range:{start:loc,end:{...loc,offset:text.length},text},sourceOffset:0}).text).toBe('𠮷');
  expect(vocabularyRange({...action,lookupText:undefined})).toEqual(action.range);
});

it('keeps an unknown combining-kana grapheme whole at canonical UTF-16 offsets',()=>{
 const text='が𠮷';
 const range=vocabularyRange({...action,range:{start:loc,end:{...loc,offset:text.length},text},sourceOffset:0});
 expect(range.text).toBe('が');expect(range.start.offset).toBe(0);expect(range.end.offset).toBe(2);
});

it('previews the saved literal surface nearest the clicked occurrence and never fabricates a match',()=>{
  expect(savedSourcePreview(text,'猫',6)).toEqual({before:'',match:'猫',after:'は眠った。'});
  const missing=savedSourcePreview(text,'犬',6);expect(missing.match).toBe('');expect(missing.before+missing.after).toBe('猫は眠った。');
});
