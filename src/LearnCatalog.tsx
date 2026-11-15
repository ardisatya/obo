import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowRight,Check,List,RotateCcw} from 'lucide-react';
import type {LearnCatalog as Catalog,LearnUnitPreview} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {grammarPatternWithReadings} from './learn-pattern';
import './curriculum-index.css';

type Props={catalog:Catalog;onUnit:(id:string)=>void;onLesson:(id:string)=>void;onReview:(id:string)=>void;onKana:()=>void};
const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
function initialUnit(catalog:Catalog){
 const position=catalog.progress.position;
 return position?.unitId??catalog.reviews.find(r=>r.id===position?.reviewId)?.unitIds.at(-1)??catalog.units.find(u=>catalog.progress.units[u.id].completed<catalog.progress.units[u.id].total)?.id??catalog.units[0].id;
}
export default function LearnCatalog({catalog,onUnit,onLesson,onReview,onKana}:Props){
 const [selected,setSelected]=useState(()=>initialUnit(catalog)),[preview,setPreview]=useState<LearnUnitPreview|null>(null),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 const index=useRef<HTMLDivElement>(null),buttons=useRef(new Map<string,HTMLButtonElement>());
 const unit=catalog.units.find(u=>u.id===selected)??catalog.units[0],progress=catalog.progress,counts=progress.units[unit.id];
 const selectedIndex=catalog.units.findIndex(u=>u.id===unit.id),review=catalog.reviews[Math.floor(selectedIndex/5)];
 const current=preview?.unit.id===unit.id?preview.current:null;
 const reviewUnits=review?.unitIds.map(id=>String(catalog.units.findIndex(u=>u.id===id)+1).padStart(2,'0'))??[];
 const reviewAction=review&&progress.reviews[review.id].completed?'Buka review':review?.id===progress.position?.reviewId?'Lanjutkan review':'Mulai review';
 useEffect(()=>{
  let alive=true;setPreview(null);setError('');
  window.obo.learn.previewUnit(catalog.courseId,unit.id).then(data=>{if(alive)setPreview(data);}).catch(error=>{if(alive)setError(message(error));});
  return()=>{alive=false;};
 },[catalog.courseId,unit.id,attempt]);
 useEffect(()=>{const button=buttons.current.get(selected);if(button&&index.current){const top=button.offsetTop,bottom=top+button.offsetHeight;if(top<index.current.scrollTop)index.current.scrollTop=top;else if(bottom>index.current.scrollTop+index.current.clientHeight)index.current.scrollTop=bottom-index.current.clientHeight;}},[]);
 function navigate(event:KeyboardEvent<HTMLButtonElement>,at:number){
  const target=event.key==='ArrowDown'?Math.min(at+1,catalog.units.length-1):event.key==='ArrowUp'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?catalog.units.length-1:null;
  if(target===null)return;event.preventDefault();const id=catalog.units[target].id;setSelected(id);buttons.current.get(id)?.focus();
 }
 const completedReviews=Object.values(progress.reviews).filter(r=>r.completed).length;
 return <div className="curriculum-index">
  <header className="curriculum-heading"><div><h1>Grammar Jepang</h1><p><span className="curriculum-full-subtitle">{catalog.units.length} unit untuk membangun fondasi N5.</span><span className="curriculum-compact-subtitle">{catalog.units.length} unit N5 · N4–N1 belum tersedia.</span></p></div>
   <div className="curriculum-levels" role="group" aria-label="Level JLPT">{catalog.levels.map(level=><button key={level.id} disabled={!level.available} aria-pressed={level.available} aria-label={level.available?level.id:`${level.id} Belum tersedia`}>{level.id}{!level.available&&<small>Belum tersedia</small>}</button>)}</div>
  </header>
  <div className="curriculum-course-progress"><p><strong>{progress.completed}</strong> dari {progress.total} materi selesai<span> · {completedReviews} dari {catalog.reviews.length} review</span></p><progress aria-label="Progres grammar N5" value={progress.completed} max={progress.total}/></div>
  <div className="curriculum-workspace">
   <section className="curriculum-unit-index" aria-label="Indeks unit N5">
    <div className="curriculum-column-heading" aria-hidden="true"><span>Unit</span><span>Materi</span><span>Progres</span></div>
    <div className="curriculum-unit-scroll" ref={index} tabIndex={0} aria-label="Daftar unit N5">
     <ol>{catalog.units.map((u,i)=>{const done=progress.units[u.id],complete=done.completed===done.total;return <li key={u.id}><button ref={el=>{if(el)buttons.current.set(u.id,el);else buttons.current.delete(u.id);}} className="curriculum-unit" aria-label={`Pilih Unit ${String(i+1).padStart(2,'0')}: ${u.title}, ${done.completed} dari ${done.total} materi selesai`} aria-pressed={selected===u.id} aria-controls="curriculum-inspector" onClick={()=>setSelected(u.id)} onKeyDown={e=>navigate(e,i)}>
      <span className="curriculum-unit-identity"><span className="curriculum-unit-number">{String(i+1).padStart(2,'0')}</span><span><strong>{u.title}</strong><span lang="ja" className="learn-japanese">{u.titleJa}</span></span></span>
      <span className="curriculum-unit-count">{done.total} materi</span><span className="curriculum-unit-progress">{done.completed}/{done.total}<span className={`curriculum-completion ${complete?'complete':''}`}>{complete&&<Check size={16}/>}</span></span>
     </button></li>;})}</ol>
    </div>
    <footer className="curriculum-index-footer"><span><Check size={16}/><span>Semua {catalog.units.length} unit terbuka</span></span><button className="text-button" onClick={onKana}>Kenali kana<ArrowRight size={15}/></button></footer>
   </section>
   <aside className="curriculum-inspector" id="curriculum-inspector" aria-label="Pratinjau unit">
    <header><h2>{unit.title}</h2><p>Unit {String(selectedIndex+1).padStart(2,'0')} · {counts.completed}/{counts.total} materi</p></header>
    <div className="curriculum-preview-body" aria-busy={!current&&!error}>
     {error?<div className="curriculum-preview-error" role="alert"><p>Pratinjau belum dapat dimuat.</p><small>{error}</small><button className="secondary-button" onClick={()=>setAttempt(n=>n+1)}>Coba lagi</button></div>:current?<>
      <div className="curriculum-preview-pattern"><Japanese text={grammarPatternWithReadings(current.pattern)} objectiveId={current.id}/></div><h3><LessonText text={current.title} objectiveId={current.id}/></h3>
      {current.example&&<blockquote><Japanese text={current.example.ja} objectiveId={current.id}/></blockquote>}
      <p className="curriculum-preview-description"><LessonText text={current.explanation.match(/^.*?[.!?](?:\s|$)/u)?.[0].trim()??current.explanation} objectiveId={current.id}/></p>
     </>:<p className="curriculum-preview-loading" role="status">Menyiapkan pratinjau…</p>}
    </div>
    <div className="curriculum-preview-actions"><button className="primary-button" disabled={!current} onClick={()=>current&&onLesson(current.id)}>{current?.completed?'Baca kembali':current&&(current.read||counts.completed>0||progress.position?.objectiveId===current.id)?'Lanjutkan materi':'Mulai materi'}<ArrowRight size={17} aria-hidden="true"/></button><button className="secondary-button" onClick={()=>onUnit(unit.id)}><List size={18} aria-hidden="true"/>Lihat {counts.total} materi</button></div>
    {review&&<section className="curriculum-review" data-review-id={review.id} aria-labelledby="curriculum-review-heading">
     <div className="curriculum-review-summary"><RotateCcw size={20} aria-hidden="true"/><div><h3 id="curriculum-review-heading">Review gabungan</h3><p>Unit {reviewUnits[0]}–{reviewUnits.at(-1)} · {review.questionIds.length} soal{progress.reviews[review.id].completed?' · Selesai':''}</p></div></div>
     <button className="secondary-button" onClick={()=>onReview(review.id)}>{reviewAction}<ArrowRight size={18} aria-hidden="true"/></button>
    </section>}
   </aside>
  </div>
 </div>;
}
