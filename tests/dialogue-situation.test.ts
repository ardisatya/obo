import { describe, expect, test } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { splitDialogueSituation } from '../src/practice/dialogue-situation';

const HAS_JA = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;

describe('splitDialogueSituation', () => {
  test('strips parenthetical Japanese into hints while preserving register and gloss', () => {
    expect(splitDialogueSituation(['bukan dokter (医者[いしゃ]) · sopan'])).toEqual({
      situation: 'bukan dokter · sopan',
      hints: ['医者[いしゃ]'],
    });
    expect(splitDialogueSituation(['jadi bisa naik (乗[の]る · potensial + perubahan lampau) · sopan'])).toEqual({
      situation: 'jadi bisa naik · potensial · perubahan lampau · sopan',
      hints: ['乗[の]る'],
    });
    expect(splitDialogueSituation(['Hana (ハナさん) adalah dokter (医者[いしゃ])'])).toEqual({
      situation: 'Hana adalah dokter',
      hints: ['ハナさん', '医者[いしゃ]'],
    });
  });

  test('unwraps leading-Japanese glosses and keeps non-Japanese parens intact', () => {
    expect(splitDialogueSituation(['電車[でんしゃ]が遅[おく]れる (kereta terlambat · lampau)'])).toEqual({
      situation: 'kereta terlambat · lampau',
      hints: ['電車[でんしゃ]が遅[おく]れる'],
    });
    expect(splitDialogueSituation(['in front of (the fridge)'])).toEqual({
      situation: 'in front of (the fridge)',
      hints: [],
    });
  });

  test('handles inline Japanese and prepositions cleanly', () => {
    expect(splitDialogueSituation(['dari 東京[とうきょう] sampai 大阪[おおさか]'])).toEqual({
      situation: 'dari … sampai …',
      hints: ['東京[とうきょう]', '大阪[おおさか]'],
    });
    expect(splitDialogueSituation(['minum (飲[の]みます) · bentuk た'])).toEqual({
      situation: 'minum · bentuk ta',
      hints: ['飲[の]みます'],
    });
    expect(splitDialogueSituation(['tidak naik (乗[の]ります) · bentuk ない'])).toEqual({
      situation: 'tidak naik · bentuk nai',
      hints: ['乗[の]ります'],
    });
  });

  test('produces zero leftover Japanese and non-empty cues across every N5 & N4 production question (sentence completion + dialogue response)', () => {
    const files = [
      '.obo-preview/learn/n5.json',
      '.obo-preview/learn/n5.en.json',
      '.obo-preview/learn/n4.json',
      '.obo-preview/learn/n4.en.json',
    ];
    for (const file of files) {
      if (!existsSync(file)) continue;
      const data = JSON.parse(readFileSync(file, 'utf8'));
      const questions = [
        ...data.objectives.flatMap((o: { questions: unknown[] }) => o.questions),
        ...(data.unitReviews ?? []).flatMap((r: { questions: unknown[] }) => r.questions),
      ];
      for (const q of questions) {
        if (q.kind !== 'production' || !q.productionKey?.cues?.length) continue;
        const res = splitDialogueSituation(q.productionKey.cues);
        expect(res.situation.length, `${file} ${q.id} situation should not be empty`).toBeGreaterThan(0);
        expect(HAS_JA.test(res.situation), `${file} ${q.id} leaked Japanese: ${res.situation}`).toBe(false);
      }
    }
  });
});
