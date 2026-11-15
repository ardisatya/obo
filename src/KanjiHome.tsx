import {useRef,useState,type KeyboardEvent,type ReactNode,type Ref} from 'react';
import {ArrowRight,ChevronDown} from 'lucide-react';
import type {LexiconUnit,TrackCatalog} from './lexicon-shared';
import {Japanese} from './LearnJapanese';
import strokeData from './data/kanji-strokes.json';
import './vocabulary-home.css';
import './kanji-home.css';

type Batch=LexiconUnit['batches'][number];
type Props={catalog:TrackCatalog;detail:LexiconUnit;unitId:string;busy:boolean;words:ReactNode;headingRef:Ref<HTMLHeadingElement>;onUnit:(id:string)=>void;onSession:(batch:Batch)=>void};
const strokes:Record<string,string[]>=strokeData.characters;
const strokeLabel=(term:string)=>strokes[term]?`${strokes[term].length} goresan`:'Data goresan belum tersedia';

/** Browsing characters never saves a position, records study or starts a practice. */
export default function KanjiHome({catalog,detail,unitId,busy,words,headingRef,onUnit,onSession}:Props){
 const {unit,items,batches,progress}=detail;
 const referenceCount=catalog.units.filter(value=>!value.available).length;
 const selected=batches.find(batch=>batch.itemIds.some(id=>!progress[id]?.completed))??batches[0];
 const sessionItems=selected?.itemIds.map(id=>items.find(item=>item.id===id)!).filter(Boolean)??[];
 const [characterId,setCharacterId]=useState<string>();
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const character=sessionItems.find(item=>item.id===characterId)??sessionItems.find(item=>!progress[item.id]?.completed)??sessionItems[0];
 const completed=sessionItems.filter(item=>progress[item.id]?.completed).length;
 const started=selected?.practiceStarted||sessionItems.some(item=>progress[item.id]?.read||progress[item.id]?.latest!=null);
 const action=selected?`${completed===sessionItems.length?'Buka':started?'Lanjutkan':'Mulai'} ${selected.title}`:'';
 const example=character?.examples[0];
 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==='ArrowDown'?Math.min(index+1,sessionItems.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?sessionItems.length-1:null;
  if(next===null)return;event.preventDefault();setCharacterId(sessionItems[next].id);rows.current.get(sessionItems[next].id)?.focus();
 }
 return <div className="kanji-home">
  <header className="lexicon-heading vocabulary-heading"><div><h1 ref={headingRef} tabIndex={-1}>Kanji Jepang</h1><p>{catalog.units.length} unit N5 · {catalog.total} kanji dalam inventaris</p></div></header>
  <div className="lexicon-course-progress vocabulary-progress"><p><strong>{catalog.completed} dari {catalog.availableTotal}</strong> kanji tersedia selesai dipelajari</p><progress aria-label="Progres kanji tersedia" value={catalog.completed} max={catalog.availableTotal}/></div>
  <div className="vocabulary-unit-bar"><div className="vocabulary-unit-picker"><label htmlFor="kanji-unit">Unit kanji</label><select id="kanji-unit" value={unitId} disabled={busy} onChange={event=>onUnit(event.target.value)}>{catalog.units.map(value=><option key={value.id} value={value.id}>Unit {value.id.slice(1)} · {value.title}{value.available?'':' · Referensi (Inggris)'}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></div><p>{referenceCount?`${referenceCount} unit tersedia sebagai referensi (Inggris)`:'Seluruh unit tersedia untuk dipelajari'}</p></div>
  {unit.id!==unitId?<p className="vocabulary-loading" role="status">Menyiapkan Unit {unitId.slice(1)}…</p>:!batches.length?<section className="vocabulary-directory"><header><h2>Unit {unit.id.slice(1)} · {unit.title}</h2><span className="learn-badge">Referensi sumber (Inggris)</span><p>Semua {items.length} kanji dapat dibaca. Materi Indonesia dan latihan untuk unit ini belum tersedia.</p></header>{words}</section>:<div className="kanji-home-layout">
   <section className="kanji-home-syllabus" aria-label="Sesi kanji"><h2 tabIndex={-1}>Belajar dalam satu sesi</h2>
    {selected&&<p className="kanji-home-session">{selected.title} · {sessionItems.length} kanji · {sessionItems.reduce((sum,item)=>sum+item.questionCount,0)} soal <span className="kanji-home-session-status">{started||completed?`${completed}/${sessionItems.length} dipelajari`:'Belum dimulai'}</span></p>}
    <div className="kanji-catalog-list" aria-label="Daftar pratinjau kanji">{sessionItems.map((item,index)=><button key={item.id} ref={element=>{if(element)rows.current.set(item.id,element);else rows.current.delete(item.id);}} className="kanji-catalog-row" aria-label={`Pratinjau kanji ${item.term}`} aria-pressed={character?.id===item.id} aria-controls="kanji-home-preview" onClick={()=>setCharacterId(item.id)} onKeyDown={event=>key(event,index)}>
     <span className="kanji-catalog-character" lang="ja">{item.term}</span><span className="kanji-catalog-meaning">{item.meaning}</span><span className="kanji-catalog-strokes">{strokeLabel(item.term)}</span><ArrowRight size={18} aria-hidden="true"/>
    </button>)}</div>
   </section>
   {selected&&character&&<section className="kanji-home-preview" id="kanji-home-preview" aria-label="Pratinjau kanji"><h2>Pratinjau kanji</h2>
    <div className="kanji-home-identity"><h3 className="kanji-home-character" lang="ja">{character.term}</h3><p className="kanji-home-meaning">{character.meaning}</p><p className="kanji-home-strokes">{strokeLabel(character.term)}</p><dl className="kanji-home-readings"><div><dt>On</dt><dd lang="ja">{character.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{character.kun||'—'}</dd></div></dl></div>
    {example&&<div className="kanji-home-example"><div className="kanji-home-context-word"><h4 className="kanji-home-word" lang="ja">{example.word||character.term}</h4>{example.reading&&<p className="kanji-home-reading" lang="ja">{example.reading}</p>}</div><blockquote><p><Japanese text={example.ja}/></p>{example.translation&&<p>{example.translation}</p>}</blockquote></div>}
    <p className="kanji-home-animation-note">Animasi goresan tersedia di materi.</p><button className="primary-button kanji-home-entry" disabled={busy} onClick={()=>onSession(selected)}>{action}<ArrowRight size={17}/></button>
   </section>}
  </div>}
 </div>;
}
