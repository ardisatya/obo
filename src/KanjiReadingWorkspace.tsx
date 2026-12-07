import {useContext,useEffect,useRef,useState,type KeyboardEvent,type Ref} from 'react';
import {ArrowLeft,ArrowRight,BookmarkCheck,Check,ChevronLeft,ChevronRight,NotebookPen,Play,Plus,Repeat,RotateCcw} from 'lucide-react';
import type {LearnCourseId} from './learn-shared';
import type {ItemProgress,LexiconItem} from './lexicon-shared';
import {useLanguage} from './language';
import {Japanese,LearnScriptContext,LessonText} from './LearnJapanese';
import {learnFuriganaParts} from './learn-script';
import KanjiStrokePlayer,{hasKanjiStrokes,KanjiStrokeGlyph} from './KanjiStrokePlayer';
import LexiconAudioButton,{stopAllLexiconAudio} from './LexiconAudioButton';
import {prefersReducedMotion,type SlideDirection} from './motion';
import {getKanjiNote,saveKanjiNote} from './utils/kanji-mastery';
import './kanji-workspace.css';

type Snapshot={item:LexiconItem;progress:ItemProgress};
type Props={course:LearnCourseId;item:LexiconItem;direction?:SlideDirection;unitTitle:string;progress:ItemProgress;busy:boolean;active:boolean;headingRef:Ref<HTMLHeadingElement>;session?:{title:string;items:LexiconItem[]};onBack:()=>void;onImport:()=>void;onKanji:(id:string,keyboard?:boolean)=>void;onOpenKanjiItem?:(itemId:string,unitId:string)=>void;onOpenVocabulary?:(vocabId:string)=>void;onSessionPractice:()=>void};

