import type Database from 'better-sqlite3';
import {supportedSchemaVersion} from './schema';
/** Eager, content-independent migrations. Preserve child FKs when replacing the old unique constraint. */
export function migrateDatabase(db:Database.Database){
 const version=Number(db.pragma('user_version',{simple:true}));
 if(version>supportedSchemaVersion)throw Error('Versi penyimpanan lebih baru dan belum didukung.');
 if(version===supportedSchemaVersion)return;
 if(db.inTransaction)throw Error('Migrasi harus dimulai di luar transaksi aktif.');
 db.pragma('foreign_keys=OFF');
 try{db.transaction(()=>{
  if(version<2)db.exec(version2);
  if(version<3)db.exec(version3);
  if(version<4)db.exec(`CREATE TABLE vocabulary_cards_next(
   id TEXT PRIMARY KEY,deckId TEXT NOT NULL REFERENCES vocabulary_decks(id) ON DELETE CASCADE,
   term TEXT NOT NULL,reading TEXT NOT NULL,termKey TEXT NOT NULL,readingKey TEXT NOT NULL,
   meaning TEXT NOT NULL,dictionary TEXT NOT NULL,suspended INTEGER NOT NULL DEFAULT 0,
   state TEXT NOT NULL,dueAt TEXT NOT NULL,schedule TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 0,
   createdAt TEXT NOT NULL,updatedAt TEXT NOT NULL,kind TEXT NOT NULL DEFAULT 'vocabulary' CHECK(kind IN ('vocabulary','kanji')),
   UNIQUE(deckId,kind,termKey,readingKey));
   INSERT INTO vocabulary_cards_next(id,deckId,term,reading,termKey,readingKey,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt)
    SELECT id,deckId,term,reading,termKey,readingKey,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt FROM vocabulary_cards;
   DROP TABLE vocabulary_cards; ALTER TABLE vocabulary_cards_next RENAME TO vocabulary_cards;
   CREATE INDEX vocabulary_due ON vocabulary_cards(deckId,suspended,state,dueAt);
   CREATE TABLE study_course_sources(cardId TEXT NOT NULL REFERENCES vocabulary_cards(id) ON DELETE CASCADE,courseId TEXT NOT NULL,track TEXT NOT NULL,itemId TEXT NOT NULL,version TEXT NOT NULL,snapshot TEXT NOT NULL,PRIMARY KEY(cardId,courseId,track,itemId));
   CREATE TABLE learn_track_items(courseId TEXT NOT NULL,track TEXT NOT NULL,itemId TEXT NOT NULL,readAt TEXT,completedAt TEXT,PRIMARY KEY(courseId,track,itemId));
   CREATE TABLE learn_track_sessions(id TEXT PRIMARY KEY,courseId TEXT NOT NULL,track TEXT NOT NULL,contextId TEXT NOT NULL,contentVersion TEXT NOT NULL,snapshot TEXT NOT NULL,createdAt TEXT NOT NULL,completedAt TEXT);
   CREATE INDEX learn_track_session_context ON learn_track_sessions(courseId,track,contextId,createdAt);
   CREATE TABLE learn_track_answers(submissionId TEXT PRIMARY KEY,sessionId TEXT NOT NULL REFERENCES learn_track_sessions(id),questionId TEXT NOT NULL,optionId TEXT NOT NULL,correct INTEGER NOT NULL,createdAt TEXT NOT NULL,UNIQUE(sessionId,questionId));
   CREATE TABLE learn_track_positions(courseId TEXT NOT NULL,track TEXT NOT NULL,position TEXT NOT NULL,PRIMARY KEY(courseId,track));
   PRAGMA user_version=4;`);
  if(version<5)db.exec(`CREATE TABLE learn_grammar_explanations(
   courseId TEXT NOT NULL,objectiveId TEXT NOT NULL,language TEXT NOT NULL,
   content TEXT NOT NULL,model TEXT NOT NULL,createdAt TEXT NOT NULL,contextHash TEXT NOT NULL,
   PRIMARY KEY(courseId,objectiveId,language));
   PRAGMA user_version=5;`);
  if(version<6)db.exec(`CREATE TABLE speaking_sessions(
   id TEXT PRIMARY KEY,
   stage TEXT NOT NULL CHECK(stage IN ('guided','semi','freetalk')),
   scenarioId TEXT NOT NULL,
   level TEXT NOT NULL,
   register TEXT NOT NULL CHECK(register IN ('polite','casual','keigo')),
   title TEXT NOT NULL,
   contextJson TEXT NOT NULL,
   status TEXT NOT NULL CHECK(status IN ('active','reviewed')),
   round INTEGER NOT NULL DEFAULT 1,
   parentSessionId TEXT REFERENCES speaking_sessions(id) ON DELETE SET NULL,
   audioFirst INTEGER NOT NULL DEFAULT 0,
   hintsUsed INTEGER NOT NULL DEFAULT 0,
   translationsPeeked INTEGER NOT NULL DEFAULT 0,
   textPeeked INTEGER NOT NULL DEFAULT 0,
   createdAt TEXT NOT NULL,
   updatedAt TEXT NOT NULL,
   completedAt TEXT);
   CREATE INDEX speaking_sessions_scenario ON speaking_sessions(scenarioId,createdAt DESC);
   CREATE TABLE speaking_turns(
   id TEXT PRIMARY KEY,
   sessionId TEXT NOT NULL REFERENCES speaking_sessions(id) ON DELETE CASCADE,
   position INTEGER NOT NULL,
   sender TEXT NOT NULL CHECK(sender IN ('partner','user')),
   text TEXT NOT NULL,
   reading TEXT NOT NULL,
   translation TEXT NOT NULL DEFAULT '',
   inputMode TEXT NOT NULL CHECK(inputMode IN ('voice','text','system')),
   usedTargetsJson TEXT NOT NULL DEFAULT '[]',
   createdAt TEXT NOT NULL);
   CREATE INDEX speaking_turns_session ON speaking_turns(sessionId,position);
   CREATE TABLE speaking_reviews(
   sessionId TEXT PRIMARY KEY REFERENCES speaking_sessions(id) ON DELETE CASCADE,
   model TEXT NOT NULL,
   language TEXT NOT NULL,
   canDoSummaryJson TEXT NOT NULL,
   itemsJson TEXT NOT NULL,
   recurringNotesJson TEXT NOT NULL DEFAULT '[]',
   createdAt TEXT NOT NULL);
   CREATE TABLE speaking_progress(
   scenarioId TEXT PRIMARY KEY,
   attempts INTEGER NOT NULL DEFAULT 0,
   bestIndependent INTEGER NOT NULL DEFAULT 0,
   lastCompletedAt TEXT,
   lastSessionId TEXT REFERENCES speaking_sessions(id) ON DELETE SET NULL);
   PRAGMA user_version=6;`);
  if(version<7)db.exec(`ALTER TABLE learn_answers ADD COLUMN response TEXT;
   PRAGMA user_version=7;`);
  if(version<8)db.exec(`CREATE TABLE reading_sessions(
   id TEXT PRIMARY KEY,
   courseId TEXT NOT NULL,
   passageId TEXT NOT NULL,
   mode TEXT NOT NULL CHECK(mode IN ('practice','exam')),
   contentVersion TEXT NOT NULL,
   snapshot TEXT NOT NULL,
   createdAt TEXT NOT NULL,
   completedAt TEXT);
   CREATE INDEX reading_sessions_passage ON reading_sessions(courseId,passageId,createdAt);
   CREATE TABLE reading_answers(
   submissionId TEXT PRIMARY KEY,
   sessionId TEXT NOT NULL REFERENCES reading_sessions(id) ON DELETE CASCADE,
   questionId TEXT NOT NULL,
   optionId TEXT NOT NULL,
   correct INTEGER NOT NULL,
   createdAt TEXT NOT NULL,
   UNIQUE(sessionId,questionId));
   PRAGMA user_version=8;`);
  if(version<9)db.exec(`CREATE TABLE listening_sessions(
   id TEXT PRIMARY KEY,
   courseId TEXT NOT NULL,
   setId TEXT NOT NULL,
   mode TEXT NOT NULL CHECK(mode IN ('practice','exam')),
   contentVersion TEXT NOT NULL,
   snapshot TEXT NOT NULL,
   createdAt TEXT NOT NULL,
   completedAt TEXT);
   CREATE INDEX listening_sessions_set ON listening_sessions(courseId,setId,createdAt);
   CREATE TABLE listening_answers(
   submissionId TEXT PRIMARY KEY,
   sessionId TEXT NOT NULL REFERENCES listening_sessions(id) ON DELETE CASCADE,
   questionId TEXT NOT NULL,
   optionId TEXT NOT NULL,
   correct INTEGER NOT NULL,
   createdAt TEXT NOT NULL,
   UNIQUE(sessionId,questionId));
   PRAGMA user_version=9;`);
  if(version<10)db.exec(`CREATE TABLE mock_sessions(
   id TEXT PRIMARY KEY,
   courseId TEXT NOT NULL,
   examId TEXT NOT NULL,
   format TEXT NOT NULL CHECK(format IN ('mini','full')),
   timerMode TEXT NOT NULL CHECK(timerMode IN ('strict','pauseable')),
   status TEXT NOT NULL CHECK(status IN ('section_1','break_1','section_2','break_2','section_3','completed')),
   contentVersion TEXT NOT NULL,
   snapshot TEXT NOT NULL,
   stateJson TEXT NOT NULL,
   resultJson TEXT,
   createdAt TEXT NOT NULL,
   updatedAt TEXT NOT NULL,
   completedAt TEXT);
   CREATE INDEX mock_sessions_exam ON mock_sessions(courseId,examId,createdAt DESC);
   CREATE TABLE mock_answers(
   submissionId TEXT PRIMARY KEY,
   sessionId TEXT NOT NULL REFERENCES mock_sessions(id) ON DELETE CASCADE,
   sectionIndex INTEGER NOT NULL CHECK(sectionIndex IN (0,1,2)),
   questionId TEXT NOT NULL,
   optionId TEXT NOT NULL,
   response TEXT,
   correct INTEGER NOT NULL,
   createdAt TEXT NOT NULL,
   UNIQUE(sessionId,questionId));
   PRAGMA user_version=10;`);
  if(version<11)db.exec(`ALTER TABLE learn_track_answers ADD COLUMN response TEXT;
   PRAGMA user_version=11;`);
  if((db.pragma('foreign_key_check') as unknown[]).length)throw Error('Migrasi gagal memvalidasi relasi data.');
 })();}finally{db.pragma('foreign_keys=ON');}
}
const version2="\n        CREATE TABLE vocabulary_decks (\n          id TEXT PRIMARY KEY, name TEXT NOT NULL, settings TEXT NOT NULL,\n          revision INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL\n        );\n        CREATE TABLE vocabulary_cards (\n          id TEXT PRIMARY KEY, deckId TEXT NOT NULL REFERENCES vocabulary_decks(id) ON DELETE CASCADE,\n          term TEXT NOT NULL, reading TEXT NOT NULL, termKey TEXT NOT NULL, readingKey TEXT NOT NULL,\n          meaning TEXT NOT NULL, dictionary TEXT NOT NULL, suspended INTEGER NOT NULL DEFAULT 0,\n          state TEXT NOT NULL, dueAt TEXT NOT NULL, schedule TEXT NOT NULL,\n          revision INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL,\n          UNIQUE(deckId,termKey,readingKey)\n        );\n        CREATE INDEX vocabulary_due ON vocabulary_cards(deckId,suspended,state,dueAt);\n        CREATE TABLE vocabulary_sources (\n          id TEXT PRIMARY KEY, cardId TEXT NOT NULL REFERENCES vocabulary_cards(id) ON DELETE CASCADE,\n          bookId TEXT REFERENCES books(id) ON DELETE SET NULL, bookTitle TEXT NOT NULL,\n          chapterTitle TEXT NOT NULL, chapter TEXT NOT NULL, range TEXT NOT NULL, context TEXT NOT NULL,\n          sourceKey TEXT NOT NULL, UNIQUE(cardId,sourceKey)\n        );\n        CREATE INDEX vocabulary_marks ON vocabulary_sources(bookId,chapter);\n        CREATE TABLE vocabulary_reviews (\n          id TEXT PRIMARY KEY, cardId TEXT NOT NULL REFERENCES vocabulary_cards(id) ON DELETE CASCADE,\n          deckId TEXT NOT NULL REFERENCES vocabulary_decks(id) ON DELETE CASCADE,\n          token TEXT UNIQUE NOT NULL, reviewTime TEXT NOT NULL, rating INTEGER NOT NULL,\n          durationMs INTEGER NOT NULL, state INTEGER NOT NULL, priorState TEXT NOT NULL,\n          beforeSchedule TEXT NOT NULL, beforeDueAt TEXT NOT NULL, introduced INTEGER NOT NULL,\n          log TEXT NOT NULL, undone INTEGER NOT NULL DEFAULT 0\n        );\n        CREATE INDEX vocabulary_review_day ON vocabulary_reviews(deckId,undone,reviewTime);\n        PRAGMA user_version=2;\n      \nPRAGMA user_version=2;";
const version3="CREATE TABLE learn_objectives(courseId TEXT NOT NULL,objectiveId TEXT NOT NULL,readAt TEXT,completedAt TEXT,PRIMARY KEY(courseId,objectiveId));\n        CREATE TABLE learn_sessions(id TEXT PRIMARY KEY,courseId TEXT NOT NULL,contextId TEXT NOT NULL,contentVersion TEXT NOT NULL,questions TEXT NOT NULL,createdAt TEXT NOT NULL,completedAt TEXT);\n        CREATE INDEX learn_session_context ON learn_sessions(courseId,contextId,createdAt);\n        CREATE TABLE learn_answers(submissionId TEXT PRIMARY KEY,sessionId TEXT NOT NULL REFERENCES learn_sessions(id),questionId TEXT NOT NULL,optionId TEXT NOT NULL,correct INTEGER NOT NULL,createdAt TEXT NOT NULL,UNIQUE(sessionId,questionId));\n        CREATE TABLE learn_position(courseId TEXT PRIMARY KEY,position TEXT NOT NULL);\n        PRAGMA user_version=3;\nPRAGMA user_version=3;";
