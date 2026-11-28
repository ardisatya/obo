import {useContext,useEffect,useRef,useState,type KeyboardEvent,type Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,Plus} from 'lucide-react';
import type {ItemProgress,LexiconItem} from './lexicon-shared';
import {useLanguage} from './language';
import {Japanese,LearnScriptContext,LessonText} from './LearnJapanese';
import {learnFuriganaParts} from './learn-script';
import {prefersReducedMotion,type SlideDirection} from './motion';
import './word-spotlight.css';

type Session={title:string;items:LexiconItem[]};
type Snapshot={item:LexiconItem;progress:ItemProgress;reading:boolean};
type Props={item:LexiconItem;direction?:SlideDirection;unitTitle:string;progress:ItemProgress;reading:boolean;busy:boolean;headingRef:Ref<HTMLHeadingElement>;session?:Session;onBack:()=>void;onReading:()=>void;onImport:()=>void;onWord:(id:string,keyboard?:boolean)=>void;onSessionPractice:()=>void};

/** Layout only: all marks, practice snapshots, card imports and saved navigation remain in Lexicon. */
export default function WordSpotlight({item,direction='fade',unitTitle,progress,reading,busy,headingRef,session,onBack,onReading,onImport,onWord,onSessionPractice}:Props){
 const {t,language}=useLanguage();
 const [shown,setShown]=useState<Snapshot>({item,progress,reading});
 const [leaving,setLeaving]=useState<(Snapshot&{dir:SlideDirection})|null>(null);
 const leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 if(shown.item.id!==item.id){
  setLeaving(prefersReducedMotion()?null:{...shown,dir:direction});
  setShown({item,progress,reading});
 }else if(shown.item!==item||shown.progress!==progress||shown.reading!==reading){
  setShown({item,progress,reading});
 }
 useEffect(()=>{
  if(!leaving)return;
  clearTimeout(leaveTimer.current);
  leaveTimer.current=setTimeout(()=>setLeaving(null),180);
  return()=>clearTimeout(leaveTimer.current);
 },[leaving]);
 const index=session?.items.findIndex(value=>value.id===item.id)??-1;
 const last=!!session&&index===session.items.length-1;
 const questionCount=session?.items.reduce((sum,value)=>sum+value.questionCount,0)??0;
 const showFurigana=useContext(LearnScriptContext)==='furigana';
 const hasInlineReading=(entry:LexiconItem)=>showFurigana&&learnFuriganaParts(entry.term,entry.reading).some(part=>part.reading);
 const inlineReading=hasInlineReading(item);
 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onWord(session.items[next].id,true);
 }
 return <article className="word-spotlight">
  <header className="spotlight-header"><button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>{t('Kembali ke unit','Back to unit')}</button><p>Unit {item.unitId.slice(1)} · {unitTitle}</p>{item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>{t('Tambah ke Hafalan','Add to Flashcards')}</button>}</header>
  {session&&<div className="spotlight-session"><p className="spotlight-position">{session.title} · {t(`Kata ${index+1} dari ${session.items.length}`,`Word ${index+1} of ${session.items.length}`)}</p><nav className="spotlight-word-nav" aria-label={t('Kata dalam sesi','Words in this session')}>{session.items.map((value,at)=><button key={value.id} data-word-id={value.id} disabled={busy} aria-label={t(`Buka kata ${value.term}`,`Open word ${value.term}`)} aria-current={value.id===item.id?'step':undefined} onClick={()=>onWord(value.id)} onKeyDown={event=>key(event,at)}><Japanese text={value.term} reading={value.reading}/></button>)}</nav></div>}
  <div className="spotlight-stage-stack">
   {leaving&&(()=>{const ghostInline=hasInlineReading(leaving.item);return <div key={`leave:${leaving.item.id}`} className="spotlight-stage is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>
    <div className="spotlight-ghost-identity"><p className="spotlight-ghost-term" lang="ja" data-wide={[...leaving.item.term].length>8||undefined}><Japanese text={leaving.item.term} reading={leaving.item.reading}/></p>{!ghostInline&&(leaving.reading||!leaving.item.available)&&leaving.item.reading&&<p className="spotlight-ghost-reading" lang="ja">{leaving.item.reading}</p>}<p className="spotlight-meaning" lang={leaving.item.available?language:'en'}>{leaving.item.meaning}</p>{leaving.item.available&&!ghostInline&&<span className="secondary-button spotlight-reading-control">{leaving.reading?t('Sembunyikan bacaan','Hide reading'):t('Tampilkan bacaan','Show reading')}</span>}{leaving.progress.completed&&<span className="learn-badge spotlight-complete"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>}</div>
    <div className="spotlight-ghost-teaching">
     {!leaving.item.available?<p className="spotlight-reference"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>:<>
      <div><h2>{t('Penggunaan','Usage')}</h2><p className="spotlight-ghost-usage"><LessonText text={leaving.item.usage}/></p></div>
      {leaving.item.examples.map((example,at)=><blockquote className="spotlight-ghost-example" key={at}><p><Japanese text={example.ja}/></p><p lang={language}>{example.translation}</p></blockquote>)}
      {leaving.progress.latest!==null&&<p className="spotlight-ghost-score">{t(`Nilai terakhir ${leaving.progress.latest}% · Terbaik ${leaving.progress.best}%`,`Latest score ${leaving.progress.latest}% · Best ${leaving.progress.best}%`)}</p>}
     </>}
    </div>
   </div>;})()}
   <div key={item.id} className="spotlight-stage" data-dir={direction}>
    <div className="spotlight-identity"><h1 ref={headingRef} tabIndex={-1} lang="ja" data-wide={[...item.term].length>8||undefined}><Japanese text={item.term} reading={item.reading}/></h1>{!inlineReading&&(reading||!item.available)&&item.reading&&<p className="spotlight-reading lexicon-reading" lang="ja">{item.reading}</p>}<p className="spotlight-meaning" lang={item.available?language:'en'}>{item.meaning}</p>{item.available&&!inlineReading&&<button className="secondary-button spotlight-reading-control" aria-expanded={reading} onClick={onReading}>{reading?t('Sembunyikan bacaan','Hide reading'):t('Tampilkan bacaan','Show reading')}</button>}{progress.completed&&<span className="learn-badge spotlight-complete"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>}</div>
    <div className="spotlight-teaching">
     {!item.available?<p className="spotlight-reference"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>:<>
      <section aria-label={t('Penggunaan kata','Word usage')}><h2>{t('Penggunaan','Usage')}</h2><p className="spotlight-usage"><LessonText text={item.usage}/></p></section>
      {item.examples.map((example,at)=><blockquote className="spotlight-example" key={at}><p><Japanese text={example.ja}/></p><p lang={language}>{example.translation}</p></blockquote>)}
      {progress.latest!==null&&<p className="spotlight-score">{t(`Nilai terakhir ${progress.latest}% · Terbaik ${progress.best}%`,`Latest score ${progress.latest}% · Best ${progress.best}%`)}</p>}
     </>}
    </div>
   </div>
  </div>
  {session&&<footer className="spotlight-session-footer"><button className="text-button" data-edge={index===0||undefined} disabled={busy||index===0} onClick={()=>onWord(session.items[index-1].id)}><ArrowLeft size={16}/>{t('Sebelumnya','Previous')}</button>{!last?<button className="primary-button" disabled={busy} onClick={()=>onWord(session.items[index+1].id)}>{t('Materi berikutnya','Next item')}<ArrowRight size={16}/></button>:<button className="primary-button" aria-label={t('Latihan sesi','Session practice')} aria-describedby={`spotlight-session-count-${item.id}`} disabled={busy} onClick={onSessionPractice}>{t('Latihan sesi','Session practice')}<span id={`spotlight-session-count-${item.id}`} className="spotlight-question-count">· {t(`${questionCount} soal`,`${questionCount} ${questionCount===1?'question':'questions'}`)}</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
