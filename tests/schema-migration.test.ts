import Database from 'better-sqlite3';
import {afterEach,expect,it} from 'vitest';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {Store} from '../electron/store';

const opened:Store[]=[],folders:string[]=[];
afterEach(()=>{opened.splice(0).forEach(s=>s.db.close());for(const folder of folders.splice(0)){if(!folder.startsWith(path.join(os.tmpdir(),'obo-migration-')))throw Error('Unexpected profile');rmSync(folder,{recursive:true,force:true});}});
it('prepares every store eagerly on a fresh profile before Learn has ever loaded',()=>{
 const store=new Store(':memory:');opened.push(store);
 expect(store.db.pragma('user_version',{simple:true})).toBe(11);
 for(const table of ['vocabulary_cards','vocabulary_reviews','learn_sessions','learn_track_items','learn_track_sessions','study_course_sources','learn_grammar_explanations','speaking_sessions','speaking_turns','speaking_reviews','speaking_progress','reading_sessions','reading_answers','listening_sessions','listening_answers','mock_sessions','mock_answers'])expect(store.db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(table)).toEqual({name:table});
 expect(new Set((store.db.prepare('PRAGMA table_info(vocabulary_cards)').all() as any[]).map(x=>x.name))).toContain('kind');
 expect(new Set((store.db.prepare('PRAGMA table_info(learn_answers)').all() as any[]).map(x=>x.name))).toContain('response');
 expect(new Set((store.db.prepare('PRAGMA table_info(learn_track_answers)').all() as any[]).map(x=>x.name))).toContain('response');
});
for(const version of [1,2,3])it(`upgrades an actual v${version} profile without losing books, settings, cards, sources or history`,()=>{
 const folder=mkdtempSync(path.join(os.tmpdir(),'obo-migration-'));folders.push(folder);const filename=path.join(folder,'obo.sqlite'),legacy=new Database(filename);
 for(let step=1;step<=version;step++)legacy.exec(readFileSync(`tests/fixtures/schema-v${step}.sql`,'utf8'));
 legacy.exec(`INSERT INTO books(id,title,author,addedAt,toc) VALUES('book','Original','Author','2026-01-01','[]'); INSERT INTO settings VALUES('sentinel','unchanged');`);
 if(version>=2)legacy.exec(`INSERT INTO vocabulary_decks VALUES('deck','Old deck','{}',7,'2026-01-01');
 INSERT INTO vocabulary_cards VALUES('card','deck','本','ほん','本','ほん','My edited meaning','Local',0,'review','2027-01-01','{"state":2}',9,'2026-01-01','2026-01-02');
 INSERT INTO vocabulary_sources VALUES('source','card','book','Original','Chapter','one','{}','Original context','key');
 INSERT INTO vocabulary_reviews(id,cardId,deckId,token,reviewTime,rating,durationMs,state,priorState,beforeSchedule,beforeDueAt,introduced,log) VALUES('review','card','deck','token','2026-01-01',3,1000,2,'review','{}','2026-01-01',0,'{}');`);
 if(version===3)legacy.exec(`INSERT INTO learn_sessions VALUES('session','jlpt-n5','G001','1.1.1','[]','2026-01-01',NULL); INSERT INTO learn_position VALUES('jlpt-n5','{"objectiveId":"G001","unitId":"U01"}');`);
 legacy.close();const store=new Store(filename);opened.push(store);const db=store.db;
 expect(db.pragma('user_version',{simple:true})).toBe(11);expect(db.prepare('SELECT title FROM books').get()).toEqual({title:'Original'});
 expect(db.prepare("SELECT value FROM settings WHERE key='sentinel'").get()).toEqual({value:'unchanged'});
 expect(db.prepare('SELECT count(*) AS n FROM learn_track_items').get()).toEqual({n:0});
 expect(db.prepare('SELECT count(*) AS n FROM speaking_sessions').get()).toEqual({n:0});
 expect(db.prepare('SELECT count(*) AS n FROM reading_sessions').get()).toEqual({n:0});
 expect(db.prepare('SELECT count(*) AS n FROM listening_sessions').get()).toEqual({n:0});
 expect(db.prepare('SELECT count(*) AS n FROM mock_sessions').get()).toEqual({n:0});
 if(version>=2){expect(db.prepare('SELECT id,kind,meaning,revision,schedule FROM vocabulary_cards').get()).toEqual({id:'card',kind:'vocabulary',meaning:'My edited meaning',revision:9,schedule:'{"state":2}'});expect(db.prepare('SELECT context FROM vocabulary_sources').get()).toEqual({context:'Original context'});expect(db.prepare('SELECT id,cardId FROM vocabulary_reviews').get()).toEqual({id:'review',cardId:'card'});}
 if(version===3)expect(db.prepare('SELECT id,contextId FROM learn_sessions').get()).toEqual({id:'session',contextId:'G001'});
 expect(db.pragma('foreign_key_check')).toEqual([]);
});

