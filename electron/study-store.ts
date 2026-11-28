import type Database from 'better-sqlite3';
import { randomUUID } from 'node:crypto';
import {migrateDatabase} from './migrations';
import type { FsrsSettings, ReviewQueue, ReviewRating, SaveVocabularyInput, SaveVocabularyResult, SavedVocabularyMark, StudyDeck, UpdateVocabularyInput, VocabularyCard, VocabularySource } from '../src/study-shared';
import { defaultFsrsSettings, newSchedule, previewSchedule, scheduleReview, studyDay, validateFsrsSettings } from './scheduler';
import type {StudyCard,CourseCardDraft,SaveCourseCardsResult} from '../src/study-shared';

type Row = Record<string, any>;
type Token = { cardId:string; deckId:string; cardRevision:number; deckRevision:number; claimed:boolean };
const key = (text:string) => text.normalize('NFKC').trim();
const date = (now:Date) => { if (!Number.isFinite(now.getTime())) throw new Error('Waktu tidak valid.'); return now.toISOString(); };
const required = (text:string, label:string, limit=10000) => {
  if (typeof text!=='string' || !text.trim() || text.length>limit) throw new Error(`${label} tidak valid.`);
  return text.trim();
};

/** Durable vocabulary data; queue tokens and the one-step undo belong to this process session. */
export class StudyStore {
  private tokens = new Map<string,Token>();
  private undoEntry: {id:string; deckId:string; cardRevision:number; deckRevision:number}|null = null;

  constructor(private db:Database.Database){migrateDatabase(db);}

