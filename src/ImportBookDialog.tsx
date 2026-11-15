import { useRef, useState } from 'react';
import { BookOpen, LoaderCircle } from 'lucide-react';
import StudyDialog from './StudyDialog';
import { BOOK_NAME_LIMIT, displayName } from './book-name';
import type { ImportPreview, ImportResult } from './shared';
import './focus-switch.css';

type Preview=Extract<ImportPreview,{duplicate:false}>;
const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function ImportBookDialog({preview,onClose,onImported,returnFocus}:{preview:Preview;onClose:()=>void;onImported:(result:ImportResult)=>void;returnFocus:HTMLElement|null}) {
  const [name,setName]=useState(preview.suggestedName),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const lock=useRef(false);
  let validation='';try{displayName(name);}catch(error){validation=message(error);}
  async function close(){
    if(lock.current)return;lock.current=true;setBusy(true);setError('');
    try{await window.obo.cancelImport(preview.token);onClose();}
    catch(error){setError(message(error));lock.current=false;setBusy(false);}
  }
  async function submit(event:React.FormEvent){
    event.preventDefault();if(lock.current || validation)return;lock.current=true;setBusy(true);setError('');
    try{const result=await window.obo.confirmImport(preview.token,displayName(name));onImported(result);}
    catch(error){setError(message(error));lock.current=false;setBusy(false);}
  }
  return <StudyDialog title="Buka EPUB" className="import-book-dialog" returnFocus={returnFocus} onClose={()=>void close()}>
    <form onSubmit={submit}>
      <div className="import-book-body">
        <p className="import-intro">Beri nama yang mudah kamu temukan di perpustakaan.</p>
        <div className="import-book-source"><BookOpen size={26} aria-hidden="true"/><div><strong lang="ja">{preview.title}</strong>{preview.author&&<span>{preview.author}</span>}<span>{preview.filename}</span></div></div>
        <label htmlFor="epub-display-name">Nama tampilan</label>
        <input id="epub-display-name" value={name} disabled={busy} onChange={event=>{setName(event.target.value);setError('');}} aria-invalid={!!validation} aria-describedby="import-name-help import-name-feedback" autoComplete="off" spellCheck={false}/>
        <div className="import-name-meta"><span id="import-name-help">Hanya mengubah nama buku di Obo.</span><span>{[...name.trim()].length}/{BOOK_NAME_LIMIT}</span></div>
        <div id="import-name-feedback" className="import-name-feedback" role={error?'alert':undefined}>{error||validation}</div>
      </div>
      <footer><button type="button" className="secondary-button" disabled={busy} onClick={()=>void close()}>Batal</button><button type="submit" className="primary-button" disabled={busy||!!validation}>{busy?<LoaderCircle size={17} className="spin"/>:<BookOpen size={17}/>}Simpan &amp; buka</button></footer>
    </form>
  </StudyDialog>;
}
