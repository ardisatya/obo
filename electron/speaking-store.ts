import type Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import type {
  SpeakingCanDoSummary,
  SpeakingHafalanTarget,
  SpeakingLevel,
  SpeakingPeekKind,
  SpeakingProgressEntry,
  SpeakingRegister,
  SpeakingReview,
  SpeakingReviewItem,
  SpeakingSessionContext,
  SpeakingSessionDetail,
  SpeakingSessionSummary,
  SpeakingStage,
  SpeakingTurn,
} from '../src/speaking-shared';

type SessionRow = {
  id: string;
  stage: SpeakingStage;
  scenarioId: string;
  level: SpeakingLevel;
  register: SpeakingRegister;
  title: string;
  contextJson: string;
  status: 'active' | 'reviewed';
  round: number;
  parentSessionId: string | null;
  audioFirst: number;
  hintsUsed: number;
  translationsPeeked: number;
  textPeeked: number;
  turnCount?: number;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};

type TurnRow = {
  id: string;
  sessionId: string;
  position: number;
  sender: 'partner' | 'user';
  text: string;
  reading: string;
  translation: string;
  inputMode: 'voice' | 'text' | 'system';
  usedTargetsJson: string;
  createdAt: string;
};

type ReviewRow = {
  sessionId: string;
  model: string;
  language: 'id' | 'en';
  canDoSummaryJson: string;
  itemsJson: string;
  recurringNotesJson: string;
  createdAt: string;
};

function toSummary(row: SessionRow): SpeakingSessionSummary {
  return {
    id: row.id,
    stage: row.stage,
    scenarioId: row.scenarioId,
    level: row.level,
    register: row.register,
    title: row.title,
    status: row.status,
    round: row.round,
    parentSessionId: row.parentSessionId,
    audioFirst: Boolean(row.audioFirst),
    hintsUsed: row.hintsUsed,
    translationsPeeked: row.translationsPeeked,
    textPeeked: row.textPeeked,
    turnCount: Number(row.turnCount ?? 0),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    completedAt: row.completedAt,
  };
}

function toTurn(row: TurnRow): SpeakingTurn {
  return {
    id: row.id,
    sessionId: row.sessionId,
    position: row.position,
    sender: row.sender,
    text: row.text,
    reading: row.reading,
    translation: row.translation,
    inputMode: row.inputMode,
    usedTargets: JSON.parse(row.usedTargetsJson || '[]'),
    createdAt: row.createdAt,
  };
}

function toReview(row: ReviewRow): SpeakingReview {
  return {
    sessionId: row.sessionId,
    model: row.model,
    language: row.language,
    canDo: JSON.parse(row.canDoSummaryJson) as SpeakingCanDoSummary,
    items: JSON.parse(row.itemsJson) as SpeakingReviewItem[],
    recurringNotes: JSON.parse(row.recurringNotesJson || '[]') as string[],
    createdAt: row.createdAt,
  };
}

export class SpeakingStore {
  constructor(private readonly db: Database.Database) {}

  listSessions(limit = 30): SpeakingSessionSummary[] {
    const rows = this.db
      .prepare(
        `SELECT s.*, (SELECT COUNT(*) FROM speaking_turns t WHERE t.sessionId = s.id) AS turnCount
         FROM speaking_sessions s
         ORDER BY s.updatedAt DESC
         LIMIT ?`
      )
      .all(limit) as SessionRow[];
    return rows.map(toSummary);
  }

  getSession(id: string): SpeakingSessionDetail {
    const row = this.db
      .prepare(
        `SELECT s.*, (SELECT COUNT(*) FROM speaking_turns t WHERE t.sessionId = s.id) AS turnCount
         FROM speaking_sessions s
         WHERE s.id = ?`
      )
      .get(id) as SessionRow | undefined;
    if (!row) throw new Error('Sesi tidak ditemukan.');
    const turns = (
      this.db
        .prepare('SELECT * FROM speaking_turns WHERE sessionId = ? ORDER BY position ASC')
        .all(id) as TurnRow[]
    ).map(toTurn);
    const reviewRow = this.db
      .prepare('SELECT * FROM speaking_reviews WHERE sessionId = ?')
      .get(id) as ReviewRow | undefined;
    return {
      ...toSummary(row),
      context: JSON.parse(row.contextJson) as SpeakingSessionContext,
      turns,
      review: reviewRow ? toReview(reviewRow) : null,
    };
  }

