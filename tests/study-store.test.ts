import Database from 'better-sqlite3';
import { afterEach, describe, expect, it } from 'vitest';
import { Store } from '../electron/store';
import { StudyStore } from '../electron/study-store';
import type { VocabularySource } from '../src/study-shared';

const databases: Database.Database[] = [];
const now = new Date('2026-11-10T12:00:00Z');
function setup() {
  const old = new Store(':memory:'); databases.push(old.db);
  old.db.prepare("INSERT INTO books(id,title,author,addedAt,toc) VALUES('book','My book','Author','2026-01-01','[]')").run();
  old.savePreferences({fontSize:28});
  const study = new StudyStore(old.db);
  return {db:old.db,study,deck:study.createDeck('Japanese')};
}
const source = (offset = 0): Omit<VocabularySource,'id'> => ({
  bookId:'book',bookTitle:'My book',chapterTitle:'Chapter',context:'猫がいる。',
  range:{start:{chapter:'one.xhtml',block:'p1',offset,quote:'猫'},end:{chapter:'one.xhtml',block:'p1',offset:offset+1,quote:'猫'},text:'猫'},
});
afterEach(()=>{databases.splice(0).forEach(db=>db.close());});

describe('study persistence',()=>{
  it('migrates v1 without replacing books or preferences and rejects future versions',()=>{
    const {db,study}=setup();
    expect(db.pragma('user_version',{simple:true})).toBe(10);
    expect(db.prepare('SELECT title FROM books').get()).toEqual({title:'My book'});
    expect(JSON.parse((db.prepare("SELECT value FROM settings WHERE key='preferences'").get() as any).value).fontSize).toBe(28);
    expect(new StudyStore(db).decks()).toHaveLength(1);
    db.pragma('user_version=11');
    expect(()=>new StudyStore(db)).toThrow(/version|versi/i);
    expect(db.pragma('user_version',{simple:true})).toBe(11);
    expect(study.decks()[0].name).toBe('Japanese');
  });

  it('deduplicates normalized keys per deck, appends exact contexts and preserves edits and progress',async()=>{
    const {study,deck}=setup();
    const first=await study.saveVocabulary({deckId:deck.id,term:' 猫 ',reading:'ねこ',meaning:'cat'},source());
    study.updateCard({...first.card,meaning:'kucing',suspended:true});
    const duplicate=await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'overwrite'},source());
    expect(duplicate.duplicate).toBe(true);
    expect(duplicate.card).toMatchObject({id:first.card.id,meaning:'kucing',suspended:true});
    expect(duplicate.card.sources).toHaveLength(1);
    expect((await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'x'},source(2))).card.sources).toHaveLength(2);
    const second=study.createDeck('Other');
    expect((await study.saveVocabulary({deckId:second.id,term:'猫',reading:'ねこ',meaning:'cat'})).duplicate).toBe(false);
  });

  it('only persists canonical sources, retains source snapshots after book deletion and cascades card deletion',async()=>{
    const {study,deck,db}=setup();
    const {card}=await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'cat',source:{bookId:'book',range:source().range}});
    expect(card.sources).toEqual([]);
    await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'cat'},source());
    expect(study.marks('book','one.xhtml')).toHaveLength(1);
    db.prepare("DELETE FROM books WHERE id='book'").run();
    expect(study.cards(deck.id)[0].sources[0]).toMatchObject({bookId:null,bookTitle:'My book',context:'猫がいる。'});
    study.deleteCard(card.id);
    expect(study.cards(deck.id)).toEqual([]);
  });

  it('preserves schedules on moves and rejects normalized collisions',async()=>{
    const {study,deck}=setup(); const other=study.createDeck('Other');
    const a=(await study.saveVocabulary({deckId:deck.id,term:'Ａ',reading:'ｶﾀ',meaning:'a'})).card;
    await study.saveVocabulary({deckId:other.id,term:'A',reading:'カタ',meaning:'b'});
    expect(()=>study.updateCard({...a,deckId:other.id})).toThrow(/sudah|duplicate|exists|exist|duplikat/i);
    const moved=study.updateCard({...a,deckId:other.id,term:'B'});
    expect(moved.schedule).toEqual(a.schedule);
  });

  it('rejects malformed core fields and rolls back a new card if its canonical source cannot be stored',async()=>{
    const {study,deck}=setup();
    await expect(study.saveVocabulary({deckId:deck.id,term:'cat',reading:42 as any,meaning:'cat'})).rejects.toThrow();
    await expect(study.saveVocabulary({deckId:deck.id,term:'cat',reading:'',meaning:'cat'},{...source(),bookId:'missing'})).rejects.toThrow();
    expect(study.cards(deck.id)).toHaveLength(0);
  });
});

