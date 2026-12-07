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

it('resolves related curriculum vocabulary for Kanji without leaking grading fields', () => {
  const { lexicon } = setup();
  const item = lexicon.item('kanji', 'K001'); // 日
  expect(item.relatedVocab?.length).toBeGreaterThan(0);
  expect(item.relatedVocab?.some(v => v.term === '日本')).toBe(true);
  expect(JSON.stringify(item)).not.toMatch(/correctOptionId|optionFeedback|questions/);
});

it('searches kanji across units by kanji, on/kun reading, example reading, and meaning', () => {
  const { lexicon } = setup();
  const byOn = lexicon.search('kanji', 'にち');
  expect(byOn.some(hit => hit.term === '日')).toBe(true);
  const byExample = lexicon.search('kanji', 'にほん');
  expect(byExample.some(hit => hit.term === '日')).toBe(true);
  const byMeaning = lexicon.search('kanji', 'hari');
  expect(byMeaning.some(hit => hit.term === '日')).toBe(true);
});

it('builds Kanji Unit Mini-Review with typed contextual reading production questions', () => {
  const { lexicon } = setup();
  const unit = lexicon.unit('kanji', 'U01');
  expect(unit.unitReview).toMatchObject({ id: 'U01-VR', questionCount: 10, inProgress: false });

  const vr = lexicon.start('kanji', 'U01-VR');
  expect(vr.questions).toHaveLength(10);
  const prod = vr.questions.filter(q => q.kind === 'production');
  expect(prod.length).toBeGreaterThanOrEqual(3);
  for (const q of prod) {
    expect(q.hideFurigana).toBe(true);
    expect(q.production?.template[0]?.before).toContain('→');
  }

  // Answer a production question correctly and verify grading works
  const firstProd = prod[0]!;
  const promptWord = (firstProd.production?.template[0]?.before ?? '').replace(/\s*→\s*$/, '').trim();
  const matchingItem = unit.items.map(s => lexicon.item('kanji', s.id)).find(item =>
    item.examples.some(e => e.word === promptWord && e.reading),
  );
  const expectedReading = matchingItem?.examples.find(e => e.word === promptWord && e.reading)?.reading!;
  const updated = lexicon.answer({
    sessionId: vr.id,
    questionId: firstProd.id,
    inputs: [expectedReading],
    submissionId: randomUUID(),
  });
  expect(updated.answers[0]?.correct).toBe(true);
});

it('builds Weak-Kanji Drill for kanji scoring below 100%', () => {
  const { lexicon } = setup();
  expect(() => lexicon.start('kanji', 'U01-WEAK')).toThrow(/tidak ada kanji/i);

  const batch = lexicon.start('kanji', 'U01-B01');
  lexicon.markRead('kanji', batch.itemIds);
  // Answer every question with option[0] so at least some kanji score < 100%
  for (const q of batch.questions) {
    lexicon.answer({
      sessionId: batch.id,
      questionId: q.id,
      optionId: q.options[0].id,
      submissionId: randomUUID(),
    });
  }
  const unitAfter = lexicon.unit('kanji', 'U01');
  expect(unitAfter.weakItemIds?.length).toBeGreaterThan(0);

  const weak = lexicon.start('kanji', 'U01-WEAK');
  expect(weak.title).toContain('Kanji');
  expect(weak.questions.length).toBeGreaterThan(0);
  expect(weak.questions.some(q => q.kind === 'production')).toBe(true);
});
