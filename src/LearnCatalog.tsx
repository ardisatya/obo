import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowRight,Check,List,RotateCcw} from 'lucide-react';
import type {LearnCatalog as Catalog,LearnUnitPreview} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {grammarPatternWithReadings} from './learn-pattern';
import {useLanguage} from './language';
import {prefersReducedMotion,useDelayedFlag,type SlideDirection} from './motion';
import './curriculum-index.css';

type Props={catalog:Catalog;initialPreview?:LearnUnitPreview|null;onUnit:(id:string)=>void;onLesson:(id:string)=>void;onReview:(id:string)=>void;onKana:()=>void};
const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
export function initialCatalogUnit(catalog:Catalog){
 const position=catalog.progress.position;
 return position?.unitId??catalog.reviews.find(r=>r.id===position?.reviewId)?.unitIds.at(-1)??catalog.units.find(u=>catalog.progress.units[u.id].completed<catalog.progress.units[u.id].total)?.id??catalog.units[0].id;
}
export default function LearnCatalog({catalog,initialPreview,onUnit,onLesson,onReview,onKana}:Props){
 const {t,language}=useLanguage();
 const level=catalog.courseId==='jlpt-n4'?'N4':'N5';
 const availableLevels=catalog.levels.filter(item=>item.available);
 const [selected,setSelected]=useState(()=>initialCatalogUnit(catalog));
 const matchedInitial=initialPreview&&initialPreview.unit.id===selected?initialPreview:null;
 const [preview,setPreview]=useState<LearnUnitPreview|null>(matchedInitial),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 const [shown,setShown]=useState<{unitId:string;current:LearnUnitPreview['current'];dir:SlideDirection}|null>(()=>matchedInitial?{unitId:matchedInitial.unit.id,current:matchedInitial.current,dir:'fade'}:null);
 const [leaving,setLeaving]=useState<{unitId:string;current:LearnUnitPreview['current'];dir:SlideDirection}|null>(null);
 const index=useRef<HTMLDivElement>(null),buttons=useRef(new Map<string,HTMLButtonElement>()),leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),skipInitialFetch=useRef(Boolean(matchedInitial));
 const unit=catalog.units.find(u=>u.id===selected)??catalog.units[0],progress=catalog.progress,counts=progress.units[unit.id];
 const selectedIndex=catalog.units.findIndex(u=>u.id===unit.id),review=catalog.reviews[Math.floor(selectedIndex/5)];
 const current=preview?.unit.id===unit.id?preview.current:null;
 const pending=!current&&!error;
 const showLoading=useDelayedFlag(pending,120);
 const reviewUnits=review?.unitIds.map(id=>id.slice(1))??[];
 const reviewAction=review&&progress.reviews[review.id].completed?t("Buka review","Open review"):review?.id===progress.position?.reviewId?t("Lanjutkan review","Resume review"):t("Mulai review","Start review");
 if(current){
  if(!shown){
   setShown({unitId:unit.id,current,dir:'fade'});
  }else if(shown.unitId!==unit.id){
   const prevIndex=catalog.units.findIndex(u=>u.id===shown.unitId);
   const dir:SlideDirection=selectedIndex>=prevIndex?'forward':'back';
   setLeaving(prefersReducedMotion()?null:{...shown,dir});
   setShown({unitId:unit.id,current,dir});
  }else if(shown.current!==current){
   setShown({...shown,current});
  }
 }else if((error||showLoading)&&leaving){
  setLeaving(null);
 }
 useEffect(()=>{
  if(!leaving)return;
  clearTimeout(leaveTimer.current);
  leaveTimer.current=setTimeout(()=>setLeaving(null),180);
  return()=>clearTimeout(leaveTimer.current);
 },[leaving]);
 useEffect(()=>{
  if(skipInitialFetch.current){skipInitialFetch.current=false;return;}
  let alive=true;setError('');
  window.obo.learn.previewUnit(catalog.courseId,unit.id).then(data=>{if(alive)setPreview(data);}).catch(error=>{if(alive)setError(message(error));});
  return()=>{alive=false;};
 },[catalog.courseId,unit.id,attempt,language]);
 useEffect(()=>{const button=buttons.current.get(selected);if(button&&index.current){const top=button.offsetTop,bottom=top+button.offsetHeight;if(top<index.current.scrollTop)index.current.scrollTop=top;else if(bottom>index.current.scrollTop+index.current.clientHeight)index.current.scrollTop=bottom-index.current.clientHeight;}},[]);
 function navigate(event:KeyboardEvent<HTMLButtonElement>,at:number){
  const target=event.key==='ArrowDown'?Math.min(at+1,catalog.units.length-1):event.key==='ArrowUp'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?catalog.units.length-1:null;
  if(target===null)return;event.preventDefault();const id=catalog.units[target].id;setSelected(id);buttons.current.get(id)?.focus();
 }
 const activePreview=error||showLoading?null:shown;
 const activeItem=activePreview?.current??null;
 return <div className="curriculum-index">
  <header className="curriculum-heading"><div><h1>{t('Grammar Jepang','Japanese Grammar')}</h1><p>{level==='N4'&&catalog.units.length<20?t(`${catalog.units.length} unit ${level} tersedia (pratinjau bertahap).`,`${catalog.units.length} ${level} ${catalog.units.length===1?'unit':'units'} available (preview).`):t(`${catalog.units.length} unit ${level} tersedia.`,`${catalog.units.length} ${level} ${catalog.units.length===1?'unit':'units'} available.`)}</p></div>
   {availableLevels.length<2&&<div className="curriculum-levels" role="group" aria-label={t('Level JLPT','JLPT level')}>{catalog.levels.map(item=><button key={item.id} disabled={!item.available} aria-pressed={item.id===level} aria-label={item.available?item.id:t(`${item.id} Belum tersedia`,`${item.id} Unavailable`)}>{item.id}{!item.available&&<small>{t('Belum tersedia','Unavailable')}</small>}</button>)}</div>}
  </header>
  <div className="learn-course-progress curriculum-course-progress"><p><strong>{progress.completed}</strong> {t(`dari ${progress.total} materi selesai`,`of ${progress.total} lessons completed`)}</p><progress aria-label={t(`Progres grammar ${level}`,`${level} grammar progress`)} value={progress.completed} max={progress.total}/></div>
  <div className="curriculum-workspace">
   <section className="curriculum-unit-index" aria-label={t(`Indeks unit ${level}`,`${level} unit index`)}>
    <div className="curriculum-column-heading" aria-hidden="true"><span>Unit</span><span>{t("Materi","Lessons")}</span><span>{t("Progres","Progress")}</span></div>
    <div className="curriculum-unit-scroll" ref={index} tabIndex={0} aria-label={t(`Daftar unit ${level}`,`${level} unit list`)}>
     <ol>{catalog.units.map((u,i)=>{const done=progress.units[u.id],complete=done.completed===done.total,number=u.id.slice(1),enUnitLessons=done.total===1?'lesson':'lessons';return <li key={u.id}><button ref={el=>{if(el)buttons.current.set(u.id,el);else buttons.current.delete(u.id);}} className="curriculum-unit" aria-label={t(`Pilih Unit ${number}: ${u.title}, ${done.completed} dari ${done.total} materi selesai`,`Select Unit ${number}: ${u.title}, ${done.completed} of ${done.total} ${enUnitLessons} completed`)} aria-pressed={selected===u.id} aria-controls="curriculum-inspector" onClick={()=>setSelected(u.id)} onKeyDown={e=>navigate(e,i)}>
      <span className="curriculum-unit-identity"><span className="curriculum-unit-number">{number}</span><span><strong>{u.title}</strong><span lang="ja" className="learn-japanese">{u.titleJa}</span></span></span>
      <span className="curriculum-unit-count">{t(`${done.total} materi`,`${done.total} ${enUnitLessons}`)}</span><span className="curriculum-unit-progress">{done.completed}/{done.total}<span className={`curriculum-completion ${complete?'complete':''}`}>{complete&&<Check size={16}/>}</span></span>
     </button></li>;})}</ol>
    </div>
    {level==='N5'&&<footer className="curriculum-index-footer"><span><Check size={16}/><span>{t(`Semua ${catalog.units.length} unit terbuka`,`All ${catalog.units.length} units are open`)}</span></span><button className="text-button" onClick={onKana}>{t('Kenali kana','Learn kana')}<ArrowRight size={15}/></button></footer>}
   </section>
   <aside className="curriculum-inspector" id="curriculum-inspector" aria-label={t("Pratinjau unit","Unit preview")}>
    <header><h2>{unit.title}</h2><p>Unit {unit.id.slice(1)} · {counts.completed}/{counts.total} {t('materi',counts.total===1?'lesson':'lessons')}</p></header>
    <div className="curriculum-preview-body" aria-busy={pending}>
     {error?<div className="curriculum-preview-error" role="alert"><p>{t("Pratinjau belum dapat dimuat.","Could not load the preview.")}</p><small>{error}</small><button className="secondary-button" onClick={()=>setAttempt(n=>n+1)}>{t("Coba lagi","Try again")}</button></div>:activePreview?<div className="curriculum-preview-stack">
      {leaving&&<div key={`leave:${leaving.unitId}`} className="curriculum-preview-pane is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>
       <div className="curriculum-preview-ghost-pattern"><Japanese text={grammarPatternWithReadings(leaving.current.pattern)} objectiveId={leaving.current.id}/></div><h3><LessonText text={leaving.current.title} objectiveId={leaving.current.id}/></h3>
       {leaving.current.example&&<blockquote><Japanese text={leaving.current.example.ja} objectiveId={leaving.current.id}/></blockquote>}
       <p className="curriculum-preview-description"><LessonText text={leaving.current.explanation.match(/^.*?[.!?](?:\s|$)/u)?.[0].trim()??leaving.current.explanation} objectiveId={leaving.current.id}/></p>
      </div>}
      <div key={activePreview.unitId} className="curriculum-preview-pane" data-dir={activePreview.dir}>
       <div className="curriculum-preview-pattern"><Japanese text={grammarPatternWithReadings(activePreview.current.pattern)} objectiveId={activePreview.current.id}/></div><h3><LessonText text={activePreview.current.title} objectiveId={activePreview.current.id}/></h3>
       {activePreview.current.example&&<blockquote><Japanese text={activePreview.current.example.ja} objectiveId={activePreview.current.id}/></blockquote>}
       <p className="curriculum-preview-description"><LessonText text={activePreview.current.explanation.match(/^.*?[.!?](?:\s|$)/u)?.[0].trim()??activePreview.current.explanation} objectiveId={activePreview.current.id}/></p>
      </div>
     </div>:showLoading?<p className="curriculum-preview-loading" role="status">{t("Menyiapkan pratinjau…","Loading preview…")}</p>:null}
    </div>
    <div className="curriculum-preview-actions"><button className="primary-button" disabled={!current} data-pending={pending&&!showLoading||undefined} onClick={()=>current&&onLesson(current.id)}>{activeItem?.completed?t("Baca kembali","Read again"):activeItem&&(activeItem.read||counts.completed>0||progress.position?.objectiveId===activeItem.id)?t("Lanjutkan materi","Resume lesson"):t("Mulai materi","Start lesson")}<ArrowRight size={17} aria-hidden="true"/></button><button className="secondary-button" onClick={()=>onUnit(unit.id)}><List size={18} aria-hidden="true"/>{t(`Lihat ${counts.total} materi`,`View ${counts.total} ${counts.total===1?'lesson':'lessons'}`)}</button></div>
    {review&&<section className="curriculum-review" data-review-id={review.id} aria-labelledby="curriculum-review-heading">
     <div className="curriculum-review-summary"><RotateCcw size={20} aria-hidden="true"/><div><h3 id="curriculum-review-heading">{t("Review gabungan","Cumulative review")}</h3><p>Unit {reviewUnits[0]}–{reviewUnits.at(-1)} · {review.questionIds.length} {t('soal','questions')}{progress.reviews[review.id].completed?t(" · Selesai"," · Complete"):''}</p></div></div>
     <button className="secondary-button" onClick={()=>onReview(review.id)}>{reviewAction}<ArrowRight size={18} aria-hidden="true"/></button>
    </section>}
   </aside>
  </div>
 </div>;
}
