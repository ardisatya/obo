import {expect,it} from 'vitest';
import {readFile} from 'node:fs/promises';
import {grammarPatternWithReadings} from '../src/learn-pattern';
import {validateAnnotated} from '../scripts/learn-content.mjs';
it('adds curated readings to every canonical N5 pattern label without changing the source',async()=>{
 const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
 for(const item of inventory.grammar){const original=item.pattern;expect(()=>validateAnnotated(grammarPatternWithReadings(original),item.id+' heading')).not.toThrow();expect(item.pattern).toBe(original);}
 expect(grammarPatternWithReadings('Nの前・後ろ')).toBe('Nの前[まえ]・後[うし]ろ');
 expect(grammarPatternWithReadings('Vた後で')).toBe('Vた後[あと]で');
});
