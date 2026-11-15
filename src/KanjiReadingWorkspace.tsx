import type {KeyboardEvent,Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,Plus} from 'lucide-react';
import type {ItemProgress,LexiconItem} from './lexicon-shared';
import {Japanese,LessonText} from './LearnJapanese';
import KanjiStrokePlayer from './KanjiStrokePlayer';
import './kanji-workspace.css';

type Props={item:LexiconItem;unitTitle:string;progress:ItemProgress;reading:boolean;busy:boolean;active:boolean;headingRef:Ref<HTMLHeadingElement>;session?:{title:string;items:LexiconItem[]};onBack:()=>void;onReading:()=>void;onImport:()=>void;onKanji:(id:string,keyboard?:boolean)=>void;onSessionPractice:()=>void};

export default function KanjiReadingWorkspace({item,unitTitle,progress,reading,busy,active,headingRef,session,onBack,onReading,onImport,onKanji,onSessionPractice}:Props){
 const index=session?.items.findIndex(value=>value.id===item.id)??-1,last=!!session&&index===session.items.length-1;
 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onKanji(session.items[next].id,true);
 }
 return <article className="kanji-workspace">
  <header className="kanji-workspace-header"><button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>Kembali ke unit</button><p>Unit {item.unitId.slice(1)} · {unitTitle}</p>{item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>Tambah ke Hafalan</button>}</header>
  {session&&<div className="kanji-workspace-session"><p>{session.title} · Kanji {index+1} dari {session.items.length}</p><nav className="kanji-session-nav" aria-label="Kanji dalam sesi">{session.items.map((value,at)=><button key={value.id} lang="ja" disabled={busy} aria-label={`Buka kanji ${value.term}`} aria-current={value.id===item.id?'step':undefined} onClick={()=>onKanji(value.id)} onKeyDown={event=>key(event,at)}>{value.term}</button>)}</nav></div>}
  <div className="kanji-workspace-body">
   <aside className="kanji-identity" aria-label="Karakter dan bacaan rujukan">
    <KanjiStrokePlayer key={item.id} character={item.term} active={active} headingRef={headingRef}/>
    <p className="kanji-meaning" lang={item.available?'id':'en'}>{item.meaning}</p>
    {item.available&&<button className="secondary-button kanji-reading-control" aria-expanded={reading} aria-controls={`kanji-examples-${item.id}`} onClick={onReading}>{reading?'Sembunyikan bacaan':'Tampilkan bacaan'}</button>}
    <dl className="kanji-reference-readings"><div><dt>On</dt><dd lang="ja">{item.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{item.kun||'—'}</dd></div></dl>
    <p className="kanji-reading-note">Bacaan rujukan. Bacaan yang dipakai mengikuti kata contohnya.</p>
    {progress.completed&&<span className="learn-badge"><Check size={14}/>Selesai dipelajari</span>}
   </aside>
   <div className="kanji-teaching" id={`kanji-examples-${item.id}`}>
    <h2>Kata dan bacaan</h2>
    {!item.available&&<p className="kanji-reference-note"><span className="learn-badge">Referensi sumber (Inggris)</span>Materi Indonesia dan latihan untuk unit ini belum tersedia.</p>}
    <div className="kanji-examples">{item.examples.map((example,at)=><section className="kanji-example" key={at} aria-label={`Contoh ${example.word||at+1}`}><div className="kanji-example-word"><h3 lang="ja">{example.word||item.term}</h3>{(reading||!item.available)&&example.reading&&<p className="kanji-example-reading lexicon-reading" lang="ja">{example.reading}</p>}</div><div className="kanji-example-context"><p className="kanji-example-ja"><Japanese text={example.ja}/></p>{example.translation&&<p className="kanji-example-translation" lang={item.available?'id':'en'}>{example.translation}</p>}</div></section>)}</div>
    {item.available&&<section className="kanji-usage" aria-label="Penggunaan kanji"><h2>Penggunaan</h2><p><LessonText text={item.usage}/></p></section>}
    {progress.latest!==null&&<p className="kanji-score">Nilai terakhir {progress.latest}% · Terbaik {progress.best}%</p>}
   </div>
  </div>
  {session&&<footer className="kanji-session-footer"><button className="text-button" disabled={busy||index===0} onClick={()=>onKanji(session.items[index-1].id)}><ArrowLeft size={16}/>Sebelumnya</button>{!last?<><p>Latihan sesi setelah {session.items.length} kanji</p><button className="primary-button" disabled={busy} onClick={()=>onKanji(session.items[index+1].id)}>Materi berikutnya<ArrowRight size={16}/></button></>:<button className="primary-button" aria-label="Latihan sesi" disabled={busy} onClick={onSessionPractice}>Latihan sesi<span>· {session.items.reduce((sum,value)=>sum+value.questionCount,0)} soal</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
