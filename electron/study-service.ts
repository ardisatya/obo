import { Worker } from 'node:worker_threads';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import type { Store } from './store';
import { StudyStore } from './study-store';
import { canonicalVocabularySource } from './vocabulary-source';
import { generateExplanation } from './ai';
import type { OptimizationJob } from '../src/study-shared';

type Register = (name: string, handler: (...args: any[]) => unknown) => void;
const id = z.string().uuid();
const loc = z.object({ chapter: z.string().min(1).max(2000), block: z.string().min(1).max(200), offset: z.number().int().nonnegative(), quote: z.string().max(1000) });
const sourceSchema = z.object({ bookId: z.string().regex(/^[a-f\d]{64}$/), range: z.object({ start: loc, end: loc, text: z.string().max(12000) }) });
const settingsSchema = z.object({ desiredRetention: z.number().gt(0).lt(1), newCardsPerDay: z.number().int().min(0).max(10000), reviewsPerDay: z.number().int().min(0).max(100000).nullable(), learningSteps: z.array(z.string().max(30)).max(20), relearningSteps: z.array(z.string().max(30)).max(20), maximumInterval: z.number().int().min(1).max(36500), dayStartHour: z.number().int().min(0).max(23), enableFuzz: z.boolean(), weights: z.array(z.number().finite()).length(34) }).strict();
const vocabulary = z.object({ deckId: id, term: z.string().trim().min(1).max(200), reading: z.string().trim().max(200), meaning: z.string().trim().min(1).max(20000), dictionary: z.string().max(500).optional(), source: sourceSchema.optional(), surface: z.string().trim().min(1).max(200).optional() });

