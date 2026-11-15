import { isMainThread, parentPort, workerData } from 'node:worker_threads';
import { computeParameters, convertCsvToFsrsItemsWithCardIds } from '@open-spaced-repetition/binding';
import { checkFSRS7Parameters, clipFSRS7Parameters } from 'ts-fsrs/models/fsrs-7';
import { defaultFsrsSettings, validateFsrsSettings } from './scheduler';
import type { FsrsSettings } from '../src/study-shared';

export type OptimizerReview = { cardId: string; reviewTime: string; rating: number; durationMs: number; state: string };
const insufficientHistory = 'Riwayat belum cukup untuk optimasi. Tambahkan ulasan lalu coba lagi.';
const unchangedParameters = 'Optimisasi belum menghasilkan parameter baru. Tambahkan riwayat review lalu coba lagi.';
class InsufficientHistoryError extends Error {}
class UnchangedParametersError extends Error {}

export function normalizeOptimizerWeights(weights: number[]): number[] {
  if (weights.length !== 34 || !weights.every(Number.isFinite)) throw new Error('Bobot hasil optimasi tidak valid.');
  // Native training returns f32 values, whose rounded boundary values can sit
  // just outside the JavaScript model's double precision bounds.
  const normalized = clipFSRS7Parameters(weights);
  checkFSRS7Parameters(normalized);
  return normalized;
}

export function prepareOptimizerItems(logs: OptimizerReview[], settings: FsrsSettings, timezone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
  const stateIds: Record<string, number> = { new: 0, learning: 1, review: 2, relearning: 3 };
  const csvField = (value: string) => `"${value.replaceAll('"', '""')}"`;
  const rows = logs.map(log => {
    const time = new Date(log.reviewTime).getTime();
    const state = stateIds[log.state.toLowerCase()];
    if (!log.cardId || !Number.isFinite(time) || !Number.isInteger(log.rating) || log.rating < 1 || log.rating > 4 ||
      !Number.isFinite(log.durationMs) || log.durationMs < 0 || state === undefined) {
      throw new Error('Data riwayat ulasan tidak valid.');
    }
    return [csvField(log.cardId), time, log.rating, state, Math.round(log.durationMs)].join(',');
  });
  // CSV timestamps are UTC milliseconds; the native converter resolves study-day
  // boundaries in the current IANA timezone (including historical DST).
  return convertCsvToFsrsItemsWithCardIds(Buffer.from([
    'card_id,review_time,review_rating,review_state,review_duration', ...rows,
  ].join('\n')), settings.dayStartHour, timezone, 'FSRS-7');
}

export async function optimizeReviewHistory(logs: OptimizerReview[], settings: FsrsSettings, onProgress: (progress: number) => void = () => {}): Promise<number[]> {
  const validated = await validateFsrsSettings(settings);
  if (!Array.isArray(logs) || logs.length < 2) throw new InsufficientHistoryError(insufficientHistory);
  const { items, cardIds } = prepareOptimizerItems(logs, validated);
  if (items.length === 0) throw new InsufficientHistoryError(insufficientHistory);
  onProgress(0);
  const nativeWeights = await computeParameters(items, {
    modelVersion: 'FSRS-7', cardIds, enableShortTerm: true,
    numRelearningSteps: validated.relearningSteps.length,
    progress(current, total) {
      if (Number.isFinite(current) && Number.isFinite(total) && total > 0) onProgress(Math.max(0, Math.min(.99, current / total)));
      return true;
    },
  });
  const weights = normalizeOptimizerWeights(nativeWeights);
  // The trainer may return its preset when the data cannot support training.
  // Native weights round to float32, so compare with float32-level tolerance.
  const sameWeights = (other: number[]) => weights.length === other.length && weights.every((weight, i) =>
    Math.abs(weight - other[i]) <= 1e-6 * Math.max(1, Math.abs(other[i])));
  if (sameWeights(defaultFsrsSettings().weights) || sameWeights(validated.weights)) throw new UnchangedParametersError(unchangedParameters);
  await validateFsrsSettings({ ...validated, weights });
  onProgress(1);
  return [...weights];
}

// Worker termination is the cancellation mechanism. All raw native failures stay
// inside this worker; only safe, actionable messages cross the process boundary.
if (!isMainThread && parentPort) {
  const port = parentPort;
  const input = workerData as { logs: OptimizerReview[]; settings: FsrsSettings };
  void optimizeReviewHistory(input.logs, input.settings, progress => port.postMessage({ type: 'progress', progress }))
    .then(weights => port.postMessage({ type: 'completed', weights }))
    .catch(error => port.postMessage({ type: 'failed', message: error instanceof InsufficientHistoryError
      ? insufficientHistory : error instanceof UnchangedParametersError ? unchangedParameters
        : 'Optimasi FSRS gagal. Periksa riwayat ulasan dan coba lagi.' }));
}
