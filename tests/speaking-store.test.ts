import { afterEach, expect, it } from 'vitest';
import { Store } from '../electron/store';
import { StudyStore } from '../electron/study-store';
import { SpeakingStore } from '../electron/speaking-store';
import type { SpeakingSessionContext } from '../src/speaking-shared';

const opened: Store[] = [];
afterEach(() => {
  opened.splice(0).forEach((s) => s.db.close());
});

const sampleContext = (): SpeakingSessionContext => ({
  scenarioTitle: 'Membandingkan Barang',
  scenarioTitleEn: 'Comparing Items',
  scenarioTitleJa: '日本の天気',
  canDo: 'Membandingkan dua pilihan dengan sopan.',
  canDoEn: 'Compare two options politely.',
  partnerName: 'Staf Toko',
  partnerRole: 'Sopan · です/ます',
  partnerRoleEn: 'Polite clerk',
  partnerVoiceStyle: 'Ramah',
  missions: [{ id: 'm1', text: 'Bandingkan dua tas', textEn: 'Compare two bags' }],
  completedMissionIds: [],
  starterHints: [{ pattern: 'どちらのほうが軽いですか', tip: 'Pakai どちら', tipEn: 'Use どちら' }],
  hafalanTargets: [],
  usedHafalanTerms: [],
  suggestedTurns: 4,
});

it('tracks speaking sessions, independence peeks, reviews, progress and Hafalan candidates locally', async () => {
  const base = new Store(':memory:');
  opened.push(base);
  const study = new StudyStore(base.db);
  const speaking = new SpeakingStore(base.db);

  const deck = study.createDeck('Kosakata N5');
  const saved = await study.saveVocabulary({ deckId: deck.id, term: '軽い', reading: 'かるい', meaning: 'ringan' });

  const candidates = speaking.hafalanCandidates(10);
  expect(candidates).toHaveLength(1);
  expect(candidates[0].term).toBe('軽い');

  const ctx = { ...sampleContext(), hafalanTargets: candidates };
  const s1 = speaking.createSession({
    stage: 'guided',
    scenarioId: 'guided-u18',
    level: 'N5',
    register: 'polite',
    title: 'Membandingkan Barang',
    context: ctx,
    openingTurn: { text: 'いらっしゃいませ！', reading: 'いらっしゃいませ！', translation: 'Selamat datang!' },
  });
  expect(s1.turns).toHaveLength(1);
  expect(s1.round).toBe(1);

  speaking.recordPeek(s1.id, 'hint');
  speaking.recordPeek(s1.id, 'translation');
  const withExchange = speaking.appendExchange(
    s1.id,
    { text: 'どちらのほうが軽いですか。', inputMode: 'text', usedTargets: ['軽い'] },
    { text: '青いほうが軽いですよ。', reading: 'あおい ほう が かるい です よ。', translation: 'Yang biru lebih ringan.' },
    { ...ctx, completedMissionIds: ['m1'], usedHafalanTerms: ['軽い'] }
  );
  expect(withExchange.turns).toHaveLength(3);
  expect(withExchange.hintsUsed).toBe(1);
  expect(withExchange.translationsPeeked).toBe(1);

  const reviewed = speaking.saveReview(s1.id, {
    model: 'test-model',
    language: 'id',
    canDo: { achieved: true, achievedCount: 1, totalMissions: 1, registerConsistent: true, registerNote: 'Sopan konsisten', summary: 'Bagus!', strengths: ['Sopan'] },
    items: [{ kind: 'praise', original: 'どちらのほうが軽いですか。', improved: 'どちらのほうが軽いですか。', improvedReading: 'どちら の ほう が かるい です か。', explanation: 'Sudah tepat!' }],
    recurringNotes: ['Perhatikan partikel のほうが'],
  });
  expect(reviewed.status).toBe('reviewed');
  expect(speaking.getProgressMap()['guided-u18']).toMatchObject({ attempts: 1, bestIndependent: false });
  expect(speaking.getRecurringNotes()).toEqual(['Perhatikan partikel のほうが']);

  // Round 2 completed with 0 hints and 0 translation peeks upgrades bestIndependent to true
  const s2 = speaking.createSession({
    stage: 'guided',
    scenarioId: 'guided-u18',
    level: 'N5',
    register: 'polite',
    title: 'Membandingkan Barang',
    context: ctx,
    round: 2,
    parentSessionId: s1.id,
  });
  expect(s2.round).toBe(2);
  expect(s2.parentSessionId).toBe(s1.id);
  speaking.saveReview(s2.id, {
    model: 'test-model',
    language: 'id',
    canDo: { achieved: true, achievedCount: 1, totalMissions: 1, registerConsistent: true, registerNote: 'Sopan konsisten', summary: 'Mandiri!', strengths: ['Mandiri'] },
    items: [],
    recurringNotes: [],
  });
  expect(speaking.getProgressMap()['guided-u18']).toMatchObject({ attempts: 2, bestIndependent: true });
});
