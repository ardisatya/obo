import Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import { supportedSchemaVersion } from './schema';
import {migrateDatabase} from './migrations';
import type { Book, BookDetail, Chapter, Explanation, Locator, ParsedBook, Preferences, TextRange } from '../src/shared';
export const defaultPreferences: Preferences = {theme:'light',fontSize:22,lineHeight:2,width:34,learnScript:'kanji',language:'id',learnCourse:'jlpt-n5',ttsProvider:'off',sttProvider:'off',voiceSpeed:1,voicevoxSpeaker:3};
export class Store {
  db: Database.Database;
  constructor(filename:string) {
    this.db=new Database(filename);
    if(Number(this.db.pragma('user_version',{simple:true}))>supportedSchemaVersion){this.db.close();throw new Error('Versi penyimpanan lebih baru dan belum didukung.');}
    this.db.pragma('journal_mode = WAL');this.db.pragma('foreign_keys = ON');
    this.db.exec(`CREATE TABLE IF NOT EXISTS books(id TEXT PRIMARY KEY,title TEXT NOT NULL,author TEXT NOT NULL,cover TEXT,addedAt TEXT NOT NULL,lastRead TEXT,progress TEXT,toc TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS chapters(bookId TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,id TEXT,path TEXT,position INTEGER,title TEXT,html TEXT,text TEXT,PRIMARY KEY(bookId,path));
      CREATE TABLE IF NOT EXISTS explanations(id TEXT PRIMARY KEY,bookId TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,range TEXT NOT NULL,content TEXT NOT NULL,model TEXT,createdAt TEXT,kind TEXT,cacheKey TEXT);
      CREATE INDEX IF NOT EXISTS explanation_cache ON explanations(cacheKey);
      CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
      `);
    if (this.db.pragma('user_version', { simple: true }) === 0) this.db.pragma('user_version=1');
    migrateDatabase(this.db);
  }
  books():Book[] {return (this.db.prepare(`SELECT *,
    (SELECT COUNT(*) FROM chapters WHERE bookId=books.id) AS chapterCount,
    (SELECT position+1 FROM chapters WHERE bookId=books.id AND path=json_extract(books.progress,'$.chapter')) AS currentChapter
    FROM books ORDER BY COALESCE(lastRead,addedAt) DESC`).all() as any[]).map(row=>({...row,currentChapter:row.currentChapter??undefined,progress:row.progress?JSON.parse(row.progress):undefined}));}
  book(id:string):BookDetail {
    const book=this.books().find(b=>b.id===id);
    if(!book)throw new Error('Buku tidak ditemukan.');
    const row=this.db.prepare('SELECT toc FROM books WHERE id=?').get(id) as any;
    return {...book,toc:JSON.parse(row.toc),chapters:this.db.prepare('SELECT id,path,title FROM chapters WHERE bookId=? ORDER BY position').all(id) as any};
  }
  chapter(bookId:string,chapter:string):Chapter {const row=this.db.prepare('SELECT id,path,title,html,text FROM chapters WHERE bookId=? AND path=?').get(bookId,chapter) as Chapter|undefined;if(!row)throw new Error('Bab tidak ditemukan.');return row;}
  addBook(id:string,book:ParsedBook) {
    this.db.transaction(()=>{
      this.db.prepare('INSERT INTO books(id,title,author,cover,addedAt,toc) VALUES(?,?,?,?,?,?)').run(id,book.title,book.author,book.cover??null,new Date().toISOString(),JSON.stringify(book.toc));
      const insert=this.db.prepare('INSERT INTO chapters VALUES(?,?,?,?,?,?,?)');
      book.chapters.forEach((c,i)=>insert.run(id,c.id,c.path,i,c.title,c.html,c.text));
    })();
  }
  progress(id:string,locator:Locator) {this.db.prepare('UPDATE books SET progress=?,lastRead=? WHERE id=?').run(JSON.stringify(locator),new Date().toISOString(),id);}
  preferences():Preferences {
    const row=this.db.prepare("SELECT value FROM settings WHERE key='preferences'").get() as {value:string}|undefined;
    const saved:Partial<Preferences>=row?JSON.parse(row.value):{};
    return {...defaultPreferences,...saved,learnScript:saved.learnScript==='kana'?'furigana':saved.learnScript??'kanji'};
  }
  savePreferences(settings:Partial<Preferences>) {const next={...this.preferences(),...settings};this.db.prepare("INSERT OR REPLACE INTO settings VALUES('preferences',?)").run(JSON.stringify(next));return next;}
  history(bookId:string):Explanation[] {return (this.db.prepare('SELECT * FROM explanations WHERE bookId=? ORDER BY createdAt DESC').all(bookId) as any[]).map(row=>({...row,range:JSON.parse(row.range)}));}
  cached(key:string):Explanation|undefined {const row=this.db.prepare('SELECT * FROM explanations WHERE cacheKey=? ORDER BY createdAt DESC LIMIT 1').get(key) as any;return row?{...row,range:JSON.parse(row.range)}:undefined;}
  saveExplanation(bookId:string,range:TextRange,content:string,model:string,kind:'sentence'|'word',cacheKey:string):Explanation {
    const result={id:randomUUID(),bookId,range,content,model,kind,createdAt:new Date().toISOString()};
    this.db.prepare('INSERT INTO explanations VALUES(?,?,?,?,?,?,?,?)').run(result.id,bookId,JSON.stringify(range),content,model,result.createdAt,kind,cacheKey);
    return result;
  }
  remove(id:string){this.db.prepare('DELETE FROM books WHERE id=?').run(id);}
}
