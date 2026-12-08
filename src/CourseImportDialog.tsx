import {useEffect,useId,useRef,useState} from 'react';
import {useLanguage} from './language';
import {courseLevel,type LearnCourseId} from './learn-shared';
import type {ItemTrack,LexiconItem} from './lexicon-shared';
import type {StudyDeck} from './study-shared';
import {Japanese} from './LearnJapanese';
import {localizeMessage,readMessage} from './language-messages';
import StudyDialog from './StudyDialog';
import './course-import.css';

const unavailable='Materi pilihan belum tersedia untuk Hafalan.';

/** Preview safe metadata only; main still imports the selected IDs authoritatively. */
export default function CourseImportDialog({course,track,ids,context,onClose,onSaved}:{course:LearnCourseId;track:ItemTrack;ids:string[];context?:string;onClose:()=>void;onSaved:(message:string)=>void}){
 const {t,language}=useLanguage();
 const [decks,setDecks]=useState<StudyDeck[]>([]),[items,setItems]=useState<LexiconItem[]>([]),[deckId,setDeckId]=useState(''),[loading,setLoading]=useState(true),[loadedKey,setLoadedKey]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(true),version=useRef(0),lock=useRef(false),selector=useRef<HTMLSelectElement>(null),feedback=useRef<HTMLDivElement>(null);
 const deckField=useId();
 const selectionKey=`${course}:${track}:${language}:${ids.join(',')}`,ready=loadedKey===selectionKey;
 const kanji=track==='kanji',noun=kanji?'kanji':t('kosakata',ids.length===1?'word':'words');
 const level=courseLevel(course);
 const defaultName=`${kanji?'Kanji':'Kosakata'} ${level}`;
 const count=t(`${ids.length} materi`,`${ids.length} ${ids.length===1?'item':'items'}`);
 const units=[...new Set(items.map(item=>item.unitId.slice(1)))];
 const caption=[ready&&units.length?`Unit ${units.join(', ')}`:'',context,`${ids.length} ${noun}`].filter(Boolean).join(' · ');
 async function load(){
  const request=++version.current,key=selectionKey;setLoading(true);setLoadedKey('');setItems([]);setError('');
  try{
   const [nextDecks,nextItems]=await Promise.all([window.obo.study.decks(),Promise.all(ids.map(id=>window.obo.lexicon.item(track,id,course)))]);
   if(nextItems.some((item,index)=>item.id!==ids[index]||item.track!==track||!item.available))throw Error(unavailable);
   if(alive.current&&request===version.current){setDecks(nextDecks);setItems(nextItems);setLoadedKey(key);}
  }catch(e){if(alive.current&&request===version.current)setError(readMessage(e));}
  finally{if(alive.current&&request===version.current)setLoading(false);}
 }
 useEffect(()=>{setDeckId('');},[course,track,ids]);
 useEffect(()=>{alive.current=true;void load();return()=>{alive.current=false;version.current++;};},[course,track,ids,language]);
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
   const result=await window.obo.lexicon.saveCards({track,itemIds:ids,courseId:course,...(deckId?{deckId}:{})});
   if(alive.current&&request===version.current){
    const saved=t(`${count} tersimpan di ${result.deck.name}`,`${count} saved to ${result.deck.name}`);
    const duplicates=result.duplicates?t(` · ${result.duplicates} kartu yang sudah ada dipertahankan`,` · ${result.duplicates} existing ${result.duplicates===1?'card kept':'cards kept'}`):'';
    onSaved(`${saved}${duplicates}.`);
   }
  }catch(e){if(alive.current&&request===version.current)setError(readMessage(e));}
  finally{lock.current=false;if(alive.current)setBusy(false);}
 }
 return <StudyDialog title={t('Tambah ke Hafalan','Add to Flashcards')} wide className="course-import-dialog" busy={busy} onClose={close}>
  <div className="study-dialog-body course-import-body">
   <div className="course-import-context"><p>{caption}</p><span className="course-import-count">{count}</span></div>
   {loading&&<p className="course-import-loading" role="status">{t('Menyiapkan materi dan dek…','Loading items and decks…')}</p>}
   {ready&&<table className={`course-import-table ${kanji?'course-import-kanji':''}`} aria-label={kanji?t('Materi kanji pilihan','Selected kanji'):t('Materi kosakata pilihan','Selected vocabulary')}>
    <colgroup><col/><col/><col/></colgroup>
    <thead><tr><th scope="col">{kanji?'Kanji':t('Kosakata','Vocabulary')}</th><th scope="col">{kanji?t('Arti','Meaning'):t('Bacaan','Reading')}</th><th scope="col">{kanji?t('Kata contoh · bacaan','Example word · reading'):t('Arti','Meaning')}</th></tr></thead>
    <tbody>{items.map(item=><tr key={item.id}><th scope="row" className="course-import-term"><Japanese text={item.term}/></th>{kanji?<><td>{item.meaning}</td><td className="course-import-example"><Japanese text={item.examples[0]?.word??'—'}/><span aria-hidden="true"> / </span><span className="course-import-example-reading" lang="ja">{item.examples[0]?.reading??'—'}</span></td></>:<><td className="course-import-reading" lang="ja">{item.reading}</td><td>{item.meaning}</td></>}</tr>)}</tbody>
   </table>}
   <div className="study-field course-import-destination"><label htmlFor={deckField}>{t('Dek tujuan','Destination deck')}</label><select id={deckField} ref={selector} disabled={loading||busy||!ready} value={deckId} onChange={event=>setDeckId(event.target.value)}><option value="">{t(`Gunakan dek ${defaultName}`,`Use the ${defaultName} deck`)}</option>{decks.map(deck=><option key={deck.id} value={deck.id}>{deck.name}</option>)}</select></div>
   <p className="course-import-help">{t('Dek bawaan dibuat saat diperlukan.','The default deck is created when needed.')}</p>
   <p className="course-import-policy">{t('Kartu yang sudah ada mempertahankan suntingan dan jadwalnya.','Existing cards keep their edits and review schedules.')}</p>
   <p className="course-import-progress-note">{t('Progres Learn tetap terpisah.','Learn progress is tracked separately.')}</p>
   {error&&<div ref={feedback} role="alert" tabIndex={-1} className="study-error course-import-error"><p>{localizeMessage(error,language)}</p>{!loading&&!ready&&<button className="text-button" onClick={()=>void load()}>{t('Coba lagi','Try again')}</button>}</div>}
  </div>
  <footer><button className="secondary-button" disabled={busy} onClick={close}>{t('Batal','Cancel')}</button><button className="primary-button" disabled={busy||loading||!ready} onClick={()=>void save()}>{busy?t('Menyimpan…','Saving…'):t(`Tambahkan ${count}`,`Add ${count}`)}</button></footer>
 </StudyDialog>;
}
