import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import inventory from '../resources/learn/n5.json';

describe('bundled KanjiVG data',()=>{
 it('covers every inventory character with the original ordered path geometry and retained license',()=>{
  const data=JSON.parse(fs.readFileSync('src/data/kanji-strokes.json','utf8'));
  expect(Object.keys(data.characters).sort()).toEqual(inventory.kanji.map(item=>item.character).sort());
  expect(data.source.commit).toMatch(/^[a-f0-9]{40}$/);
  expect(data.source.license).toBe('CC-BY-SA-3.0');
  expect(fs.readFileSync('resources/kanjivg/COPYING','utf8')).toContain('Attribution-ShareAlike');
  for(const item of inventory.kanji){
   const code=item.character.codePointAt(0)!.toString(16).padStart(5,'0');
   const svg=fs.readFileSync(path.join('resources/kanjivg/kanji',code+'.svg'),'utf8');
   const paths=[...svg.matchAll(/<path\b[^>]*\bid="kvg:[^"]+-s(\d+)"[^>]*\bd="([^"]+)"/g)];
   expect(paths.length,item.character).toBeGreaterThan(0);
   expect(paths.map(match=>Number(match[1]))).toEqual(paths.map((_,index)=>index+1));
   expect(data.characters[item.character]).toEqual(paths.map(match=>match[2]));
  }
  expect(data.characters['日']).toHaveLength(4);
  expect(data.characters['学']).toHaveLength(8);
 });
});
