import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronRight, Info, LoaderCircle, Play, RotateCcw } from 'lucide-react';
import type { FsrsSettings, OptimizationJob, StudyDeck } from './study-shared';
import StudyDialog from './StudyDialog';
import './deck-dialogs.css';

export default function DeckSettings({deck,onClose,onSaved}:{deck:StudyDeck;onClose:()=>void;onSaved:(deck:StudyDeck)=>void}){
  const { t, language } = useLanguage();
  const [name,setName]=useState(deck.name),[form,setForm]=useState<FsrsSettings>(structuredClone(deck.settings));
  const [learning,setLearning]=useState(form.learningSteps.join(' ')),[relearning,setRelearning]=useState(form.relearningSteps.join(' ')),[weights,setWeights]=useState(form.weights.map(String));
  const [error,setError]=useState(''),[busy,setBusy]=useState(false),[job,setJob]=useState<OptimizationJob|null>(null),[advanced,setAdvanced]=useState(false);
  const alive=useRef(true),lock=useRef(false),activeJob=useRef<string|null>(null);
  const running=job?.status==='running';
  const maximumInterval=form.maximumInterval.toLocaleString(language==='id'?'id-ID':'en-US');
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(activeJob.current)void window.obo.study.cancelOptimization(activeJob.current).catch(()=>{});};},[]);
  useEffect(()=>{
    if(job?.status!=='running')return;let stopped=false;
    const timer=setTimeout(()=>{window.obo.study.optimization(job.id).then(next=>{if(!stopped&&alive.current){setJob(next);if(next.status!=='running')activeJob.current=null;}}).catch(error=>{if(!stopped&&alive.current){setError(readMessage(error));setJob(null);if(activeJob.current)void window.obo.study.cancelOptimization(activeJob.current).catch(()=>{});activeJob.current=null;}});},650);
    return()=>{stopped=true;clearTimeout(timer);};
  },[job]);
  async function run(operation:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await operation();}catch(error){if(alive.current)setError(readMessage(error));}finally{lock.current=false;if(alive.current)setBusy(false);}}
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
  return <StudyDialog title={t('Pengaturan dek', 'Deck settings')} className="focus-deck-settings" wide onClose={()=>!busy&&onClose()}>
    <form onSubmit={event=>void save(event)}>
      <div className="study-dialog-scroll focus-settings-body">
        <fieldset className="study-settings-fields" disabled={busy||running}>
          <label className="study-field deck-name-field">{t('Nama dek', 'Deck name')}<input required maxLength={120} value={name} onChange={event=>setName(event.target.value)}/></label>
          <section className="deck-settings-group"><h3>{t('Jadwal harian', 'Daily schedule')}</h3><div className="deck-daily-grid">
            <label className="study-field">{t('Retensi yang diinginkan (%)', 'Desired retention (%)')}<input type="number" required min="1" max="99" step="1" value={Math.round(form.desiredRetention*100)} onChange={event=>setForm({...form,desiredRetention:Number(event.target.value)/100})}/></label>
            <label className="study-field">{t('Kartu baru per hari', 'New cards per day')}<input type="number" required min="0" max="10000" value={form.newCardsPerDay} onChange={event=>setNumber('newCardsPerDay',event.target.value)}/></label>
            <label className="study-field">{t('Pengulangan per hari', 'Reviews per day')}<input type="number" min="0" max="100000" placeholder={t('Tanpa batas', 'Unlimited')} value={form.reviewsPerDay??''} onChange={event=>setNumber('reviewsPerDay',event.target.value)}/></label>
          </div></section>
          <section className="deck-settings-group"><h3>{t('Ritme belajar', 'Learning steps')}</h3><div className="study-form-grid deck-learning-grid">
            <label className="study-field">{t('Langkah belajar', 'Learning steps')}<input value={learning} onChange={event=>setLearning(event.target.value)} placeholder="1m 10m"/></label>
            <label className="study-field">{t('Langkah belajar ulang', 'Relearning steps')}<input value={relearning} onChange={event=>setRelearning(event.target.value)} placeholder="10m"/></label>
          </div><p className="deck-field-help">{t('Pisahkan langkah dengan spasi; satuan m, h, d. Kosong = tanpa langkah.', 'Separate steps with spaces. Use m for minutes, h for hours, and d for days. Leave blank to skip steps.')}</p>
          <div className="deck-day-row"><label className="study-field">{t('Awal hari belajar (jam lokal)', 'Study day starts at (local hour)')}<input type="number" required min="0" max="23" value={form.dayStartHour} onChange={event=>setNumber('dayStartHour',event.target.value)}/></label><label className="study-checkbox"><input type="checkbox" checked={form.enableFuzz} onChange={event=>setForm({...form,enableFuzz:event.target.checked})}/>{t('Variasikan sedikit interval (fuzz)', 'Vary intervals slightly (fuzz)')}</label></div></section>
          <div className="deck-advanced"><button type="button" className="deck-advanced-trigger" aria-label={t('Interval & 34 bobot FSRS', 'Intervals & 34 FSRS weights')} aria-expanded={advanced} aria-controls="deck-advanced-fields" onClick={()=>setAdvanced(!advanced)}><ChevronRight size={17} className={advanced?'expanded':''}/><span><strong>{t('Interval & 34 bobot FSRS', 'Intervals & 34 FSRS weights')}</strong><small>{t(`Interval maksimum ${maximumInterval} hari dan 34 bobot.`, `Maximum interval: ${maximumInterval} ${form.maximumInterval===1?'day':'days'}. Includes 34 weights.`)}</small></span></button>
            {advanced&&<div id="deck-advanced-fields"><label className="study-field">{t('Interval maksimum (hari)', 'Maximum interval (days)')}<input type="number" required min="1" max="36500" value={form.maximumInterval} onChange={event=>setNumber('maximumInterval',event.target.value)}/></label><div className="study-weights">{weights.map((value,index)=><label className="study-field" key={index}>w{index}<input type="number" required step="any" value={value} onChange={event=>setWeights(old=>old.map((item,i)=>i===index?event.target.value:item))}/></label>)}</div><button type="button" className="text-button" onClick={()=>void run(async()=>{const defaults=await window.obo.study.defaults();if(alive.current)setWeights(defaults.weights.map(String));})}><RotateCcw size={15}/>{t('Pulihkan bobot bawaan', 'Restore default weights')}</button></div>}
          </div>
        </fieldset>
        <section className="deck-optimization" aria-label={t('Optimasi lokal', 'Local optimization')}><div className="deck-optimization-heading"><div><h3>{t('Optimasi lokal', 'Local optimization')}</h3><p>{t('Gunakan riwayat review di komputer ini.', 'Use the review history stored on this computer.')}</p></div>{!running&&job?.status!=='completed'&&<button className="secondary-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const next=await window.obo.study.optimize(deck.id);if(alive.current){setJob(next);activeJob.current=next.status==='running'?next.id:null;}else if(next.status==='running')void window.obo.study.cancelOptimization(next.id).catch(()=>{});})}><Play size={14}/>{t('Mulai optimasi lokal', 'Start local optimization')}</button>}</div>
          <p className="deck-field-help">{t('Simpan perubahan pengaturan sebelum memulai optimasi.', 'Save your settings before starting optimization.')}</p>
          {job&&<div className="deck-optimization-state"><p role="status">{localizeMessage(job.message, language)}</p>{running&&<><progress aria-label={t('Progres optimasi', 'Optimization progress')} max={1} value={job.progress>1?job.progress/100:job.progress}/><button className="text-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const next=await window.obo.study.cancelOptimization(job.id);activeJob.current=null;if(alive.current)setJob(next);})}>{t('Batalkan optimasi', 'Cancel optimization')}</button></>}
          {job.status==='completed'&&job.weights&&<><p>{t('34 bobot hasil optimasi siap ditinjau. Terapkan untuk ulasan berikutnya.', '34 optimized weights are ready to review. Apply them to future reviews.')}</p><details><summary>{t('Lihat bobot hasil optimasi', 'View optimized weights')}</summary><div className="study-weight-preview">{job.weights.map((value,index)=><span key={index}>w{index}: {value.toFixed(6)}</span>)}</div></details><div className="deck-optimization-actions"><button className="secondary-button" type="button" disabled={busy} onClick={()=>void run(async()=>{const result=await window.obo.study.applyOptimization(job.id);if(alive.current){onSaved(result);replaceSettings(result.settings);setName(result.name);setJob({...job,status:'applied',message:'Bobot hasil optimasi telah diterapkan.'});}})}>{t('Terapkan bobot hasil optimasi', 'Apply optimized weights')}</button><button className="text-button" type="button" disabled={busy} onClick={()=>{setJob(null);setError('');}}>{t('Buang hasil optimasi', 'Discard results')}</button></div></>}
          </div>}
        </section>
        <button className="text-button deck-reset" type="button" disabled={busy||running} onClick={()=>void run(async()=>{const defaults=await window.obo.study.defaults();if(alive.current)replaceSettings(defaults);})}><RotateCcw size={16}/>{t('Pulihkan pengaturan bawaan', 'Restore default settings')}</button>
        <p className="deck-settings-notice"><Info size={17}/><span>{t('Perubahan berlaku untuk ulasan berikutnya. Kartu yang ada tidak dijadwalkan ulang sekaligus.', 'Changes take effect as you review each card. Existing cards keep their current due dates until then.')}</span></p>
        {error&&<p className="study-error" role="alert">{localizeMessage(error, language)}</p>}
      </div>
      <footer><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>{t('Tutup', 'Close')}</button><button className="primary-button" disabled={busy||running||!name.trim()}>{busy?<><LoaderCircle size={16} className="spin"/>{t('Menyimpan…', 'Saving…')}</>:t('Simpan pengaturan', 'Save settings')}</button></footer>
    </form>
  </StudyDialog>;
}
