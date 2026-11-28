import {useContext,useEffect,useRef,useState,type KeyboardEvent,type Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,ChevronLeft,ChevronRight,Play,Plus,RotateCcw} from 'lucide-react';
import type {ItemProgress,LexiconItem} from './lexicon-shared';
import {useLanguage} from './language';
import {Japanese,LearnScriptContext,LessonText} from './LearnJapanese';
import {learnFuriganaParts} from './learn-script';
import KanjiStrokePlayer,{hasKanjiStrokes,KanjiStrokeGlyph} from './KanjiStrokePlayer';
import {prefersReducedMotion,type SlideDirection} from './motion';
import './kanji-workspace.css';

type Snapshot={item:LexiconItem;progress:ItemProgress};
type Props={item:LexiconItem;direction?:SlideDirection;unitTitle:string;progress:ItemProgress;busy:boolean;active:boolean;headingRef:Ref<HTMLHeadingElement>;session?:{title:string;items:LexiconItem[]};onBack:()=>void;onImport:()=>void;onKanji:(id:string,keyboard?:boolean)=>void;onSessionPractice:()=>void};

export default function KanjiReadingWorkspace({item,direction='fade',unitTitle,progress,busy,active,headingRef,session,onBack,onImport,onKanji,onSessionPractice}:Props){
 const {t,language}=useLanguage();
 const [shown,setShown]=useState<Snapshot>({item,progress});
 const [leaving,setLeaving]=useState<(Snapshot&{dir:SlideDirection})|null>(null);
 const leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 if(shown.item.id!==item.id){
  setLeaving(prefersReducedMotion()?null:{...shown,dir:direction});
  setShown({item,progress});
 }else if(shown.item!==item||shown.progress!==progress){
  setShown({item,progress});
 }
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
 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onKanji(session.items[next].id,true);
 }
 return <article className="kanji-workspace">
  <header className="kanji-workspace-header"><button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>{t('Kembali ke unit','Back to unit')}</button><p>Unit {item.unitId.slice(1)} · {unitTitle}</p>{item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>{t('Tambah ke Hafalan','Add to Flashcards')}</button>}</header>
  {session&&<div className="kanji-workspace-session"><p>{session.title} · {t(`Kanji ${index+1} dari ${session.items.length}`,`Kanji ${index+1} of ${session.items.length}`)}</p><nav className="kanji-session-nav" aria-label={t('Kanji dalam sesi','Kanji in this session')}>{session.items.map((value,at)=><button key={value.id} disabled={busy} aria-label={t(`Buka kanji ${value.term}`,`Open kanji ${value.term}`)} aria-current={value.id===item.id?'step':undefined} onClick={()=>onKanji(value.id)} onKeyDown={event=>key(event,at)}><span lang="ja">{value.term}</span></button>)}</nav></div>}
  <div className="kanji-workspace-body">
   <aside className="kanji-identity" aria-label={t('Karakter dan bacaan rujukan','Character and reference readings')}>
    <p className="kanji-studio-label">{t('Urutan goresan','Stroke order')}</p>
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
      <KanjiStrokePlayer key={item.id} character={item.term} active={active} headingRef={headingRef}/>
      <p className="kanji-meaning" lang={item.available?language:'en'}>{item.meaning}</p>
      <dl className="kanji-reference-readings"><div><dt>On</dt><dd lang="ja">{item.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{item.kun||'—'}</dd></div></dl>
     </div>
    </div>
    {progress.completed&&<span className="learn-badge"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>}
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
      <div className="kanji-examples">{examples.map((example,at)=><section className="kanji-example" key={at} aria-label={t(`Contoh ${example.word||at+1}`,`Example ${example.word||at+1}`)}><div className="kanji-example-word"><h3 lang="ja"><Japanese text={example.word||item.term} reading={example.reading}/></h3>{example.separateReading&&<p className="kanji-example-reading lexicon-reading" lang="ja">{example.separateReading}</p>}</div><div className="kanji-example-context"><p className="kanji-example-ja"><Japanese text={example.ja}/></p>{example.translation&&<p className="kanji-example-translation" lang={item.available?language:'en'}>{example.translation}</p>}</div></section>)}</div>
      {item.available&&<section className="kanji-usage" aria-label={t('Penggunaan kanji','Kanji usage')}><h2>{t('Penggunaan','Usage')}</h2><p><LessonText text={item.usage}/></p></section>}
      {progress.latest!==null&&<p className="kanji-score">{t(`Nilai terakhir ${progress.latest}% · Terbaik ${progress.best}%`,`Latest score ${progress.latest}% · Best ${progress.best}%`)}</p>}
     </div>
    </div>
   </div>
  </div>
  {session&&<footer className="kanji-session-footer"><button className="text-button" data-edge={index===0||undefined} disabled={busy||index===0} onClick={()=>onKanji(session.items[index-1].id)}><ArrowLeft size={16}/>{t('Sebelumnya','Previous')}</button>{!last?<><p>{t(`Latihan sesi setelah ${session.items.length} kanji`,`Session practice after ${session.items.length} kanji`)}</p><button className="primary-button" disabled={busy} onClick={()=>onKanji(session.items[index+1].id)}>{t('Materi berikutnya','Next item')}<ArrowRight size={16}/></button></>:<button className="primary-button" aria-label={t('Latihan sesi','Session practice')} disabled={busy} onClick={onSessionPractice}>{t('Latihan sesi','Session practice')}<span>· {t(`${questionCount} soal`,`${questionCount} ${questionCount===1?'question':'questions'}`)}</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
