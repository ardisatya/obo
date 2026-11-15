import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowRight,Check} from 'lucide-react';
import type {LearnLesson,LearnProgress,LearnUnitDetail} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {grammarPatternWithReadings} from './learn-pattern';
import './unit-workspace.css';
type Props={detail:LearnUnitDetail;progress:LearnProgress;onLesson:(id:string)=>void};

export default function LearnUnit({detail,progress,onLesson}:Props){
 const {unit,objectives}=detail;
 const saved=progress.position?.objectiveId;
 const [selected,setSelected]=useState(()=>saved&&unit.objectiveIds.includes(saved)?saved:unit.objectiveIds.find(id=>!progress.objectives[id].completed)??unit.objectiveIds[0]);
 const [preview,setPreview]=useState<LearnLesson|null>(null),[error,setError]=useState(''),[retry,setRetry]=useState(0);
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const objective=objectives.find(o=>o.id===selected)!,ordinal=objectives.findIndex(o=>o.id===selected)+1,done=progress.objectives[selected];
 const counts=progress.units[unit.id],current=preview?.id===selected?preview:null;
 useEffect(()=>{
  let alive=true;setPreview(null);setError('');
  window.obo.learn.previewLesson(progress.courseId,selected).then(data=>{
   if(!alive)return;if(data.id!==selected||data.unitId!==unit.id)throw Error('Pratinjau tidak sesuai dengan materi yang dipilih.');setPreview(data);
  }).catch(error=>{if(alive)setError(String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,''));});
  return()=>{alive=false;};
 },[progress.courseId,selected,unit.id,retry]);
 useEffect(()=>{rows.current.get(selected)?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});},[]);
 function selectByKey(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==='ArrowDown'?Math.min(index+1,objectives.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?objectives.length-1:null;
  if(next===null)return;event.preventDefault();const id=objectives[next].id;setSelected(id);rows.current.get(id)?.focus();
 }
 return <div className="unit-workspace">
  <header className="unit-heading"><div><h1>{unit.title}</h1><p className="learn-japanese" lang="ja">{unit.titleJa}</p></div><div className="unit-progress"><span>{counts.completed} dari {counts.total} materi selesai</span><progress aria-label="Progres unit" value={counts.completed} max={counts.total}/></div></header>
  <div className="unit-grammar" role="region" aria-label="Grammar unit">
   <section className="unit-objective-scroll" aria-label="Daftar grammar unit" tabIndex={0}><ol>{objectives.map((o,index)=>{const complete=progress.objectives[o.id].completed;return <li key={o.id}><button className="unit-objective" ref={el=>{if(el)rows.current.set(o.id,el);else rows.current.delete(o.id);}} aria-label={`Pilih materi ${index+1}: ${o.title}. ${complete?'Selesai':'Belum selesai'}${o.track==='bridge'?'. Jembatan':''}`} aria-pressed={selected===o.id} aria-controls="unit-lesson-preview" onClick={()=>setSelected(o.id)} onKeyDown={e=>selectByKey(e,index)}><span className="unit-objective-number">{String(index+1).padStart(2,'0')}</span><span className="unit-objective-label"><strong><LessonText text={o.title} objectiveId={o.id}/></strong><span className="learn-japanese" lang="ja"><Japanese text={grammarPatternWithReadings(o.pattern)} objectiveId={o.id}/></span>{o.track==='bridge'&&<span className="learn-badge">Jembatan</span>}</span><span className={`unit-objective-status ${complete?'complete':''}`}>{complete?<><Check size={16}/><span>Selesai</span></>:<span>{selected===o.id?'Dipilih':'Belum selesai'}</span>}</span></button></li>;})}</ol></section>
   <section className="unit-preview" id="unit-lesson-preview" aria-label="Pratinjau materi">
    <div className="unit-preview-scroll" aria-busy={!current&&!error} tabIndex={0} aria-label="Isi pratinjau materi"><h2 className="unit-preview-title"><LessonText text={objective.title} objectiveId={objective.id}/></h2><p className="unit-preview-meta">Materi {String(ordinal).padStart(2,'0')} dari {objectives.length} · {done.completed?'Selesai':'Belum selesai'}{objective.track==='bridge'&&<span className="learn-badge">Jembatan</span>}</p>
     {error?<div className="unit-preview-error" role="alert"><p>Pratinjau belum dapat dimuat.</p><small>{error}</small><button className="secondary-button" onClick={()=>setRetry(n=>n+1)}>Coba lagi</button></div>:current?<><div className="unit-preview-pattern"><Japanese text={grammarPatternWithReadings(current.pattern)} objectiveId={current.id}/></div><div className="unit-preview-formation"><strong>Bentuk:</strong><span><Japanese text={current.formation} objectiveId={current.id}/></span></div>{current.examples[0]&&<blockquote className="unit-preview-example"><Japanese text={current.examples[0].ja} objectiveId={current.id}/><p>{current.examples[0].translation}</p></blockquote>}<p className="unit-preview-explanation"><LessonText text={current.explanation.match(/^.*?[.!?](?:\s|$)/u)?.[0].trim()??current.explanation} objectiveId={current.id}/></p></>:<div className="unit-preview-loading" role="status">Menyiapkan pratinjau…</div>}
    </div>
    <footer className="unit-preview-actions"><button className="primary-button" disabled={!current} onClick={()=>current&&onLesson(current.id)}>Buka materi<ArrowRight size={17}/></button><p>Baca penjelasan, lalu jawab {current?.questionCount??3} soal.</p></footer>
   </section>
  </div>

 </div>;
}
