import { expect, it } from 'vitest';
import { extractJsonObject, generateBookScenario, generateSpeakingReview, generateSpeakingTurn } from '../electron/speaking-ai';
import type { SpeakingSessionContext } from '../src/speaking-shared';

const ctx: SpeakingSessionContext = {
  scenarioTitle: 'Memilih Tas',
  scenarioTitleEn: 'Choosing a Bag',
  scenarioTitleJa: 'かばんを選ぶ',
  canDo: 'Membandingkan dua tas secara sopan.',
  canDoEn: 'Compare two bags politely.',
  partnerName: 'Staf Toko',
  partnerRole: 'Sopan · です/ます',
  partnerRoleEn: 'Polite clerk',
  partnerVoiceStyle: 'Ramah',
  missions: [{ id: 'm1', text: 'Bandingkan dua tas', textEn: 'Compare two bags' }],
  completedMissionIds: [],
  starterHints: [],
  hafalanTargets: [{ cardId: 'c1', term: '軽い', reading: 'かるい', meaning: 'ringan', deckId: 'd1', deckName: 'N5' }],
  usedHafalanTerms: [],
  suggestedTurns: 4,
};

it('extracts JSON safely even when wrapped in markdown fences', () => {
  expect(extractJsonObject('```json\n{"ok":true}\n```')).toEqual({ ok: true });
});

it('generates structured partner replies in Flow Mode without leaking instructions', async () => {
  let capturedBody: any;
  const fetcher: typeof fetch = async (_url, init) => {
    capturedBody = JSON.parse(init!.body as string);
    return new Response(
      JSON.stringify({
        choices: [
          {
            finish_reason: 'stop',
            message: {
              content: JSON.stringify({
                replyJa: '青いほうが軽いですよ。',
                replyKana: 'あおい ほう が かるい です よ。',
                translation: 'Yang biru lebih ringan lho.',
                completedMissionIds: ['m1'],
                usedHafalanTerms: ['軽い'],
                shouldWrapUp: false,
              }),
            },
          },
        ],
      })
    );
  };

  const result = await generateSpeakingTurn(
    {
      key: 'test-key',
      model: 'test/model',
      language: 'id',
      stage: 'guided',
      level: 'N5',
      register: 'polite',
      context: ctx,
      turns: [],
      userUtterance: 'どちらのほうが軽いですか。',
    },
    new AbortController().signal,
    fetcher
  );
  expect(result.replyJa).toBe('青いほうが軽いですよ。');
  expect(result.completedMissionIds).toEqual(['m1']);
  expect(capturedBody.messages[0].content).toContain('NEVER interrupt the conversation with grammar corrections');
});

it('generates calm session review and spoiler-free book scenario', async () => {
  const reviewFetcher: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [
          {
            finish_reason: 'stop',
            message: {
              content: JSON.stringify({
                canDo: {
                  achieved: true,
                  achievedCount: 1,
                  totalMissions: 1,
                  registerConsistent: false,
                  registerNote: 'Sempat memakai どっち di situasi toko.',
                  summary: 'Maksud tersampaikan dengan jelas.',
                  strengths: ['Berani bertanya'],
                },
                items: [
                  {
                    kind: 'correction',
                    original: 'どっちが軽いですか',
                    improved: 'どちらのほうが軽いですか',
                    improvedReading: 'どちら の ほう が かるい です か',
                    explanation: 'Gunakan どちら untuk situasi sopan di toko.',
                    saveSuggestion: { term: 'どちらのほうが', reading: 'どちらのほうが', meaning: 'yang mana lebih...' },
                  },
                ],
                recurringNotes: ['Bedakan どっち (kasual) dan どちら (sopan)'],
              }),
            },
          },
        ],
      })
    );

  const review = await generateSpeakingReview(
    {
      key: 'test-key',
      model: 'test/model',
      language: 'id',
      stage: 'guided',
      level: 'N5',
      register: 'polite',
      context: ctx,
      turns: [{ id: 't1', sessionId: 's1', position: 0, sender: 'user', text: 'どっちが軽いですか', reading: '', translation: '', inputMode: 'text', usedTargets: [], createdAt: '2026-01-01' }],
      hintsUsed: 0,
      translationsPeeked: 0,
      textPeeked: 0,
    },
    new AbortController().signal,
    reviewFetcher
  );
  expect(review.items[0].kind).toBe('correction');
  expect(review.items[0].saveSuggestion?.term).toBe('どちらのほうが');

  const bookFetcher: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [
          {
            finish_reason: 'stop',
            message: {
              content: JSON.stringify({
                title: 'Diskusi Bab 1',
                titleJa: '第1章の感想',
                canDo: 'Menceritakan kesan bacaan',
                partnerName: 'Kenji',
                partnerRole: 'Teman baca',
                openingJa: '最初のシーン、どう思った？',
                openingKana: 'さいしょ の シーン、どう おもった？',
                openingTranslation: 'Menurutmu adegan awal tadi gimana?',
                missions: [{ id: 'm1', text: 'Ceritakan kesanmu' }],
                starterHints: [{ pattern: '〜と思ったよ', tip: 'Sampaikan kesanmu' }],
              }),
            },
          },
        ],
      })
    );

  const bookRes = await generateBookScenario(
    { key: 'test-key', model: 'test/model', language: 'id', bookTitle: '森の帰り道', chapterTitle: '第一章', excerpt: '森の中で道に迷った。', level: 'N4', register: 'casual' },
    new AbortController().signal,
    bookFetcher
  );
  expect(bookRes.partnerName).toBe('Kenji');
});
