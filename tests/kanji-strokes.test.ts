import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import inventory from '../resources/learn/n5.json';
// @ts-expect-error The build-time XLSX parser is an untyped ES module.
import {readInventory} from '../scripts/read-learn-inventory.mjs';

describe('bundled KanjiVG data',()=>{
 it('covers all N5 and N4 kanji with the original ordered path geometry and retained license',async()=>{
  const data=JSON.parse(fs.readFileSync('src/data/kanji-strokes.json','utf8'));
  const source=JSON.parse(fs.readFileSync('resources/kanjivg/source.json','utf8'));
  const n4=await readInventory('resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx','N4');
  const items=[...inventory.kanji,...n4.kanji];
  expect(Object.keys(data.characters).sort()).toEqual(items.map(item=>item.character).sort());
  expect(data.source.commit).toBe(source.commit);
  expect(data.source.license).toBe('CC-BY-SA-3.0');
  expect(fs.readFileSync('resources/kanjivg/COPYING','utf8')).toContain('Attribution-ShareAlike');
  for(const item of items){
   const code=item.character.codePointAt(0)!.toString(16).padStart(5,'0');
   const filename=code+'.svg';
   const bytes=fs.readFileSync(path.join('resources/kanjivg/kanji',filename));
   expect(createHash('sha256').update(bytes).digest('hex'),filename).toBe(source.sha256[`kanji/${filename}`]);
   const svg=bytes.toString('utf8');
   const paths=[...svg.matchAll(/<path\b[^>]*\bid="kvg:[^"]+-s(\d+)"[^>]*\bd="([^"]+)"/g)];
   expect(paths.length,item.character).toBeGreaterThan(0);
   expect(paths.map(match=>Number(match[1]))).toEqual(paths.map((_,index)=>index+1));
   expect(data.characters[item.character]).toEqual(paths.map(match=>match[2]));
  }
  expect(data.characters['日']).toHaveLength(4);
  expect(data.characters['学']).toHaveLength(8);
 });
});
