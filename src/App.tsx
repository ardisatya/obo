import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, X, Check, LoaderCircle, Sparkles, History, ChevronRight, RotateCcw, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { Book, BookDetail, Chapter, Explanation, Locator, Preferences, Settings, TextRange } from './shared';
import Reader, {type TextAction} from './Reader';
import VocabularyPopup from './VocabularyPopup';
import { Brand, IconButton, WorkspaceToolbar, ContentsMenu } from './Workspace';
import Study from './Study';
import Learn from './LearnTracks';
import Library from './Library';
import SaveVocabularyDialog from './SaveVocabularyDialog';
import SettingsPage from './SettingsPage';
import ImportBookDialog from './ImportBookDialog';
import type { ImportPreview, ImportResult } from './shared';
import './focus-switch.css';
import type { VocabularyDraft, SavedVocabularyMark } from './study-shared';

const errorMessage=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function App(){
  const [view,setView]=useState<'library'|'reader'|'study'|'learn'>('library'),[draft,setDraft]=useState<VocabularyDraft|null>(null),[marks,setMarks]=useState<SavedVocabularyMark[]>([]),[marksVersion,setMarksVersion]=useState(0);
  const [books,setBooks]=useState<Book[]>([]),[settings,setSettings]=useState<Settings|null>(null),[book,setBook]=useState<BookDetail|null>(null),[chapter,setChapter]=useState<Chapter|null>(null);
  const [error,setError]=useState(''),[notice,setNotice]=useState(''),[importing,setImporting]=useState(false),[loading,setLoading]=useState(false),[showSettings,setShowSettings]=useState(false),[leftOpen,setLeftOpen]=useState(false),[rightOpen,setRightOpen]=useState(false),[typography,setTypography]=useState(false),[action,setAction]=useState<TextAction|null>(null),[target,setTarget]=useState<Locator|undefined>();
  const [importPreview,setImportPreview]=useState<Extract<ImportPreview,{duplicate:false}>|null>(null);
  const importLock=useRef(false);
  const importTrigger=useRef<HTMLElement|null>(null);
  const [explanation,setExplanation]=useState<Explanation|null>(null),[history,setHistory]=useState<Explanation[]>([]),[tab,setTab]=useState<'explanation'|'history'>('explanation'),[aiBusy,setAiBusy]=useState(false),[aiError,setAiError]=useState('');
  const [preferencePending,setPreferencePending]=useState(0),[preferenceError,setPreferenceError]=useState('');
  const preferenceQueue=useRef<Promise<void>>(Promise.resolve());
  const currentBook=useRef<string|null>(null),request=useRef<string|null>(null),lastInput=useRef<{range:TextRange;kind:'sentence'|'word'}|null>(null),openSequence=useRef(0);
  const fail=(e:unknown)=>setError(errorMessage(e));
  useEffect(()=>{Promise.all([window.obo.books(),window.obo.settings()]).then(([b,s])=>{setBooks(b);setSettings(s);}).catch(fail);},[]);
  useEffect(()=>{document.documentElement.dataset.theme=settings?.theme??'light';},[settings?.theme]);
  useEffect(()=>{const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setAction(null);setTypography(false);setShowSettings(false);setLeftOpen(false);}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),4500);return()=>clearTimeout(t);},[notice]);
  useEffect(()=>{let alive=true;if(view==='reader'&&book&&chapter)window.obo.study.marks(book.id,chapter.path).then(result=>{if(alive)setMarks(result);}).catch(fail);else setMarks([]);return()=>{alive=false;};},[view,book?.id,chapter?.path,marksVersion]);
  function openSettings(){setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setShowSettings(true);}
  async function openStudy(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setAiBusy(false);setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setRightOpen(false);setView('study');}
  async function openLearn(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setAiBusy(false);setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setRightOpen(false);setView('learn');}
  async function refresh(){setBooks(await window.obo.books());}
  async function openBook(id:string,location?:Locator){
    setShowSettings(false);const seq=++openSequence.current;setLoading(true);setAction(null);setExplanation(null);setAiError('');setRightOpen(false);setTarget(undefined);setLeftOpen(false);
    if(request.current)await window.obo.cancel(request.current);request.current=null;setAiBusy(false);currentBook.current=id;
    try{const detail=await window.obo.book(id);if(seq!==openSequence.current)return;const selected=await window.obo.chapter(id,location?.chapter??detail.progress?.chapter??detail.chapters[0].path);if(seq!==openSequence.current)return;setBook(detail);setChapter(selected);setTarget(location);setView('reader');const history=await window.obo.history(id);if(seq!==openSequence.current)return;setHistory(history);if(window.innerWidth<1000)setLeftOpen(false);}
    catch(e){if(seq===openSequence.current)fail(e);}finally{if(seq===openSequence.current)setLoading(false);}
  }
  async function imported(result:ImportResult){await refresh();if(result.duplicate)setNotice('Buku ini sudah ada di perpustakaan.');await openBook(result.id);}
  async function importBook(path?:string){
    if(importLock.current)return;importLock.current=true;
    const invoker=document.activeElement as HTMLElement|null;
    importTrigger.current=invoker && invoker!==document.body ? invoker : document.querySelector<HTMLButtonElement>('.library-destination');
    setImporting(true);setError('');setAction(null);setTypography(false);
    let awaitingName=false;
    try{
      if(path==='obo:sample'){const result=await window.obo.importBook(path);if(result)await imported(result);}
      else {const preview=await window.obo.prepareImport(path);if(preview){if(preview.duplicate)await imported(preview);else {awaitingName=true;setImportPreview(preview);}}}
    }catch(e){fail(e);}finally{setImporting(false);}
    if(!awaitingName)importLock.current=false;
  }
  async function changeChapter(path:string,location?:Locator){if(!book)return;const seq=++openSequence.current;setLoading(true);setAction(null);setTarget(location);setLeftOpen(false);try{const next=await window.obo.chapter(book.id,path);if(seq===openSequence.current)setChapter(next);}catch(e){if(seq===openSequence.current)fail(e);}finally{if(seq===openSequence.current)setLoading(false);}}
  async function back(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setAiBusy(false);setBook(null);setChapter(null);setView('library');setAction(null);setLeftOpen(false);setRightOpen(false);await refresh();}
  function savePreferences(p:Partial<Preferences>){
    setPreferencePending(n=>n+1);setPreferenceError('');
    const job=preferenceQueue.current.catch(()=>{}).then(()=>window.obo.saveSettings(p)).then(next=>{setSettings(next);setPreferenceError('');}).catch(error=>{setPreferenceError(errorMessage(error));throw error;}).finally(()=>setPreferencePending(n=>n-1));
    preferenceQueue.current=job;return job;
  }
  async function explain(range:TextRange,kind:'sentence'|'word',regenerate=false){
    if(!book || aiBusy)return;if([...range.text].length>6000){setError('Pilihan lebih dari 6.000 karakter. Blok bagian yang lebih pendek.');return;}
    const id=crypto.randomUUID(),bookId=book.id;request.current=id;lastInput.current={range,kind};setAction(null);setRightOpen(true);setTab('explanation');setAiBusy(true);setAiError('');setExplanation(null);
    try{const result=await window.obo.explain({requestId:id,bookId,range,kind,regenerate});if(currentBook.current===bookId && request.current===id){setExplanation(result);setHistory(await window.obo.history(bookId));}}
    catch(e){if(currentBook.current===bookId && request.current===id)setAiError(errorMessage(e));}
    finally{if(request.current===id){setAiBusy(false);request.current=null;}}
  }
  if(!window.obo)return <main className="desktop-required"><Brand/><h1>Buka Obo sebagai aplikasi desktop</h1><p>Jalankan <code>npm run dev</code> untuk menggunakan reader dan penyimpanan lokal.</p></main>;
  return <><div inert={!!importPreview} aria-hidden={importPreview?true:undefined} className={`app ${view==='reader'?'reading':'browsing'} ${leftOpen?'left-open':''} ${rightOpen?'right-open':''}`} onDragOver={e=>{e.preventDefault();}} onDrop={e=>{e.preventDefault();if(importPreview||showSettings||draft)return;const file=e.dataTransfer.files[0];if(file){const path=window.obo.droppedPath(file);if(path)void importBook(path);}}}>
    <WorkspaceToolbar learnActive={!showSettings&&view==='learn'} onLearn={()=>void openLearn()} settingsActive={showSettings} libraryActive={!showSettings&&view==='library'} studyActive={!showSettings&&view==='study'} onStudy={()=>void openStudy()} book={!showSettings&&view==='reader'?book:null} settings={settings} onLibrary={()=>void back()} typographyOpen={typography} onTypographyToggle={setTypography} onSave={p=>void savePreferences(p).catch(fail)} onSettings={openSettings} learningOpen={rightOpen} onLearningToggle={()=>setRightOpen(!rightOpen)}/>
    <main className={`main ${showSettings?'settings-visible':''}`}><div className={`workspace-screen ${showSettings?'workspace-obscured':''}`} inert={showSettings} aria-hidden={showSettings||undefined}>{view==='learn'?<Learn active={!showSettings} script={settings?.learnScript??'kanji'} onScriptChange={script=>savePreferences({learnScript:script})}/>:view==='study'?<Study active={!showSettings} onCourse={source=>{void window.obo.lexicon.position(source.track,{view:'item',unitId:source.unitId,itemId:source.itemId}).then(()=>window.obo.lexicon.select(source.track)).then(()=>openLearn()).catch(fail);}} onChange={()=>setMarksVersion(v=>v+1)} onSource={source=>{if(source.bookId)void openBook(source.bookId,source.range.start);}}/>:<>
      {book&&chapter?<div className="reader-page"><section className="reader-card" aria-label="Halaman bacaan"><ContentsMenu book={book} chapter={chapter} open={leftOpen} onToggle={setLeftOpen} onChapter={changeChapter}/>{settings&&<Reader key={`${book.id}:${chapter.path}`} book={book} chapter={chapter} preferences={settings} marks={marks} target={target} onAction={a=>{setAction(a);if(!a){setLeftOpen(false);setTypography(false);}}} onChapter={changeChapter} onError={fail}/>}</section>{book&&rightOpen&&<aside className="explanation-panel" aria-label="Panel belajar"><div className="panel-heading"><h2>Penjelasan</h2><IconButton label="Tutup panel belajar" onClick={()=>setRightOpen(false)}><X size={21}/></IconButton></div><div className="panel-tabs"><button className={tab==='explanation'?'active':''} onClick={()=>setTab('explanation')}>Penjelasan</button><button className={tab==='history'?'active':''} onClick={()=>setTab('history')}>Riwayat {history.length>0&&<span>{history.length}</span>}</button></div><div className="panel-content">
      {tab==='history'?history.length?<div className="history-list">{history.map(h=><button className="history-item" key={h.id} onClick={()=>{setExplanation(h);setTab('explanation');setAiError('');}}><span lang="ja">{h.range.text.slice(0,100)}</span><small>{new Date(h.createdAt).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · {h.kind==='word'?'Kosakata':'Kalimat'}</small><ChevronRight size={16}/></button>)}</div>:<PanelEmpty icon={<History size={30} strokeWidth={1.3}/>} title="Bisa dibaca kembali" text="Penjelasan yang selesai dibuat akan tersimpan di sini, bersama kutipan dari bukumu."/>:
      aiBusy?<div className="ai-loading"><LoaderCircle size={26} className="spin"/><h3>Memahami kalimatmu…</h3><p>Menyusun terjemahan dan penjelasan dalam bahasa Indonesia.</p><button className="secondary-button" onClick={()=>{if(request.current)void window.obo.cancel(request.current);}}>Batalkan</button></div>:
      aiError?<div className="panel-error"><AlertCircle size={25}/><h3>Penjelasan belum tersedia</h3><p>{aiError}</p><button className="primary-button" onClick={()=>{if(lastInput.current)void explain(lastInput.current.range,lastInput.current.kind);}}><RotateCcw size={15}/>Coba lagi</button><button className="text-button" onClick={openSettings}>Buka pengaturan</button></div>:
      explanation?<><div className="model-label"><Sparkles size={14}/> {explanation.model.replace('deepseek/','')}</div><blockquote className="selected-quote" lang="ja">{explanation.range.text}</blockquote><button className="text-button return-link" onClick={()=>void changeChapter(explanation.range.start.chapter,explanation.range.start)}><ArrowLeft size={14}/>Kembali ke bacaan</button><div className="markdown"><ReactMarkdown>{explanation.content}</ReactMarkdown></div><button className="text-button regenerate" onClick={()=>void explain(explanation.range,explanation.kind,true)}><RotateCcw size={14}/>Buat ulang penjelasan</button></>:<PanelEmpty icon={<Sparkles size={30} strokeWidth={1.3}/>} title="Pahami lebih dalam" text="Blok satu atau beberapa kalimat, lalu pilih “Jelaskan dengan AI”. Penjelasan akan muncul di sini."/>}
    </div><div className="panel-footer"><Check size={14}/>{explanation&&!aiBusy?'Tersimpan di buku ini':'Kamu menentukan kapan AI digunakan'}</div></aside>}</div>:<Library books={books} importing={importing} onImport={path=>void importBook(path)} onOpen={id=>void openBook(id)} onRemoved={refresh}/>}
    </>}</div>{showSettings&&settings&&<SettingsPage pending={preferencePending} saveError={preferenceError} settings={settings} onUpdate={setSettings} onSave={savePreferences} onClose={()=>setShowSettings(false)}/>}</main>
    {action&&book&&<VocabularyPopup bookId={book.id} onSave={value=>{setDraft(value);setAction(null);}} action={action} onClose={()=>setAction(null)} onExplain={(range,kind)=>void explain(range,kind)}/>}
    {draft&&<SaveVocabularyDialog draft={draft} onClose={()=>setDraft(null)} onSaved={result=>{setDraft(null);setMarksVersion(v=>v+1);setNotice(result.duplicate?'Konteks ditambahkan ke kartu yang sudah tersimpan.':'Kosakata tersimpan ke dek hafalan.');}}/>}
    {(loading||importing)&&<div className="busy-indicator" role="status"><LoaderCircle size={17} className="spin"/>{importing?'Membuka EPUB…':'Membuka bacaan…'}</div>}
    {error&&<div className="toast error-toast" role="alert"><AlertCircle size={18}/><span>{error}</span><IconButton label="Tutup pesan" onClick={()=>setError('')}><X size={16}/></IconButton></div>}
    {notice&&<div className="toast" role="status"><Check size={18}/>{notice}</div>}
  </div>{importPreview&&<ImportBookDialog preview={importPreview} returnFocus={importTrigger.current} onClose={()=>{setImportPreview(null);importLock.current=false;}} onImported={result=>{setImportPreview(null);importLock.current=false;void imported(result).catch(fail);}}/>}</>;
}
function PanelEmpty({icon,title,text}:{icon:ReactNode;title:string;text:string}){return <div className="panel-empty">{icon}<h3>{title}</h3><p>{text}</p></div>;}
