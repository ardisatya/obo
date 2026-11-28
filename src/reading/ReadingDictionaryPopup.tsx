import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,LoaderCircle,Plus,X} from 'lucide-react';
import type {DictionaryEntry} from '../shared';
import type {ReadingGlossaryEntry} from '../reading-shared';
import type {VocabularyDraft} from '../study-shared';
import {IconButton} from '../Workspace';
import {useLanguage} from '../language';
import {localizeMessage,readMessage} from '../language-messages';
import {sourcePreview} from '../vocabulary-preview';
import '../vocabulary-popup.css';

export type ReadingLookupRequest={
 text:string;
 offset:number;
 x:number;
 y:number;
 glossaryMatch?:ReadingGlossaryEntry;
};

type Props={
 action:ReadingLookupRequest;
 onClose:()=>void;
 onSave:(draft:VocabularyDraft)=>void;
};

export default function ReadingDictionaryPopup({action,onClose,onSave}:Props){
 const {t,language}=useLanguage();
 const [entries,setEntries]=useState<DictionaryEntry[]>([]);
 const [busy,setBusy]=useState(true);
 const [failure,setFailure]=useState('');
 const [index,setIndex]=useState(0);
 const [retry,setRetry]=useState(0);
 const popup=useRef<HTMLDivElement>(null);
 const body=useRef<HTMLDivElement>(null);
 const [position,setPosition]=useState({left:16,top:88});

 useEffect(()=>{
  let active=true;
  setEntries([]);
  setFailure('');
  setIndex(0);
  setBusy(true);
  const from=Math.max(0,action.offset-24);
  const slice=action.text.slice(from,action.offset+28);
  const localOffset=action.offset-from;
  window.obo.lookup(slice,localOffset)
   .then(result=>{if(active)setEntries(result);})
   .catch(e=>{if(active)setFailure(readMessage(e));})
   .finally(()=>{if(active)setBusy(false);});
  return()=>{active=false;};
 },[action,retry]);

 useEffect(()=>{
  const onPointer=(event:PointerEvent)=>{
   const target=event.target as Element|null;
   if(!target?.closest('.floating-action'))onClose();
  };
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape')onClose();
  };
  document.addEventListener('pointerdown',onPointer);
  window.addEventListener('keydown',onKey);
  return()=>{
   document.removeEventListener('pointerdown',onPointer);
   window.removeEventListener('keydown',onKey);
  };
 },[onClose]);

 useLayoutEffect(()=>{
  const node=popup.current;
  if(!node)return;
  const place=()=>{
   const {width,height}=node.getBoundingClientRect(),margin=16;
   const left=Math.max(margin,Math.min(action.x,window.innerWidth-width-margin));
   const below=action.y+12;
   const top=Math.max(80,Math.min(below,window.innerHeight-height-margin));
   setPosition(prev=>prev.left===left&&prev.top===top?prev:{left,top});
  };
  place();
  const observer=new ResizeObserver(place);
  observer.observe(node);
  window.addEventListener('resize',place);
  return()=>{observer.disconnect();window.removeEventListener('resize',place);};
 },[action]);

 useEffect(()=>{body.current?.scrollTo(0,0);},[index,action]);

 const entry=entries[index];
 const matchedLen=(entry?.matched||entry?.term||action.glossaryMatch?.term||'').length||1;
 const matchStart=Math.max(0,Math.min(action.offset,action.text.length-1));
 const matchEnd=Math.min(action.text.length,matchStart+matchedLen);
 const quote=sourcePreview(action.text,matchStart,matchEnd);

 function saveWord(){
  if(action.glossaryMatch&&!entry){
   onSave({
    term:action.glossaryMatch.term,
    reading:action.glossaryMatch.reading,
    meaning:action.glossaryMatch.meaning,
    dictionary:t('Glosarium bacaan','Passage glossary'),
   });
   return;
  }
  onSave({
   term:entry?.term??action.text.slice(matchStart,matchEnd),
   reading:entry?.reading??'',
   meaning:entry?.gloss.join('\n')??'',
   dictionary:entry?.dictionary,
  });
 }

 function saveGlossary(){
  if(!action.glossaryMatch)return;
  onSave({
   term:action.glossaryMatch.term,
   reading:action.glossaryMatch.reading,
   meaning:action.glossaryMatch.meaning,
   dictionary:t('Glosarium bacaan','Passage glossary'),
  });
 }

 return <div ref={popup} className="floating-action vocabulary-popup context-peek reading-floating-popup" style={position} role="dialog" aria-label={t('Kamus kosakata','Word dictionary')}>
  <header className="popup-header">
   <span>{t('Kamus kosakata','Word dictionary')}</span>
   <IconButton label={t('Tutup kamus','Close dictionary')} onClick={onClose}><X size={17}/></IconButton>
  </header>

  {entries.length>1&&<nav className="lookup-navigation" aria-label={t('Hasil kamus','Dictionary results')}>
   <span aria-live="polite">{t(`Entri ${index+1} dari ${entries.length}`,`Entry ${index+1} of ${entries.length}`)}</span>
   <div>
    <button type="button" className="icon-button" aria-label={t('Entri sebelumnya','Previous entry')} title={t('Entri sebelumnya','Previous entry')} disabled={index===0} onClick={()=>setIndex(index-1)}><ChevronLeft size={16}/></button>
    <button type="button" className="icon-button" aria-label={t('Entri berikutnya','Next entry')} title={t('Entri berikutnya','Next entry')} disabled={index===entries.length-1} onClick={()=>setIndex(index+1)}><ChevronRight size={16}/></button>
   </div>
  </nav>}

  <div ref={body} className="popup-body" tabIndex={0} aria-label={t('Arti dan konteks kosakata','Word meanings and context')}>
   {action.glossaryMatch&&<section className="reading-popup-glossary">
    <div className="reading-popup-glossary-head">
     <span>{t('Glosarium bacaan','Passage glossary')}</span>
     <button type="button" className="text-button" onClick={saveGlossary}><Plus size={14}/>{t('Simpan','Save')}</button>
    </div>
    <div className="reading-popup-glossary-term">
     <strong lang="ja">{action.glossaryMatch.term}</strong>
     <span lang="ja">{action.glossaryMatch.reading}</span>
    </div>
    <p>{action.glossaryMatch.meaning}</p>
   </section>}

   {busy?<div className="lookup-loading" role="status"><LoaderCircle size={18} className="spin"/>{t('Menyiapkan kamus…','Loading dictionary…')}</div>
    :failure?<div className="lookup-empty" role="status">
     <strong>{t('Kamus belum bisa dimuat','Could not load the dictionary')}</strong>
     <p>{localizeMessage(failure,language)}</p>
     <button type="button" className="text-button" onClick={()=>setRetry(r=>r+1)}>{t('Coba lagi','Try again')}</button>
    </div>
    :entry?<section className="dictionary-entry">
     <strong className="lookup-term" lang="ja">{entry.term}</strong>
     <div className="word-details">
      {entry.reading&&<span className="word-reading" lang="ja">{entry.reading}</span>}
      {entry.pos&&<span className="word-pos">{entry.pos.split(' ').slice(0,2).join(' · ')}</span>}
     </div>
     <ol className={`glosses ${entry.gloss.length===1?'single-gloss':''}`}>{entry.gloss.slice(0,8).map((gloss,i)=><li key={i}>{gloss}</li>)}</ol>
     {entry.matched&&entry.matched!==entry.term&&<p className="inflection" lang="ja">{entry.matched}<span aria-hidden="true"> → </span>{entry.term}</p>}
     <span className="dictionary-source">{entry.dictionary}</span>
    </section>
    :<div className="lookup-empty">
     <strong>{t('Belum ditemukan di kamus','No dictionary entry found')}</strong>
     <p>{t('Kamu bisa menyimpannya secara manual atau mengimpor kamus lain di Pengaturan.','You can save this word manually or import another dictionary in Settings.')}</p>
    </div>}

   <section className="lookup-context" aria-label={t('Kutipan dari bacaan','Excerpt from the passage')}>
    <h3>{t('Dari bacaan','From the passage')}</h3>
    <blockquote lang="ja">{quote.before}<mark>{quote.match}</mark>{quote.after}</blockquote>
   </section>
  </div>

  <footer className="popup-actions">
   {!busy&&<button type="button" className="text-button lookup-save" aria-label={entry?t(`Simpan ${entry.term} ke dek`,`Save ${entry.term} to a deck`):t('Tambah kosakata manual','Add word manually')} onClick={saveWord}>
    <Plus size={17}/>
    {entry?t('Simpan ke dek','Save to a deck'):t('Tambah kosakata manual','Add word manually')}
   </button>}
  </footer>
 </div>;
}