export function registerStudy(register: Register, legacy: Store, credentials: () => Promise<{ key: string; model: string }>, controllers: Map<string, AbortController>) {
  const store = new StudyStore(legacy.db);
  const jobs = new Map<string, OptimizationJob>();
  const workers = new Map<string, Worker>();
  const getJob = (value: unknown) => { const job = jobs.get(id.parse(value)); if (!job) throw new Error('Pekerjaan optimisasi tidak ditemukan.'); return job; };
  register('study:defaults', () => store.defaults());
  register('study:decks', () => store.decks());
  register('study:createDeck', name => store.createDeck(z.string().trim().min(1).max(120).parse(name)));
  register('study:updateDeck', (value, raw) => { const input = z.object({ name: z.string().trim().min(1).max(120), settings: settingsSchema }).strict().parse(raw); return store.updateDeck(id.parse(value), input); });
  register('study:deleteDeck', value => { const deckId = id.parse(value); for (const job of jobs.values()) if (job.deckId === deckId && job.status === 'running') cancelJob(job); store.deleteDeck(deckId); });
  register('study:cards', value => store.cards(id.parse(value)));
  register('study:saveVocabulary', raw => {
    const input = vocabulary.parse(raw);
    const source = input.source ? canonicalVocabularySource(legacy, input.source, input.surface || input.source.range.text) : undefined;
    return store.saveVocabulary(input, source);
  });
  register('study:updateCard', raw => store.updateCard(z.object({ id, deckId: id, term: vocabulary.shape.term, reading: vocabulary.shape.reading, meaning: vocabulary.shape.meaning, suspended: z.boolean() }).strict().parse(raw)));
  register('study:deleteCard', value => store.deleteCard(id.parse(value)));
  register('study:marks', (bookId, chapter) => store.marks(z.string().regex(/^[a-f\d]{64}$/).parse(bookId), z.string().max(2000).parse(chapter)));
  register('study:queue', value => store.queue(id.parse(value)));
  register('study:rate', raw => store.rate(z.object({ token: id, rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]), durationMs: z.number().finite().min(0).max(86400000) }).strict().parse(raw)));
  register('study:undo', value => store.undo(id.parse(value)));
  register('study:translate', async raw => {
    const input = z.object({ requestId: z.string().min(1).max(100), term: vocabulary.shape.term, reading: vocabulary.shape.reading, source: sourceSchema.optional(), surface: vocabulary.shape.surface }).parse(raw);
    if (controllers.size) throw new Error('Tunggu permintaan AI selesai atau batalkan terlebih dahulu.');
    const controller = new AbortController(); controllers.set(input.requestId, controller);
    const timer = setTimeout(() => controller.abort(), 120000);
    try {
      const creds = await credentials();
      if (controller.signal.aborted) throw new Error('Permintaan dibatalkan.');
      return await generateExplanation({ ...creds, text: input.term, reading: input.reading, before: '', after: '', kind: 'meaning' }, controller.signal);
    } catch (error) {
      if (controller.signal.aborted) throw new Error('Permintaan dibatalkan atau melewati batas waktu.');
      if (error instanceof TypeError) throw new Error('Tidak dapat terhubung ke OpenRouter. Periksa koneksi internet.');
      throw error;
    } finally { clearTimeout(timer); controllers.delete(input.requestId); }
  });
  function cancelJob(job: OptimizationJob) {
    if (job.status === 'running') { job.status = 'cancelled'; job.message = 'Optimisasi dibatalkan. Parameter tetap tersimpan.'; void workers.get(job.id)?.terminate(); workers.delete(job.id); }
    return { ...job };
  }
  register('study:optimize', value => {
    const deckId = id.parse(value);
    if ([...jobs.values()].some(job => job.status === 'running')) throw new Error('Tunggu optimisasi aktif selesai atau batalkan.');
    const snapshot = store.optimizationSnapshot(deckId);
    if (!snapshot.logs.length) throw new Error('Belum ada riwayat review untuk dioptimalkan.');
    const job: OptimizationJob = { id: randomUUID(), deckId, revision: snapshot.deck.revision, status: 'running', progress: 0, message: 'Menyiapkan riwayat review…' };
    // Bound retained job results while keeping the current operation accessible.
    if (jobs.size >= 30) for (const [key, previous] of jobs) if (previous.status !== 'running') { jobs.delete(key); break; }
    jobs.set(job.id, job);
    try {
      const worker = new Worker(path.join(__dirname, 'optimizer-worker.cjs'), { workerData: { logs: snapshot.logs, settings: snapshot.deck.settings } });
      workers.set(job.id, worker);
      worker.on('message', message => {
        if (job.status !== 'running') return;
        if (message.type === 'progress') { job.progress = Math.max(0, Math.min(1, Number(message.progress) || 0)); job.message = 'Mengoptimalkan parameter secara lokal…'; }
        if (message.type === 'completed') { job.status = 'completed'; job.progress = 1; job.weights = message.weights; job.message = 'Parameter siap ditinjau. Terapkan untuk review berikutnya.'; workers.delete(job.id); }
        if (message.type === 'failed') { job.status = 'failed'; job.message = String(message.message || 'Optimisasi belum menghasilkan parameter baru.'); workers.delete(job.id); }
      });
      worker.on('error', () => { if (job.status === 'running') { job.status = 'failed'; job.message = 'Optimisasi lokal gagal. Parameter sebelumnya tetap digunakan.'; } workers.delete(job.id); });
      worker.on('exit', () => { if (job.status === 'running') { job.status = 'failed'; job.message = 'Optimisasi berhenti sebelum selesai. Parameter sebelumnya tetap digunakan.'; } workers.delete(job.id); });
    } catch { job.status = 'failed'; job.message = 'Layanan optimisasi tidak dapat dibuka. Parameter sebelumnya tetap digunakan.'; }
    return { ...job };
  });
  register('study:optimization', value => ({ ...getJob(value) }));
  register('study:cancelOptimization', value => cancelJob(getJob(value)));
  register('study:applyOptimization', async value => {
    const job = getJob(value);
    if (job.status !== 'completed' || !job.weights) throw new Error('Belum ada hasil optimisasi yang dapat diterapkan.');
    const deck = await store.applyWeights(job.deckId, job.revision, job.weights);
    job.status = 'applied'; job.message = 'Parameter diterapkan untuk review berikutnya.';
    return deck;
  });
  return {saveCourseCards:(input:Parameters<StudyStore['saveCourseCards']>[0])=>store.saveCourseCards(input), close: () => { for (const job of jobs.values()) cancelJob(job); } };
}