  defaults():FsrsSettings { return structuredClone(defaultFsrsSettings()); }
  private deckRow(id:string):Row {
    const row=this.db.prepare('SELECT * FROM vocabulary_decks WHERE id=?').get(id) as Row|undefined;
    if (!row) throw new Error('Deck tidak ditemukan.'); return row;
  }
  private cardRow(id:string):Row {
    const row=this.db.prepare('SELECT * FROM vocabulary_cards WHERE id=?').get(id) as Row|undefined;
    if (!row) throw new Error('Kartu tidak ditemukan.'); return row;
  }
  private card(row:Row):StudyCard {
    const sources=(this.db.prepare('SELECT * FROM vocabulary_sources WHERE cardId=? ORDER BY rowid').all(row.id) as Row[])
      .map(s=>({id:s.id,bookId:s.bookId,bookTitle:s.bookTitle,chapterTitle:s.chapterTitle,range:JSON.parse(s.range),context:s.context}));
    return {id:row.id,deckId:row.deckId,term:row.term,reading:row.reading,meaning:row.meaning,dictionary:row.dictionary,
      suspended:!!row.suspended,state:row.state,dueAt:row.dueAt,schedule:JSON.parse(row.schedule),revision:row.revision,
      createdAt:row.createdAt,updatedAt:row.updatedAt,sources,kind:row.kind,
      courseSources:(this.db.prepare('SELECT snapshot FROM study_course_sources WHERE cardId=? ORDER BY rowid').all(row.id) as Row[]).map(s=>JSON.parse(s.snapshot))};
  }
  private deck(row:Row, now=new Date()):StudyDeck {
    const cards=this.db.prepare('SELECT state,suspended,dueAt FROM vocabulary_cards WHERE deckId=?').all(row.id) as Row[];
    const at=date(now);
    return {id:row.id,name:row.name,settings:JSON.parse(row.settings),revision:row.revision,createdAt:row.createdAt,total:cards.length,
      newCount:cards.filter(c=>!c.suspended&&c.state==='new').length,
      dueCount:cards.filter(c=>!c.suspended&&c.state!=='new'&&c.dueAt<=at).length,
      suspendedCount:cards.filter(c=>c.suspended).length};
  }
  decks(now=new Date()):StudyDeck[] {
    return (this.db.prepare('SELECT * FROM vocabulary_decks ORDER BY createdAt,rowid').all() as Row[]).map(row=>this.deck(row,now));
  }
  createDeck(name:string):StudyDeck {
    const row={id:randomUUID(),name:required(name,'Nama deck',120),settings:JSON.stringify(this.defaults()),revision:0,createdAt:new Date().toISOString()};
    this.db.prepare('INSERT INTO vocabulary_decks(id,name,settings,revision,createdAt) VALUES(@id,@name,@settings,@revision,@createdAt)').run(row);
    return this.deck(row);
  }
  async updateDeck(id:string,input:{name:string;settings:FsrsSettings}):Promise<StudyDeck> {
    const prior=this.deckRow(id); const name=required(input.name,'Nama deck',120);
    const settings=await validateFsrsSettings(structuredClone(input.settings));
    const updated=this.db.prepare('UPDATE vocabulary_decks SET name=?,settings=?,revision=revision+1 WHERE id=? AND revision=?').run(name,JSON.stringify(settings),id,prior.revision);
    if (!updated.changes) throw new Error('Konfigurasi deck berubah. Muat ulang.');
    return this.deck(this.deckRow(id));
  }
  deleteDeck(id:string):void { this.deckRow(id); this.db.prepare('DELETE FROM vocabulary_decks WHERE id=?').run(id); }
  cards(deckId:string):StudyCard[] {
    this.deckRow(deckId);
    return (this.db.prepare('SELECT * FROM vocabulary_cards WHERE deckId=? ORDER BY createdAt,rowid').all(deckId) as Row[]).map(row=>this.card(row));
  }
  private addSource(cardId:string,source?:Omit<VocabularySource,'id'>):void {
    if (!source) return;
    const chapter=source.range.start.chapter;
    if (chapter!==source.range.end.chapter) throw new Error('Sumber harus berada dalam satu bab.');
    const sourceKey=JSON.stringify([source.bookId,chapter,source.range.start.block,source.range.start.offset,source.range.end.block,source.range.end.offset]);
    this.db.prepare(`INSERT OR IGNORE INTO vocabulary_sources(id,cardId,bookId,bookTitle,chapterTitle,chapter,range,context,sourceKey) VALUES(?,?,?,?,?,?,?,?,?)`)
      .run(randomUUID(),cardId,source.bookId,source.bookTitle,source.chapterTitle,chapter,JSON.stringify(source.range),source.context,sourceKey);
  }
  async saveVocabulary(input:SaveVocabularyInput,canonicalSource?:Omit<VocabularySource,'id'>):Promise<SaveVocabularyResult> {
    this.deckRow(input.deckId);
    const term=required(input.term,'Kosakata',500);
    if (typeof input.reading!=='string'||input.reading.length>500) throw new Error('Bacaan tidak valid.');
    if (input.dictionary!==undefined&&(typeof input.dictionary!=='string'||input.dictionary.length>1000)) throw new Error('Kamus tidak valid.');
    const reading=input.reading.trim();
    const meaning=required(input.meaning,'Arti');
    const id=randomUUID(), at=new Date().toISOString();
    const schedule=await newSchedule(id,new Date(at));
    return this.db.transaction(()=>{
      this.deckRow(input.deckId);
      let row=this.db.prepare("SELECT * FROM vocabulary_cards WHERE deckId=? AND kind='vocabulary' AND termKey=? AND readingKey=?").get(input.deckId,key(term),key(reading)) as Row|undefined;
      const duplicate=!!row;
      if (!row) {
        this.db.prepare(`INSERT INTO vocabulary_cards(id,deckId,term,reading,termKey,readingKey,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt) VALUES(?,?,?,?,?,?,?,?,0,'new',?,?,0,?,?)`)
          .run(id,input.deckId,term,reading,key(term),key(reading),meaning,input.dictionary??'',String(schedule.dueAt??at),JSON.stringify(schedule),at,at);
        row=this.cardRow(id);
      }
      this.addSource(row.id,canonicalSource);
      return {card:this.card(row) as VocabularyCard,duplicate};
    })();
  }
  updateCard(input:UpdateVocabularyInput):StudyCard {
    const prior=this.cardRow(input.id); this.deckRow(input.deckId);
    const term=required(input.term,'Kosakata',500), meaning=required(input.meaning,'Arti');
    if (typeof input.reading!=='string'||input.reading.length>500||typeof input.suspended!=='boolean') throw new Error('Kartu tidak valid.');
    const reading=input.reading.trim();
    if(prior.kind==='kanji'&&(term!==prior.term||reading!==prior.reading))throw Error('Identitas dan bacaan kontekstual kartu kanji tetap mengikuti materi asal.');
    const collision=this.db.prepare('SELECT id FROM vocabulary_cards WHERE deckId=? AND kind=? AND termKey=? AND readingKey=? AND id<>?').get(input.deckId,prior.kind,key(term),key(reading),input.id);
    if (collision) throw new Error('Kosakata dan bacaan sudah ada di deck ini.');
    const linked=this.db.prepare('SELECT c.id FROM study_course_sources a JOIN study_course_sources b ON a.courseId=b.courseId AND a.track=b.track AND a.itemId=b.itemId JOIN vocabulary_cards c ON c.id=b.cardId WHERE a.cardId=? AND c.deckId=? AND c.id<>?').get(input.id,input.deckId,input.id);
    if(linked)throw Error('Materi yang sama sudah tersimpan di dek tujuan.');
    this.db.transaction(()=>{
      this.db.prepare('UPDATE vocabulary_cards SET deckId=?,term=?,reading=?,termKey=?,readingKey=?,meaning=?,suspended=?,revision=revision+1,updatedAt=? WHERE id=?')
        .run(input.deckId,term,reading,key(term),key(reading),meaning,Number(input.suspended),new Date().toISOString(),input.id);
      if(prior.deckId!==input.deckId) {
        this.db.prepare('UPDATE vocabulary_reviews SET deckId=? WHERE cardId=?').run(input.deckId,input.id);
        this.db.prepare('UPDATE vocabulary_decks SET revision=revision+1 WHERE id IN (?,?)').run(prior.deckId,input.deckId);
      }
    })();
    if(this.undoEntry && (this.undoEntry.deckId===prior.deckId || this.undoEntry.deckId===input.deckId)) this.undoEntry=null;
    return this.card(this.cardRow(input.id));
  }
  deleteCard(id:string):void { this.cardRow(id); this.db.prepare('DELETE FROM vocabulary_cards WHERE id=?').run(id); }
  async saveCourseCards(input:{deckId?:string;cards:CourseCardDraft[]}):Promise<SaveCourseCardsResult>{
    if(!Array.isArray(input.cards)||!input.cards.length||input.cards.length>40)throw Error('Pilih 1–40 materi.');
    if(input.deckId)this.deckRow(input.deckId);
    const {kind,source:{courseId}}=input.cards[0];
    const level=courseId==='jlpt-n4'?'N4':'N5';
    const defaultName=`${kind==='kanji'?'Kanji':'Kosakata'} ${level}`;
    const cards=input.cards.map(card=>{
      if(!['vocabulary','kanji'].includes(card.kind)||card.kind!==kind||card.source.track!==kind||!['jlpt-n5','jlpt-n4'].includes(courseId)||card.source.courseId!==courseId||!new RegExp(kind==='kanji'?'^K\\d{3}$':'^V\\d{3}$').test(card.source.itemId))throw Error('Identitas materi tidak valid.');
      return {...card,term:required(card.term,'Materi',500),reading:card.kind==='kanji'?'':card.reading.trim(),meaning:required(card.meaning,'Arti')};
    });
    if(new Set(cards.map(c=>c.source.itemId)).size!==cards.length)throw Error('Materi pilihan berulang.');
    const prepared=await Promise.all(cards.map(async card=>{const id=randomUUID(),at=new Date().toISOString();return {card,id,at,schedule:await newSchedule(id,new Date(at))};}));
    return this.db.transaction(()=>{
      let deckId=input.deckId;
      if(!deckId){const settingKey=courseId==='jlpt-n5'?'learn-default-deck:'+kind:`learn-default-deck:${courseId}:${kind}`,stored=this.db.prepare('SELECT value FROM settings WHERE key=?').get(settingKey) as Row|undefined;
        const existing=(stored&&this.db.prepare('SELECT id FROM vocabulary_decks WHERE id=?').get(stored.value) as Row|undefined)??this.db.prepare('SELECT id FROM vocabulary_decks WHERE name=? ORDER BY rowid LIMIT 1').get(defaultName) as Row|undefined;
        deckId=existing?.id??this.createDeck(defaultName).id;
        this.db.prepare('INSERT OR REPLACE INTO settings VALUES(?,?)').run(settingKey,deckId);
      }
      this.deckRow(deckId!);let duplicates=0;const saved:StudyCard[]=[];
      for(const {card,id,at,schedule} of prepared){
        let row=this.db.prepare('SELECT c.* FROM vocabulary_cards c JOIN study_course_sources s ON s.cardId=c.id WHERE c.deckId=? AND c.kind=? AND s.courseId=? AND s.track=? AND s.itemId=?').get(deckId,kind,card.source.courseId,kind,card.source.itemId) as Row|undefined;
        row??=this.db.prepare('SELECT * FROM vocabulary_cards WHERE deckId=? AND kind=? AND termKey=? AND readingKey=?').get(deckId,kind,key(card.term),key(card.reading)) as Row|undefined;
        if(row)duplicates++;
        else{this.db.prepare("INSERT INTO vocabulary_cards(id,deckId,term,reading,termKey,readingKey,meaning,dictionary,state,dueAt,schedule,createdAt,updatedAt,kind) VALUES(?,?,?,?,?,?,?,?,'new',?,?,?,?,?)").run(id,deckId,card.term,card.reading,key(card.term),key(card.reading),card.meaning,`Learn ${level}`,String(schedule.dueAt??at),JSON.stringify(schedule),at,at,kind);row=this.cardRow(id);}
        this.db.prepare('INSERT OR IGNORE INTO study_course_sources VALUES(?,?,?,?,?,?)').run(row.id,card.source.courseId,kind,card.source.itemId,card.source.version,JSON.stringify(card.source));
        saved.push(this.card(row));
      }
      return {deck:this.deck(this.deckRow(deckId!)),cards:saved,duplicates};
    })();
  }
  marks(bookId:string,chapter:string):SavedVocabularyMark[] {
    return (this.db.prepare(`SELECT c.id AS cardId,c.deckId,d.name AS deckName,c.term,s.range FROM vocabulary_sources s JOIN vocabulary_cards c ON c.id=s.cardId JOIN vocabulary_decks d ON d.id=c.deckId WHERE s.bookId=? AND s.chapter=? ORDER BY s.rowid`).all(bookId,chapter) as Row[])
      .map(row=>({...row,range:JSON.parse(row.range)} as SavedVocabularyMark));
  }