export default function KanjiReadingWorkspace({course,item,direction='fade',unitTitle,progress,busy,active,headingRef,session,onBack,onImport,onKanji,onOpenKanjiItem,onOpenVocabulary,onSessionPractice}:Props){
 const {t,language}=useLanguage();
 const [shown,setShown]=useState<Snapshot>({item,progress});
 const [leaving,setLeaving]=useState<(Snapshot&{dir:SlideDirection})|null>(null);
 const [selectedComp,setSelectedComp]=useState<number|null>(null);
 const [hoveredComp,setHoveredComp]=useState<number|null>(null);
 const [noteText,setNoteText]=useState<string>(()=>getKanjiNote(item.term));
 const [editingNote,setEditingNote]=useState(false);
 const [noteDraft,setNoteDraft]=useState<string>(()=>getKanjiNote(item.term));
 const leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 if(shown.item.id!==item.id){
  setLeaving(prefersReducedMotion()?null:{...shown,dir:direction});
  setShown({item,progress});
  setSelectedComp(null);
  setHoveredComp(null);
  const freshNote=getKanjiNote(item.term);
  setNoteText(freshNote);
  setNoteDraft(freshNote);
  setEditingNote(false);
 }else if(shown.item!==item||shown.progress!==progress){
  setShown({item,progress});
 }
 useEffect(()=>{
  stopAllLexiconAudio();
  return()=>stopAllLexiconAudio();
 },[item.id]);
 useEffect(()=>{
  if(!leaving)return;
  clearTimeout(leaveTimer.current);
  leaveTimer.current=setTimeout(()=>setLeaving(null),180);
  return()=>clearTimeout(leaveTimer.current);
 },[leaving]);
 const index=session?.items.findIndex(value=>value.id===item.id)??-1,last=!!session&&index===session.items.length-1;
 const questionCount=session?.items.reduce((sum,value)=>sum+value.questionCount,0)??0;
 const showFurigana=useContext(LearnScriptContext)==='furigana';
 const buildExamples=(entry:LexiconItem)=>entry.examples.map(example=>{
  const inlineReading=showFurigana&&learnFuriganaParts(example.word||entry.term,example.reading).some(part=>part.reading);
  return {...example,separateReading:!inlineReading&&(showFurigana||!entry.available)?example.reading:undefined};
 });
 const examples=buildExamples(item);
 const ghostExamples=leaving?buildExamples(leaving.item):[];
 const relatedByTerm=new Map((item.relatedVocab??[]).map(vocab=>[vocab.term,vocab]));
 const exampleTerms=new Set(examples.map(example=>(example.word||item.term).trim()));
 const extraVocab=(item.relatedVocab??[]).filter(vocab=>!exampleTerms.has(vocab.term));
 const components=item.components??[];
 const componentUsedIn=item.componentUsedIn??[];
 const confusables=item.confusables??[];
 const activeCompIdx=hoveredComp!==null?hoveredComp:selectedComp;
 const highlightedStrokes=activeCompIdx!==null&&components[activeCompIdx]?components[activeCompIdx].strokes:null;
 const selectedComponent=selectedComp!==null?components[selectedComp]??null:null;
 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onKanji(session.items[next].id,true);
 }
 return <article className="kanji-workspace">
  <header className="kanji-workspace-header">
   <button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>{t('Kembali ke unit','Back to unit')}</button>
   <p>Unit {item.unitId.slice(1)} · {unitTitle}</p>
   <div className="kanji-header-actions">
    {item.available&&item.inFlashcards&&<span className="spotlight-saved-chip" title={t('Kanji ini sudah ada di dek Hafalan','This kanji is already in Flashcards')}><BookmarkCheck size={14} aria-hidden="true"/>{t('Di Hafalan','In Flashcards')}</span>}
    {item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>{t('Tambah ke Hafalan','Add to Flashcards')}</button>}
   </div>
  </header>
  {session&&<div className="kanji-workspace-session"><p>{session.title} · {t(`Kanji ${index+1} dari ${session.items.length}`,`Kanji ${index+1} of ${session.items.length}`)}</p><nav className="kanji-session-nav" aria-label={t('Kanji dalam sesi','Kanji in this session')}>{session.items.map((value,at)=><button key={value.id} disabled={busy} aria-label={t(`Buka kanji ${value.term}`,`Open kanji ${value.term}`)} aria-current={value.id===item.id?'step':undefined} onClick={()=>onKanji(value.id)} onKeyDown={event=>key(event,at)}><span lang="ja">{value.term}</span></button>)}</nav></div>}
  <div className="kanji-workspace-body">
   <aside className="kanji-identity" aria-label={t('Karakter dan bacaan rujukan','Character and reference readings')}>
    <p className="kanji-studio-label">{t('Studio goresan','Stroke studio')}</p>
    <div className="kanji-pane-stack">
     {leaving&&<div key={`leave-id:${leaving.item.id}`} className="kanji-pane is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>
      <div className="kanji-stroke-player">
       <KanjiStrokeGlyph character={leaving.item.term}/>
       {hasKanjiStrokes(leaving.item.term)?(
        <div className="kanji-stroke-controls">
         <span className="secondary-button"><Play size={15}/><span>{t('Putar','Play')}</span></span>
         <span className="secondary-button kanji-stroke-icon"><RotateCcw size={16}/></span>
         <span className="secondary-button kanji-stroke-icon kanji-ghost-disabled"><ChevronLeft size={18}/></span>
         <span className="secondary-button kanji-stroke-icon"><ChevronRight size={18}/></span>
        </div>
       ):<p className="kanji-stroke-note">{t('Urutan goresan belum tersedia.','Stroke order is unavailable.')}</p>}
      </div>
      <p className="kanji-meaning" lang={leaving.item.available?language:'en'}>{leaving.item.meaning}</p>
      <dl className="kanji-reference-readings"><div><dt>On</dt><dd lang="ja">{leaving.item.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{leaving.item.kun||'—'}</dd></div></dl>
     </div>}
     <div key={item.id} className="kanji-pane" data-dir={direction}>
      <KanjiStrokePlayer key={item.id} character={item.term} active={active} headingRef={headingRef} highlightedStrokes={highlightedStrokes}/>
      <p className="kanji-meaning" lang={item.available?language:'en'}>{item.meaning}</p>
      <dl className="kanji-reference-readings"><div><dt>On</dt><dd lang="ja">{item.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{item.kun||'—'}</dd></div></dl>
     </div>
    </div>
    {progress.completed&&<div className="kanji-status-row">
     <span className="learn-badge"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>
     {progress.mastered?<span className="kanji-mastery-badge is-mastered">{t('Dikuasai 100%','Mastered 100%')}</span>:progress.needsReview?<span className="kanji-mastery-badge is-review"><Repeat size={13} aria-hidden="true"/>{t('Perlu diulang','Review suggested')}</span>:null}
    </div>}
    {hasKanjiStrokes(item.term)&&<p className="kanji-stroke-credit">© Ulrich Apel · KanjiVG · CC BY-SA 3.0</p>}
   </aside>
   <div className="kanji-teaching">
    <h2>{t('Kata dan bacaan','Words and readings')}</h2>
    <div className="kanji-pane-stack">
     {leaving&&<div key={`leave-teach:${leaving.item.id}`} className="kanji-pane is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>
      {!leaving.item.available&&<p className="kanji-reference-note"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>}
      <div className="kanji-ghost-examples">{ghostExamples.map((example,at)=><div className="kanji-example" key={at}><div className="kanji-ghost-word"><p className="kanji-ghost-word-term" lang="ja"><Japanese text={example.word||leaving.item.term} reading={example.reading}/></p>{example.separateReading&&<p className="kanji-ghost-reading" lang="ja">{example.separateReading}</p>}</div><div className="kanji-example-context"><p className="kanji-example-ja"><Japanese text={example.ja}/></p>{example.translation&&<p className="kanji-example-translation" lang={leaving.item.available?language:'en'}>{example.translation}</p>}</div></div>)}</div>
      {leaving.item.available&&<div className="kanji-usage"><h2>{t('Penggunaan','Usage')}</h2><p><LessonText text={leaving.item.usage}/></p></div>}
      {leaving.progress.latest!==null&&<p className="kanji-score">{t(`Nilai terakhir ${leaving.progress.latest}% · Terbaik ${leaving.progress.best}%`,`Latest score ${leaving.progress.latest}% · Best ${leaving.progress.best}%`)}</p>}
     </div>}
     <div key={item.id} className="kanji-pane" data-dir={direction}>
      {!item.available&&<p className="kanji-reference-note"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>}
      <div className="kanji-examples">
       {examples.map((example,at)=>{
        const wordText=example.word||item.term;
        const linkedVocab=relatedByTerm.get(wordText.trim());
        return <section className="kanji-example" key={at} aria-label={t(`Contoh ${example.word||at+1}`,`Example ${example.word||at+1}`)}>
         <div className="kanji-example-word">
          <div className="kanji-example-word-row">
           {linkedVocab&&onOpenVocabulary?<button type="button" className="kanji-example-word-link" disabled={busy} onClick={()=>onOpenVocabulary(linkedVocab.itemId)} aria-label={t(`Buka kosakata ${wordText}`,`Open vocabulary ${wordText}`)} title={t('Buka di Kosakata','Open in Vocabulary')}>
            <span lang="ja"><Japanese text={wordText} reading={example.reading}/></span>
            <ArrowRight size={14} aria-hidden="true"/>
           </button>:<h3 lang="ja"><Japanese text={wordText} reading={example.reading}/></h3>}
           <LexiconAudioButton courseId={course} itemId={item.id} slotId={`word-${at}`} text={example.reading||wordText} role="narrator" label={t(`Dengarkan kata ${wordText}`,`Listen to ${wordText}`)}/>
          </div>
          {example.separateReading&&<p className="kanji-example-reading lexicon-reading" lang="ja">{example.separateReading}</p>}
         </div>
         <div className="kanji-example-context">
          <div className="kanji-example-ja-row">
           <p className="kanji-example-ja"><Japanese text={example.ja}/></p>
           {example.ja&&example.ja!==wordText&&<LexiconAudioButton courseId={course} itemId={item.id} slotId={`ex-${at}`} text={example.ja} role={at%2===0?'female':'male'} label={t(`Dengarkan kalimat contoh ${at+1}`,`Listen to example sentence ${at+1}`)}/>}
          </div>
          {example.translation&&<p className="kanji-example-translation" lang={item.available?language:'en'}>{example.translation}</p>}
         </div>
        </section>;
       })}
       {extraVocab.length>0&&<div className="kanji-more-vocab" role="group" aria-label={t('Kosakata lain di kurikulum','More curriculum vocabulary')}>
        <p className="kanji-more-vocab-label">{t('Kata lain di kurikulum','More in curriculum')}</p>
        <div className="kanji-related-chips">{extraVocab.map(vocab=>onOpenVocabulary?<button key={vocab.itemId} type="button" className="kanji-related-chip" disabled={busy} onClick={()=>onOpenVocabulary(vocab.itemId)} aria-label={t(`Buka kosakata ${vocab.term}`,`Open vocabulary ${vocab.term}`)}>
         <span className="kanji-related-term" lang="ja">{vocab.term}</span>
         {vocab.reading&&vocab.reading!==vocab.term&&<span className="kanji-related-reading" lang="ja">{vocab.reading}</span>}
         <span className="kanji-related-meaning">{vocab.meaning.split(';')[0].trim()}</span>
         <ArrowRight size={13} aria-hidden="true"/>
        </button>:<span key={vocab.itemId} className="kanji-related-chip is-static">
         <span className="kanji-related-term" lang="ja">{vocab.term}</span>
         {vocab.reading&&vocab.reading!==vocab.term&&<span className="kanji-related-reading" lang="ja">{vocab.reading}</span>}
         <span className="kanji-related-meaning">{vocab.meaning.split(';')[0].trim()}</span>
        </span>)}</div>
       </div>}
      </div>
      {item.available&&<section className="kanji-usage" aria-label={t('Penggunaan kanji','Kanji usage')}><h2>{t('Penggunaan','Usage')}</h2><p><LessonText text={item.usage}/></p></section>}
      {(components.length>0||componentUsedIn.length>0)&&<section className="kanji-structure-section" aria-label={t('Struktur komponen kanji','Kanji component structure')}>
       <header className="kanji-insight-head">
        <h3>{components.length>0?t('Struktur komponen','Component breakdown'):t('Karakter dasar','Base character')}</h3>
        <p>{components.length>0?t('Klik komponen untuk menyorot goresannya di studio','Click a component to highlight its strokes'):t('Dipakai sebagai penyusun kanji lain di kurikulum','Used as a building block in other curriculum kanji')}</p>
       </header>
       {components.length>0&&<div className="kanji-component-equation" role="group" aria-label={t('Komponen penyusun','Building components')}>
        {components.map((comp,idx)=><div className="kanji-component-item" key={`${comp.glyph}-${idx}`}>
         {idx>0&&<span className="kanji-component-plus" aria-hidden="true">+</span>}
         <button
          type="button"
          className={`kanji-component-chip${selectedComp===idx?' is-active':''}${comp.isRadical?' is-radical':''}`}
          aria-pressed={selectedComp===idx}
          onMouseEnter={()=>setHoveredComp(idx)}
          onMouseLeave={()=>setHoveredComp(prev=>prev===idx?null:prev)}
          onClick={()=>setSelectedComp(prev=>prev===idx?null:idx)}
         >
          <span className="kanji-component-glyph" lang="ja">{comp.glyph}</span>
          <span className="kanji-component-copy">
           <span className="kanji-component-meaning">{language==='en'?comp.meaningEn:comp.meaning}</span>
           {comp.isRadical&&<span className="kanji-component-role">{t('Radikal','Radical')}</span>}
          </span>
         </button>
        </div>)}
       </div>}
       {selectedComponent&&selectedComponent.peers.length>0&&<div className="kanji-family-drawer" role="region" aria-label={t(`Keluarga komponen ${selectedComponent.glyph}`,`Kanji sharing ${selectedComponent.glyph}`)}>
        <p className="kanji-family-label">{t(`Kanji lain yang memakai ${selectedComponent.glyph}`,`Other kanji sharing ${selectedComponent.glyph}`)}</p>
        <div className="kanji-peer-chips">{selectedComponent.peers.map(peer=>onOpenKanjiItem?<button key={peer.itemId} type="button" className="kanji-peer-chip" disabled={busy} onClick={()=>onOpenKanjiItem(peer.itemId,peer.unitId)} aria-label={t(`Buka kanji ${peer.term}`,`Open kanji ${peer.term}`)}>
         <span className="kanji-peer-glyph" lang="ja">{peer.term}</span>
         <span className="kanji-peer-meaning">{peer.meaning.split(';')[0].trim()}</span>
         <ArrowRight size={12} aria-hidden="true"/>
        </button>:<span key={peer.itemId} className="kanji-peer-chip is-static">
         <span className="kanji-peer-glyph" lang="ja">{peer.term}</span>
         <span className="kanji-peer-meaning">{peer.meaning.split(';')[0].trim()}</span>
        </span>)}</div>
       </div>}
       {components.length===0&&componentUsedIn.length>0&&<div className="kanji-peer-chips">{componentUsedIn.map(peer=>onOpenKanjiItem?<button key={peer.itemId} type="button" className="kanji-peer-chip" disabled={busy} onClick={()=>onOpenKanjiItem(peer.itemId,peer.unitId)} aria-label={t(`Buka kanji ${peer.term}`,`Open kanji ${peer.term}`)}>
        <span className="kanji-peer-glyph" lang="ja">{peer.term}</span>
        <span className="kanji-peer-meaning">{peer.meaning.split(';')[0].trim()}</span>
        <ArrowRight size={12} aria-hidden="true"/>
       </button>:<span key={peer.itemId} className="kanji-peer-chip is-static">
        <span className="kanji-peer-glyph" lang="ja">{peer.term}</span>
        <span className="kanji-peer-meaning">{peer.meaning.split(';')[0].trim()}</span>
       </span>)}</div>}
      </section>}
      {confusables.length>0&&<section className="kanji-confusables-section" aria-label={t('Kanji yang sering tertukar','Look-alike kanji')}>
       <header className="kanji-insight-head">
        <h3>{t('Sering tertukar','Often confused with')}</h3>
        <p>{t('Cermati beda detail goresannya agar tidak salah baca','Watch the stroke difference to avoid mix-ups')}</p>
       </header>
       <div className="kanji-confusable-list">{confusables.map(conf=>onOpenKanjiItem?<button key={conf.itemId} type="button" className="kanji-confusable-row" disabled={busy} onClick={()=>onOpenKanjiItem(conf.itemId,conf.unitId)} aria-label={t(`Bandingkan dengan kanji ${conf.term}`,`Compare with kanji ${conf.term}`)}>
        <span className="kanji-confusable-glyph" lang="ja">{conf.term}</span>
        <span className="kanji-confusable-copy">
         <strong>{conf.meaning.split(';')[0].trim()}</strong>
         <span>{language==='en'?conf.hintEn:conf.hint}</span>
        </span>
        <ArrowRight size={15} aria-hidden="true"/>
       </button>:<div key={conf.itemId} className="kanji-confusable-row is-static">
        <span className="kanji-confusable-glyph" lang="ja">{conf.term}</span>
        <span className="kanji-confusable-copy">
         <strong>{conf.meaning.split(';')[0].trim()}</strong>
         <span>{language==='en'?conf.hintEn:conf.hint}</span>
        </span>
       </div>)}</div>
      </section>}
      <section className="kanji-note-section" aria-label={t('Catatan pengingat pribadi','Personal mnemonic note')}>
       {editingNote?<form className="kanji-note-editor" onSubmit={e=>{e.preventDefault();saveKanjiNote(item.term,noteDraft);setNoteText(noteDraft.trim());setEditingNote(false);}}>
        <label htmlFor={`kanji-note-${item.id}`} className="kanji-note-label">
         <NotebookPen size={14} aria-hidden="true"/>
         {t('Catatan pengingat pribadi (tersimpan offline)','Personal memory hook (saved offline)')}
        </label>
        <textarea id={`kanji-note-${item.id}`} rows={2} maxLength={240} value={noteDraft} onChange={e=>setNoteDraft(e.target.value)} placeholder={t(`Tulis cara mudah mengingat ${item.term} dari komponennya…`,`Write a short cue to remember ${item.term}…`)}/>
        <div className="kanji-note-actions">
         <button type="submit" className="primary-button">{t('Simpan catatan','Save note')}</button>
         <button type="button" className="secondary-button" onClick={()=>{setNoteDraft(noteText);setEditingNote(false);}}>{t('Batal','Cancel')}</button>
         {noteText&&<button type="button" className="text-button" onClick={()=>{saveKanjiNote(item.term,'');setNoteText('');setNoteDraft('');setEditingNote(false);}}>{t('Hapus','Delete')}</button>}
        </div>
       </form>:noteText?<div className="kanji-note-saved">
        <div className="kanji-note-saved-copy">
         <span className="kanji-note-label"><NotebookPen size={14} aria-hidden="true"/>{t('Catatan ingatanku','My memory hook')}</span>
         <p>{noteText}</p>
        </div>
        <button type="button" className="text-button" onClick={()=>{setNoteDraft(noteText);setEditingNote(true);}}>{t('Ubah','Edit')}</button>
       </div>:<button type="button" className="kanji-note-trigger" onClick={()=>{setNoteDraft('');setEditingNote(true);}}>
        <NotebookPen size={15} aria-hidden="true"/>
        <span>{t('Tambah catatan pengingat pribadi untuk kanji ini','Add a personal memory hook for this kanji')}</span>
       </button>}
      </section>
      {progress.latest!==null&&<p className="kanji-score">{t(`Nilai terakhir ${progress.latest}% · Terbaik ${progress.best}%`,`Latest score ${progress.latest}% · Best ${progress.best}%`)}</p>}
     </div>
    </div>
   </div>
  </div>
  {session&&<footer className="kanji-session-footer"><button className="text-button" data-edge={index===0||undefined} disabled={busy||index===0} onClick={()=>onKanji(session.items[index-1].id)}><ArrowLeft size={16}/>{t('Sebelumnya','Previous')}</button>{!last?<><p>{t(`Latihan sesi setelah ${session.items.length} kanji`,`Session practice after ${session.items.length} kanji`)}</p><button className="primary-button" disabled={busy} onClick={()=>onKanji(session.items[index+1].id)}>{t('Materi berikutnya','Next item')}<ArrowRight size={16}/></button></>:<button className="primary-button" aria-label={t('Latihan sesi','Session practice')} disabled={busy} onClick={onSessionPractice}>{t('Latihan sesi','Session practice')}<span>· {t(`${questionCount} soal`,`${questionCount} ${questionCount===1?'question':'questions'}`)}</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
