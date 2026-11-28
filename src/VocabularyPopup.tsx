import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, LoaderCircle, Plus, Sparkles, X } from 'lucide-react';
import type { DictionaryEntry, TextRange } from './shared';
import type { TextAction } from './Reader';
import type { VocabularyDraft } from './study-shared';
import { IconButton } from './Workspace';
import { sourcePreview, vocabularyRange } from './vocabulary-preview';
import './vocabulary-popup.css';

type Props={action:TextAction;bookId:string;onClose:()=>void;onExplain:(range:TextRange,kind:'sentence'|'word')=>void;onSave:(draft:VocabularyDraft)=>void};

export default function VocabularyPopup({action,bookId,onClose,onExplain,onSave}:Props){
  const { t, language } = useLanguage();
  const [entries,setEntries]=useState<DictionaryEntry[]>([]),[busy,setBusy]=useState(!!action.lookupText),[failure,setFailure]=useState(''),[index,setIndex]=useState(0),[retry,setRetry]=useState(0);
  const popup=useRef<HTMLDivElement>(null),body=useRef<HTMLDivElement>(null);
  const [position,setPosition]=useState({left:12,top:80});
  useEffect(()=>{
    let active=true;setEntries([]);setFailure('');setIndex(0);setBusy(!!action.lookupText);
    if(action.lookupText)window.obo.lookup(action.lookupText,action.offset).then(result=>{if(active)setEntries(result);}).catch(e=>{if(active)setFailure(readMessage(e));}).finally(()=>{if(active)setBusy(false);});
    return()=>{active=false;};
  },[action,retry]);
  useEffect(()=>{
    const close=(event:PointerEvent)=>{if(!(event.target as Element)?.closest('.floating-action'))onClose();};
    document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close);
  },[onClose]);
  useLayoutEffect(()=>{
    const node=popup.current;if(!node)return;
    const place=()=>{
      const {width,height}=node.getBoundingClientRect(),margin=16;
      const left=Math.max(margin,Math.min(action.x,window.innerWidth-width-margin));
      const below=action.y+8;
      const top=Math.max(80,Math.min(below,window.innerHeight-height-margin));
      setPosition(previous=>previous.left===left&&previous.top===top?previous:{left,top});
    };
    place();const observer=new ResizeObserver(place);observer.observe(node);window.addEventListener('resize',place);
    return()=>{observer.disconnect();window.removeEventListener('resize',place);};
  },[action]);
  useEffect(()=>{body.current?.scrollTo(0,0);},[index,action]);
  const entry=entries[index],range=vocabularyRange(action,entry);
  const quote=sourcePreview(action.range.text,range.start.offset,range.end.offset);
  const saved=[...new Set((action.saved??[]).filter(mark=>!entry||mark.term===entry.term).map(mark=>mark.deckName))];
  function saveWord(){
    onSave({term:entry?.term??range.text,reading:entry?.reading??'',meaning:entry?.gloss.join('\n')??'',dictionary:entry?.dictionary,source:{bookId,range},surface:range.text,context:action.range.text});
  }
  if(!action.lookupText)return <div ref={popup} className="floating-action selection-action" style={position}><button className="primary-button" onClick={()=>onExplain(action.range,'sentence')}><Sparkles size={16}/>{t('Jelaskan dengan AI', 'Explain with AI')}</button></div>;
  return <div ref={popup} className="floating-action vocabulary-popup context-peek" style={position} role="dialog" aria-label={t('Kamus kosakata', 'Word dictionary')}>
    <header className="popup-header"><span>{t('Kamus kosakata', 'Word dictionary')}</span><IconButton label={t('Tutup kamus', 'Close dictionary')} onClick={onClose}><X size={17}/></IconButton></header>
    {entries.length>1&&<nav className="lookup-navigation" aria-label={t('Hasil kamus', 'Dictionary results')}>
      <span aria-live="polite">{t(`Entri ${index+1} dari ${entries.length}`, `Entry ${index+1} of ${entries.length}`)}</span><div>
        <button className="icon-button" aria-label={t('Entri sebelumnya', 'Previous entry')} title={t('Entri sebelumnya', 'Previous entry')} disabled={index===0} onClick={()=>setIndex(index-1)}><ChevronLeft size={16}/></button>
        <button className="icon-button" aria-label={t('Entri berikutnya', 'Next entry')} title={t('Entri berikutnya', 'Next entry')} disabled={index===entries.length-1} onClick={()=>setIndex(index+1)}><ChevronRight size={16}/></button>
      </div>
    </nav>}
    <div ref={body} className="popup-body" tabIndex={0} aria-label={t('Arti dan konteks kosakata', 'Word meanings and context')}>
      {busy?<div className="lookup-loading" role="status"><LoaderCircle size={18} className="spin"/>{t('Menyiapkan kamus…', 'Loading dictionary…')}</div>:failure?<div className="lookup-empty" role="status"><strong>{t('Kamus belum bisa dimuat', 'Could not load the dictionary')}</strong><p>{localizeMessage(failure, language)}</p><button className="text-button" onClick={()=>setRetry(retry+1)}>{t('Coba lagi', 'Try again')}</button></div>:entry?<section className="dictionary-entry">
        <strong className="lookup-term" lang="ja">{entry.term}</strong>
        <div className="word-details">{entry.reading&&<span className="word-reading" lang="ja">{entry.reading}</span>}{entry.pos&&<span className="word-pos">{entry.pos.split(' ').slice(0,2).join(' · ')}</span>}</div>
        <ol className={`glosses ${entry.gloss.length===1?'single-gloss':''}`}>{entry.gloss.slice(0,8).map((gloss,i)=><li key={i}>{gloss}</li>)}</ol>
        {entry.matched&&entry.matched!==entry.term&&<p className="inflection" lang="ja">{entry.matched}<span aria-hidden="true"> → </span>{entry.term}</p>}
        <span className="dictionary-source">{entry.dictionary}</span>
      </section>:<div className="lookup-empty"><strong>{t('Belum ditemukan di kamus', 'No dictionary entry found')}</strong><p>{t('Kamu bisa menyimpannya secara manual atau mengimpor kamus lain di Pengaturan.', 'You can save this word manually or import another dictionary in Settings.')}</p></div>}
      <section className="lookup-context" aria-label={t('Kutipan dari bacaan', 'Excerpt from the book')}><h3>{t('Dari bacaan', 'From the book')}</h3><blockquote lang="ja">{quote.before}<mark>{quote.match}</mark>{quote.after}</blockquote></section>
    </div>
    <footer className="popup-actions">
      {saved.length>0&&<p className="vocabulary-saved"><Check size={15}/><span>{t(`Tersimpan: ${saved.join(', ')}`, `Saved: ${saved.join(', ')}`)}</span></p>}
      {!busy&&<button className="text-button lookup-save" aria-label={entry?t(`Simpan ${entry.term} ke dek`, `Save ${entry.term} to a deck`):t('Tambah kosakata manual', 'Add word manually')} onClick={saveWord}><Plus size={17}/>{entry?(saved.length?t('Simpan ke dek lain', 'Save to another deck'):t('Simpan ke dek', 'Save to a deck')):t('Tambah kosakata manual', 'Add word manually')}</button>}
      {!busy&&entry&&<button className="text-button lookup-explain" onClick={()=>onExplain(range,'word')}><Sparkles size={16}/>{t('Jelaskan arti Indonesia', 'Explain this word')}</button>}
    </footer>
  </div>;

}
