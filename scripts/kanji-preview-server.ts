import express from 'express';
import fsSync from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnAnswerInput, LearnCourseId, LearnQuestion, LearnQuestionKey } from '../src/learn-shared';
import type {
  ItemProgress,
  ItemTrack,
  KanjiVocabLink,
  LexiconItem,
  LexiconPractice,
  LexiconResource,
  LexiconSearchHit,
  LexiconUnit,
  TrackCatalog,
  TrackPosition,
} from '../src/lexicon-shared';
import { resolveKanjiConfusables, resolveKanjiStructure } from '../src/utils/kanji-structure';
import type { KanjiOverviewEntry } from '../src/utils/kanji-mastery';
import strokeData from '../src/data/kanji-strokes.json';

const strokeCharacters = (strokeData as { characters: Record<string, string[]> }).characters;

const N5_UNIT_TITLES: Record<string, string> = {
  U01: 'Perkenalan & Identitas',
  U02: 'Tempat, Arah & Fasilitas',
  U03: 'Waktu, Hari & Jadwal',
  U04: 'Aktivitas Harian & Pergerakan',
  U05: 'Makanan, Minuman & Restoran',
  U06: 'Keberadaan, Benda & Letak',
  U07: 'Sifat, Kualitas & Kesan',
  U08: 'Selera, Hobi & Penilaian',
  U09: 'Angka, Satuan & Belanja',
  U10: 'Memberi, Menerima & Pinjaman',
  U11: 'Permintaan, Kebutuhan & Bawaan',
  U12: 'Pengetahuan, Bahasa & Komunikasi',
  U13: 'Tindakan Fisik & Peralatan',
  U14: 'Rumah, Kamar & Lingkungan',
  U15: 'Hobi, Seni & Aktivitas Waktu Luang',
  U16: 'Tujuan, Kemampuan & Rencana',
  U17: 'Belajar, Tulisan & Sekolah',
  U18: 'Alam, Musim, Warna & Cuaca',
  U19: 'Tubuh, Kesehatan & Pengobatan',
  U20: 'Formulir, Layanan & Penutup N5',
};

function stripBracketFurigana(text: string): string {
  return text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1');
}

function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s・、。,.!！?？「」『』（）()]/g, '');
}

type StoredPractice = {
  id: string;
  courseId: LearnCourseId;
  track: ItemTrack;
  contextId: string;
  title: string;
  itemIds: string[];
  questions: Array<LearnQuestionKey & { optionFeedback?: Record<string, string> }>;
  answers: LexiconPractice['answers'];
  score: number | null;
  completed: boolean;
};