it('upgrades v4, v5, and v6 without rebuilding or losing existing Learn tables',()=>{
 const folder=mkdtempSync(path.join(os.tmpdir(),'obo-migration-'));folders.push(folder);
 const filename=path.join(folder,'obo.sqlite'),base=new Store(filename);
 base.db.exec(`DROP TABLE mock_answers; DROP TABLE mock_sessions;
  DROP TABLE listening_answers; DROP TABLE listening_sessions;
  DROP TABLE reading_answers; DROP TABLE reading_sessions;
  DROP TABLE speaking_progress; DROP TABLE speaking_reviews; DROP TABLE speaking_turns; DROP TABLE speaking_sessions;
  DROP TABLE learn_grammar_explanations;
  CREATE TABLE learn_answers_v6(submissionId TEXT PRIMARY KEY,sessionId TEXT NOT NULL REFERENCES learn_sessions(id),questionId TEXT NOT NULL,optionId TEXT NOT NULL,correct INTEGER NOT NULL,createdAt TEXT NOT NULL,UNIQUE(sessionId,questionId));
  DROP TABLE learn_answers; ALTER TABLE learn_answers_v6 RENAME TO learn_answers;
  CREATE TABLE learn_track_answers_v10(submissionId TEXT PRIMARY KEY,sessionId TEXT NOT NULL REFERENCES learn_track_sessions(id),questionId TEXT NOT NULL,optionId TEXT NOT NULL,correct INTEGER NOT NULL,createdAt TEXT NOT NULL,UNIQUE(sessionId,questionId));
  DROP TABLE learn_track_answers; ALTER TABLE learn_track_answers_v10 RENAME TO learn_track_answers;
  INSERT INTO learn_sessions VALUES('s1','jlpt-n5','G001','1.1.2','[]','2026-01-01',NULL);
  INSERT INTO learn_answers VALUES('sub1','s1','G001-Q1','a',1,'2026-01-01');
  INSERT INTO learn_track_items(courseId,track,itemId,readAt) VALUES('jlpt-n5','kanji','K001','2026-01-01');
  PRAGMA user_version=4;`);
 base.db.close();
 const store=new Store(filename);opened.push(store);
 expect(store.db.pragma('user_version',{simple:true})).toBe(11);
 expect(store.db.prepare('SELECT itemId FROM learn_track_items').get()).toEqual({itemId:'K001'});
 expect(store.db.prepare('SELECT optionId,response FROM learn_answers WHERE submissionId=?').get('sub1')).toEqual({optionId:'a',response:null});
 expect(store.db.prepare('SELECT count(*) AS count FROM learn_grammar_explanations').get()).toEqual({count:0});
 expect(store.db.prepare('SELECT count(*) AS count FROM speaking_sessions').get()).toEqual({count:0});
 expect(store.db.prepare('SELECT count(*) AS count FROM reading_sessions').get()).toEqual({count:0});
 expect(store.db.prepare('SELECT count(*) AS count FROM listening_sessions').get()).toEqual({count:0});
 expect(store.db.prepare('SELECT count(*) AS count FROM mock_sessions').get()).toEqual({count:0});
 expect(store.db.pragma('foreign_key_check')).toEqual([]);
});
