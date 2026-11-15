import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronRight, Info, LoaderCircle, Play, RotateCcw } from 'lucide-react';
import type { FsrsSettings, OptimizationJob, StudyDeck } from './study-shared';
import StudyDialog from './StudyDialog';
import './deck-dialogs.css';

const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function DeckSettings({deck,onClose,onSaved}:{deck:StudyDeck;onClose:()=>void;onSaved:(deck:StudyDeck)=>void}){
  const [name,setName]=useState(deck.name),[form,setForm]=useState<FsrsSettings>(structuredClone(deck.settings));
  const [learning,setLearning]=useState(form.learningSteps.join(' ')),[relearning,setRelearning]=useState(form.relearningSteps.join(' ')),[weights,setWeights]=useState(form.weights.map(String));
  const [error,setError]=useState(''),[busy,setBusy]=useState(false),[job,setJob]=useState<OptimizationJob|null>(null),[advanced,setAdvanced]=useState(false);
  const alive=useRef(true),lock=useRef(false),activeJob=useRef<string|null>(null);
  const running=job?.status==='running';
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(activeJob.current)void window.obo.study.cancelOptimization(activeJob.current).catch(()=>{});};},[]);
  useEffect(()=>{
    if(job?.status!=='running')return;let stopped=false;
    const timer=setTimeout(()=>{window.obo.study.optimization(job.id).then(next=>{if(!stopped&&alive.current){setJob(next);if(next.status!=='running')activeJob.current=null;}}).catch(error=>{if(!stopped&&alive.current){setError(message(error));setJob(null);if(activeJob.current)void window.obo.study.cancelOptimization(activeJob.current).catch(()=>{});activeJob.current=null;}});},650);
    return()=>{stopped=true;clearTimeout(timer);};
  },[job]);
  async function run(operation:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await operation();}catch(error){if(alive.current)setError(message(error));}finally{lock.current=false;if(alive.current)setBusy(false);}}
  function setNumber(key:keyof FsrsSettings,value:string){setForm(old=>({...old,[key]:value===''&&key==='reviewsPerDay'?null:Number(value)}));}
  function replaceSettings(value:FsrsSettings){setForm(structuredClone(value));setLearning(value.learningSteps.join(' '));setRelearning(value.relearningSteps.join(' '));setWeights(value.weights.map(String));}
  async function save(event:FormEvent){
    event.preventDefault();if(running)return;
    await run(async()=>{
      const values=weights.map(Number);
      if(values.length!==34||weights.some(value=>!value.trim())||values.some(value=>!Number.isFinite(value))){setAdvanced(true);throw new Error('Isi seluruh 34 bobot dengan angka yang valid.');}
      const result=await window.obo.study.updateDeck(deck.id,{name:name.trim(),settings:{...form,learningSteps:learning.trim().split(/\s+/).filter(Boolean),relearningSteps:relearning.trim().split(/\s+/).filter(Boolean),weights:values}});
      if(alive.current){onSaved(result);onClose();}
    });
  }
  return <StudyDialog title="Pengaturan dek" className="focus-deck-settings" wide onClose={()=>!busy&&onClose()}>
    <form onSubmit={event=>void save(event)}>
      <div className="study-dialog-scroll focus-settings-body">
        <fieldset className="study-settings-fields" disabled={busy||running}>
          <label className="study-field deck-name-field">Nama dek<input required maxLength={120} value={name} onChange={event=>setName(event.target.value)}/></label>
          <section className="deck-settings-group"><h3>Jadwal harian</h3><div className="deck-daily-grid">
            <label className="study-field">Retensi yang diinginkan (%)<input type="number" required min="1" max="99" step="1" value={Math.round(form.desiredRetention*100)} onChange={event=>setForm({...form,desiredRetention:Number(event.target.value)/100})}/></label>
            <label className="study-field">Kartu baru per hari<input type="number" required min="0" max="10000" value={form.newCardsPerDay} onChange={event=>setNumber('newCardsPerDay',event.target.value)}/></label>
            <label className="study-field">Pengulangan per hari<input type="number" min="0" max="100000" placeholder="Tanpa batas" value={form.reviewsPerDay??''} onChange={event=>setNumber('reviewsPerDay',event.target.value)}/></label>
          </div></section>
          <section className="deck-settings-group"><h3>Ritme belajar</h3><div className="study-form-grid deck-learning-grid">
            <label className="study-field">Langkah belajar<input value={learning} onChange={event=>setLearning(event.target.value)} placeholder="1m 10m"/></label>
            <label className="study-field">Langkah belajar ulang<input value={relearning} onChange={event=>setRelearning(event.target.value)} placeholder="10m"/></label>
          </div><p className="deck-field-help">Pisahkan langkah dengan spasi; satuan m, h, d. Kosong = tanpa langkah.</p>
          <div className="deck-day-row"><label className="study-field">Awal hari belajar (jam lokal)<input type="number" required min="0" max="23" value={form.dayStartHour} onChange={event=>setNumber('dayStartHour',event.target.value)}/></label><label className="study-checkbox"><input type="checkbox" checked={form.enableFuzz} onChange={event=>setForm({...form,enableFuzz:event.target.checked})}/>Variasikan sedikit interval (fuzz)</label></div></section>
          <div className="deck-advanced"><button type="button" className="deck-advanced-trigger" aria-label="Interval & 34 bobot FSRS" aria-expanded={advanced} aria-controls="deck-advanced-fields" onClick={()=>setAdvanced(!advanced)}><ChevronRight size={17} className={advanced?'expanded':''}/><span><strong>Interval & 34 bobot FSRS</strong><small>Interval maksimum {form.maximumInterval.toLocaleString('id-ID')} hari dan 34 bobot.</small></span></button>
            {advanced&&<div id="deck-advanced-fields"><label className="study-field">Interval maksimum (hari)<input type="number" required min="1" max="36500" value={form.maximumInterval} onChange={event=>setNumber('maximumInterval',event.target.value)}/></label><div className="study-weights">{weights.map((value,index)=><label className="study-field" key={index}>w{index}<input type="number" required step="any" value={value} onChange={event=>setWeights(old=>old.map((item,i)=>i===index?event.target.value:item))}/></label>)}</div><button type="button" className="text-button" onClick={()=>void run(async()=>{const defaults=await window.obo.study.defaults();if(alive.current)setWeights(defaults.weights.map(String));})}><RotateCcw size={15}/>Pulihkan bobot bawaan</button></div>}
          </div>
        </fieldset>
        <section className="deck-optimization" aria-label="Optimasi lokal"><div className="deck-optimization-heading"><div><h3>Optimasi lokal</h3><p>Gunakan riwayat review di komputer ini.</p></div>{!running&&job?.status!=='completed'&&<button className="secondary-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const next=await window.obo.study.optimize(deck.id);if(alive.current){setJob(next);activeJob.current=next.status==='running'?next.id:null;}else if(next.status==='running')void window.obo.study.cancelOptimization(next.id).catch(()=>{});})}><Play size={14}/>Mulai optimasi lokal</button>}</div>
          <p className="deck-field-help">Simpan perubahan pengaturan sebelum memulai optimasi.</p>
          {job&&<div className="deck-optimization-state"><p role="status">{job.message}</p>{running&&<><progress aria-label="Progres optimasi" max={1} value={job.progress>1?job.progress/100:job.progress}/><button className="text-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const next=await window.obo.study.cancelOptimization(job.id);activeJob.current=null;if(alive.current)setJob(next);})}>Batalkan optimasi</button></>}
          {job.status==='completed'&&job.weights&&<><p>34 bobot hasil optimasi siap ditinjau. Terapkan untuk ulasan berikutnya.</p><details><summary>Lihat bobot hasil optimasi</summary><div className="study-weight-preview">{job.weights.map((value,index)=><span key={index}>w{index}: {value.toFixed(6)}</span>)}</div></details><div className="deck-optimization-actions"><button className="secondary-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const result=await window.obo.study.applyOptimization(job.id);if(alive.current){onSaved(result);replaceSettings(result.settings);setName(result.name);setJob({...job,status:'applied',message:'Bobot hasil optimasi telah diterapkan.'});}})}>Terapkan bobot hasil optimasi</button><button className="text-button" type="button" disabled={busy} onClick={()=>{setJob(null);setError('');}}>Buang hasil optimasi</button></div></>}
          </div>}
        </section>
        <button className="text-button deck-reset" type="button" disabled={busy||running} onClick={()=>void run(async()=>{const defaults=await window.obo.study.defaults();if(alive.current)replaceSettings(defaults);})}><RotateCcw size={16}/>Pulihkan pengaturan bawaan</button>
        <p className="deck-settings-notice"><Info size={17}/><span>Perubahan berlaku untuk ulasan berikutnya. Kartu yang ada tidak dijadwalkan ulang sekaligus.</span></p>
        {error&&<p className="study-error" role="alert">{error}</p>}
      </div>
      <footer><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>Tutup</button><button className="primary-button" disabled={busy||running||!name.trim()}>{busy?<><LoaderCircle size={16} className="spin"/>Menyimpan…</>:'Simpan pengaturan'}</button></footer>
    </form>
  </StudyDialog>;
}
