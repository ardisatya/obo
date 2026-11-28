import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowRight,Check,RotateCcw} from 'lucide-react';
import type {LearnLesson,LearnProgress,LearnUnitDetail} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {grammarPatternWithReadings} from './learn-pattern';
import './unit-workspace.css';
import {useLanguage} from './language';
import {prefersReducedMotion,useDelayedFlag,type SlideDirection} from './motion';
type Props={detail:LearnUnitDetail;progress:LearnProgress;onLesson:(id:string)=>void;onUnitReview?:(reviewId:string)=>void};

export default function LearnUnit({detail,progress,onLesson,onUnitReview}:Props){
 const {t,language}=useLanguage();
 const {unit,objectives}=detail;
 const saved=progress.position?.objectiveId;
 const [selected,setSelected]=useState(()=>saved&&unit.objectiveIds.includes(saved)?saved:unit.objectiveIds.find(id=>!progress.objectives[id].completed)??unit.objectiveIds[0]);
 const [preview,setPreview]=useState<LearnLesson|null>(null),[error,setError]=useState(''),[retry,setRetry]=useState(0);
 const [shown,setShown]=useState<{lesson:LearnLesson;dir:SlideDirection}|null>(null);
 const [leaving,setLeaving]=useState<{lesson:LearnLesson;dir:SlideDirection}|null>(null);
 const rows=useRef(new Map<string,HTMLButtonElement>()),previewScroll=useRef<HTMLDivElement>(null),leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const objective=objectives.find(o=>o.id===selected)!,ordinal=objectives.findIndex(o=>o.id===selected)+1,done=progress.objectives[selected];
 const counts=progress.units[unit.id],current=preview?.id===selected?preview:null;
 const pending=!current&&!error;
 const showLoading=useDelayedFlag(pending,120);
 if(current){
  if(!shown){
   setShown({lesson:current,dir:'fade'});
  }else if(shown.lesson.id!==current.id){
   const prevIndex=objectives.findIndex(o=>o.id===shown.lesson.id);
   const dir:SlideDirection=(ordinal-1)>=prevIndex?'forward':'back';
   setLeaving(prefersReducedMotion()?null:{...shown,dir});
   setShown({lesson:current,dir});
  }else if(shown.lesson!==current){
   setShown({...shown,lesson:current});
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
  if(shown?.lesson.id===selected)previewScroll.current?.scrollTo({top:0,behavior:'auto'});
 },[shown?.lesson.id,selected]);
 useEffect(()=>{
  let alive=true;setError('');
  window.obo.learn.previewLesson(progress.courseId,selected).then(data=>{
   if(!alive)return;if(data.id!==selected||data.unitId!==unit.id)throw Error('Pratinjau tidak sesuai dengan materi yang dipilih.');setPreview(data);
  }).catch(error=>{if(alive)setError(String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,''));});
  return()=>{alive=false;};
 },[progress.courseId,selected,unit.id,retry,language]);
 useEffect(()=>{rows.current.get(selected)?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});},[]);
 function selectByKey(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==='ArrowDown'?Math.min(index+1,objectives.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?objectives.length-1:null;
  if(next===null)return;event.preventDefault();const id=objectives[next].id;setSelected(id);rows.current.get(id)?.focus();
 }
 const activePreview=error||showLoading?null:shown;
 const renderLessonBody=(lesson:LearnLesson,ghost=false)=>{
  const previewExample=(lesson.teaching?.version===2&&lesson.teaching.meaningPage&&'example' in lesson.teaching.meaningPage?lesson.teaching.meaningPage.example:undefined)??lesson.examples[0];
  const showFormation=!!lesson.formation.trim()&&lesson.formation.trim()!==lesson.pattern.trim();
  return <><div className={ghost?'unit-preview-ghost-pattern':'unit-preview-pattern'}><Japanese text={grammarPatternWithReadings(lesson.pattern)} objectiveId={lesson.id}/></div>{showFormation&&<div className="unit-preview-formation"><strong>{t("Bentuk:","Formation:")}</strong><span><Japanese text={lesson.formation} objectiveId={lesson.id}/></span></div>}{previewExample&&<blockquote className="unit-preview-example"><Japanese text={previewExample.ja} objectiveId={lesson.id}/><p>{previewExample.translation}</p></blockquote>}<p className="unit-preview-explanation"><LessonText text={lesson.explanation.match(/^.*?[.!?](?:\s|$)/u)?.[0].trim()??lesson.explanation} objectiveId={lesson.id}/></p></>;
 };
 return <div className="unit-workspace">
  <header className="unit-heading"><div><h1>{unit.title}</h1><p className="learn-japanese" lang="ja">{unit.titleJa}</p></div><div className="unit-progress"><span>{t(`${counts.completed} dari ${counts.total} materi selesai`,`${counts.completed} of ${counts.total} lessons completed`)}</span><progress aria-label={t("Progres unit","Unit progress")} value={counts.completed} max={counts.total}/></div></header>
  <div className="unit-grammar" role="region" aria-label="Grammar unit">
   <div className="unit-objective-column">
    <section className="unit-objective-scroll" aria-label={t("Daftar grammar unit","Grammar lessons in this unit")} tabIndex={0}><ol>{objectives.map((o,index)=>{const complete=progress.objectives[o.id].completed;return <li key={o.id}><button className="unit-objective" ref={el=>{if(el)rows.current.set(o.id,el);else rows.current.delete(o.id);}} aria-label={`${t('Pilih materi','Select lesson')} ${index+1}: ${o.title}. ${complete?t('Selesai','Complete'):t('Belum selesai','Incomplete')}${o.track==='bridge'?t('. Jembatan','. Bridge'):''}`} aria-pressed={selected===o.id} aria-controls="unit-lesson-preview" onClick={()=>setSelected(o.id)} onKeyDown={e=>selectByKey(e,index)}><span className="unit-objective-number">{String(index+1).padStart(2,'0')}</span><span className="unit-objective-label"><strong><LessonText text={o.title} objectiveId={o.id}/></strong><span className="learn-japanese" lang="ja"><Japanese text={grammarPatternWithReadings(o.pattern)} objectiveId={o.id}/></span>{o.track==='bridge'&&<span className="learn-badge">{t("Jembatan","Bridge")}</span>}</span><span className={`unit-objective-status ${complete?'complete':''}`}>{complete?<><Check size={16}/><span>{t("Selesai","Complete")}</span></>:<span>{selected===o.id?t("Dipilih","Selected"):t("Belum selesai","Incomplete")}</span>}</span></button></li>;})}</ol></section>
    {detail.unitReview&&onUnitReview&&(()=>{
     const review=detail.unitReview,state=progress.unitReviews?.[review.id];
     const inProgress=progress.position?.reviewId===review.id&&!state?.completed;
     const action=state?.completed?t('Buka','Open'):inProgress?t('Lanjutkan','Resume'):t('Mulai','Start');
     const status=state?.completed?t(`Terakhir ${state.latest}% · Terbaik ${state.best}%`,`Latest ${state.latest}% · Best ${state.best}%`):inProgress?t('Sedang berlangsung','In progress'):t('Belum dicoba','Not tried yet');
     return <section className="unit-mini-review" data-unit-review-id={review.id} aria-labelledby="unit-mini-review-heading">
      <div className="unit-mini-review-summary"><RotateCcw size={19} aria-hidden="true"/><div><h2 id="unit-mini-review-heading">{t(`Mini-review Unit ${unit.id.slice(1)}`,`Unit ${unit.id.slice(1)} mini-review`)}</h2><p>{t(`${review.questionCount} soal campur`,`${review.questionCount} mixed questions`)} · {status}</p></div></div>
      <button className="secondary-button" aria-label={t(`${action} mini-review Unit ${unit.id.slice(1)}`,`${action} Unit ${unit.id.slice(1)} mini-review`)} onClick={()=>onUnitReview(review.id)}>{action}<ArrowRight size={16} aria-hidden="true"/></button>
     </section>;
    })()}
   </div>
   <section className="unit-preview" id="unit-lesson-preview" aria-label={t("Pratinjau materi","Lesson preview")}>
    <div ref={previewScroll} className="unit-preview-scroll" aria-busy={pending} tabIndex={0} aria-label={t("Isi pratinjau materi","Lesson preview content")}><h2 className="unit-preview-title"><LessonText text={objective.title} objectiveId={objective.id}/></h2><p className="unit-preview-meta">{t(`Materi ${String(ordinal).padStart(2,'0')} dari ${objectives.length}`,`Lesson ${String(ordinal).padStart(2,'0')} of ${objectives.length}`)} · {done.completed?t("Selesai","Complete"):t("Belum selesai","Incomplete")}{objective.track==='bridge'&&<span className="learn-badge">{t("Jembatan","Bridge")}</span>}</p>
     {error?<div className="unit-preview-error" role="alert"><p>{t("Pratinjau belum dapat dimuat.","Could not load the preview.")}</p><small>{error}</small><button className="secondary-button" onClick={()=>setRetry(n=>n+1)}>{t("Coba lagi","Try again")}</button></div>:activePreview?<div className="unit-preview-stack">
      {leaving&&<div key={`leave:${leaving.lesson.id}`} className="unit-preview-pane is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>{renderLessonBody(leaving.lesson,true)}</div>}
      <div key={activePreview.lesson.id} className="unit-preview-pane" data-dir={activePreview.dir}>{renderLessonBody(activePreview.lesson)}</div>
     </div>:showLoading?<div className="unit-preview-loading" role="status">{t("Menyiapkan pratinjau…","Loading preview…")}</div>:null}
    </div>
    <footer className="unit-preview-actions"><button className="primary-button" disabled={!current} data-pending={pending&&!showLoading||undefined} onClick={()=>current&&onLesson(current.id)}>{t("Buka materi","Open lesson")}<ArrowRight size={17}/></button><p>{t(`Baca penjelasan, lalu jawab ${(activePreview?.lesson??current)?.questionCount??3} soal.`,`Read the explanation, then answer ${(activePreview?.lesson??current)?.questionCount??3} questions.`)}</p></footer>
   </section>
  </div>

 </div>;
}
