import { describe, expect, it } from 'vitest';
import { defaultFsrsSettings, newSchedule, previewSchedule, scheduleReview, studyDay, validateFsrsSettings } from '../electron/scheduler';
import { normalizeOptimizerWeights, optimizeReviewHistory, prepareOptimizerItems } from '../electron/optimizer-worker';
import { checkFSRS7Parameters } from 'ts-fsrs/models/fsrs-7';

const now = new Date('2026-11-10T05:00:00.000Z');

describe('FSRS-7 scheduler', () => {
  it('creates independent defaults accepted by the real FSRS-7 model', async () => {
    const settings = defaultFsrsSettings();
    expect(settings.weights).toHaveLength(34);
    expect(settings).toMatchObject({ desiredRetention: .9, newCardsPerDay: 20, reviewsPerDay: null, learningSteps: ['1m', '10m'], relearningSteps: ['10m'], maximumInterval: 36500, dayStartHour: 4, enableFuzz: false });
    await expect(validateFsrsSettings(settings)).resolves.toEqual(settings);
    settings.weights[0] = 999;
    expect(defaultFsrsSettings().weights[0]).not.toBe(999);
  });

  it.each([
    { desiredRetention: 1 }, { desiredRetention: NaN }, { newCardsPerDay: -1 },
    { reviewsPerDay: 1.5 }, { maximumInterval: 0 }, { dayStartHour: 24 },
    { enableFuzz: 'false' }, { weights: Array(21).fill(1) }, { weights: Array(34).fill(-1) },
    { learningSteps: ['nonsense'] }, { relearningSteps: ['0m'] },
  ])('rejects invalid scheduler settings %j', async patch => {
    await expect(validateFsrsSettings({ ...defaultFsrsSettings(), ...patch } as never)).rejects.toThrow();
  });

  it('previews all four grades and persists the same selected schedule', async () => {
    const settings = defaultFsrsSettings();
    const card = await newSchedule('vocabulary-1', now);
    expect(card).toMatchObject({ cardId: 'vocabulary-1', scheduleStatus: 'new', dueAt: now.toISOString(), stabilityFast: 0 });
    const before = structuredClone(card);
    const previews = await previewSchedule(card, settings, now);
    expect(previews.map(p => p.rating)).toEqual([1, 2, 3, 4]);
    expect(previews.map(p => p.label)).toEqual(['Ulang', 'Sulit', 'Baik', 'Mudah']);
    expect(previews[0]).toMatchObject({ dueAt: '2026-11-10T05:01:00.000Z', interval: '1 menit' });
    expect(previews[2]).toMatchObject({ dueAt: '2026-11-10T05:10:00.000Z', interval: '10 menit' });
    for (const preview of previews) {
      const result = await scheduleReview(card, settings, preview.rating, now);
      expect(result.dueAt).toBe(preview.dueAt);
      expect(result.schedule).toMatchObject({ lastReviewAt: now.toISOString(), reps: 1 });
      expect(result.log).toMatchObject({ rating: preview.rating, reviewTime: now.toISOString() });
    }
    expect(card).toEqual(before);
  });

  it('revives JSON dates through learning, graduation, and failed-review relearning', async () => {
    const settings = defaultFsrsSettings();
    const first = await scheduleReview(await newSchedule('word', now), settings, 3, now);
    expect(first.state).toBe('learning');
    const secondTime = new Date(first.dueAt);
    const second = await scheduleReview(JSON.parse(JSON.stringify(first.schedule)), settings, 3, secondTime);
    expect(second.state).toBe('review');
    const forgotten = await scheduleReview(JSON.parse(JSON.stringify(second.schedule)), settings, 1, new Date(second.dueAt));
    expect(forgotten.state).toBe('relearning');
    expect(forgotten.schedule.lapses).toBe(1);
    expect(new Date(forgotten.dueAt).getTime() - new Date(second.dueAt).getTime()).toBe(600000);
    expect(forgotten.schedule.stabilityFast).toBeGreaterThan(0);
  });

  it('keeps fuzzed previews stable after serialization and review', async () => {
    const settings = { ...defaultFsrsSettings(), enableFuzz: true };
    const first = await scheduleReview(await newSchedule('fuzz-stable', now), settings, 4, now);
    const reviewAt = new Date(first.dueAt);
    const card = JSON.parse(JSON.stringify(first.schedule));
    const previews = await previewSchedule(card, settings, reviewAt);
    expect(await previewSchedule(card, settings, reviewAt)).toEqual(previews);
    for (const preview of previews) {
      expect((await scheduleReview(card, settings, preview.rating, reviewAt)).dueAt).toBe(preview.dueAt);
    }
  });

  it('uses local calendar dates around the configured study-day boundary', () => {
    expect(studyDay(new Date(2026, 0, 1, 3, 59, 59), 4)).toBe('2025-12-31');
    expect(studyDay(new Date(2026, 0, 1, 4, 0, 0), 4)).toBe('2026-01-01');
    expect(studyDay(new Date(2026, 10, 10, 0, 0, 0), 0)).toBe('2026-11-10');
  });
});