  createSession(input: {
    stage: SpeakingStage;
    scenarioId: string;
    level: SpeakingLevel;
    register: SpeakingRegister;
    title: string;
    context: SpeakingSessionContext;
    round?: number;
    parentSessionId?: string | null;
    audioFirst?: boolean;
    openingTurn?: { text: string; reading: string; translation: string };
  }): SpeakingSessionDetail {
    const id = randomUUID();
    const now = new Date().toISOString();
    this.db.transaction(() => {
      this.db
        .prepare(
          `INSERT INTO speaking_sessions(
            id, stage, scenarioId, level, register, title, contextJson, status, round,
            parentSessionId, audioFirst, hintsUsed, translationsPeeked, textPeeked, createdAt, updatedAt, completedAt
          ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?, 0, 0, 0, ?, ?, NULL)`
        )
        .run(
          id,
          input.stage,
          input.scenarioId,
          input.level,
          input.register,
          input.title,
          JSON.stringify(input.context),
          input.round ?? 1,
          input.parentSessionId ?? null,
          input.audioFirst ? 1 : 0,
          now,
          now
        );

      if (input.openingTurn) {
        this.db
          .prepare(
            `INSERT INTO speaking_turns(id, sessionId, position, sender, text, reading, translation, inputMode, usedTargetsJson, createdAt)
             VALUES (?, ?, 0, 'partner', ?, ?, ?, 'system', '[]', ?)`
          )
          .run(
            randomUUID(),
            id,
            input.openingTurn.text,
            input.openingTurn.reading,
            input.openingTurn.translation,
            now
          );
      }
    })();
    return this.getSession(id);
  }

  appendExchange(
    sessionId: string,
    userTurn: { text: string; reading?: string; inputMode: 'voice' | 'text'; usedTargets: string[] },
    partnerTurn: { text: string; reading: string; translation: string },
    nextContext: SpeakingSessionContext
  ): SpeakingSessionDetail {
    const now = new Date().toISOString();
    this.db.transaction(() => {
      const current = this.db
        .prepare('SELECT status FROM speaking_sessions WHERE id = ?')
        .get(sessionId) as { status: string } | undefined;
      if (!current) throw new Error('Sesi tidak ditemukan.');
      if (current.status !== 'active') throw new Error('Sesi percakapan sudah selesai diulas.');
      const posRow = this.db
        .prepare('SELECT COALESCE(MAX(position), -1) AS maxPos FROM speaking_turns WHERE sessionId = ?')
        .get(sessionId) as { maxPos: number };
      const pos = posRow.maxPos + 1;
      this.db
        .prepare(
          `INSERT INTO speaking_turns(id, sessionId, position, sender, text, reading, translation, inputMode, usedTargetsJson, createdAt)
           VALUES (?, ?, ?, 'user', ?, ?, '', ?, ?, ?)`
        )
        .run(
          randomUUID(),
          sessionId,
          pos,
          userTurn.text,
          userTurn.reading ?? userTurn.text,
          userTurn.inputMode,
          JSON.stringify(userTurn.usedTargets),
          now
        );
      this.db
        .prepare(
          `INSERT INTO speaking_turns(id, sessionId, position, sender, text, reading, translation, inputMode, usedTargetsJson, createdAt)
           VALUES (?, ?, ?, 'partner', ?, ?, ?, 'system', '[]', ?)`
        )
        .run(
          randomUUID(),
          sessionId,
          pos + 1,
          partnerTurn.text,
          partnerTurn.reading,
          partnerTurn.translation,
          now
        );
      this.db
        .prepare('UPDATE speaking_sessions SET contextJson = ?, updatedAt = ? WHERE id = ?')
        .run(JSON.stringify(nextContext), now, sessionId);
    })();
    return this.getSession(sessionId);
  }

  recordPeek(sessionId: string, kind: SpeakingPeekKind): SpeakingSessionDetail {
    const column =
      kind === 'hint' ? 'hintsUsed' : kind === 'translation' ? 'translationsPeeked' : 'textPeeked';
    const now = new Date().toISOString();
    const result = this.db
      .prepare(`UPDATE speaking_sessions SET ${column} = ${column} + 1, updatedAt = ? WHERE id = ?`)
      .run(now, sessionId);
    if (!result.changes) throw new Error('Sesi tidak ditemukan.');
    return this.getSession(sessionId);
  }

  setAudioFirst(sessionId: string, audioFirst: boolean): SpeakingSessionDetail {
    const now = new Date().toISOString();
    const result = this.db
      .prepare('UPDATE speaking_sessions SET audioFirst = ?, updatedAt = ? WHERE id = ?')
      .run(audioFirst ? 1 : 0, now, sessionId);
    if (!result.changes) throw new Error('Sesi tidak ditemukan.');
    return this.getSession(sessionId);
  }

