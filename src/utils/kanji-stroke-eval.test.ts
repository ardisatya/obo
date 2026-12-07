import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  evaluateUserStroke,
  parseKanjiStroke,
  pointsToSvgPath,
  resamplePolyline,
  type StrokePoint,
} from './kanji-stroke-eval';

const strokeFile = JSON.parse(fs.readFileSync('src/data/kanji-strokes.json', 'utf8')) as {
  characters: Record<string, string[]>;
};

test('parses all 300 bundled KanjiVG characters into non-empty strokes inside 0..109 bounds', () => {
  const chars = Object.keys(strokeFile.characters);
  assert.equal(chars.length, 300);
  for (const ch of chars) {
    const strokes = strokeFile.characters[ch];
    assert.ok(strokes.length > 0, `expected strokes for ${ch}`);
    for (const d of strokes) {
      const parsed = parseKanjiStroke(d);
      assert.equal(parsed.samples.length, 24);
      assert.ok(parsed.length > 2, `stroke too short for ${ch}`);
      for (const p of parsed.samples) {
        assert.ok(p.x >= -5 && p.x <= 115 && p.y >= -5 && p.y <= 115, `out of bounds for ${ch}: ${p.x},${p.y}`);
      }
    }
  }
});

test('detects sharp corner in stroke 2 of 日 (┐) and rejects straight diagonal shortcut', () => {
  const stroke2 = parseKanjiStroke(strokeFile.characters['日'][1]);
  assert.equal(stroke2.hasSharpTurn, true);

  // Accurate trace with mild hand jitter is accepted
  const goodTrace: StrokePoint[] = stroke2.samples.map((p, idx) => ({
    x: p.x + Math.sin(idx) * 2.5,
    y: p.y + Math.cos(idx) * 2.5,
  }));
  const good = evaluateUserStroke(goodTrace, stroke2, { guidance: 'trace' });
  assert.equal(good.accepted, true);

  // Straight diagonal from top-left to bottom-right skips the corner and must be rejected
  const shortcut = resamplePolyline([stroke2.start, stroke2.end], 20);
  const bad = evaluateUserStroke(shortcut, stroke2, { guidance: 'trace' });
  assert.equal(bad.accepted, false);
  if (!bad.accepted) {
    assert.ok(bad.reason === 'corner' || bad.reason === 'shape');
  }
});

test('rejects reversed stroke direction on horizontal and vertical strokes', () => {
  const stroke1 = parseKanjiStroke(strokeFile.characters['日'][0]); // vertical down
  const stroke3 = parseKanjiStroke(strokeFile.characters['日'][2]); // horizontal right

  const reversedVertical = [...stroke1.samples].reverse();
  const resV = evaluateUserStroke(reversedVertical, stroke1, { guidance: 'trace' });
  assert.equal(resV.accepted, false);
  if (!resV.accepted) assert.equal(resV.reason, 'reverse');

  const reversedHorizontal = [...stroke3.samples].reverse();
  const resH = evaluateUserStroke(reversedHorizontal, stroke3, { guidance: 'trace' });
  assert.equal(resH.accepted, false);
  if (!resH.accepted) assert.equal(resH.reason, 'reverse');
});

test('rejects accidental tap/short stroke and far-away start point', () => {
  const stroke1 = parseKanjiStroke(strokeFile.characters['日'][0]);

  const tinyTap = [stroke1.start, { x: stroke1.start.x + 1, y: stroke1.start.y + 1 }];
  const tapRes = evaluateUserStroke(tinyTap, stroke1, { guidance: 'trace' });
  assert.equal(tapRes.accepted, false);
  if (!tapRes.accepted) assert.equal(tapRes.reason, 'short');

  const wrongSpot = stroke1.samples.map(p => ({ x: p.x + 42, y: p.y }));
  const spotRes = evaluateUserStroke(wrongSpot, stroke1, { guidance: 'trace' });
  assert.equal(spotRes.accepted, false);
  if (!spotRes.accepted) assert.equal(spotRes.reason, 'start');
});

test('recall mode accepts gently shifted strokes using recallOffset', () => {
  const stroke3 = parseKanjiStroke(strokeFile.characters['日'][2]);
  const shifted = stroke3.samples.map(p => ({ x: p.x + 10, y: p.y - 8 }));
  const res = evaluateUserStroke(shifted, stroke3, {
    guidance: 'recall',
    recallOffset: { x: 10, y: -8 },
  });
  assert.equal(res.accepted, true);
});

test('pointsToSvgPath serializes polylines cleanly', () => {
  assert.equal(pointsToSvgPath([]), '');
  assert.equal(pointsToSvgPath([{ x: 10, y: 20 }, { x: 30, y: 40 }]), 'M10.0,20.0 L30.0,40.0');
});
