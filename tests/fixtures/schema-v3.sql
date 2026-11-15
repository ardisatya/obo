CREATE TABLE learn_objectives(courseId TEXT NOT NULL,objectiveId TEXT NOT NULL,readAt TEXT,completedAt TEXT,PRIMARY KEY(courseId,objectiveId));
        CREATE TABLE learn_sessions(id TEXT PRIMARY KEY,courseId TEXT NOT NULL,contextId TEXT NOT NULL,contentVersion TEXT NOT NULL,questions TEXT NOT NULL,createdAt TEXT NOT NULL,completedAt TEXT);
        CREATE INDEX learn_session_context ON learn_sessions(courseId,contextId,createdAt);
        CREATE TABLE learn_answers(submissionId TEXT PRIMARY KEY,sessionId TEXT NOT NULL REFERENCES learn_sessions(id),questionId TEXT NOT NULL,optionId TEXT NOT NULL,correct INTEGER NOT NULL,createdAt TEXT NOT NULL,UNIQUE(sessionId,questionId));
        CREATE TABLE learn_position(courseId TEXT PRIMARY KEY,position TEXT NOT NULL);
        PRAGMA user_version=3;
PRAGMA user_version=3;