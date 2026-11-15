CREATE TABLE IF NOT EXISTS books(id TEXT PRIMARY KEY,title TEXT NOT NULL,author TEXT NOT NULL,cover TEXT,addedAt TEXT NOT NULL,lastRead TEXT,progress TEXT,toc TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS chapters(bookId TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,id TEXT,path TEXT,position INTEGER,title TEXT,html TEXT,text TEXT,PRIMARY KEY(bookId,path));
      CREATE TABLE IF NOT EXISTS explanations(id TEXT PRIMARY KEY,bookId TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,range TEXT NOT NULL,content TEXT NOT NULL,model TEXT,createdAt TEXT,kind TEXT,cacheKey TEXT);
      CREATE INDEX IF NOT EXISTS explanation_cache ON explanations(cacheKey);
      CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
      
PRAGMA user_version=1;