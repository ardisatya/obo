import { describe, expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { MiniScenario, ShunkanDeck } from '../src/learn-shared';

type LabLanguageMap<T> = { id: Record<string, T>; en: Record<string, T> };
type UnitLabsModule = {
  UNIT_SHUNKAN_DECKS: { n5: LabLanguageMap<ShunkanDeck>; n4: LabLanguageMap<ShunkanDeck> };
  UNIT_MINI_SCENARIOS: { n5: LabLanguageMap<MiniScenario>; n4: LabLanguageMap<MiniScenario> };
};

const HAN_RE = /\p{Script=Han}/u;
const ANNOTATED_RE = /[\p{Script=Han}々〆ヵヶ]+\[[^\]]+\]/gu;
const JP_CHAR_RE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

function hasUnannotatedKanji(text: string): boolean {
  const stripped = String(text || '').replace(/==/gu, '').replace(ANNOTATED_RE, '');
  return HAN_RE.test(stripped);
}

describe('Unit Practice Labs (40/40 JLPT N5 & N4 Rollout)', () => {
  for (const level of ['n5', 'n4'] as const) {
    it(`covers 100% of ${level.toUpperCase()} units and objectives across ID & EN with strict furigana`, async () => {
      const { UNIT_SHUNKAN_DECKS, UNIT_MINI_SCENARIOS } = (await import(
        pathToFileURL(path.resolve('content/learn/unit-labs/index.mjs')).href
      )) as UnitLabsModule;
      const coursePath = path.resolve(`.obo-preview/learn/${level}.json`);
      const course = JSON.parse(await readFile(coursePath, 'utf8')) as {
        units: Array<{ id: string; objectiveIds: string[] }>;
      };
      expect(course.units).toHaveLength(20);

      const idDecks = UNIT_SHUNKAN_DECKS[level].id;
      const enDecks = UNIT_SHUNKAN_DECKS[level].en;
      const idScenarios = UNIT_MINI_SCENARIOS[level].id;
      const enScenarios = UNIT_MINI_SCENARIOS[level].en;

      expect(Object.keys(idDecks)).toHaveLength(20);
      expect(Object.keys(enDecks)).toHaveLength(20);
      expect(Object.keys(idScenarios)).toHaveLength(20);
      expect(Object.keys(enScenarios)).toHaveLength(20);

      const cardIds = new Set<string>();
      for (const unit of course.units) {
        const deckId = idDecks[unit.id];
        const deckEn = enDecks[unit.id];
        expect(deckId, `${level} ${unit.id} missing ID deck`).toBeDefined();
        expect(deckEn, `${level} ${unit.id} missing EN deck`).toBeDefined();
        expect(deckId.cards.length).toBe(deckEn.cards.length);

        const covered = new Set<string>();
        for (let i = 0; i < deckId.cards.length; i++) {
          const cId = deckId.cards[i];
          const cEn = deckEn.cards[i];
          expect(cId.id).toBe(cEn.id);
          expect(cId.objectiveId).toBe(cEn.objectiveId);
          expect(cId.answerJa).toBe(cEn.answerJa);
          expect(cardIds.has(cId.id)).toBe(false);
          cardIds.add(cId.id);
          covered.add(cId.objectiveId);

          // Anti-spoiler check: prompts must never contain Japanese characters
          expect(JP_CHAR_RE.test(cId.prompt), `${cId.id} ID prompt has Japanese`).toBe(false);
          expect(JP_CHAR_RE.test(cEn.prompt), `${cEn.id} EN prompt has Japanese`).toBe(false);

          // Strict furigana on all Japanese strings
          expect(hasUnannotatedKanji(cId.answerJa), `${cId.id} answerJa unannotated kanji`).toBe(false);
          for (const h of cId.wordHints || []) {
            expect(hasUnannotatedKanji(h), `${cId.id} wordHint unannotated kanji: ${h}`).toBe(false);
          }
          for (const alt of cId.alternatives || []) {
            expect(hasUnannotatedKanji(alt), `${cId.id} alternative unannotated kanji: ${alt}`).toBe(false);
          }
        }

        for (const objId of unit.objectiveIds) {
          expect(covered.has(objId), `${level} ${unit.id} missing objective ${objId}`).toBe(true);
        }

        const scId = idScenarios[unit.id];
        const scEn = enScenarios[unit.id];
        expect(scId, `${level} ${unit.id} missing ID scenario`).toBeDefined();
        expect(scEn, `${level} ${unit.id} missing EN scenario`).toBeDefined();
        expect(scId.format).toBe(scEn.format);
        expect(['chat', 'memo', 'email']).toContain(scId.format);
        expect(scId.missions.length).toBe(scEn.missions.length);
        expect(scId.rubric.length).toBe(scEn.rubric.length);
        expect(scId.incoming.ja).toBe(scEn.incoming.ja);
        expect(scId.modelReply.ja).toBe(scEn.modelReply.ja);
        expect(hasUnannotatedKanji(scId.incoming.ja), `${level} ${unit.id} incoming.ja unannotated kanji`).toBe(false);
        expect(hasUnannotatedKanji(scId.modelReply.ja), `${level} ${unit.id} modelReply.ja unannotated kanji`).toBe(false);
        if (level === 'n5') {
          expect(Boolean(scId.starterFrame), `N5 ${unit.id} should include starterFrame`).toBe(true);
        }
      }
    });
  }
});
