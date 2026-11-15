import { DefaultScheduler, type DefaultSchedulerCardInput, type StepUnit } from 'ts-fsrs';
import { checkFSRS7Parameters, FSRS7_DEFAULT_WEIGHTS } from 'ts-fsrs/models/fsrs-7';
import type { FsrsSettings, ReviewPreview, ReviewRating } from '../src/study-shared';

export function defaultFsrsSettings(): FsrsSettings {
  return { desiredRetention: .9, newCardsPerDay: 20, reviewsPerDay: null,
    learningSteps: ['1m', '10m'], relearningSteps: ['10m'], maximumInterval: 36500,
    dayStartHour: 4, enableFuzz: false, weights: [...FSRS7_DEFAULT_WEIGHTS] };
}

function integerIn(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= min && value <= max;
}

function createScheduler(settings: FsrsSettings) {
  return DefaultScheduler({ version: 'FSRS-7', weights: settings.weights,
    desiredRetention: settings.desiredRetention, learningSteps: settings.learningSteps as StepUnit[],
    relearningSteps: settings.relearningSteps as StepUnit[], enableFuzz: settings.enableFuzz,
    maximumInterval: settings.maximumInterval, enableShortTerm: true, allowModelOverride: false });
}

export async function validateFsrsSettings(input: FsrsSettings): Promise<FsrsSettings> {
  const validSteps = (steps: unknown): steps is string[] => Array.isArray(steps) && steps.length <= 100 &&
    steps.every(step => typeof step === 'string' && /^(?:\d+(?:\.\d+)?|\.\d+)[mhd]$/.test(step) && Number.parseFloat(step) > 0 && Number.isFinite(Number.parseFloat(step)));
  if (!input || typeof input !== 'object' || !Number.isFinite(input.desiredRetention) || input.desiredRetention <= 0 || input.desiredRetention >= 1 ||
    !integerIn(input.newCardsPerDay, 0, Number.MAX_SAFE_INTEGER) ||
    (input.reviewsPerDay !== null && !integerIn(input.reviewsPerDay, 0, Number.MAX_SAFE_INTEGER)) ||
    !integerIn(input.maximumInterval, 1, 36500) || !integerIn(input.dayStartHour, 0, 23) ||
    typeof input.enableFuzz !== 'boolean' || !validSteps(input.learningSteps) || !validSteps(input.relearningSteps) ||
    !Array.isArray(input.weights) || input.weights.length !== 34 || !input.weights.every(Number.isFinite)) {
    throw new Error('Pengaturan hafalan tidak valid. Periksa angka dan langkah belajar.');
  }
  try {
    checkFSRS7Parameters(input.weights);
    await createScheduler(input);
  } catch {
    throw new Error('Bobot atau langkah FSRS-7 tidak valid.');
  }
  return { ...input, weights: [...input.weights], learningSteps: [...input.learningSteps], relearningSteps: [...input.relearningSteps] };
}

function validDate(now: Date): Date {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) throw new Error('Waktu ulasan tidak valid.');
  return now;
}

function serialize(value: object): Record<string, unknown> {
  return JSON.parse(JSON.stringify(value)) as Record<string, unknown>;
}

function revive(schedule: Record<string, unknown>): DefaultSchedulerCardInput {
  // The date chrono accepts Date objects only. Leave model/state validation to FSRS.
  if (typeof schedule.dueAt !== 'string' || (schedule.lastReviewAt !== null && typeof schedule.lastReviewAt !== 'string')) {
    throw new Error('Jadwal kartu tidak valid.');
  }
  return { ...schedule, dueAt: validDate(new Date(schedule.dueAt)),
    lastReviewAt: schedule.lastReviewAt === null ? null : validDate(new Date(schedule.lastReviewAt)) } as DefaultSchedulerCardInput;
}

export async function newSchedule(cardId: string, now: Date): Promise<Record<string, unknown>> {
  if (typeof cardId !== 'string' || !cardId) throw new Error('Identitas kartu tidak valid.');
  const scheduler = await createScheduler(defaultFsrsSettings());
  return serialize(scheduler.newCard({ now: validDate(now), cardId }));
}

export async function scheduleReview(schedule: Record<string, unknown>, settings: FsrsSettings, rating: ReviewRating, now: Date): Promise<{ schedule: Record<string, unknown>; dueAt: string; state: string; log: Record<string, unknown> }> {
  if (!integerIn(rating, 1, 4)) throw new Error('Nilai ulasan tidak valid.');
  const scheduler = await createScheduler(await validateFsrsSettings(settings));
  const result = scheduler.review({ card: revive(schedule), grade: rating, now: validDate(now) });
  return { schedule: serialize(result.card), dueAt: result.card.dueAt.toISOString(),
    state: ['new', 'learning', 'review', 'relearning'][result.card.state], log: serialize(result.revlog) };
}

export function intervalLabel(dueAt: Date, now: Date): string {
  const seconds = Math.max(1, Math.round((dueAt.getTime() - now.getTime()) / 1000));
  if (seconds < 60) return `${seconds} detik`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} menit`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} jam`;
  const days = seconds / 86400;
  if (days < 30) return `${Math.round(days)} hari`;
  if (days < 365) return `${Math.round(days / 30)} bulan`;
  return `${Math.round(days / 365)} tahun`;
}

export async function previewSchedule(schedule: Record<string, unknown>, settings: FsrsSettings, now: Date): Promise<ReviewPreview[]> {
  const scheduler = await createScheduler(await validateFsrsSettings(settings));
  const labels = ['Ulang', 'Sulit', 'Baik', 'Mudah'];
  return Array.from(scheduler.preview({ card: revive(schedule), now: validDate(now) }), item => ({
    rating: item.grade as ReviewRating, label: labels[item.grade - 1],
    dueAt: item.card.dueAt.toISOString(), interval: intervalLabel(item.card.dueAt, now),
  }));
}

export function studyDay(now: Date, dayStartHour: number): string {
  validDate(now);
  if (!integerIn(dayStartHour, 0, 23)) throw new Error('Batas hari belajar tidak valid.');
  const local = new Date(now);
  // Subtract a calendar day, rather than 24 hours, to preserve DST rollover dates.
  if (local.getHours() < dayStartHour) local.setDate(local.getDate() - 1);
  return `${local.getFullYear()}-${String(local.getMonth() + 1).padStart(2, '0')}-${String(local.getDate()).padStart(2, '0')}`;
}
