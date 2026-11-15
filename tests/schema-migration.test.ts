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
 expect(store.db.pragma('user_version',{simple:true})).toBe(4);
 for(const table of ['vocabulary_cards','vocabulary_reviews','learn_sessions','learn_track_items','learn_track_sessions','study_course_sources'])expect(store.db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(table)).toEqual({name:table});
 expect(new Set((store.db.prepare('PRAGMA table_info(vocabulary_cards)').all() as any[]).map(x=>x.name))).toContain('kind');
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
 expect(db.pragma('user_version',{simple:true})).toBe(4);expect(db.prepare('SELECT title FROM books').get()).toEqual({title:'Original'});
 expect(db.prepare("SELECT value FROM settings WHERE key='sentinel'").get()).toEqual({value:'unchanged'});
 expect(db.prepare('SELECT count(*) AS n FROM learn_track_items').get()).toEqual({n:0});
 if(version>=2){expect(db.prepare('SELECT id,kind,meaning,revision,schedule FROM vocabulary_cards').get()).toEqual({id:'card',kind:'vocabulary',meaning:'My edited meaning',revision:9,schedule:'{"state":2}'});expect(db.prepare('SELECT context FROM vocabulary_sources').get()).toEqual({context:'Original context'});expect(db.prepare('SELECT id,cardId FROM vocabulary_reviews').get()).toEqual({id:'review',cardId:'card'});}
 if(version===3)expect(db.prepare('SELECT id,contextId FROM learn_sessions').get()).toEqual({id:'session',contextId:'G001'});
 expect(db.pragma('foreign_key_check')).toEqual([]);
});
