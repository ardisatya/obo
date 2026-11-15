import {afterEach,expect,it} from 'vitest';
import {Store} from '../electron/store';
import {StudyStore} from '../electron/study-store';
const opened:Store[]=[];
afterEach(()=>opened.splice(0).forEach(s=>s.db.close()));
function setup(){const base=new Store(':memory:');opened.push(base);return {db:base.db,study:new StudyStore(base.db)};}
const source=(track:'vocabulary'|'kanji',itemId:string)=>({courseId:'jlpt-n5',track,itemId,unitId:'U01',version:'1.0.0',title:'Unit 01',examples:[{text:'日本',reading:'にほん',translation:'Jepang'}],on:'ニチ',kun:'ひ'});
it('keeps kanji and vocabulary identities separate while sharing FSRS rating and undo',async()=>{
 const {study,db}=setup(),deck=study.createDeck('Mixed');
 const old=await study.saveVocabulary({deckId:deck.id,term:'日',reading:'',meaning:'hari'});
 const result=await study.saveCourseCards({deckId:deck.id,cards:[{kind:'kanji',term:'日',reading:'',meaning:'hari; matahari',source:source('kanji','K001')}]});
 expect(result.cards[0]).toMatchObject({kind:'kanji',term:'日',courseSources:[{itemId:'K001'}]});expect(result.cards[0].id).not.toBe(old.card.id);expect(study.cards(deck.id)).toHaveLength(2);
 study.updateCard({...old.card,suspended:true});const queue=await study.queue(deck.id);expect(queue.item!.card.kind).toBe('kanji');
 await study.rate({token:queue.item!.token,rating:3,durationMs:1000});expect(db.prepare('SELECT count(*) n FROM vocabulary_reviews').get()).toEqual({n:1});
 await study.undo(deck.id);expect(study.cards(deck.id).find(c=>c.kind==='kanji')!.state).toBe('new');
});
it('reimports an edited course card by its source link without overwriting edits or schedule',async()=>{
 const {study}=setup(),deck=study.createDeck('Words');const input={deckId:deck.id,cards:[{kind:'vocabulary' as const,term:'日本',reading:'にほん',meaning:'Jepang',source:source('vocabulary','V004')}]};
 const first=(await study.saveCourseCards(input)).cards[0];const edited=study.updateCard({...first,term:'日本！',reading:'にっぽん',meaning:'Catatan sendiri'});
 const again=await study.saveCourseCards(input);expect(again.duplicates).toBe(1);expect(again.cards[0]).toMatchObject({id:first.id,term:'日本！',reading:'にっぽん',meaning:'Catatan sendiri',schedule:edited.schedule});expect(study.cards(deck.id)).toHaveLength(1);
});
it('links a matching reader vocabulary card, creates default decks only on explicit import, and rolls back invalid batches',async()=>{
 const {study}=setup();expect(study.decks()).toEqual([]);
 const first=await study.saveCourseCards({cards:[{kind:'vocabulary',term:'日本',reading:'にほん',meaning:'Jepang',source:source('vocabulary','V004')}]});
 expect(first.deck.name).toBe('Kosakata N5');expect(first.cards[0].sources).toEqual([]);
 const deck=study.createDeck('Reading'),old=await study.saveVocabulary({deckId:deck.id,term:'日本',reading:'にほん',meaning:'My edited gloss'});
 const linked=await study.saveCourseCards({deckId:deck.id,cards:[{kind:'vocabulary',term:'日本',reading:'にほん',meaning:'Jepang',source:source('vocabulary','V004')}]});
 expect(linked.cards[0]).toMatchObject({id:old.card.id,meaning:'My edited gloss',courseSources:[{itemId:'V004'}]});
 const before=study.decks();await expect(study.saveCourseCards({cards:[{kind:'kanji',term:'',reading:'',meaning:'bad',source:source('kanji','K001')}]})).rejects.toThrow();expect(study.decks()).toEqual(before);
});
it('reuses an existing default deck and prevents moving a linked card onto the same course item',async()=>{
 const {study}=setup(),deck=study.createDeck('Kosakata N5'),draft={kind:'vocabulary' as const,term:'日本',reading:'にほん',meaning:'Jepang',source:source('vocabulary','V004')};
 const first=await study.saveCourseCards({cards:[draft]});expect(first.deck.id).toBe(deck.id);
 const other=study.createDeck('Other'),second=(await study.saveCourseCards({deckId:other.id,cards:[draft]})).cards[0];
 study.updateCard({...first.cards[0],term:'日本！'});
 expect(()=>study.updateCard({...second,deckId:deck.id})).toThrow();
});
