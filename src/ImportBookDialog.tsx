import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useRef, useState } from 'react';
import { BookOpen, LoaderCircle } from 'lucide-react';
import StudyDialog from './StudyDialog';
import { BOOK_NAME_LIMIT, displayName } from './book-name';
import type { ImportPreview, ImportResult } from './shared';
import './focus-switch.css';

type Preview=Extract<ImportPreview,{duplicate:false}>;
export default function ImportBookDialog({preview,onClose,onImported,returnFocus}:{preview:Preview;onClose:()=>void;onImported:(result:ImportResult)=>void;returnFocus:HTMLElement|null}) {
  const { t, language } = useLanguage();
  const [name,setName]=useState(preview.suggestedName),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const lock=useRef(false);
  let validation='';try{displayName(name);}catch(error){validation=readMessage(error);}
  async function close(){
    if(lock.current)return;lock.current=true;setBusy(true);setError('');
    try{await window.obo.cancelImport(preview.token);onClose();}
    catch(error){setError(readMessage(error));lock.current=false;setBusy(false);}
  }
  async function submit(event:React.FormEvent){
    event.preventDefault();if(lock.current || validation)return;lock.current=true;setBusy(true);setError('');
    try{const result=await window.obo.confirmImport(preview.token,displayName(name));onImported(result);}
    catch(error){setError(readMessage(error));lock.current=false;setBusy(false);}
  }
  return <StudyDialog title={t('Buka EPUB', 'Open EPUB')} className="import-book-dialog" returnFocus={returnFocus} onClose={()=>void close()}>
    <form onSubmit={submit}>
      <div className="import-book-body">
        <p className="import-intro">{t('Beri nama yang mudah kamu temukan di perpustakaan.', 'Choose a name you can easily find in your library.')}</p>
        <div className="import-book-source"><BookOpen size={26} aria-hidden="true"/><div><strong lang="ja">{preview.title}</strong>{preview.author&&<span>{preview.author}</span>}<span>{preview.filename}</span></div></div>
        <label htmlFor="epub-display-name">{t('Nama tampilan', 'Display name')}</label>
        <input id="epub-display-name" value={name} disabled={busy} onChange={event=>{setName(event.target.value);setError('');}} aria-invalid={!!validation} aria-describedby="import-name-help import-name-feedback" autoComplete="off" spellCheck={false}/>
        <div className="import-name-meta"><span id="import-name-help">{t('Hanya mengubah nama buku di Obo.', 'This changes the book name in Obo.')}</span><span>{[...name.trim()].length}/{BOOK_NAME_LIMIT}</span></div>
        <div id="import-name-feedback" className="import-name-feedback" role={error?'alert':undefined}>{localizeMessage(error||validation, language)}</div>
      </div>
      <footer><button type="button" className="secondary-button" disabled={busy} onClick={()=>void close()}>{t('Batal', 'Cancel')}</button><button type="submit" className="primary-button" disabled={busy||!!validation}>{busy?<LoaderCircle size={17} className="spin"/>:<BookOpen size={17}/>}{t('Simpan & buka', 'Save & open')}</button></footer>
    </form>
  </StudyDialog>;
}
