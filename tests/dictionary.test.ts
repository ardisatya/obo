import { describe, it, expect } from 'vitest';
import { deinflect, findMatches, parseDictionary } from '../electron/dictionary';
import { zipSync, strToU8 } from 'fflate';
const entries = [
  {term:'食べる',reading:'たべる',pos:'v1',rules:'v1',gloss:['to eat'],dictionary:'test'},
  {term:'歩く',reading:'あるく',pos:'v5k',rules:'v5',gloss:['to walk'],dictionary:'test'},
  {term:'猫',reading:'ねこ',pos:'n',gloss:['cat'],dictionary:'test'},
];
describe('Japanese dictionary', () => {
  it('deinflects common polite, negative, past and progressive forms', () => {
    expect(deinflect('食べていました').map(x=>x.term)).toContain('食べる');
    expect(deinflect('歩かなかった').map(x=>x.term)).toContain('歩く');
    expect(deinflect('した').map(x=>x.term)).toContain('する');
    expect(deinflect('来た').map(x=>x.term)).toContain('来る');
  });
  it('finds a word containing the clicked character without Japanese spaces', () => {
    const results = findMatches('猫は歩いていた。', 4, entries);
    expect(results[0]?.term).toBe('歩く');
    expect(findMatches('猫', undefined, entries)[0]?.gloss).toContain('cat');
  });
  it('does not accept verb deinflection as a noun', () => {
    expect(findMatches('食べました', undefined, [{...entries[0],pos:'n',rules:'n'}])).toHaveLength(0);
  });
  it.each([
    ['行った','行く','いく','v5k-s'],
    ['行っていました','行く','いく','v5k-s'],
    ['いった','行く','いく','v5k-s'],
    ['書けました','書く','かく','v5k'],
    ['読まれなかった','読む','よむ','v5m'],
  ])('looks up the common inflected form %s', (form,term,reading,pos)=>{
    const match=findMatches(form,undefined,[{term,reading,pos,gloss:['verb'],dictionary:'test'}]);
    expect(match[0]?.term).toBe(term);
    expect(match[0]?.matched).toBe(form);
    expect(findMatches(form,undefined,[{term,reading,pos:'n',gloss:['noun'],dictionary:'test'}])).toHaveLength(0);
  });
  it('imports v3 term dictionaries and safely flattens structured content', () => {
    const zip = zipSync({'index.json':strToU8(JSON.stringify({title:'My dict',format:3,revision:'1'})), 'term_bank_1.json':strToU8(JSON.stringify([['猫','ねこ','n','',0,[{type:'structured-content',content:{tag:'span',content:'cat'}}],1,'']]))});
    const result = parseDictionary(zip);
    expect(result.name).toBe('My dict');
    expect(result.entries[0].gloss).toEqual(['cat']);
  });
});
