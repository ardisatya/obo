import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import strokesData from '../data/kanji-strokes.json';
import componentsData from '../data/kanji-components.json';
import { KANJI_CONFUSABLE_PAIRS } from '../data/kanji-confusables';
import { resolveKanjiConfusables, resolveKanjiStructure, type CourseKanjiEntry } from './kanji-structure';

const n5Inventory = JSON.parse(fs.readFileSync('content/learn/n5/inventory.json', 'utf8')) as {
  kanji: Array<{ id: string; unitId: string; character: string; meaningEn: string }>;
};

const n5Entries: CourseKanjiEntry[] = n5Inventory.kanji.map(k => ({
  id: k.id,
  unitId: k.unitId,
  character: k.character,
  meaning: k.meaningEn,
  available: true,
}));

test('all 300 bundled KanjiVG characters have valid in-bounds component stroke indices and no CDP placeholders', () => {
  const strokeChars = strokesData.characters as Record<string, string[]>;
  const compChars = (componentsData as { characters: Record<string, { atomic?: boolean; components: Array<{ glyph: string; strokes: number[] }>; elements: string[] }> }).characters;

  const keys = Object.keys(strokeChars);
  assert.equal(keys.length, 300);

  for (const ch of keys) {
    const rec = compChars[ch];
    assert.ok(rec, `Missing component record for ${ch}`);
    const strokeCount = strokeChars[ch].length;
    assert.ok(!JSON.stringify(rec).includes('CDP-'), `Found CDP placeholder in ${ch}`);
    for (const comp of rec.components) {
      assert.ok(comp.strokes.length > 0, `Empty strokes for component ${comp.glyph} in ${ch}`);
      for (const idx of comp.strokes) {
        assert.ok(idx >= 0 && idx < strokeCount, `Stroke index ${idx} out of bounds (${strokeCount}) in ${ch}`);
      }
    }
  }
});

test('decomposes key N5 compound and atomic kanji with accurate strokes and curriculum peers', () => {
  const rest = resolveKanjiStructure('休', 'U12', n5Entries);
  assert.equal(rest.atomic, false);
  assert.deepEqual(rest.components.map(c => c.glyph), ['亻', '木']);
  assert.deepEqual(rest.components[0].strokes, [0, 1]);
  assert.deepEqual(rest.components[1].strokes, [2, 3, 4, 5]);
  assert.equal(rest.components[0].isRadical, true);
  assert.ok(rest.components[0].peers.some(p => p.term === '人' || p.term === '何'));
  assert.ok(rest.components[1].peers.some(p => p.term === '木' || p.term === '本' || p.term === '校'));

  const sun = resolveKanjiStructure('日', 'U01', n5Entries);
  assert.equal(sun.atomic, true);
  assert.equal(sun.components.length, 0);
  assert.ok(sun.componentUsedIn.some(p => p.term === '時'));
  assert.ok(sun.componentUsedIn.some(p => p.term === '間'));

  const speak = resolveKanjiStructure('話', 'U10', n5Entries);
  assert.deepEqual(speak.components.map(c => c.glyph), ['言', '舌']);
  assert.ok(speak.components[0].peers.some(p => p.term === '語' || p.term === '読'));
});

test('resolves bidirectional visual confusable pairs filtered strictly to active course inventory', () => {
  for (const pair of KANJI_CONFUSABLE_PAIRS) {
    assert.ok(pair.a !== pair.b, `Self-confusable pair ${pair.a}`);
    assert.ok(pair.hintForA.trim().length > 10);
    assert.ok(pair.hintForB.trim().length > 10);
    assert.ok(pair.hintForAEn.trim().length > 10);
    assert.ok(pair.hintForBEn.trim().length > 10);
  }

  const sunConfusables = resolveKanjiConfusables('日', n5Entries);
  assert.ok(sunConfusables.some(c => c.term === '白'));
  assert.ok(sunConfusables.every(c => n5Entries.some(e => e.id === c.itemId)));

  const whiteConfusables = resolveKanjiConfusables('白', n5Entries);
  assert.ok(whiteConfusables.some(c => c.term === '日'));
  assert.ok(whiteConfusables.some(c => c.term === '百'));

  // N5-only filter must exclude N4-only confusables like 親 when viewing 新 in N5
  const newConfusablesN5 = resolveKanjiConfusables('新', n5Entries);
  assert.equal(newConfusablesN5.some(c => c.term === '親'), false);
});
