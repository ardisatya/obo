import type Database from 'better-sqlite3';

export function migrateDatabase(db: Database.Database): void {
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings(
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS books(
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      author TEXT NOT NULL DEFAULT '',
      cover TEXT,
      toc TEXT NOT NULL DEFAULT '[]',
      addedAt TEXT NOT NULL,
      lastRead TEXT,
      progress TEXT
    );

    CREATE TABLE IF NOT EXISTS chapters(
      bookId TEXT NOT NULL,
      position INTEGER NOT NULL,
      id TEXT NOT NULL,
      title TEXT NOT NULL,
      path TEXT NOT NULL,
      html TEXT NOT NULL,
      text TEXT NOT NULL,
      PRIMARY KEY(bookId, path)
    );

    CREATE TABLE IF NOT EXISTS explanations(
      id TEXT PRIMARY KEY,
      bookId TEXT NOT NULL,
      range TEXT NOT NULL,
      content TEXT NOT NULL,
      model TEXT NOT NULL,
      kind TEXT NOT NULL,
      cacheKey TEXT,
      createdAt TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_explanations_book ON explanations(bookId);
    CREATE INDEX IF NOT EXISTS idx_explanations_cache ON explanations(cacheKey);

    CREATE TABLE IF NOT EXISTS learn_objectives(
      courseId TEXT NOT NULL,
      objectiveId TEXT NOT NULL,
      readAt TEXT,
      completedAt TEXT,
      PRIMARY KEY(courseId, objectiveId)
    );

    CREATE TABLE IF NOT EXISTS learn_position(
      courseId TEXT PRIMARY KEY,
      position TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS learn_sessions(
      id TEXT PRIMARY KEY,
      courseId TEXT NOT NULL,
      contextId TEXT NOT NULL,
      contentVersion TEXT NOT NULL,
      questions TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completedAt TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_learn_sessions_ctx ON learn_sessions(courseId, contextId);

    CREATE TABLE IF NOT EXISTS learn_answers(
      submissionId TEXT PRIMARY KEY,
      sessionId TEXT NOT NULL,
      questionId TEXT NOT NULL,
      optionId TEXT NOT NULL,
      correct INTEGER NOT NULL,
      createdAt TEXT NOT NULL,
      response TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_learn_answers_session ON learn_answers(sessionId);

    CREATE TABLE IF NOT EXISTS learn_grammar_explanations(
      courseId TEXT NOT NULL,
      objectiveId TEXT NOT NULL,
      language TEXT NOT NULL,
      content TEXT NOT NULL,
      model TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      contextHash TEXT NOT NULL,
      PRIMARY KEY(courseId, objectiveId, language)
    );

    CREATE TABLE IF NOT EXISTS learn_track_items(
      courseId TEXT NOT NULL,
      track TEXT NOT NULL,
      itemId TEXT NOT NULL,
      readAt TEXT,
      completedAt TEXT,
      PRIMARY KEY(courseId, track, itemId)
    );

    CREATE TABLE IF NOT EXISTS learn_track_sessions(
      id TEXT PRIMARY KEY,
      courseId TEXT NOT NULL,
      track TEXT NOT NULL,
      contextId TEXT NOT NULL,
      contentVersion TEXT NOT NULL,
      snapshot TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completedAt TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_learn_track_sessions_ctx ON learn_track_sessions(courseId, track, contextId);

    CREATE TABLE IF NOT EXISTS learn_track_answers(
      submissionId TEXT PRIMARY KEY,
      sessionId TEXT NOT NULL,
      questionId TEXT NOT NULL,
      optionId TEXT NOT NULL,
      correct INTEGER NOT NULL,
      createdAt TEXT NOT NULL,
      response TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_learn_track_answers_session ON learn_track_answers(sessionId);

    CREATE TABLE IF NOT EXISTS learn_track_positions(
      courseId TEXT NOT NULL,
      track TEXT NOT NULL,
      position TEXT NOT NULL,
      PRIMARY KEY(courseId, track)
    );

    CREATE TABLE IF NOT EXISTS study_decks(
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      settings TEXT NOT NULL,
      revision INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS study_cards(
      id TEXT PRIMARY KEY,
      deckId TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'vocabulary',
      term TEXT NOT NULL,
      reading TEXT NOT NULL DEFAULT '',
      meaning TEXT NOT NULL DEFAULT '',
      dictionary TEXT NOT NULL DEFAULT '',
      suspended INTEGER NOT NULL DEFAULT 0,
      state TEXT NOT NULL DEFAULT 'new',
      dueAt TEXT NOT NULL,
      schedule TEXT NOT NULL DEFAULT '{}',
      revision INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_study_cards_deck ON study_cards(deckId);

    CREATE TABLE IF NOT EXISTS study_sources(
      id TEXT PRIMARY KEY,
      cardId TEXT NOT NULL,
      bookId TEXT,
      bookTitle TEXT NOT NULL DEFAULT '',
      chapterTitle TEXT NOT NULL DEFAULT '',
      chapterPath TEXT NOT NULL DEFAULT '',
      rangeJson TEXT NOT NULL,
      context TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_study_sources_card ON study_sources(cardId);
    CREATE INDEX IF NOT EXISTS idx_study_sources_book ON study_sources(bookId, chapterPath);

    CREATE TABLE IF NOT EXISTS study_course_sources(
      cardId TEXT NOT NULL,
      courseId TEXT NOT NULL,
      track TEXT NOT NULL,
      itemId TEXT NOT NULL,
      version TEXT NOT NULL DEFAULT '',
      snapshot TEXT NOT NULL DEFAULT '{}',
      PRIMARY KEY(cardId, courseId, track, itemId)
    );
    CREATE INDEX IF NOT EXISTS idx_study_course_sources_lookup ON study_course_sources(courseId, track, itemId);

    CREATE TABLE IF NOT EXISTS learn_skill_progress(
      courseId TEXT NOT NULL,
      track TEXT NOT NULL,
      itemId TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      attempts INTEGER NOT NULL DEFAULT 0,
      latestScore INTEGER,
      bestPracticeScore INTEGER,
      bestExamScore INTEGER,
      updatedAt TEXT NOT NULL,
      PRIMARY KEY(courseId, track, itemId)
    );

    CREATE TABLE IF NOT EXISTS mock_exam_sessions(
      id TEXT PRIMARY KEY,
      courseId TEXT NOT NULL,
      examId TEXT NOT NULL,
      mode TEXT NOT NULL DEFAULT 'exam',
      status TEXT NOT NULL DEFAULT 'in_progress',
      sectionIndex INTEGER NOT NULL DEFAULT 0,
      remainingSecJson TEXT NOT NULL DEFAULT '{}',
      answersJson TEXT NOT NULL DEFAULT '{}',
      starDraftsJson TEXT NOT NULL DEFAULT '{}',
      flaggedJson TEXT NOT NULL DEFAULT '[]',
      audioPlaysJson TEXT NOT NULL DEFAULT '{}',
      checkedJson TEXT NOT NULL DEFAULT '[]',
      resultJson TEXT,
      startedAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      completedAt TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_mock_exam_sessions_lookup ON mock_exam_sessions(courseId, examId, startedAt DESC);
  `);
}