export async function startKanjiReviewServer(rootDir: string, port: number) {
  const resource = JSON.parse(
    fsSync.readFileSync(path.join(rootDir, 'resources/learn/n5-lexicon.json'), 'utf8'),
  ) as LexiconResource;

  const readyUnits = new Set(resource.readyUnits);
  const kanjiAuthored = resource.items.filter(i => i.track === 'kanji');
  const vocabAuthored = resource.items.filter(i => i.track === 'vocabulary');

  const kanjiIndex = kanjiAuthored.map(k => ({
    id: k.id,
    unitId: k.unitId,
    character: k.term,
    meaning: k.meaning,
  }));

  const kanjiByChar = new Map(kanjiAuthored.map(k => [k.term, k]));

  // Precompute relatedVocab per kanji and kanjiLinks per vocab
  const relatedVocabByChar = new Map<string, KanjiVocabLink[]>();
  for (const k of kanjiAuthored) {
    const matches: KanjiVocabLink[] = [];
    for (const v of vocabAuthored) {
      if (v.term.includes(k.term)) {
        matches.push({
          itemId: v.id,
          unitId: v.unitId,
          term: v.term,
          reading: v.reading,
          meaning: v.meaning,
          available: readyUnits.has(v.unitId),
        });
      }
    }
    relatedVocabByChar.set(k.term, matches.slice(0, 8));
  }

  // Mutable in-memory state for live interactive review
  const progressMap = new Map<string, ItemProgress>();
  const flashcardsMap = new Map<string, { id: string; track: ItemTrack; unitId: string; term: string; reading: string; meaning: string; deckName: string }>();
  const practices = new Map<string, StoredPractice>();
  const latestPracticeByContext = new Map<string, string>();
  const unitReviewBest = new Map<string, { latest: number | null; best: number | null }>();

  function getProgress(itemId: string): ItemProgress {
    return (
      progressMap.get(itemId) ?? {
        read: false,
        completed: false,
        mastered: false,
        needsReview: false,
        latest: null,
        best: null,
      }
    );
  }

  function hydrateItem(raw: LexiconResource['items'][number]): LexiconItem {
    const available = readyUnits.has(raw.unitId);
    const inFlashcards = flashcardsMap.has(raw.id);
    if (raw.track === 'kanji') {
      const structure = resolveKanjiStructure(raw.term, raw.unitId, kanjiIndex);
      const confusables = resolveKanjiConfusables(raw.term, kanjiIndex);
      return {
        id: raw.id,
        track: 'kanji',
        unitId: raw.unitId,
        term: raw.term,
        reading: raw.reading,
        meaning: raw.meaning,
        sourceMeaningEn: raw.sourceMeaningEn,
        usage: raw.usage,
        examples: raw.examples,
        on: raw.on,
        kun: raw.kun,
        relatedVocab: relatedVocabByChar.get(raw.term) ?? [],
        ...(structure.atomic ? { atomicKanji: true } : {}),
        ...(structure.components.length ? { components: structure.components } : {}),
        ...(structure.componentUsedIn.length ? { componentUsedIn: structure.componentUsedIn } : {}),
        ...(confusables.length ? { confusables } : {}),
        inFlashcards,
        available,
        questionCount: raw.questions.length,
      };
    }

    const kanjiChars = [...new Set([...raw.term].filter(ch => kanjiByChar.has(ch)))];
    const kanjiLinks = kanjiChars.map(ch => {
      const k = kanjiByChar.get(ch)!;
      return { character: ch, kanjiId: k.id, meaning: k.meaning.split(';')[0].trim() };
    });

    return {
      id: raw.id,
      track: 'vocabulary',
      unitId: raw.unitId,
      term: raw.term,
      reading: raw.reading,
      meaning: raw.meaning,
      sourceMeaningEn: raw.sourceMeaningEn,
      usage: raw.usage,
      examples: raw.examples,
      guide: {
        ...(raw.guide ?? { pos: 'noun' }),
        ...(kanjiLinks.length ? { kanjiLinks } : {}),
      },
      inFlashcards,
      available,
      questionCount: raw.questions.length,
    };
  }

  function itemsForTrack(track: ItemTrack) {
    return track === 'kanji' ? kanjiAuthored : vocabAuthored;
  }

  function buildBatches(track: ItemTrack, unitId: string) {
    const unitItems = itemsForTrack(track).filter(i => i.unitId === unitId);
    const batchSize = track === 'kanji' ? 5 : 10;
    const batches: LexiconUnit['batches'] = [];
    for (let i = 0; i < unitItems.length; i += batchSize) {
      const slice = unitItems.slice(i, i + batchSize);
      const num = Math.floor(i / batchSize) + 1;
      const id = `${unitId}-${track === 'kanji' ? 'K' : 'V'}${String(num).padStart(2, '0')}`;
      const existingPracticeId = latestPracticeByContext.get(`${track}:${id}`);
      const existing = existingPracticeId ? practices.get(existingPracticeId) : undefined;
      batches.push({
        id,
        title: `Sesi ${num}`,
        itemIds: slice.map(s => s.id),
        practiceStarted: Boolean(existing && existing.answers.length > 0 && !existing.completed),
      });
    }
    return batches;
  }

  function buildConfusableQuestion(
    item: LexiconItem,
    unitId: string,
    allKanji: LexiconItem[],
  ): (LearnQuestionKey & { optionFeedback: Record<string, string> }) | null {
    if (!item.confusables?.length) return null;
    const distractors = item.confusables.slice(0, 3);
    const pool = [...distractors];
    for (const candidate of allKanji) {
      if (pool.length >= 3) break;
      if (candidate.id === item.id || pool.some(d => d.itemId === candidate.id)) continue;
      pool.push({
        itemId: candidate.id,
        unitId: candidate.unitId,
        term: candidate.term,
        meaning: candidate.meaning,
        hint: `${candidate.term} berarti “${candidate.meaning.split(';')[0].trim()}”.`,
        hintEn: `${candidate.term} means “${candidate.meaning.split(';')[0].trim()}”.`,
      });
    }
    if (pool.length < 3) return null;

    const options = [
      { id: 'A', text: item.term, isCorrect: true, feedback: `Tepat! ${item.term} berarti “${item.meaning}”.` },
      ...pool.slice(0, 3).map((d, idx) => ({
        id: ['B', 'C', 'D'][idx],
        text: d.term,
        isCorrect: false,
        feedback: `Itu ${d.term} (${d.meaning.split(';')[0].trim()}). ${d.hint}`,
      })),
    ];

    // Deterministic rotation by item ID hash
    const shift = item.id.charCodeAt(item.id.length - 1) % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    const labels = ['A', 'B', 'C', 'D'];
    const optionFeedback: Record<string, string> = {};
    let correctOptionId = 'A';

    const mappedOptions = rotated.map((opt, idx) => {
      const id = labels[idx];
      if (opt.isCorrect) correctOptionId = id;
      optionFeedback[id] = opt.feedback;
      return { id, text: opt.text };
    });

    const primaryEx = item.examples[0];
    const stem = primaryEx?.ja
      ? stripBracketFurigana(primaryEx.ja).split(item.term).join('［ ？ ］')
      : `Arti: ${item.meaning}`;

    return {
      id: `${unitId}-VR-CONF-${item.id}`,
      type: 'mcq',
      skill: 'form',
      objectiveId: item.id,
      prompt: `Pilih kanji yang tepat untuk makna “${item.meaning.split(';')[0].trim()}” (hati-hati kanji mirip!):`,
      stem,
      options: mappedOptions,
      correctOptionId,
      optionFeedback,
      hideFurigana: true,
    };
  }

  function sanitizePractice(p: StoredPractice): LexiconPractice {
    const publicQuestions: LearnQuestion[] = p.questions.map(q => ({
      id: q.id,
      type: q.type,
      skill: q.skill,
      objectiveId: q.objectiveId,
      prompt: q.prompt,
      stem: q.stem,
      options: q.options,
      blanks: q.blanks,
      hideFurigana: q.hideFurigana,
    }));
    return {
      id: p.id,
      courseId: p.courseId,
      track: p.track,
      contextId: p.contextId,
      title: p.title,
      itemIds: p.itemIds,
      questions: publicQuestions,
      answers: p.answers,
      score: p.score,
      completed: p.completed,
    };
  }

  const handlers: Record<string, (...args: any[]) => any> = {
    'lexicon:catalog': (track: ItemTrack): TrackCatalog => {
      const all = itemsForTrack(track);
      const unitIds = Array.from(new Set(all.map(i => i.unitId))).sort();
      let completed = 0;
      let mastered = 0;
      let needsReview = 0;
      let availableTotal = 0;

      const units = unitIds.map(uId => {
        const uItems = all.filter(i => i.unitId === uId);
        const available = readyUnits.has(uId);
        let uCompleted = 0;
        let uMastered = 0;
        let uReview = 0;
        for (const it of uItems) {
          const p = getProgress(it.id);
          if (p.completed) uCompleted++;
          if (p.mastered) uMastered++;
          if (p.needsReview) uReview++;
        }
        if (available) availableTotal += uItems.length;
        completed += uCompleted;
        mastered += uMastered;
        needsReview += uReview;
        return {
          id: uId,
          title: N5_UNIT_TITLES[uId] ?? `Unit ${uId.slice(1)}`,
          total: uItems.length,
          completed: uCompleted,
          mastered: uMastered,
          needsReview: uReview,
          available,
        };
      });

      return {
        track,
        completed,
        mastered,
        needsReview,
        availableTotal,
        total: all.length,
        units,
      };
    },

    'lexicon:unit': (track: ItemTrack, unitId: string): LexiconUnit => {
      const rawItems = itemsForTrack(track).filter(i => i.unitId === unitId);
      const items = rawItems.map(hydrateItem);
      const progress: Record<string, ItemProgress> = {};
      const weakItemIds: string[] = [];
      for (const it of items) {
        const p = getProgress(it.id);
        progress[it.id] = p;
        if (p.needsReview || (p.latest !== null && p.latest < 100)) {
          weakItemIds.push(it.id);
        }
      }
      const batches = buildBatches(track, unitId);
      const vrKey = `${track}:${unitId}-VR`;
      const existingVrId = latestPracticeByContext.get(vrKey);
      const existingVr = existingVrId ? practices.get(existingVrId) : undefined;
      const stats = unitReviewBest.get(vrKey) ?? { latest: null, best: null };

      return {
        unit: {
          id: unitId,
          title: N5_UNIT_TITLES[unitId] ?? `Unit ${unitId.slice(1)}`,
          available: readyUnits.has(unitId),
        },
        items,
        progress,
        batches,
        unitReview: items.length
          ? {
              id: `${unitId}-VR`,
              latest: stats.latest,
              best: stats.best,
              questionCount: Math.min(8, items.length + 2),
              inProgress: Boolean(existingVr && existingVr.answers.length > 0 && !existingVr.completed),
            }
          : undefined,
        weakItemIds,
      };
    },

    'lexicon:position': (_track: ItemTrack, _pos: TrackPosition) => null,

    'lexicon:markRead': (_track: ItemTrack, itemIds: string[]) => {
      for (const id of itemIds) {
        const prev = getProgress(id);
        progressMap.set(id, { ...prev, read: true });
      }
      return null;
    },

    'lexicon:search': (track: ItemTrack, query: string): LexiconSearchHit[] => {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      const all = itemsForTrack(track);
      const hits: LexiconSearchHit[] = [];
      for (const raw of all) {
        const hay = [
          raw.term,
          raw.reading,
          raw.meaning,
          raw.sourceMeaningEn,
          raw.on ?? '',
          raw.kun ?? '',
          ...raw.examples.map(e => `${e.word ?? ''} ${e.reading ?? ''} ${e.ja}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) continue;
        const batches = buildBatches(track, raw.unitId);
        const batch = batches.find(b => b.itemIds.includes(raw.id));
        hits.push({
          id: raw.id,
          unitId: raw.unitId,
          unitTitle: N5_UNIT_TITLES[raw.unitId] ?? raw.unitId,
          batchId: batch?.id,
          term: raw.term,
          reading: raw.reading,
          meaning: raw.meaning,
          on: raw.on,
          kun: raw.kun,
          available: readyUnits.has(raw.unitId),
          inFlashcards: flashcardsMap.has(raw.id),
          progress: getProgress(raw.id),
        });
        if (hits.length >= 24) break;
      }
      return hits;
    },

    'lexicon:start': (
      track: ItemTrack,
      contextId: string,
      fresh = false,
      courseId: LearnCourseId = 'jlpt-n5',
    ): LexiconPractice => {
      const ctxKey = `${track}:${contextId}`;
      if (!fresh) {
        const prevId = latestPracticeByContext.get(ctxKey);
        const prev = prevId ? practices.get(prevId) : undefined;
        if (prev && !prev.completed) return sanitizePractice(prev);
      }

      const unitId = contextId.slice(0, 3);
      const unitRaw = itemsForTrack(track).filter(i => i.unitId === unitId);
      let targetItems = unitRaw;
      let title = `Latihan Unit ${unitId.slice(1)}`;

      if (contextId.endsWith('-VR')) {
        title = `Mini-review Unit ${unitId.slice(1)}`;
      } else if (contextId.endsWith('-WEAK')) {
        title = `Drill kanji perlu diulang · Unit ${unitId.slice(1)}`;
        const weak = unitRaw.filter(i => {
          const p = getProgress(i.id);
          return p.needsReview || (p.latest !== null && p.latest < 100);
        });
        targetItems = weak.length ? weak : unitRaw;
      } else {
        const batches = buildBatches(track, unitId);
        const batch = batches.find(b => b.id === contextId);
        if (batch) {
          title = `${batch.title} · Unit ${unitId.slice(1)}`;
          targetItems = unitRaw.filter(i => batch.itemIds.includes(i.id));
        }
      }

      const questions: StoredPractice['questions'] = [];

      // For Kanji Mini-Review: lead with up to 2 Pilar 2 visual confusable MCQs!
      if (track === 'kanji' && contextId.endsWith('-VR')) {
        const hydratedUnit = targetItems.map(hydrateItem);
        const allHydrated = kanjiAuthored.map(hydrateItem);
        let confCount = 0;
        for (const h of hydratedUnit) {
          if (confCount >= 2) break;
          const q = buildConfusableQuestion(h, unitId, allHydrated);
          if (q) {
            questions.push(q);
            confCount++;
          }
        }
      }

      for (const raw of targetItems) {
        const itemQs = contextId.endsWith('-VR') ? raw.questions.slice(0, 1) : raw.questions;
        for (const q of itemQs) {
          questions.push({
            ...q,
            id: `${contextId}:${q.id}`,
            objectiveId: raw.id,
          });
        }
      }

      const id = randomUUID();
      const stored: StoredPractice = {
        id,
        courseId,
        track,
        contextId,
        title,
        itemIds: targetItems.map(i => i.id),
        questions,
        answers: [],
        score: null,
        completed: false,
      };
      practices.set(id, stored);
      latestPracticeByContext.set(ctxKey, id);
      return sanitizePractice(stored);
    },

    'lexicon:practice': (practiceId: string): LexiconPractice => {
      const p = practices.get(practiceId);
      if (!p) throw new Error('Sesi latihan tidak ditemukan.');
      return sanitizePractice(p);
    },

    'lexicon:answer': (input: LearnAnswerInput): LexiconPractice => {
      const p = practices.get(input.sessionId);
      if (!p) throw new Error('Sesi latihan tidak ditemukan.');
      if (p.answers.some(a => a.questionId === input.questionId)) {
        return sanitizePractice(p);
      }
      const q = p.questions.find(item => item.id === input.questionId);
      if (!q) throw new Error('Soal tidak ditemukan.');

      let correct = false;
      let feedback = q.explanation ?? '';
      let acceptedAnswers: string[] | undefined;

      if (q.type === 'mcq') {
        correct = Boolean(input.optionId && input.optionId === q.correctOptionId);
        feedback = (input.optionId && q.optionFeedback?.[input.optionId]) || feedback;
      } else {
        const given = normalizeAnswer(input.inputs?.[0] ?? '');
        const accepted = (q.acceptedAnswers?.[0] ?? []).map(normalizeAnswer);
        acceptedAnswers = q.acceptedAnswers?.[0] ?? [];
        correct = Boolean(given && accepted.includes(given));
        feedback = correct
          ? 'Tepat! Bacaanmu sesuai konteks kalimat.'
          : `Perhatikan bacaan yang tepat: ${(acceptedAnswers ?? []).join(' / ')}.`;
      }

      p.answers.push({
        questionId: q.id,
        objectiveId: q.objectiveId,
        correct,
        optionId: input.optionId,
        inputs: input.inputs,
        correctOptionId: q.correctOptionId,
        acceptedAnswers,
        feedback,
      });

      if (p.answers.length >= p.questions.length) {
        p.completed = true;
        const ok = p.answers.filter(a => a.correct).length;
        p.score = p.questions.length > 0 ? Math.round((ok / p.questions.length) * 100) : 100;

        // Update per-item progress
        for (const itemId of p.itemIds) {
          const itemAnswers = p.answers.filter(a => a.objectiveId === itemId);
          if (!itemAnswers.length) continue;
          const itemScore = Math.round(
            (itemAnswers.filter(a => a.correct).length / itemAnswers.length) * 100,
          );
          const prev = getProgress(itemId);
          const best = prev.best === null ? itemScore : Math.max(prev.best, itemScore);
          progressMap.set(itemId, {
            read: true,
            completed: true,
            mastered: itemScore === 100,
            needsReview: itemScore < 100,
            latest: itemScore,
            best,
          });
        }

        if (p.contextId.endsWith('-VR')) {
          const key = `${p.track}:${p.contextId}`;
          const prev = unitReviewBest.get(key);
          unitReviewBest.set(key, {
            latest: p.score,
            best: prev?.best != null ? Math.max(prev.best, p.score) : p.score,
          });
        }
      }

      return sanitizePractice(p);
    },

    'lexicon:importToFlashcards': (track: ItemTrack, itemIds: string[], deckName: string) => {
      const lookup = new Map(itemsForTrack(track).map(i => [i.id, i]));
      let added = 0;
      let skipped = 0;
      for (const id of itemIds) {
        if (flashcardsMap.has(id)) {
          skipped++;
          continue;
        }
        const raw = lookup.get(id);
        if (!raw) continue;
        flashcardsMap.set(id, {
          id: raw.id,
          track,
          unitId: raw.unitId,
          term: raw.term,
          reading: raw.reading || raw.kun || raw.on || '',
          meaning: raw.meaning,
          deckName,
        });
        added++;
      }
      return {
        added,
        skipped,
        deckName,
        message:
          added > 0
            ? `${added} kartu ditambahkan ke dek “${deckName}”.`
            : `Semua kartu yang dipilih sudah ada di dek “${deckName}”.`,
      };
    },

    'lexicon:flashcards': () => [...flashcardsMap.values()],

    'lexicon:overview': (track: ItemTrack): KanjiOverviewEntry[] => {
      if (track !== 'kanji') return [];
      return kanjiAuthored.map(raw => {
        const structure = resolveKanjiStructure(raw.term, raw.unitId, kanjiIndex);
        return {
          id: raw.id,
          unitId: raw.unitId,
          unitTitle: N5_UNIT_TITLES[raw.unitId] ?? `Unit ${raw.unitId.slice(1)}`,
          term: raw.term,
          meaning: raw.meaning,
          on: raw.on,
          kun: raw.kun,
          strokeCount: strokeCharacters[raw.term]?.length ?? 0,
          available: readyUnits.has(raw.unitId),
          inFlashcards: flashcardsMap.has(raw.id),
          progress: getProgress(raw.id),
          componentGlyphs: structure.components.map(c => c.glyph),
        };
      });
    },

    'lexicon:itemsByIds': (track: ItemTrack, ids: string[]): LexiconItem[] => {
      const lookup = new Map(itemsForTrack(track).map(i => [i.id, i]));
      return ids
        .map(id => lookup.get(id))
        .filter((v): v is NonNullable<typeof v> => Boolean(v))
        .map(hydrateItem);
    },
  };

  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/obo/:operation', async (req, res) => {
    const operation = decodeURIComponent(req.params.operation);
    const fn = handlers[operation];
    if (!fn) {
      res.status(404).json({ error: `Unknown operation: ${operation}` });
      return;
    }
    try {
      const args = Array.isArray(req.body?.args) ? req.body.args : [];
      const result = await fn(...args);
      res.json({ result: result === undefined ? null : result });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Request failed' });
    }
  });

  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
  });
  app.use(vite.middlewares);

  app.listen(port, '0.0.0.0', () => {
    console.log(`Obo Kanji Studio server listening on http://0.0.0.0:${port}`);
  });
}