  private eligibility(deck:StudyDeck,now:Date) {
    const at=date(now), day=studyDay(now,deck.settings.dayStartHour);
    const logs=(this.db.prepare('SELECT cardId,reviewTime,introduced,priorState FROM vocabulary_reviews WHERE deckId=? AND undone=0').all(deck.id) as Row[])
      .filter(log=>studyDay(new Date(log.reviewTime),deck.settings.dayStartHour)===day);
    const newUsed=new Set(logs.filter(l=>l.introduced).map(l=>l.cardId)).size;
    const reviewUsed=logs.filter(l=>l.priorState==='review').length;
    const rows=this.db.prepare('SELECT * FROM vocabulary_cards WHERE deckId=? AND suspended=0 ORDER BY dueAt,createdAt,rowid').all(deck.id) as Row[];
    const learning=rows.filter(c=>(c.state==='learning'||c.state==='relearning')&&c.dueAt<=at);
    const reviews=rows.filter(c=>c.state==='review'&&c.dueAt<=at).slice(0,deck.settings.reviewsPerDay===null?undefined:Math.max(0,deck.settings.reviewsPerDay-reviewUsed));
    const fresh=rows.filter(c=>c.state==='new').slice(0,Math.max(0,deck.settings.newCardsPerDay-newUsed));
    const nextDueAt=rows.filter(c=>c.state!=='new'&&c.dueAt>at).map(c=>c.dueAt).sort()[0]??null;
    return {ordered:[...learning,...reviews,...fresh],newRemaining:fresh.length,dueRemaining:learning.length+reviews.length,nextDueAt};
  }
  async queue(deckId:string,now=new Date()):Promise<ReviewQueue> {
    const deck=this.deck(this.deckRow(deckId),now), eligible=this.eligibility(deck,now), row=eligible.ordered[0];
    let item:ReviewQueue['item']=null;
    if (row) {
      const previews=await previewSchedule(JSON.parse(row.schedule),deck.settings,now);
      // An await may allow edits/deletes, including a different grade of this same card.
      if (this.cardRow(row.id).revision!==row.revision||this.deckRow(deckId).revision!==deck.revision) throw new Error('Antrean berubah. Muat ulang.');
      const token=randomUUID();
      // Bound stale UI tokens without making the current token's replay usable again.
      if (this.tokens.size>=1000) this.tokens.delete(this.tokens.keys().next().value!);
      this.tokens.set(token,{cardId:row.id,deckId,cardRevision:row.revision,deckRevision:deck.revision,claimed:false});
      item={token,card:this.card(row),previews};
    }
    return {item,nextDueAt:eligible.nextDueAt,newRemaining:eligible.newRemaining,dueRemaining:eligible.dueRemaining,
      canUndo:this.undoEntry?.deckId===deckId&&!!this.db.prepare('SELECT id FROM vocabulary_reviews WHERE id=? AND undone=0').get(this.undoEntry.id)};
  }
  async rate(input:{token:string;rating:ReviewRating;durationMs:number},now=new Date()):Promise<ReviewQueue> {
    date(now);
    if (![1,2,3,4].includes(input.rating)||!Number.isInteger(input.durationMs)||input.durationMs<0||input.durationMs>86400000) throw new Error('Penilaian tidak valid.');
    const token=this.tokens.get(input.token);
    if (!token||token.claimed) throw new Error('Penilaian sudah digunakan atau kedaluwarsa.');
    token.claimed=true;
    const row=this.cardRow(token.cardId),deck=this.deck(this.deckRow(token.deckId),now);
    this.checkToken(token,row,deck);
    const result=await scheduleReview(JSON.parse(row.schedule),deck.settings,input.rating,now);
    const logId=randomUUID();
    this.db.transaction(()=>{
      const current=this.cardRow(row.id),currentDeck=this.deck(this.deckRow(deck.id),now);
      this.checkToken(token,current,currentDeck);
      if (!this.eligibility(currentDeck,now).ordered.some(c=>c.id===row.id)) throw new Error('Batas harian tercapai atau kartu belum jatuh tempo.');
      this.db.prepare(`INSERT INTO vocabulary_reviews(id,cardId,deckId,token,reviewTime,rating,durationMs,state,priorState,beforeSchedule,beforeDueAt,introduced,log) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`)
        .run(logId,row.id,deck.id,input.token,date(now),input.rating,input.durationMs,Number(JSON.parse(row.schedule).state??0),row.state,row.schedule,row.dueAt,Number(row.state==='new'),JSON.stringify(result.log));
      const updated=this.db.prepare('UPDATE vocabulary_cards SET schedule=?,state=?,dueAt=?,revision=revision+1,updatedAt=? WHERE id=? AND revision=?')
        .run(JSON.stringify(result.schedule),result.state,result.dueAt,date(now),row.id,row.revision);
      if (!updated.changes) throw new Error('Kartu berubah. Muat ulang.');
    })();
    this.tokens.delete(input.token);
    this.undoEntry={id:logId,deckId:deck.id,cardRevision:row.revision+1,deckRevision:deck.revision};
    return this.queue(deck.id,now);
  }
  private checkToken(token:Token,row:Row,deck:StudyDeck) {
    if (row.revision!==token.cardRevision||deck.revision!==token.deckRevision||row.deckId!==token.deckId||row.suspended) throw new Error('Kartu atau konfigurasi berubah. Muat ulang.');
  }
  async undo(deckId:string,now=new Date()):Promise<ReviewQueue> {
    date(now); const entry=this.undoEntry;
    if (!entry||entry.deckId!==deckId) throw new Error('Tidak ada penilaian yang dapat dibatalkan.');
    this.db.transaction(()=>{
      const log=this.db.prepare('SELECT * FROM vocabulary_reviews WHERE id=? AND undone=0').get(entry.id) as Row|undefined;
      if (!log) throw new Error('Penilaian tidak dapat dibatalkan.');
      const row=this.cardRow(log.cardId),deck=this.deckRow(deckId);
      if (row.revision!==entry.cardRevision||deck.revision!==entry.deckRevision) throw new Error('Kartu atau konfigurasi berubah. Penilaian tidak dapat dibatalkan.');
      this.db.prepare('UPDATE vocabulary_cards SET schedule=?,state=?,dueAt=?,revision=revision+1,updatedAt=? WHERE id=?')
        .run(log.beforeSchedule,log.priorState,log.beforeDueAt,date(now),row.id);
      this.db.prepare('UPDATE vocabulary_reviews SET undone=1 WHERE id=? AND undone=0').run(log.id);
    })();
    this.undoEntry=null;
    return this.queue(deckId,now);
  }
  optimizationSnapshot(deckId:string):{deck:StudyDeck;logs:Array<{cardId:string;reviewTime:string;rating:ReviewRating;durationMs:number;state:string}>} {
    const logs=this.db.prepare('SELECT cardId,reviewTime,rating,durationMs,state FROM vocabulary_reviews WHERE deckId=? AND undone=0 ORDER BY reviewTime,rowid').all(deckId) as Row[];
    return {deck:this.deck(this.deckRow(deckId)),logs:logs.map(log=>({...log,state:['new','learning','review','relearning'][log.state]})) as any};
  }
  async applyWeights(deckId:string,expectedRevision:number,weights:number[]):Promise<StudyDeck> {
    const deck=this.deck(this.deckRow(deckId));
    if (deck.revision!==expectedRevision) throw new Error('Konfigurasi deck berubah. Optimalkan ulang.');
    return this.updateDeck(deckId,{name:deck.name,settings:{...deck.settings,weights}});
  }
}