describe('review transactions',()=>{
  it('moves review history and daily usage with a card and retains them after deleting its former deck',async()=>{
    const {study,deck}=setup();
    const destination=study.createDeck('Destination');
    await study.updateDeck(destination.id,{name:destination.name,settings:{...destination.settings,newCardsPerDay:1}});
    const before=study.decks();
    await study.saveVocabulary({deckId:deck.id,term:'cat',reading:'',meaning:'cat'});
    await study.saveVocabulary({deckId:destination.id,term:'dog',reading:'',meaning:'dog'});
    const queue=await study.queue(deck.id,now);
    await study.rate({token:queue.item!.token,rating:4,durationMs:10},now);
    const card=study.cards(deck.id)[0];
    study.updateCard({...card,deckId:destination.id});
    expect(study.optimizationSnapshot(destination.id).logs).toHaveLength(1);
    expect(study.optimizationSnapshot(deck.id).logs).toHaveLength(0);
    expect((await study.queue(destination.id,now)).newRemaining).toBe(0);
    expect((await study.queue(deck.id,now)).canUndo).toBe(false);
    for(const d of before) await expect(study.applyWeights(d.id,d.revision,d.settings.weights)).rejects.toThrow();
    study.deleteDeck(deck.id);
    const moved=study.cards(destination.id).find(c=>c.id===card.id)!;
    expect(moved.schedule).toEqual(card.schedule);
    expect(study.optimizationSnapshot(destination.id).logs).toHaveLength(1);
  });
  it('prevents replay and concurrent grades, supports one step undo and restores introduction budget',async()=>{
    const {study,deck}=setup();
    await study.updateDeck(deck.id,{name:deck.name,settings:{...deck.settings,newCardsPerDay:1}});
    await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'cat'});
    await study.saveVocabulary({deckId:deck.id,term:'犬',reading:'いぬ',meaning:'dog'});
    const queue=await study.queue(deck.id,now); expect(queue.newRemaining).toBe(1);
    const token=queue.item!.token;
    const results=await Promise.allSettled([study.rate({token,rating:3,durationMs:1200},now),study.rate({token,rating:3,durationMs:1200},now)]);
    expect(results.filter(r=>r.status==='fulfilled')).toHaveLength(1);
    await expect(study.rate({token,rating:3,durationMs:1200},now)).rejects.toThrow();
    expect((await study.queue(deck.id,now)).newRemaining).toBe(0);
    const undone=await study.undo(deck.id,now); expect(undone.newRemaining).toBe(1); expect(undone.canUndo).toBe(false);
    expect(study.cards(deck.id).filter(c=>c.state==='new')).toHaveLength(2);
    await expect(study.undo(deck.id,now)).rejects.toThrow();
    expect(study.optimizationSnapshot(deck.id).logs).toEqual([]);
  });

  it('invalidates tokens when settings or a card change and rejects stale optimized weights',async()=>{
    const {study,deck}=setup();
    const {card}=await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'cat'});
    const first=await study.queue(deck.id,now);
    study.updateCard({...card,meaning:'kucing'});
    await expect(study.rate({token:first.item!.token,rating:3,durationMs:1},now)).rejects.toThrow();
    const second=await study.queue(deck.id,now);
    await study.updateDeck(deck.id,{name:'Renamed',settings:deck.settings});
    await expect(study.rate({token:second.item!.token,rating:3,durationMs:1},now)).rejects.toThrow();
    await expect(study.applyWeights(deck.id,deck.revision,deck.settings.weights)).rejects.toThrow();
  });

  it('persists grades across reopen while keeping undo limited to the active session',async()=>{
    const {study,deck,db}=setup();
    await study.saveVocabulary({deckId:deck.id,term:'猫',reading:'ねこ',meaning:'cat'});
    const queue=await study.queue(deck.id,now);
    await study.rate({token:queue.item!.token,rating:1,durationMs:50},now);
    const reopened=new StudyStore(db);
    expect((await reopened.queue(deck.id,now)).canUndo).toBe(false);
    expect(reopened.optimizationSnapshot(deck.id).logs).toHaveLength(1);
    expect(reopened.cards(deck.id)[0].state).toBe('learning');
  });

  it('keeps learning due ahead of new cards even when both daily caps are exhausted',async()=>{
    const {study,deck}=setup();
    await study.updateDeck(deck.id,{name:deck.name,settings:{...deck.settings,newCardsPerDay:1,reviewsPerDay:0}});
    const a=(await study.saveVocabulary({deckId:deck.id,term:'cat',reading:'',meaning:'cat'})).card;
    await study.saveVocabulary({deckId:deck.id,term:'dog',reading:'',meaning:'dog'});
    const first=await study.queue(deck.id,now);
    const after=await study.rate({token:first.item!.token,rating:1,durationMs:1},now);
    expect(after.item).toBeNull(); expect(after.newRemaining).toBe(0);
    expect(after.nextDueAt).not.toBeNull();
    const due=new Date(after.nextDueAt!);
    const learning=await study.queue(deck.id,due);
    expect(learning.item!.card.id).toBe(a.id); expect(learning.dueRemaining).toBe(1);
    const repeated=await study.rate({token:learning.item!.token,rating:1,durationMs:1},due);
    expect(repeated.newRemaining).toBe(0);
    const tomorrow=new Date(due); tomorrow.setDate(tomorrow.getDate()+1);
    const tomorrowQueue=await study.queue(deck.id,tomorrow);
    expect(tomorrowQueue.item!.card.id).toBe(a.id); expect(tomorrowQueue.newRemaining).toBe(1);
    expect(study.optimizationSnapshot(deck.id).logs.map(log=>log.state)).toEqual(['new','learning']);
  });

  it('counts review grades independently of learning grades and serves review before new',async()=>{
    const {study,deck}=setup();
    for (const term of ['cat','dog']) await study.saveVocabulary({deckId:deck.id,term,reading:'',meaning:term});
    for (let i=0;i<2;i++) {
      const q=await study.queue(deck.id,now);
      await study.rate({token:q.item!.token,rating:4,durationMs:1},now);
    }
    await study.saveVocabulary({deckId:deck.id,term:'bird',reading:'',meaning:'bird'});
    await study.updateDeck(deck.id,{name:deck.name,settings:{...deck.settings,newCardsPerDay:1,reviewsPerDay:1}});
    const later=new Date(now); later.setDate(later.getDate()+100);
    const review=await study.queue(deck.id,later);
    expect(review.item!.card.state).toBe('review'); expect(review.dueRemaining).toBe(1);
    const after=await study.rate({token:review.item!.token,rating:1,durationMs:1},later);
    expect(after.item!.card.term).toBe('bird'); expect(after.dueRemaining).toBe(0);
    const relearning=await study.queue(deck.id,new Date(after.nextDueAt!));
    expect(relearning.item!.card.state).toBe('relearning'); expect(relearning.dueRemaining).toBe(1);
    await study.undo(deck.id,later);
    expect((await study.queue(deck.id,later)).item!.card.state).toBe('review');
  });
});

