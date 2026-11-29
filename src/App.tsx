import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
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
import LaunchCurtain from './LaunchCurtain';
import type { ImportPreview, ImportResult } from './shared';
import './focus-switch.css';
import type { VocabularyDraft, SavedVocabularyMark, CourseCardSource } from './study-shared';
import {LanguageProvider,translations} from './language';
import {useDelayedFlag,useExitPulse,useSlidingIndicator,type SlideDirection} from './motion';

const Speaking=__OBO_SPEAKING__?lazy(()=>import('./Speaking')):null;
const viewOrder={library:0,reader:0,learn:1,speaking:2,study:3} as const;
const errorMessage=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function App(){
  const speakingApi=__OBO_SPEAKING__?window.obo.speaking:undefined;
  const [view,setView]=useState<'library'|'reader'|'study'|'learn'|'speaking'>('library'),[navDir,setNavDir]=useState<SlideDirection>('fade'),[draft,setDraft]=useState<VocabularyDraft|null>(null),[marks,setMarks]=useState<SavedVocabularyMark[]>([]),[marksVersion,setMarksVersion]=useState(0);
  const [books,setBooks]=useState<Book[]>([]),[settings,setSettings]=useState<Settings|null>(null),[hydrated,setHydrated]=useState(false),[book,setBook]=useState<BookDetail|null>(null),[chapter,setChapter]=useState<Chapter|null>(null),[chapterDirection,setChapterDirection]=useState<'next'|'prev'|'none'>('none');
  const {language,locale,t}=translations(settings?.language??'id');
  const [error,setError]=useState(''),[notice,setNotice]=useState(''),[importing,setImporting]=useState(false),[loading,setLoading]=useState(false),[showSettings,setShowSettings]=useState(false),[leftOpen,setLeftOpen]=useState(false),[rightOpen,setRightOpen]=useState(false),[typography,setTypography]=useState(false),[action,setAction]=useState<TextAction|null>(null),[target,setTarget]=useState<Locator|undefined>();
  const [importPreview,setImportPreview]=useState<Extract<ImportPreview,{duplicate:false}>|null>(null);
  const importLock=useRef(false);
  const importTrigger=useRef<HTMLElement|null>(null);
  const panelTabsRef=useRef<HTMLDivElement>(null),panelPillRef=useRef<HTMLSpanElement>(null);
  const [explanation,setExplanation]=useState<Explanation|null>(null),[history,setHistory]=useState<Explanation[]>([]),[tab,setTab]=useState<'explanation'|'history'>('explanation'),[aiBusy,setAiBusy]=useState(false),[aiError,setAiError]=useState('');
  const [preferencePending,setPreferencePending]=useState(0),[preferenceError,setPreferenceError]=useState('');
  const [learnFuriganaLocked,setLearnFuriganaLocked]=useState(false);
  const [pendingLearnScript,setPendingLearnScript]=useState<'kanji'|'furigana'|null>(null);
  const [learnScriptError,setLearnScriptError]=useState<{attempted:'kanji'|'furigana';message:string}|null>(null);
  const learnScriptLock=useRef(false);
  const showLoadingIndicator=useDelayedFlag(loading,150);
  const settingsExiting=useExitPulse(showSettings,180);
  const panelExiting=useExitPulse(!!book&&rightOpen,180);
  const dialogExiting=useExitPulse(!!draft||!!importPreview,160);
  const preferenceQueue=useRef<Promise<void>>(Promise.resolve());
  const currentBook=useRef<string|null>(null),request=useRef<string|null>(null),lastInput=useRef<{range:TextRange;kind:'sentence'|'word'}|null>(null),openSequence=useRef(0);
  useSlidingIndicator(panelTabsRef,panelPillRef,rightOpen?tab:null);
  const fail=(e:unknown)=>setError(errorMessage(e));
  useEffect(()=>{Promise.all([window.obo.books(),window.obo.settings()]).then(([b,s])=>{setBooks(b);setSettings(s);}).catch(fail).finally(()=>setHydrated(true));},[]);
  useEffect(()=>{document.documentElement.dataset.theme=settings?.theme??'light';},[settings?.theme]);
  useEffect(()=>{document.documentElement.lang=language;},[language]);
  useEffect(()=>{const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setAction(null);setTypography(false);setShowSettings(false);setLeftOpen(false);}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),4500);return()=>clearTimeout(t);},[notice]);
  useEffect(()=>{let alive=true;if(view==='reader'&&book&&chapter)window.obo.study.marks(book.id,chapter.path).then(result=>{if(alive)setMarks(result);}).catch(fail);else setMarks([]);return()=>{alive=false;};},[view,book?.id,chapter?.path,marksVersion]);
  function openSettings(){setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setShowSettings(true);}
  async function openStudy(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setNavDir(viewOrder.study>=viewOrder[view]?'forward':'back');setAiBusy(false);setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setRightOpen(false);setView('study');}
  async function openLearn(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setNavDir(viewOrder.learn>=viewOrder[view]?'forward':'back');setAiBusy(false);setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setRightOpen(false);setView('learn');}
  async function openSpeaking(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setNavDir(viewOrder.speaking>=viewOrder[view]?'forward':'back');setAiBusy(false);setAction(null);setDraft(null);setLeftOpen(false);setTypography(false);setRightOpen(false);setView('speaking');}
  async function openCourseSource(source:CourseCardSource){
    const course=source.courseId==='jlpt-n4'?'jlpt-n4':'jlpt-n5';
    try{
      await window.obo.lexicon.position(source.track,{view:'item',unitId:source.unitId,itemId:source.itemId},course);
      await window.obo.lexicon.select(source.track,course);
      await savePreferences({learnCourse:course});
      await openLearn();
    }catch(error){fail(error);}
  }
  async function refresh(){setBooks(await window.obo.books());}
  async function openBook(id:string,location?:Locator){
    setShowSettings(false);const seq=++openSequence.current;setLoading(true);setAction(null);setExplanation(null);setAiError('');setRightOpen(false);setTarget(undefined);setLeftOpen(false);
    if(request.current)await window.obo.cancel(request.current);request.current=null;setAiBusy(false);currentBook.current=id;
    try{const detail=await window.obo.book(id);if(seq!==openSequence.current)return;const selected=await window.obo.chapter(id,location?.chapter??detail.progress?.chapter??detail.chapters[0].path);if(seq!==openSequence.current)return;setNavDir('fade');setChapterDirection('none');setBook(detail);setChapter(selected);setTarget(location);setView('reader');const history=await window.obo.history(id);if(seq!==openSequence.current)return;setHistory(history);if(window.innerWidth<1000)setLeftOpen(false);}
    catch(e){if(seq===openSequence.current)fail(e);}finally{if(seq===openSequence.current)setLoading(false);}
  }
  async function imported(result:ImportResult){await refresh();if(result.duplicate)setNotice(t('Buku ini sudah ada di perpustakaan.','This book is already in your library.'));await openBook(result.id);}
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
  async function changeChapter(path:string,location?:Locator){if(!book)return;const seq=++openSequence.current;const prevIndex=book.chapters.findIndex(c=>c.path===chapter?.path),nextIndex=book.chapters.findIndex(c=>c.path===path);const direction=prevIndex>=0&&nextIndex>=0&&nextIndex!==prevIndex?(nextIndex>prevIndex?'next':'prev'):'none';setLoading(true);setAction(null);setTarget(location);setLeftOpen(false);try{const next=await window.obo.chapter(book.id,path);if(seq===openSequence.current){setChapterDirection(direction);setChapter(next);}}catch(e){if(seq===openSequence.current)fail(e);}finally{if(seq===openSequence.current)setLoading(false);}}
  async function back(){setShowSettings(false);++openSequence.current;setLoading(false);setError('');if(request.current)await window.obo.cancel(request.current);request.current=null;currentBook.current=null;setNavDir(view==='library'?'fade':'back');setAiBusy(false);setBook(null);setChapter(null);setChapterDirection('none');setView('library');setAction(null);setLeftOpen(false);setRightOpen(false);await refresh();}
  function savePreferences(p:Partial<Preferences>){
    setPreferencePending(n=>n+1);setPreferenceError('');
    const job=preferenceQueue.current.catch(()=>{}).then(()=>window.obo.saveSettings(p)).then(next=>{setSettings(next);setPreferenceError('');}).catch(error=>{setPreferenceError(errorMessage(error));throw error;}).finally(()=>setPreferencePending(n=>n-1));
    preferenceQueue.current=job;return job;
  }
  async function changeLearnScript(next:'kanji'|'furigana'){
    if(learnScriptLock.current)return;
    learnScriptLock.current=true;setPendingLearnScript(next);setLearnScriptError(null);
    try{await savePreferences({learnScript:next});}catch(error){
      setLearnScriptError({attempted:next,message:errorMessage(error)});
    }finally{learnScriptLock.current=false;setPendingLearnScript(null);}
  }
  const shownLearnScript=pendingLearnScript??(settings?.learnScript??'kanji');
  useEffect(()=>{if(view!=='learn')setLearnFuriganaLocked(false);},[view]);
  async function explain(range:TextRange,kind:'sentence'|'word',regenerate=false){
    if(!book || aiBusy)return;if([...range.text].length>6000){setError(t('Pilihan lebih dari 6.000 karakter. Blok bagian yang lebih pendek.','Select a shorter passage of at most 6,000 characters.'));return;}
    const id=crypto.randomUUID(),bookId=book.id;request.current=id;lastInput.current={range,kind};setAction(null);setRightOpen(true);setTab('explanation');setAiBusy(true);setAiError('');setExplanation(null);
    try{const result=await window.obo.explain({requestId:id,bookId,range,kind,regenerate});if(currentBook.current===bookId && request.current===id){setExplanation(result);setHistory(await window.obo.history(bookId));}}
    catch(e){if(currentBook.current===bookId && request.current===id)setAiError(errorMessage(e));}
    finally{if(request.current===id){setAiBusy(false);request.current=null;}}
  }
  if(!window.obo)return <main className="desktop-required"><Brand/><h1>{t("Buka Obo sebagai aplikasi desktop","Open Obo as a desktop app")}</h1><p>Jalankan <code>npm run dev</code> untuk menggunakan reader dan penyimpanan lokal.</p></main>;
  return <LanguageProvider language={language}><div inert={!!importPreview} aria-hidden={importPreview?true:undefined} data-scene={showSettings?'settings':view} className={`app ${view==='reader'?'reading':'browsing'} ${leftOpen?'left-open':''} ${rightOpen?'right-open':''}`} onDragOver={e=>{e.preventDefault();}} onDrop={e=>{e.preventDefault();if(importPreview||showSettings||draft)return;const file=e.dataTransfer.files[0];if(file){const path=window.obo.droppedPath(file);if(path)void importBook(path);}}}>
    <WorkspaceToolbar learnActive={!showSettings&&view==='learn'} onLearn={()=>void openLearn()} speakingActive={!showSettings&&view==='speaking'} onSpeaking={speakingApi?()=>void openSpeaking():undefined} settingsActive={showSettings} libraryActive={!showSettings&&view==='library'} studyActive={!showSettings&&view==='study'} onStudy={()=>void openStudy()} book={!showSettings&&view==='reader'?book:null} settings={settings} onLibrary={()=>void back()} typographyOpen={typography} onTypographyToggle={setTypography} onSave={p=>void savePreferences(p).catch(fail)} onSettings={openSettings} learningOpen={rightOpen} onLearningToggle={()=>setRightOpen(!rightOpen)} furiganaVisible={!showSettings&&view==='learn'} furiganaChecked={learnFuriganaLocked?false:shownLearnScript==='furigana'} furiganaLocked={learnFuriganaLocked} furiganaPending={pendingLearnScript!==null} onFuriganaChange={enabled=>void changeLearnScript(enabled?'furigana':'kanji')}/>
    <main className={`main ${showSettings?'settings-visible':settingsExiting?'settings-exiting':''}`}><div className={`workspace-screen ${showSettings?'workspace-obscured':''}`} data-nav-dir={navDir} inert={showSettings} aria-hidden={showSettings||undefined}>{view==='learn'?<Learn active={!showSettings} script={shownLearnScript} scriptError={learnScriptError} onRetryScript={attempted=>void changeLearnScript(attempted)} onFuriganaLockChange={setLearnFuriganaLocked} course={settings?.learnCourse??'jlpt-n5'} onCourseChange={course=>savePreferences({learnCourse:course})} aiConfigured={Boolean(settings?.configured)} onOpenSettings={openSettings}/>:view==='speaking'&&Speaking&&speakingApi?<Suspense fallback={null}><Speaking api={speakingApi} active={!showSettings} books={books} settings={settings} onOpenSettings={openSettings} onNotice={setNotice} onStudyChanged={()=>setMarksVersion(v=>v+1)}/></Suspense>:view==='study'?<Study active={!showSettings} onCourse={source=>void openCourseSource(source)} onChange={()=>setMarksVersion(v=>v+1)} onSource={source=>{if(source.bookId)void openBook(source.bookId,source.range.start);}}/>:<>
      {book&&chapter?<div className="reader-page"><section className="reader-card" aria-label={t("Halaman bacaan","Reading page")}><ContentsMenu book={book} chapter={chapter} open={leftOpen} onToggle={setLeftOpen} onChapter={changeChapter}/>{settings&&<Reader key={`${book.id}:${chapter.path}`} book={book} chapter={chapter} direction={chapterDirection} preferences={settings} marks={marks} target={target} onAction={a=>{setAction(a);if(!a){setLeftOpen(false);setTypography(false);}}} onChapter={changeChapter} onError={fail}/>}</section>{book&&rightOpen&&<aside className="explanation-panel" aria-label={t("Panel penjelasan AI","AI notes panel")}><div className="panel-heading"><h2>{t("Penjelasan","Explanation")}</h2><IconButton label={t("Tutup panel penjelasan AI","Close AI notes panel")} onClick={()=>setRightOpen(false)}><X size={21}/></IconButton></div><div ref={panelTabsRef} className="panel-tabs"><span ref={panelPillRef} className="sliding-pill" aria-hidden="true"/><button className={tab==='explanation'?'active':''} onClick={()=>setTab('explanation')}>{t("Penjelasan","Explanation")}</button><button className={tab==='history'?'active':''} onClick={()=>setTab('history')}>{t("Riwayat","History")} {history.length>0&&<span>{history.length}</span>}</button></div><div className="panel-content"><div key={tab} className="panel-tab-view">
      {tab==='history'?history.length?<div className="history-list">{history.map(h=><button className="history-item" key={h.id} onClick={()=>{setExplanation(h);setTab('explanation');setAiError('');}}><span lang="ja">{h.range.text.slice(0,100)}</span><small>{new Date(h.createdAt).toLocaleString(locale,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · {h.kind==='word'?t("Kosakata","Word"):t("Kalimat","Sentence")}</small><ChevronRight size={16}/></button>)}</div>:<PanelEmpty icon={<History size={30} strokeWidth={1.3}/>} title={t("Bisa dibaca kembali","Read it again later")} text={t("Penjelasan yang selesai dibuat akan tersimpan di sini, bersama kutipan dari bukumu.","Generated explanations appear here with quotes from your book.")}/>:
      aiBusy?<div className="ai-loading"><LoaderCircle size={26} className="spin"/><h3>{t('Memahami kalimatmu…','Reading the selected text…')}</h3><p>{t("Menyusun terjemahan dan penjelasan dalam bahasa Indonesia.","Preparing a translation and explanation in English.")}</p><button className="secondary-button" onClick={()=>{if(request.current)void window.obo.cancel(request.current);}}>{t("Batalkan","Cancel")}</button></div>:
      aiError?<div className="panel-error"><AlertCircle size={25}/><h3>{t("Penjelasan belum tersedia","Explanation unavailable")}</h3><p>{aiError}</p><button className="primary-button" onClick={()=>{if(lastInput.current)void explain(lastInput.current.range,lastInput.current.kind);}}><RotateCcw size={15}/>{t("Coba lagi","Try again")}</button><button className="text-button" onClick={openSettings}>{t("Buka pengaturan","Open Settings")}</button></div>:
      explanation?<><div className="model-label"><Sparkles size={14}/> {explanation.model.replace('deepseek/','')}</div><blockquote className="selected-quote" lang="ja">{explanation.range.text}</blockquote><button className="text-button return-link" onClick={()=>void changeChapter(explanation.range.start.chapter,explanation.range.start)}><ArrowLeft size={14}/>{t("Kembali ke bacaan","Back to reading")}</button><div className="markdown"><ReactMarkdown>{explanation.content}</ReactMarkdown></div><button className="text-button regenerate" onClick={()=>void explain(explanation.range,explanation.kind,true)}><RotateCcw size={14}/>{t("Buat ulang penjelasan","Regenerate explanation")}</button></>:<PanelEmpty icon={<Sparkles size={30} strokeWidth={1.3}/>} title={t("Pahami lebih dalam","Understand the passage")} text={t('Blok satu atau beberapa kalimat, lalu pilih “Jelaskan dengan AI”. Penjelasan akan muncul di sini.','Select one or more sentences, then choose “Explain with AI” to see the explanation here.')}/>}
    </div></div><div className="panel-footer"><Check size={14}/>{explanation&&!aiBusy?t("Tersimpan di buku ini","Saved to this book"):t("Kamu menentukan kapan AI digunakan","AI runs when you request it")}</div></aside>}</div>:<Library books={books} importing={importing} onImport={path=>void importBook(path)} onOpen={id=>void openBook(id)} onRemoved={refresh}/>}
    </>}</div>{showSettings&&settings&&<SettingsPage pending={preferencePending} saveError={preferenceError} settings={settings} onUpdate={setSettings} onSave={savePreferences} onClose={()=>setShowSettings(false)}/>}{settingsExiting&&<div className="calm-settings-exit" aria-hidden="true"/>}</main>
    {panelExiting&&<div className="panel-exit-ghost" aria-hidden="true"/>}
    {dialogExiting&&<div className="backdrop-exit-ghost" aria-hidden="true"/>}
    {action&&book&&<VocabularyPopup bookId={book.id} onSave={value=>{setDraft(value);setAction(null);}} action={action} onClose={()=>setAction(null)} onExplain={(range,kind)=>void explain(range,kind)}/>}
    {draft&&<SaveVocabularyDialog draft={draft} onClose={()=>setDraft(null)} onSaved={result=>{setDraft(null);setMarksVersion(v=>v+1);setNotice(result.duplicate?t("Konteks ditambahkan ke kartu yang sudah tersimpan.","Context added to an existing card."):t("Kosakata tersimpan ke dek hafalan.","Vocabulary saved to your deck."));}}/>}
    {(showLoadingIndicator||importing)&&<div className="busy-indicator" role="status"><LoaderCircle size={17} className="spin"/>{importing?t('Membuka EPUB…','Opening EPUB…'):t('Membuka bacaan…','Opening book…')}</div>}
    {error&&<div className="toast error-toast" role="alert"><AlertCircle size={18}/><span>{error}</span><IconButton label={t("Tutup pesan","Close message")} onClick={()=>setError('')}><X size={16}/></IconButton></div>}
    {notice&&<div className="toast" role="status"><Check size={18}/>{notice}</div>}
  </div>{importPreview&&<ImportBookDialog preview={importPreview} returnFocus={importTrigger.current} onClose={()=>{setImportPreview(null);importLock.current=false;}} onImported={result=>{setImportPreview(null);importLock.current=false;void imported(result).catch(fail);}}/>}<LaunchCurtain ready={hydrated}/></LanguageProvider>;
}
function PanelEmpty({icon,title,text}:{icon:ReactNode;title:string;text:string}){return <div className="panel-empty">{icon}<h3>{title}</h3><p>{text}</p></div>;}
