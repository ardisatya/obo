import {expect,it} from 'vitest';
// @ts-expect-error The build-time XLSX parser is an untyped ES module.
import {readInventory} from '../scripts/read-learn-inventory.mjs';

it('reads the original N4 inventory and preserves its U01 IDs and distribution',async()=>{
  const inventory=await readInventory('resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx','N4');
  expect(inventory.courseId).toBe('jlpt-n4');
  expect([inventory.units.length,inventory.grammar.length,inventory.vocabulary.length,inventory.kanji.length]).toEqual([20,140,700,200]);
  const unit=inventory.units[0];
  expect(unit).toMatchObject({id:'U01',titleJa:'生活の変化',objectiveIds:['G001','G002','G003','G004','G005','G006']});
  expect([unit.vocabularyIds.length,unit.kanjiIds.length,inventory.units[4].kanjiIds.length]).toEqual([35,8,12]);
});
