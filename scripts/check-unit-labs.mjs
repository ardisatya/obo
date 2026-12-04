import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { UNIT_SHUNKAN_DECKS, UNIT_MINI_SCENARIOS } from '../content/learn/unit-labs/index.mjs';

const ANNOTATED_RE = /([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu;
const HAS_KANJI_RE = /[\p{Script=Han}々〆ヵヶ]/u;
const HAS_JA_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;

function checkAnnotated(text, ctx, errors) {
  if (typeof text !== 'string' || !text.trim()) {
    errors.push(`${ctx}: empty Japanese text`);
    return;
  }
  const hlCount = (text.match(/==/gu) || []).length;
  if (hlCount % 2 !== 0) errors.push(`${ctx}: unbalanced == highlight in "${text}"`);
  const stripped = text.replace(/==/gu, '').replace(ANNOTATED_RE, '');
  if (HAS_KANJI_RE.test(stripped)) {
    errors.push(`${ctx}: unannotated kanji in "${text}" (remainder: "${stripped}")`);
  }
  if (/[\[\]]/u.test(stripped)) {
    errors.push(`${ctx}: invalid bracket/reading in "${text}"`);
  }
}

async function main() {
  const errors = [];
  const stats = { n5: { units: 0, cards: 0 }, n4: { units: 0, cards: 0 } };
  const seenCardIds = new Set();

  for (const level of ['n5', 'n4']) {
    const course = JSON.parse(await readFile(path.resolve(`.obo-preview/learn/${level}.json`), 'utf8'));
    const unitObjs = new Map(course.units.map(u => [u.id, new Set(u.objectiveIds)]));

    for (const unit of course.units) {
      const uid = unit.id;
      const shId = UNIT_SHUNKAN_DECKS[level]?.id?.[uid];
      const shEn = UNIT_SHUNKAN_DECKS[level]?.en?.[uid];
      const scId = UNIT_MINI_SCENARIOS[level]?.id?.[uid];
      const scEn = UNIT_MINI_SCENARIOS[level]?.en?.[uid];

      if (!shId || !shEn) {
        errors.push(`${level.toUpperCase()} ${uid}: missing Shunkan deck (id:${Boolean(shId)}, en:${Boolean(shEn)})`);
        continue;
      }
      if (!scId || !scEn) {
        errors.push(`${level.toUpperCase()} ${uid}: missing Mini Scenario (id:${Boolean(scId)}, en:${Boolean(scEn)})`);
        continue;
      }

      stats[level].units++;
      stats[level].cards += shId.cards.length;

      if (shId.cards.length !== shEn.cards.length) {
        errors.push(`${level.toUpperCase()} ${uid}: Shunkan card count mismatch ID(${shId.cards.length}) vs EN(${shEn.cards.length})`);
      }

      const covered = new Set();
      const allowed = unitObjs.get(uid);
      const seenPromptsId = new Set();

      shId.cards.forEach((card, idx) => {
        const enCard = shEn.cards[idx];
        const ctx = `${level.toUpperCase()} ${uid} Shunkan[${card.id}]`;
        if (seenCardIds.has(card.id)) errors.push(`${ctx}: duplicate card id`);
        seenCardIds.add(card.id);
        if (!allowed.has(card.objectiveId)) errors.push(`${ctx}: objectiveId ${card.objectiveId} not in ${uid}`);
        covered.add(card.objectiveId);
        if (enCard && (enCard.id !== card.id || enCard.objectiveId !== card.objectiveId)) {
          errors.push(`${ctx}: ID/EN card order or objectiveId mismatch`);
        }
        if (HAS_JA_RE.test(card.prompt)) errors.push(`${ctx}: Japanese spoiler in ID prompt "${card.prompt}"`);
        if (enCard && HAS_JA_RE.test(enCard.prompt)) errors.push(`${ctx}: Japanese spoiler in EN prompt "${enCard.prompt}"`);
        if (seenPromptsId.has(card.prompt)) errors.push(`${ctx}: duplicate prompt in unit`);
        seenPromptsId.add(card.prompt);

        checkAnnotated(card.answerJa, `${ctx}.answerJa`, errors);
        for (const h of card.wordHints) checkAnnotated(h, `${ctx}.wordHints`, errors);
        for (const a of card.alternatives || []) checkAnnotated(a, `${ctx}.alternatives`, errors);
      });

      for (const objId of allowed) {
        if (!covered.has(objId)) errors.push(`${level.toUpperCase()} ${uid}: Shunkan does not cover objective ${objId}`);
      }

      const scCtx = `${level.toUpperCase()} ${uid} Scenario`;
      if (scId.format !== scEn.format) errors.push(`${scCtx}: format mismatch ID vs EN`);
      if (scId.missions.length !== scEn.missions.length) errors.push(`${scCtx}: missions count mismatch`);
      if (Boolean(scId.starterFrame) !== Boolean(scEn.starterFrame)) errors.push(`${scCtx}: starterFrame parity mismatch`);
      if (level === 'n5' && !scId.starterFrame) errors.push(`${scCtx}: N5 scenario should include starterFrame`);
      checkAnnotated(scId.incoming.ja, `${scCtx}.incoming.ja`, errors);
      if (scId.starterFrame) checkAnnotated(scId.starterFrame, `${scCtx}.starterFrame`, errors);
      checkAnnotated(scId.modelReply.ja, `${scCtx}.modelReply.ja`, errors);
    }
  }

  if (errors.length) {
    console.error(`Unit labs validation FAILED (${errors.length} issues):`);
    for (const e of errors.slice(0, 40)) console.error('  -', e);
    if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more`);
    process.exit(1);
  }

  console.log(
    `Unit Labs valid: N5 ${stats.n5.units}/20 units (${stats.n5.cards} Shunkan cards, 20 scenarios, ID & EN) · N4 ${stats.n4.units}/20 units (${stats.n4.cards} Shunkan cards, 20 scenarios, ID & EN) · 100% objective coverage!`
  );
}

await main();
