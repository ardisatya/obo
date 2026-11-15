import {useEffect,useId,useRef,useState} from 'react';
import type {ItemTrack,LexiconItem} from './lexicon-shared';
import type {StudyDeck} from './study-shared';
import {Japanese} from './LearnJapanese';
import StudyDialog from './StudyDialog';
import './course-import.css';

const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');

/** Preview safe metadata only; main still imports the selected IDs authoritatively. */
export default function CourseImportDialog({track,ids,context,onClose,onSaved}:{track:ItemTrack;ids:string[];context?:string;onClose:()=>void;onSaved:(message:string)=>void}){
 const [decks,setDecks]=useState<StudyDeck[]>([]),[items,setItems]=useState<LexiconItem[]>([]),[deckId,setDeckId]=useState(''),[loading,setLoading]=useState(true),[loadedKey,setLoadedKey]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(true),version=useRef(0),lock=useRef(false),selector=useRef<HTMLSelectElement>(null),feedback=useRef<HTMLDivElement>(null);
 const deckField=useId();
 const selectionKey=track+':'+ids.join(','),ready=loadedKey===selectionKey;
 const kanji=track==='kanji',noun=kanji?'kanji':'kosakata',defaultName=kanji?'Kanji N5':'Kosakata N5';
 const units=[...new Set(items.map(item=>item.unitId.slice(1)))];
 const caption=[ready&&units.length?`Unit ${units.join(', ')}`:'',context,`${ids.length} ${noun}`].filter(Boolean).join(' · ');
 async function load(){
  const request=++version.current,key=selectionKey;setLoading(true);setLoadedKey('');setItems([]);setError('');
  try{
   const [nextDecks,nextItems]=await Promise.all([window.obo.study.decks(),Promise.all(ids.map(id=>window.obo.lexicon.item(track,id)))]);
   if(nextItems.some((item,index)=>item.id!==ids[index]||item.track!==track||!item.available))throw Error('Materi pilihan belum tersedia untuk Hafalan.');
   if(alive.current&&request===version.current){setDecks(nextDecks);setItems(nextItems);setLoadedKey(key);}
  }catch(e){if(alive.current&&request===version.current)setError(message(e));}
  finally{if(alive.current&&request===version.current)setLoading(false);}
 }
 useEffect(()=>{alive.current=true;setDeckId('');void load();return()=>{alive.current=false;version.current++;};},[track,ids]);
 useEffect(()=>{
  if(loading||!ready)return;
  const root=selector.current?.closest<HTMLElement>('[role="dialog"]'),active=document.activeElement;
  if(root&&(!root.contains(active)||active===root||active===root.querySelector('header .icon-button')))selector.current?.focus();
 },[loading,ready]);
 useEffect(()=>{if(error)feedback.current?.focus();},[error]);
 function close(){if(!lock.current)onClose();}
 async function save(){
  if(lock.current||loading||!ready)return;
  const request=version.current;lock.current=true;setBusy(true);setError('');selector.current?.closest<HTMLElement>('[role="dialog"]')?.focus({preventScroll:true});
  try{
   const result=await window.obo.lexicon.saveCards({track,itemIds:ids,...(deckId?{deckId}:{})});
   if(alive.current&&request===version.current)onSaved(`${ids.length} materi tersimpan di ${result.deck.name}${result.duplicates?` · ${result.duplicates} kartu yang sudah ada dipertahankan`:''}.`);
  }catch(e){if(alive.current&&request===version.current)setError(message(e));}
  finally{lock.current=false;if(alive.current)setBusy(false);}
 }
 return <StudyDialog title="Tambah ke Hafalan" wide className="course-import-dialog" busy={busy} onClose={close}>
  <div className="study-dialog-body course-import-body">
   <div className="course-import-context"><p>{caption}</p><span className="course-import-count">{ids.length} materi</span></div>
   {loading&&<p className="course-import-loading" role="status">Menyiapkan materi dan dek…</p>}
   {ready&&<table className={`course-import-table ${kanji?'course-import-kanji':''}`} aria-label={`Materi ${noun} pilihan`}>
    <colgroup><col/><col/><col/></colgroup>
    <thead><tr><th scope="col">{kanji?'Kanji':'Kosakata'}</th><th scope="col">{kanji?'Arti':'Bacaan'}</th><th scope="col">{kanji?'Kata contoh · bacaan':'Arti'}</th></tr></thead>
    <tbody>{items.map(item=><tr key={item.id}><th scope="row" className="course-import-term"><Japanese text={item.term}/></th>{kanji?<><td>{item.meaning}</td><td className="course-import-example"><Japanese text={item.examples[0]?.word??'—'}/><span aria-hidden="true"> / </span><span className="course-import-example-reading" lang="ja">{item.examples[0]?.reading??'—'}</span></td></>:<><td className="course-import-reading" lang="ja">{item.reading}</td><td>{item.meaning}</td></>}</tr>)}</tbody>
   </table>}
   <div className="study-field course-import-destination"><label htmlFor={deckField}>Dek tujuan</label><select id={deckField} ref={selector} disabled={loading||busy||!ready} value={deckId} onChange={event=>setDeckId(event.target.value)}><option value="">Gunakan dek {defaultName}</option>{decks.map(deck=><option key={deck.id} value={deck.id}>{deck.name}</option>)}</select></div>
   <p className="course-import-help">Dek bawaan dibuat saat diperlukan.</p>
   <p className="course-import-policy">Kartu yang sudah ada mempertahankan suntingan dan jadwalnya.</p>
   <p className="course-import-progress-note">Progres Learn tetap terpisah.</p>
   {error&&<div ref={feedback} role="alert" tabIndex={-1} className="study-error course-import-error"><p>{error}</p>{!loading&&!ready&&<button className="text-button" onClick={()=>void load()}>Coba lagi</button>}</div>}
  </div>
  <footer><button className="secondary-button" disabled={busy} onClick={close}>Batal</button><button className="primary-button" disabled={busy||loading||!ready} onClick={()=>void save()}>{busy?'Menyimpan…':`Tambahkan ${ids.length} materi`}</button></footer>
 </StudyDialog>;
}
