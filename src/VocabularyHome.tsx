import {useRef,useState,type KeyboardEvent,type ReactNode,type Ref} from 'react';
import {ArrowRight,Check,ChevronDown} from 'lucide-react';
import type {LexiconUnit,TrackCatalog} from './lexicon-shared';
import {Japanese} from './LearnJapanese';
import './vocabulary-home.css';

type Batch=LexiconUnit['batches'][number];
type Props={catalog:TrackCatalog;detail:LexiconUnit;unitId:string;busy:boolean;words:ReactNode;headingRef:Ref<HTMLHeadingElement>;onUnit:(id:string)=>void;onSession:(batch:Batch)=>void};

/** The syllabus and its preview are read-only; only explicit callbacks leave the homepage. */
export default function VocabularyHome({catalog,detail,unitId,busy,words,headingRef,onUnit,onSession}:Props){
 const {unit,items,batches,progress}=detail;
 const referenceCount=catalog.units.filter(value=>!value.available).length;
 const complete=(batch:Batch)=>batch.itemIds.filter(id=>progress[id]?.completed).length;
 const next=batches.find(batch=>complete(batch)<batch.itemIds.length);
 const [selection,setSelection]=useState(next?.id??batches[0]?.id),[wordId,setWordId]=useState<string>();
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const selected=batches.find(batch=>batch.id===selection)??next??batches[0];
 const selectedItems=selected?.itemIds.map(id=>items.find(item=>item.id===id)!).filter(Boolean)??[];
 const word=selectedItems.find(item=>item.id===wordId)??selectedItems.find(item=>!progress[item.id]?.completed)??selectedItems[0];
 const completed=selected?complete(selected):0;
 const readingStarted=selected?.itemIds.some(id=>progress[id]?.read||progress[id]?.latest!==null);
 const action=selected?(completed===selected.itemIds.length?'Buka':selected.practiceStarted||readingStarted?'Lanjutkan':'Mulai')+' '+selected.title:'';
 function choose(id:string){setSelection(id);setWordId(undefined);}
 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const at=event.key==='ArrowDown'?Math.min(index+1,batches.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?batches.length-1:null;
  if(at===null)return;event.preventDefault();choose(batches[at].id);rows.current.get(batches[at].id)?.focus();
 }
 return <div className="vocabulary-home">
  <header className="lexicon-heading vocabulary-heading"><div><h1 ref={headingRef} tabIndex={-1}>Kosakata Jepang</h1><p>{catalog.units.length} unit N5 · {catalog.total} kata dalam inventaris</p></div></header>
  <div className="lexicon-course-progress vocabulary-progress"><p><strong>{catalog.completed} dari {catalog.availableTotal}</strong> kata tersedia selesai dipelajari</p><progress aria-label="Progres kosakata tersedia" value={catalog.completed} max={catalog.availableTotal}/></div>
  <div className="vocabulary-unit-bar"><div className="vocabulary-unit-picker"><label htmlFor="vocabulary-unit">Unit kosakata</label><select id="vocabulary-unit" value={unitId} disabled={busy} onChange={event=>onUnit(event.target.value)}>{catalog.units.map(value=><option key={value.id} value={value.id}>Unit {value.id.slice(1)} · {value.title}{value.available?'':' · Referensi (Inggris)'}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></div><p>{referenceCount?`${referenceCount} unit tersedia sebagai referensi (Inggris)`:'Seluruh unit tersedia untuk dipelajari'}</p></div>
  {unit.id!==unitId?<p className="vocabulary-loading" role="status">Menyiapkan Unit {unitId.slice(1)}…</p>:!batches.length?<section className="vocabulary-directory"><header><h2>Unit {unit.id.slice(1)} · {unit.title}</h2><span className="learn-badge">Referensi sumber (Inggris)</span><p>Semua {items.length} kata dapat dibaca. Materi Indonesia dan latihan untuk unit ini belum tersedia.</p></header>{words}</section>:<div className="vocabulary-session-layout">
   <section className="vocabulary-syllabus" aria-label="Sesi kosakata"><h2 tabIndex={-1}>Belajar dalam sesi singkat</h2><p className="vocabulary-syllabus-description">5 kata dan 10 soal di setiap sesi.</p>
    <div className="vocabulary-session-list" aria-label="Daftar sesi kosakata">{batches.map((batch,index)=>{
     const done=complete(batch),started=batch.practiceStarted||batch.itemIds.some(id=>progress[id]?.read||progress[id]?.latest!==null);
     return <button className="vocabulary-session-row" key={batch.id} ref={element=>{if(element)rows.current.set(batch.id,element);else rows.current.delete(batch.id);}} disabled={busy} aria-label={`Pilih ${batch.title}`} aria-pressed={selected?.id===batch.id} aria-controls="vocabulary-session-preview" onClick={()=>choose(batch.id)} onKeyDown={event=>key(event,index)}>
      <span className="vocabulary-session-name"><strong>{batch.title}</strong><small>{batch.itemIds.length} kata · {batch.itemIds.length*2} soal</small></span><span className="vocabulary-session-words" lang="ja">{batch.itemIds.map(id=>items.find(item=>item.id===id)!.term).join(' · ')}</span><span className={`vocabulary-session-status ${done===batch.itemIds.length?'complete':''}`}>{done===batch.itemIds.length&&<Check size={15} aria-hidden="true"/>}{done||started?`${done}/${batch.itemIds.length} dipelajari`:'Belum dimulai'}</span><span className="vocabulary-session-pick" aria-hidden="true">Pilih<ArrowRight size={15}/></span>
     </button>;
    })}</div>
   </section>
   {selected&&word&&<section className="vocabulary-preview" id="vocabulary-session-preview" aria-label="Pratinjau sesi">
    <header><h2>{selected.id===next?.id?'Berikutnya:':'Pratinjau'} {selected.title}</h2><p>{selected.itemIds.length} kata · {selected.itemIds.length*2} soal</p></header>
    <div className="vocabulary-word-chips" aria-label="Kata dalam sesi">{selectedItems.map(item=><button key={item.id} lang="ja" aria-label={`Pratinjau kata ${item.term}`} aria-pressed={word.id===item.id} onClick={()=>setWordId(item.id)}>{item.term}</button>)}</div>
    <p className="vocabulary-preview-caption">Salah satu kata yang akan dipelajari</p>
    <div className="vocabulary-preview-definition"><h3 className="vocabulary-preview-word" lang="ja" data-wide={[...word.term].length>8||undefined}>{word.term}</h3><p className="vocabulary-preview-reading" lang="ja">{word.reading}</p><p className="vocabulary-preview-meaning">{word.meaning}</p></div>
    {word.examples[0]&&<blockquote className="vocabulary-preview-example"><p><Japanese text={word.examples[0].ja}/></p><p>{word.examples[0].translation}</p></blockquote>}
    <div className="vocabulary-preview-actions"><button className="primary-button" disabled={busy} onClick={()=>onSession(selected)}>{action}<ArrowRight size={17}/></button><p>Membuka sesi tidak menandai materi selesai.</p></div>
   </section>}
  </div>}
 </div>;
}
