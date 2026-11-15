
        CREATE TABLE vocabulary_decks (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, settings TEXT NOT NULL,
          revision INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL
        );
        CREATE TABLE vocabulary_cards (
          id TEXT PRIMARY KEY, deckId TEXT NOT NULL REFERENCES vocabulary_decks(id) ON DELETE CASCADE,
          term TEXT NOT NULL, reading TEXT NOT NULL, termKey TEXT NOT NULL, readingKey TEXT NOT NULL,
          meaning TEXT NOT NULL, dictionary TEXT NOT NULL, suspended INTEGER NOT NULL DEFAULT 0,
          state TEXT NOT NULL, dueAt TEXT NOT NULL, schedule TEXT NOT NULL,
          revision INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL,
          UNIQUE(deckId,termKey,readingKey)
        );
        CREATE INDEX vocabulary_due ON vocabulary_cards(deckId,suspended,state,dueAt);
        CREATE TABLE vocabulary_sources (
          id TEXT PRIMARY KEY, cardId TEXT NOT NULL REFERENCES vocabulary_cards(id) ON DELETE CASCADE,
          bookId TEXT REFERENCES books(id) ON DELETE SET NULL, bookTitle TEXT NOT NULL,
          chapterTitle TEXT NOT NULL, chapter TEXT NOT NULL, range TEXT NOT NULL, context TEXT NOT NULL,
          sourceKey TEXT NOT NULL, UNIQUE(cardId,sourceKey)
        );
        CREATE INDEX vocabulary_marks ON vocabulary_sources(bookId,chapter);
        CREATE TABLE vocabulary_reviews (
          id TEXT PRIMARY KEY, cardId TEXT NOT NULL REFERENCES vocabulary_cards(id) ON DELETE CASCADE,
          deckId TEXT NOT NULL REFERENCES vocabulary_decks(id) ON DELETE CASCADE,
          token TEXT UNIQUE NOT NULL, reviewTime TEXT NOT NULL, rating INTEGER NOT NULL,
          durationMs INTEGER NOT NULL, state INTEGER NOT NULL, priorState TEXT NOT NULL,
          beforeSchedule TEXT NOT NULL, beforeDueAt TEXT NOT NULL, introduced INTEGER NOT NULL,
          log TEXT NOT NULL, undone INTEGER NOT NULL DEFAULT 0
        );
        CREATE INDEX vocabulary_review_day ON vocabulary_reviews(deckId,undone,reviewTime);
        PRAGMA user_version=2;
      
PRAGMA user_version=2;