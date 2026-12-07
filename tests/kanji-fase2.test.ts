import { afterEach, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { Store } from '../electron/store';
import { LexiconStore } from '../electron/lexicon-store';
import { compileLexicon } from '../scripts/lexicon-content.mjs';
import authored from '../content/learn/lexicon/u01.mjs';

const open: Store[] = [];
afterEach(() => open.splice(0).forEach(s => s.db.close()));

function setup() {
  const base = new Store(':memory:');
  open.push(base);
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const resource = compileLexicon(inventory, authored);
  return { base, resource, lexicon: new LexiconStore(base.db, inventory, resource) };
}

it('attaches KanjiVG components, radical families, and confusables to Kanji items without grading leakage', () => {
  const { lexicon } = setup();

  // Atomic kanji 日
  const sun = lexicon.item('kanji', 'K001');
  expect(sun.atomicKanji).toBe(true);
  expect(sun.componentUsedIn?.some(p => p.term === '時')).toBe(true);
  expect(sun.confusables?.some(c => c.term === '白')).toBe(true);
  expect(sun.confusables?.some(c => c.term === '百')).toBe(true);

  // Compound kanji 学 (⺍ + 冖 + 子)
  const study = lexicon.item('kanji', 'K005');
  expect(study.components?.map(c => c.glyph)).toEqual(['⺍', '冖', '子']);
  expect(study.components?.[2]?.isRadical).toBe(true);
  expect(study.components?.[2]?.strokes).toEqual([5, 6, 7]);
  expect(study.components?.[2]?.peers.some(p => p.term === '子' || p.term === '好')).toBe(true);

  // Compound kanji 休 (reference unit) still resolves components & confusables
  const restId = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8')).kanji.find(
    (k: { character: string }) => k.character === '休',
  )!.id;
  const rest = lexicon.item('kanji', restId);
  expect(rest.term).toBe('休');
  expect(rest.components?.map(c => c.glyph)).toEqual(['亻', '木']);
  expect(rest.confusables?.some(c => c.term === '本' || c.term === '木')).toBe(true);

  // Zero grading leakage
  expect(JSON.stringify([sun, study, rest])).not.toMatch(/correctOptionId|optionFeedback|questions/);
});

it('includes visual confusable discrimination MCQs with targeted feedback in Kanji Unit Mini-Review', () => {
  const { lexicon } = setup();
  const vr = lexicon.start('kanji', 'U01-VR');
  expect(vr.questions).toHaveLength(10);

  const discQuestions = vr.questions.filter(q => /bentuk yang mirip/i.test(q.prompt));
  expect(discQuestions.length).toBeGreaterThanOrEqual(1);

  const q = discQuestions[0]!;
  expect(q.hideFurigana).toBe(true);
  expect(q.options).toHaveLength(4);
  // Options should include single kanji characters
  expect(q.options.every(o => [...o.text].length === 1)).toBe(true);

  // Submitting an option grades cleanly and returns visual differentiation explanation
  const updated = lexicon.answer({
    sessionId: vr.id,
    questionId: q.id,
    optionId: q.options[0].id,
    submissionId: randomUUID(),
  });
  const ans = updated.answers.find(a => a.questionId === q.id);
  expect(ans?.explanation?.length).toBeGreaterThan(15);
});