  saveReview(
    sessionId: string,
    review: {
      model: string;
      language: 'id' | 'en';
      canDo: SpeakingCanDoSummary;
      items: SpeakingReviewItem[];
      recurringNotes: string[];
    }
  ): SpeakingSessionDetail {
    const now = new Date().toISOString();
    this.db.transaction(() => {
      const session = this.db
        .prepare('SELECT scenarioId, hintsUsed, translationsPeeked FROM speaking_sessions WHERE id = ?')
        .get(sessionId) as { scenarioId: string; hintsUsed: number; translationsPeeked: number } | undefined;
      if (!session) throw new Error('Sesi tidak ditemukan.');
      this.db
        .prepare(
          `INSERT OR REPLACE INTO speaking_reviews(sessionId, model, language, canDoSummaryJson, itemsJson, recurringNotesJson, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          sessionId,
          review.model,
          review.language,
          JSON.stringify(review.canDo),
          JSON.stringify(review.items),
          JSON.stringify(review.recurringNotes),
          now
        );
      this.db
        .prepare(`UPDATE speaking_sessions SET status = 'reviewed', completedAt = ?, updatedAt = ? WHERE id = ?`)
        .run(now, now, sessionId);

      const independent = review.canDo.achieved && session.hintsUsed === 0 && session.translationsPeeked === 0 ? 1 : 0;
      const existing = this.db
        .prepare('SELECT attempts, bestIndependent FROM speaking_progress WHERE scenarioId = ?')
        .get(session.scenarioId) as { attempts: number; bestIndependent: number } | undefined;
      if (existing) {
        this.db
          .prepare(
            `UPDATE speaking_progress
             SET attempts = ?, bestIndependent = ?, lastCompletedAt = ?, lastSessionId = ?
             WHERE scenarioId = ?`
          )
          .run(existing.attempts + 1, Math.max(existing.bestIndependent, independent), now, sessionId, session.scenarioId);
      } else {
        this.db
          .prepare(
            `INSERT INTO speaking_progress(scenarioId, attempts, bestIndependent, lastCompletedAt, lastSessionId)
             VALUES (?, 1, ?, ?, ?)`
          )
          .run(session.scenarioId, independent, now, sessionId);
      }
    })();
    return this.getSession(sessionId);
  }

  deleteSession(sessionId: string): void {
    const result = this.db.prepare('DELETE FROM speaking_sessions WHERE id = ?').run(sessionId);
    if (!result.changes) throw new Error('Sesi tidak ditemukan.');
  }

  getProgressMap(): Record<string, SpeakingProgressEntry> {
    const rows = this.db
      .prepare('SELECT scenarioId, attempts, bestIndependent, lastCompletedAt, lastSessionId FROM speaking_progress')
      .all() as {
      scenarioId: string;
      attempts: number;
      bestIndependent: number;
      lastCompletedAt: string | null;
      lastSessionId: string | null;
    }[];
    const map: Record<string, SpeakingProgressEntry> = {};
    for (const row of rows) {
      map[row.scenarioId] = {
        scenarioId: row.scenarioId,
        attempts: row.attempts,
        bestIndependent: Boolean(row.bestIndependent),
        lastCompletedAt: row.lastCompletedAt,
        lastSessionId: row.lastSessionId,
      };
    }
    return map;
  }

  getRecurringNotes(limit = 4): string[] {
    const rows = this.db
      .prepare('SELECT recurringNotesJson FROM speaking_reviews ORDER BY createdAt DESC LIMIT 10')
      .all() as { recurringNotesJson: string }[];
    const seen = new Set<string>();
    const notes: string[] = [];
    for (const row of rows) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(row.recurringNotesJson || '[]');
      } catch {
        continue;
      }
      if (!Array.isArray(parsed)) continue;
      for (const note of parsed) {
        if (typeof note !== 'string') continue;
        const clean = note.trim();
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          notes.push(clean);
          if (notes.length >= limit) return notes;
        }
      }
    }
    return notes;
  }

  hafalanCandidates(limit = 24): SpeakingHafalanTarget[] {
    return this.db
      .prepare(
        `SELECT c.id AS cardId, c.term, c.reading, c.meaning, c.deckId, d.name AS deckName
         FROM vocabulary_cards c
         JOIN vocabulary_decks d ON d.id = c.deckId
         WHERE c.suspended = 0
         ORDER BY c.updatedAt DESC
         LIMIT ?`
      )
      .all(limit) as SpeakingHafalanTarget[];
  }

  hafalanTargetsByIds(ids: string[]): SpeakingHafalanTarget[] {
    if (!ids.length) return [];
    const placeholders = ids.map(() => '?').join(',');
    return this.db
      .prepare(
        `SELECT c.id AS cardId, c.term, c.reading, c.meaning, c.deckId, d.name AS deckName
         FROM vocabulary_cards c
         JOIN vocabulary_decks d ON d.id = c.deckId
         WHERE c.id IN (${placeholders}) AND c.suspended = 0`
      )
      .all(...ids) as SpeakingHafalanTarget[];
  }
}
