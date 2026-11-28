import { readFileSync } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import type { Store } from './store';
import { StudyStore } from './study-store';
import { SpeakingStore } from './speaking-store';
import { generateBookScenario, generateSpeakingReview, generateSpeakingTurn } from './speaking-ai';
import { VoiceService, type VoiceConfig } from './voice-service';
import type { SpeakingCatalog, SpeakingSessionContext } from '../src/speaking-shared';

type Register = (name: string, handler: (...args: any[]) => unknown) => void;

export type SpeakingCredentials = {
  key: string;
  model: string;
  voice: VoiceConfig;
};

const uuid = z.string().uuid();
const bookIdSchema = z.string().regex(/^[a-f\d]{64}$/);
const requestIdSchema = z.string().min(1).max(100);

function loadCatalog(resourcePath: string): SpeakingCatalog {
  const filename = path.join(resourcePath, 'speaking', 'catalog.json');
  return JSON.parse(readFileSync(filename, 'utf8')) as SpeakingCatalog;
}

export function registerSpeaking(
  register: Register,
  legacy: Store,
  resourcePath: string,
  deps: {
    credentials: () => Promise<SpeakingCredentials>;
    controllers: Map<string, AbortController>;
    fetcher?: typeof fetch;
  }
) {
  const store = new SpeakingStore(legacy.db);
  const studyStore = new StudyStore(legacy.db);
  const voice = new VoiceService();
  const getFetcher = () => deps.fetcher ?? globalThis.fetch;
  let cachedCatalog: SpeakingCatalog | null = null;

  const getCatalog = (): SpeakingCatalog => {
    if (!cachedCatalog) cachedCatalog = loadCatalog(resourcePath);
    return cachedCatalog;
  };

  const lang = () => legacy.preferences().language;
  const ui = (idText: string, enText: string) => (lang() === 'en' ? enText : idText);

  const runAbortable = async <T>(requestId: string, timeoutMs: number, fn: (signal: AbortSignal) => Promise<T>): Promise<T> => {
    if (deps.controllers.has(requestId)) {
      throw new Error(ui('Permintaan yang sama masih diproses.', 'The same request is already running.'));
    }
    const controller = new AbortController();
    deps.controllers.set(requestId, controller);
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fn(controller.signal);
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error(ui('Permintaan dibatalkan atau melewati batas waktu. Coba lagi.', 'The request was canceled or timed out. Try again.'));
      }
      if (error instanceof TypeError) {
        throw new Error(ui('Tidak dapat terhubung ke layanan jaringan. Periksa koneksi atau engine lokal.', 'Could not reach the network service. Check your connection or local engine.'));
      }
      throw error;
    } finally {
      clearTimeout(timer);
      deps.controllers.delete(requestId);
    }
  };

  register('speaking:catalog', () => ({
    catalog: getCatalog(),
    progress: store.getProgressMap(),
    recurringNotes: store.getRecurringNotes(4),
    recentSessions: store.listSessions(12),
  }));

  register('speaking:sessions', (limit?: unknown) => {
    const n = limit == null ? 30 : z.number().int().min(1).max(100).parse(limit);
    return store.listSessions(n);
  });

  register('speaking:session', (id: unknown) => store.getSession(uuid.parse(id)));

  register('speaking:hafalanCandidates', (limit?: unknown) => {
    const n = limit == null ? 24 : z.number().int().min(1).max(100).parse(limit);
    return store.hafalanCandidates(n);
  });

  register('speaking:start', (raw: unknown) => {
    const input = z
      .object({
        stage: z.enum(['guided', 'semi', 'freetalk']),
        scenarioId: z.string().min(1).max(120),
        level: z.enum(['N5', 'N4', 'N4-N3', 'N3+']).optional(),
        register: z.enum(['polite', 'casual', 'keigo']).optional(),
        hafalanCardIds: z.array(uuid).max(5).optional(),
        audioFirst: z.boolean().optional(),
        customTopic: z.string().trim().max(300).optional(),
        customPartnerRole: z.string().trim().max(120).optional(),
        parentSessionId: uuid.optional(),
      })
      .parse(raw);

    const catalog = getCatalog();
    const targets = store.hafalanTargetsByIds(input.hafalanCardIds ?? []);
    const english = lang() === 'en';

    if (input.stage === 'freetalk') {
      const persona = catalog.personas.find((p) => p.id === input.scenarioId) ?? catalog.personas[0];
      const custom = input.customTopic?.trim();
      const register = input.register ?? persona.register;
      const title = custom ? `${persona.name} · ${custom.slice(0, 48)}` : `${persona.name}`;
      const context: SpeakingSessionContext = {
        scenarioTitle: title,
        scenarioTitleEn: title,
        scenarioTitleJa: custom || '自由会話',
        canDo: custom
          ? `Menjalani percakapan bebas tentang: ${custom}`
          : 'Menjaga percakapan bebas dua arah secara spontan dengan gaya bicara konsisten.',
        canDoEn: custom
          ? `Hold a free conversation about: ${custom}`
          : 'Maintain a spontaneous two-way free conversation with consistent register.',
        partnerName: input.customPartnerRole?.trim() || persona.name,
        partnerRole: persona.role,
        partnerRoleEn: persona.roleEn,
        partnerVoiceStyle: persona.voiceStyle,
        missions: [
          { id: 'm1', text: 'Tanggapi lawan bicara secara spontan dan alami', textEn: 'Respond spontaneously and naturally' },
          { id: 'm2', text: 'Jaga konsistensi gaya bicara & lempar pertanyaan balik', textEn: 'Keep consistent register and ask follow-up questions' },
        ],
        completedMissionIds: [],
        starterHints: [
          {
            pattern: 'えーと、なんていうか…（〜するためのものなんだけど）',
            tip: 'Saat lupa satu kata, jangan berhenti—jelaskan dengan kata lain (parafrase) dan pakai jeda alami.',
            tipEn: 'When forgetting a word, paraphrase with simpler Japanese and natural fillers.',
          },
        ],
        hafalanTargets: targets,
        usedHafalanTerms: [],
        customPrompt: custom || undefined,
        suggestedTurns: 8,
      };
      return store.createSession({
        stage: 'freetalk',
        scenarioId: persona.id,
        level: input.level ?? 'N3+',
        register,
        title,
        context,
        audioFirst: input.audioFirst ?? true,
        parentSessionId: input.parentSessionId ?? null,
        openingTurn: {
          text: persona.openingJa,
          reading: persona.openingKana,
          translation: english ? persona.openingTranslationEn : persona.openingTranslation,
        },
      });
    }

    const pool = input.stage === 'guided' ? catalog.guided : catalog.semi;
    const scenario = pool.find((item) => item.id === input.scenarioId);
    if (!scenario) throw new Error(ui('Skenario percakapan tidak ditemukan.', 'Speaking scenario not found.'));

    const context: SpeakingSessionContext = {
      scenarioTitle: scenario.title,
      scenarioTitleEn: scenario.titleEn,
      scenarioTitleJa: scenario.titleJa,
      canDo: scenario.canDo,
      canDoEn: scenario.canDoEn,
      partnerName: scenario.partnerName,
      partnerRole: scenario.partnerRole,
      partnerRoleEn: scenario.partnerRoleEn,
      partnerVoiceStyle: scenario.partnerVoiceStyle,
      missions: scenario.missions,
      completedMissionIds: [],
      starterHints: scenario.starterHints,
      hafalanTargets: targets,
      usedHafalanTerms: [],
      suggestedTurns: scenario.suggestedTurns,
    };

    return store.createSession({
      stage: scenario.stage,
      scenarioId: scenario.id,
      level: input.level ?? scenario.level,
      register: input.register ?? scenario.register,
      title: english ? scenario.titleEn : scenario.title,
      context,
      audioFirst: input.audioFirst ?? scenario.audioFirstDefault,
      parentSessionId: input.parentSessionId ?? null,
      openingTurn:
        scenario.opener === 'partner'
          ? {
              text: scenario.openingJa,
              reading: scenario.openingKana,
              translation: english ? scenario.openingTranslationEn : scenario.openingTranslation,
            }
          : undefined,
    });
  });

  register('speaking:startBook', async (raw: unknown) => {
    const input = z
      .object({
        requestId: requestIdSchema,
        bookId: bookIdSchema,
        chapterPath: z.string().min(1).max(2000),
        level: z.enum(['N4', 'N4-N3']),
        register: z.enum(['polite', 'casual']),
        hafalanCardIds: z.array(uuid).max(5).optional(),
      })
      .parse(raw);

    const book = legacy.book(input.bookId);
    const chapter = legacy.chapter(input.bookId, input.chapterPath);
    const excerpt = [...chapter.text.replace(/\s+/g, ' ').trim()].slice(0, 1800).join('');
    if (!excerpt) {
      throw new Error(ui('Bab buku tidak memiliki teks untuk didiskusikan.', 'This chapter has no text to discuss.'));
    }

    const creds = await deps.credentials();
    const generated = await runAbortable(input.requestId, 90000, (signal) =>
      generateBookScenario(
        {
          key: creds.key,
          model: creds.model,
          language: lang(),
          bookTitle: book.title,
          chapterTitle: chapter.title,
          excerpt,
          level: input.level,
          register: input.register,
        },
        signal,
        getFetcher()
      )
    );

    const targets = store.hafalanTargetsByIds(input.hafalanCardIds ?? []);
    const context: SpeakingSessionContext = {
      scenarioTitle: generated.title,
      scenarioTitleEn: generated.title,
      scenarioTitleJa: generated.titleJa,
      canDo: generated.canDo,
      canDoEn: generated.canDo,
      partnerName: generated.partnerName,
      partnerRole: generated.partnerRole,
      partnerRoleEn: generated.partnerRole,
      partnerVoiceStyle: input.register === 'casual' ? 'Santai seperti teman diskusi buku' : 'Ramah, sopan santai',
      missions: generated.missions.map((m) => ({ id: m.id, text: m.text, textEn: m.text })),
      completedMissionIds: [],
      starterHints: generated.starterHints.map((h) => ({ pattern: h.pattern, tip: h.tip, tipEn: h.tip })),
      hafalanTargets: targets,
      usedHafalanTerms: [],
      bookContext: {
        bookId: book.id,
        bookTitle: book.title,
        chapterPath: chapter.path,
        chapterTitle: chapter.title,
        excerpt: [...excerpt].slice(0, 360).join(''),
      },
      suggestedTurns: 6,
    };

    return store.createSession({
      stage: 'semi',
      scenarioId: `book:${book.id}:${chapter.path}`,
      level: input.level,
      register: input.register,
      title: `${generated.title} · ${book.title}`,
      context,
      audioFirst: false,
      openingTurn: {
        text: generated.openingJa,
        reading: generated.openingKana,
        translation: generated.openingTranslation,
      },
    });
  });

  register('speaking:reply', async (raw: unknown) => {
    const input = z
      .object({
        requestId: requestIdSchema,
        sessionId: uuid,
        text: z.string().trim().min(1).max(2000),
        inputMode: z.enum(['voice', 'text']),
      })
      .parse(raw);

    const session = store.getSession(input.sessionId);
    if (session.status !== 'active') {
      throw new Error(ui('Sesi ini sudah selesai diulas. Ulangi skenario untuk mulai putaran baru.', 'This session is already reviewed. Repeat the scenario for a new round.'));
    }

    const creds = await deps.credentials();
    const reply = await runAbortable(input.requestId, 90000, (signal) =>
      generateSpeakingTurn(
        {
          key: creds.key,
          model: creds.model,
          language: lang(),
          stage: session.stage,
          level: session.level,
          register: session.register,
          context: session.context,
          turns: session.turns,
          userUtterance: input.text,
        },
        signal,
        getFetcher()
      )
    );

    // Combine AI detection + deterministic literal match for Hafalan targets
    const usedSet = new Set([...session.context.usedHafalanTerms, ...reply.usedHafalanTerms]);
    const turnTargets: string[] = [];
    for (const target of session.context.hafalanTargets) {
      if (input.text.includes(target.term) || (target.reading && input.text.includes(target.reading)) || reply.usedHafalanTerms.includes(target.term)) {
        usedSet.add(target.term);
        turnTargets.push(target.term);
      }
    }

    const validMissionIds = new Set(session.context.missions.map((m) => m.id));
    const completedSet = new Set(session.context.completedMissionIds);
    for (const id of reply.completedMissionIds) {
      if (validMissionIds.has(id)) completedSet.add(id);
    }

    const nextContext: SpeakingSessionContext = {
      ...session.context,
      completedMissionIds: [...completedSet],
      usedHafalanTerms: [...usedSet],
      shouldWrapUp: reply.shouldWrapUp,
    };

    return store.appendExchange(
      session.id,
      { text: input.text, inputMode: input.inputMode, usedTargets: turnTargets },
      { text: reply.replyJa, reading: reply.replyKana, translation: reply.translation },
      nextContext
    );
  });

  register('speaking:review', async (raw: unknown) => {
    const input = z.object({ requestId: requestIdSchema, sessionId: uuid }).parse(raw);
    const session = store.getSession(input.sessionId);
    const userTurns = session.turns.filter((t) => t.sender === 'user');
    if (!userTurns.length) {
      throw new Error(ui('Kirim minimal satu balasan sebelum meminta ulasan sesi.', 'Send at least one reply before requesting a session review.'));
    }

    const creds = await deps.credentials();
    const review = await runAbortable(input.requestId, 120000, (signal) =>
      generateSpeakingReview(
        {
          key: creds.key,
          model: creds.model,
          language: lang(),
          stage: session.stage,
          level: session.level,
          register: session.register,
          context: session.context,
          turns: session.turns,
          hintsUsed: session.hintsUsed,
          translationsPeeked: session.translationsPeeked,
          textPeeked: session.textPeeked,
        },
        signal,
        getFetcher()
      )
    );

    return store.saveReview(session.id, {
      model: creds.model,
      language: lang(),
      canDo: review.canDo,
      items: review.items,
      recurringNotes: review.recurringNotes,
    });
  });

  register('speaking:repeat', (sessionId: unknown) => {
    const prev = store.getSession(uuid.parse(sessionId));
    const opening = prev.turns.find((t) => t.position === 0 && t.sender === 'partner');
    const nextContext: SpeakingSessionContext = {
      ...prev.context,
      completedMissionIds: [],
      usedHafalanTerms: [],
      shouldWrapUp: false,
    };
    return store.createSession({
      stage: prev.stage,
      scenarioId: prev.scenarioId,
      level: prev.level,
      register: prev.register,
      title: prev.title,
      context: nextContext,
      round: prev.round + 1,
      parentSessionId: prev.id,
      audioFirst: prev.audioFirst,
      openingTurn: opening
        ? { text: opening.text, reading: opening.reading, translation: opening.translation }
        : undefined,
    });
  });

  register('speaking:peek', (sessionId: unknown, kind: unknown) =>
    store.recordPeek(uuid.parse(sessionId), z.enum(['hint', 'translation', 'text']).parse(kind))
  );

  register('speaking:setAudioFirst', (sessionId: unknown, audioFirst: unknown) =>
    store.setAudioFirst(uuid.parse(sessionId), z.boolean().parse(audioFirst))
  );

  register('speaking:deleteSession', (sessionId: unknown) => store.deleteSession(uuid.parse(sessionId)));

  register('speaking:cancel', (requestId: unknown) => {
    deps.controllers.get(requestIdSchema.parse(requestId))?.abort();
  });

  register('speaking:savePhrase', async (raw: unknown) => {
    const input = z
      .object({
        deckId: uuid.optional(),
        term: z.string().trim().min(1).max(200),
        reading: z.string().trim().max(200),
        meaning: z.string().trim().min(1).max(2000),
      })
      .parse(raw);

    const decks = studyStore.decks();
    let deck = input.deckId ? decks.find((d) => d.id === input.deckId) : decks.find((d) => d.name === 'Percakapan' || d.name === 'Speaking');
    if (!deck) {
      deck = studyStore.createDeck(lang() === 'en' ? 'Speaking' : 'Percakapan');
    }
    const result = await studyStore.saveVocabulary({
      deckId: deck.id,
      term: input.term,
      reading: input.reading,
      meaning: input.meaning,
      dictionary: lang() === 'en' ? 'Obo Speaking' : 'Percakapan Obo',
    });
    return { deckName: deck.name, duplicate: result.duplicate };
  });

  register('speaking:tts', async (raw: unknown) => {
    const input = z
      .object({
        requestId: requestIdSchema,
        text: z.string().trim().min(1).max(1000),
        style: z.string().max(300).optional(),
        speed: z.number().min(0.65).max(1.4).optional(),
      })
      .parse(raw);
    const creds = await deps.credentials();
    return runAbortable(input.requestId, 30000, (signal) =>
      voice.synthesize({ text: input.text, style: input.style, speed: input.speed, config: creds.voice, language: lang() }, signal, getFetcher())
    );
  });

  register('speaking:stt', async (raw: unknown) => {
    const input = z
      .object({
        requestId: requestIdSchema,
        audio: z.instanceof(Uint8Array),
        mimeType: z.string().max(100),
      })
      .parse(raw);
    const creds = await deps.credentials();
    return runAbortable(input.requestId, 45000, (signal) =>
      voice.transcribe({ audio: input.audio, mimeType: input.mimeType, config: creds.voice, language: lang() }, signal, getFetcher())
    );
  });

  register('speaking:testVoice', async (kind: unknown) => {
    const parsedKind = z.enum(['tts', 'stt']).parse(kind);
    const creds = await deps.credentials();
    return voice.testConnection(parsedKind, creds.voice, lang(), getFetcher());
  });

  return {
    cancelAll: () => {
      for (const controller of deps.controllers.values()) controller.abort();
    },
  };
}
