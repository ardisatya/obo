import { describe, expect, it } from 'vitest';
import { computeProductionDiff, matchesAnnotatedInput } from '../src/practice/production-diff';
import { gradeProduction } from '../electron/learn-grader';
import type { LearnQuestionKey } from '../src/learn-shared';

describe('production-diff', () => {
  it('compares kana-to-kana when the learner submits kana-only input', () => {
    const diff = computeProductionDiff('はなせますようになりました', [
      '話[はな]せるようになりました',
      'はなせるようになりました',
    ]);
    expect(diff).toBeDefined();
    expect(diff!.expectedSurface).toBe('はなせるようになりました');
    expect(diff!.segments.some(s => s.state === 'wrong' || s.state === 'extra')).toBe(true);
    expect(diff!.segments.some(s => s.state === 'match' && s.text.includes('ようになりました'))).toBe(true);
  });

  it('compares kanji-to-kanji when the learner submits kanji input', () => {
    const diff = computeProductionDiff('話せますようになりました', ['話[はな]せるようになりました']);
    expect(diff).toBeDefined();
    expect(diff!.expectedSurface).toBe('話せるようになりました');
    expect(diff!.segments[0]).toEqual({ text: '話せ', state: 'match' });
    const badText = diff!.segments.filter(s => s.state === 'wrong' || s.state === 'extra').map(s => s.text).join('');
    expect(badText).toBe('ます');
    const fixText = diff!.segments.filter(s => s.state === 'wrong' || s.state === 'missing').map(s => s.expected ?? s.text).join('');
    expect(fixText).toBe('る');
  });

  it('identifies missing characters cleanly', () => {
    const diff = computeProductionDiff('しずかなで', ['静[しず]かなので']);
    expect(diff).toBeDefined();
    expect(diff!.segments).toEqual([
      { text: 'しずかな', state: 'match' },
      { text: 'の', state: 'missing' },
      { text: 'で', state: 'match' },
    ]);
  });

  it('matches mixed kanji/kana answers for Active Correction', () => {
    expect(matchesAnnotatedInput('話[はな]せるようになりました', '話せるようになりました')).toBe(true);
    expect(matchesAnnotatedInput('話[はな]せるようになりました', 'はなせるようになりました')).toBe(true);
    expect(matchesAnnotatedInput('駅[えき]から近[ちか]いので', '駅からちかいので')).toBe(true);
    expect(matchesAnnotatedInput('駅[えき]から近[ちか]いので', '駅からとおいので')).toBe(false);
  });

  it('returns diffs from gradeProduction on incorrect answers and omits them on correct answers', () => {
    const key: LearnQuestionKey = {
      id: 'G001-Q4',
      kind: 'production',
      prompt: 'Test',
      stem: '',
      options: [],
      correctOptionId: '',
      explanation: 'Gunakan bentuk biasa potensial.',
      productionKey: {
        mode: 'cued-completion',
        template: [{ before: '日本語が', after: '。' }],
        cues: ['jadi bisa berbicara'],
        accepted: [['話[はな]せるようになりました']],
        sample: '日本語が話[はな]せるようになりました。',
        traps: [{ patterns: ['話[はな]せますようになりました'], feedback: 'Pakai bentuk biasa potensial.' }],
      },
    };

    const wrong = gradeProduction(key, ['はなせますようになりました']);
    expect(wrong.correct).toBe(false);
    expect(wrong.explanation).toBe('Pakai bentuk biasa potensial.');
    expect(wrong.diffs).toHaveLength(1);
    expect(wrong.diffs![0].expectedPattern).toBe('話[はな]せるようになりました');

    const right = gradeProduction(key, ['話せるようになりました']);
    expect(right.correct).toBe(true);
    expect(right.diffs).toBeUndefined();
  });
});
