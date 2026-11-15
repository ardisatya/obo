import type {KeyboardEvent,Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,Plus} from 'lucide-react';
import type {ItemProgress,LexiconItem} from './lexicon-shared';
import {Japanese,LessonText} from './LearnJapanese';
import './word-spotlight.css';

type Session={title:string;items:LexiconItem[]};
type Props={item:LexiconItem;unitTitle:string;progress:ItemProgress;reading:boolean;busy:boolean;headingRef:Ref<HTMLHeadingElement>;session?:Session;onBack:()=>void;onReading:()=>void;onImport:()=>void;onWord:(id:string,keyboard?:boolean)=>void;onSessionPractice:()=>void};

/** Layout only: all marks, practice snapshots, card imports and saved navigation remain in Lexicon. */
export default function WordSpotlight({item,unitTitle,progress,reading,busy,headingRef,session,onBack,onReading,onImport,onWord,onSessionPractice}:Props){
 const index=session?.items.findIndex(value=>value.id===item.id)??-1;
 const last=!!session&&index===session.items.length-1;
 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onWord(session.items[next].id,true);
 }
 return <article className="word-spotlight">
  <header className="spotlight-header"><button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>Kembali ke unit</button><p>Unit {item.unitId.slice(1)} · {unitTitle}</p>{item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>Tambah ke Hafalan</button>}</header>
  {session&&<div className="spotlight-session"><p className="spotlight-position">{session.title} · Kata {index+1} dari {session.items.length}</p><nav className="spotlight-word-nav" aria-label="Kata dalam sesi">{session.items.map((value,at)=><button key={value.id} data-word-id={value.id} lang="ja" disabled={busy} aria-label={`Buka kata ${value.term}`} aria-current={value.id===item.id?'step':undefined} onClick={()=>onWord(value.id)} onKeyDown={event=>key(event,at)}>{value.term}</button>)}</nav></div>}
  <div className="spotlight-identity"><h1 ref={headingRef} tabIndex={-1} lang="ja" data-wide={[...item.term].length>8||undefined}>{item.term}</h1>{(reading||!item.available)&&item.reading&&<p className="spotlight-reading lexicon-reading" lang="ja">{item.reading}</p>}<p className="spotlight-meaning" lang={item.available?'id':'en'}>{item.meaning}</p>{item.available&&<button className="secondary-button spotlight-reading-control" aria-expanded={reading} onClick={onReading}>{reading?'Sembunyikan bacaan':'Tampilkan bacaan'}</button>}{progress.completed&&<span className="learn-badge spotlight-complete"><Check size={14}/>Selesai dipelajari</span>}</div>
  <div className="spotlight-teaching">
   {!item.available?<p className="spotlight-reference"><span className="learn-badge">Referensi sumber (Inggris)</span>Materi Indonesia dan latihan untuk unit ini belum tersedia.</p>:<>
    <section aria-label="Penggunaan kata"><h2>Penggunaan</h2><p className="spotlight-usage"><LessonText text={item.usage}/></p></section>
    {item.examples.map((example,at)=><blockquote className="spotlight-example" key={at}><p><Japanese text={example.ja}/></p><p>{example.translation}</p></blockquote>)}
    {progress.latest!==null&&<p className="spotlight-score">Nilai terakhir {progress.latest}% · Terbaik {progress.best}%</p>}
   </>}
  </div>
  {session&&<footer className="spotlight-session-footer"><button className="text-button" disabled={busy||index===0} onClick={()=>onWord(session.items[index-1].id)}><ArrowLeft size={16}/>Sebelumnya</button>{!last?<button className="primary-button" disabled={busy} onClick={()=>onWord(session.items[index+1].id)}>Materi berikutnya<ArrowRight size={16}/></button>:<button className="primary-button" aria-label="Latihan sesi" aria-describedby={`spotlight-session-count-${item.id}`} disabled={busy} onClick={onSessionPractice}>Latihan sesi<span id={`spotlight-session-count-${item.id}`} className="spotlight-question-count">· {session.items.reduce((sum,value)=>sum+value.questionCount,0)} soal</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