describe('native FSRS-7 optimizer', () => {
  it('normalizes native float32 weight boundaries before strict FSRS validation', () => {
    const nativeWeights = defaultFsrsSettings().weights.map(Math.fround);
    // The native trainer uses f32: its 0.01 lower bound becomes slightly smaller
    // than the JavaScript model's double precision lower bound.
    nativeWeights[24] = Math.fround(.01);
    nativeWeights[0] = Math.fround(.12);
    expect(() => checkFSRS7Parameters(nativeWeights)).toThrow();
    const normalized = normalizeOptimizerWeights(nativeWeights);
    expect(() => checkFSRS7Parameters(normalized)).not.toThrow();
    expect(normalized[24]).toBe(.01);
    expect(normalized[0]).toBeCloseTo(.12, 6);
    expect(nativeWeights[24]).toBeLessThan(.01);
  });

  it('groups exact card identifiers and retains fractional learning intervals', () => {
    const logs = [
      { cardId: 'term,"one"', reviewTime: '2026-11-10T05:00:00Z', rating: 3, durationMs: 1200, state: 'new' },
      { cardId: 'term,"one"', reviewTime: '2026-11-10T05:10:00Z', rating: 3, durationMs: 1800, state: 'learning' },
      { cardId: 'term-two', reviewTime: '2026-11-10T05:00:00Z', rating: 1, durationMs: 1000, state: 'new' },
      { cardId: 'term-two', reviewTime: '2026-11-11T05:00:00Z', rating: 4, durationMs: 1200, state: 'review' },
    ];
    const training = prepareOptimizerItems(logs, defaultFsrsSettings(), 'Asia/Jakarta');
    expect(training.items).toHaveLength(2);
    expect(new Set(training.cardIds).size).toBe(2);
    const minuteReview = training.items.find(item => item.current?.rating === 3)!;
    expect(minuteReview.current?.deltaT).toBeCloseTo(10 / 1440, 7);
  });

  it('rejects empty history and native preset fallback without replacing custom weights', async () => {
    const settings = defaultFsrsSettings();
    settings.weights[0] = .12;
    const original = structuredClone(settings);
    await expect(optimizeReviewHistory([], settings)).rejects.toThrow(/cukup/i);
    await expect(optimizeReviewHistory([
      { cardId: 'a', reviewTime: '2026-11-10T05:00:00Z', rating: 3, durationMs: 1000, state: 'new' },
      { cardId: 'a', reviewTime: '2026-11-11T05:00:00Z', rating: 3, durationMs: 1000, state: 'review' },
    ], settings)).rejects.toThrow(/belum menghasilkan parameter baru/i);
    expect(settings).toEqual(original);
  });
});
