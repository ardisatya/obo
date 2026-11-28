import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {LoaderCircle, RotateCcw, Settings, Sparkles, X} from 'lucide-react';
import type {GrammarExplanation, GrammarExplanationContent, LearnCourseId} from './learn-shared';
import {Japanese, LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import './grammar-explanation.css';

type Props={
  id:string;
  headingId:string;
  courseId:LearnCourseId;
  objectiveId:string;
  docked:boolean;
  configured:boolean;
  onClose:()=>void;
  onOpenSettings:()=>void;
};
type PanelError={action:'read'|'generate';message:string};

function errorMessage(error:unknown) {
  return String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
}

export default function GrammarExplanationPanel({id,headingId,courseId,objectiveId,docked,configured,onClose,onOpenSettings}:Props) {
  const {t}=useLanguage();
  const [result,setResult]=useState<GrammarExplanation|null>(null);
  const [error,setError]=useState<PanelError|null>(null);
  const [reading,setReading]=useState(true);
  const [readAttempt,setReadAttempt]=useState(0);
  const [generating,setGenerating]=useState(false);
  const [canceling,setCanceling]=useState(false);
  const request=useRef<{id:string;canceled:boolean}|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const closeButton=useRef<HTMLButtonElement>(null);
  const body=useRef<HTMLDivElement>(null);
  const resultHeading=useRef<HTMLHeadingElement>(null);
  const announceResult=useRef(false);

  useLayoutEffect(()=>{
    const overlay=dialog.current;
    overlay?.showModal();
    closeButton.current?.focus({preventScroll:true});
    return ()=>{if(overlay?.open)overlay.close();};
  },[docked]);

  useLayoutEffect(()=>()=>{
    if(!request.current)return;
    const {id}=request.current;
    request.current=null;
    void window.obo.cancel(id).catch(()=>{});
  },[]);

  useEffect(()=>{
    let current=true;
    void window.obo.learn.grammarExplanation({courseId,objectiveId}).then(saved=>{
      if(current)setResult(saved);
    }).catch(err=>{
      if(current)setError({action:'read',message:errorMessage(err)});
    }).finally(()=>{
      if(current)setReading(false);
    });
    return ()=>{current=false;};
  },[courseId,objectiveId,readAttempt]);

  useEffect(()=>{
    if(!announceResult.current || generating)return;
    announceResult.current=false;
    body.current?.scrollTo(0,0);
    resultHeading.current?.focus({preventScroll:true});
  },[result,generating]);

  async function generate() {
    if(!configured || reading || request.current)return;
    const active={id:crypto.randomUUID(),canceled:false};
    request.current=active;
    setGenerating(true);
    setError(null);
    try {
      const explanation=await window.obo.learn.generateGrammarExplanation({courseId,objectiveId,requestId:active.id});
      if(request.current===active && !active.canceled){
        announceResult.current=true;
        setResult(explanation);
      }
    } catch(err) {
      if(request.current===active && !active.canceled)setError({action:'generate',message:errorMessage(err)});
    } finally {
      if(request.current===active){
        request.current=null;
        setGenerating(false);
        setCanceling(false);
      }
    }
  }

  async function cancel() {
    const active=request.current;
    if(!active || active.canceled)return;
    active.canceled=true;
    setCanceling(true);
    try { await window.obo.cancel(active.id); }
    catch(err) {
      if(request.current!==active)return;
      active.canceled=false;
      setCanceling(false);
      setError({action:'generate',message:errorMessage(err)});
    }
  }

  function retry() {
    if(error?.action==='read'){
      setError(null);
      setReading(true);
      setReadAttempt(n=>n+1);
    }else void generate();
  }

  const title=t('Penjelasan AI','AI explanation');
  const needsSettings=!configured || Boolean(error && /API key/i.test(error.message));
  const contents=<>
    <header className="panel-heading grammar-ai-heading">
      <h2 id={headingId}>{title}</h2>
      <button ref={closeButton} type="button" className="icon-button" onClick={onClose} aria-label={t('Tutup penjelasan AI','Close AI explanation')}><X size={20}/></button>
    </header>
    <div ref={body} className="panel-content grammar-ai-content">
      {reading&&<div className="grammar-ai-status" role="status"><LoaderCircle className="spin" size={17} aria-hidden="true"/>{t('Memuat penjelasan tersimpan…','Loading the saved explanation…')}</div>}
      {generating&&<div className="grammar-ai-status" role="status"><LoaderCircle className="spin" size={17} aria-hidden="true"/>{canceling?t('Membatalkan…','Canceling…'):t('Menyusun penjelasan…','Preparing the explanation…')}</div>}
      {error&&<p className="grammar-ai-feedback" role="alert">{error.message}</p>}
      {result&&<>
        {result.stale&&<p className="grammar-ai-feedback grammar-ai-stale">{t('Materi telah diperbarui. Ini penjelasan untuk versi sebelumnya.','The lesson has been updated. This explanation is for the previous version.')}</p>}
        <h3 ref={resultHeading} tabIndex={-1}>{t('Kapan dipakai dan apa nuansanya','When to use it and what it conveys')}</h3>
        <p><LessonText text={result.content.usage}/></p>
        <ExplanationExamples content={result.content}/>
      </>}
      {!result&&!reading&&!generating&&!error&&<p>{configured
        ?t('Dalami kapan pola ini dipakai lewat contoh baru dan satu koreksi umum.','Explore when to use this pattern with new examples and a common correction.')
        :t('Siapkan kunci API OpenRouter di Pengaturan untuk membuat penjelasan.','Set up an OpenRouter API key in Settings to create an explanation.')}</p>}
    </div>
    {!reading&&<footer className="grammar-ai-footer">
      {generating?<button type="button" className="secondary-button" disabled={canceling} onClick={()=>void cancel()}>{t('Batalkan','Cancel')}</button>
        :error&&(configured||error.action==='read')?<button type="button" className="primary-button" onClick={retry}><RotateCcw size={16}/>{t('Coba lagi','Try again')}</button>
        :configured&&<button type="button" className={result?'secondary-button':'primary-button'} onClick={()=>void generate()}>
          {result?<RotateCcw size={16}/>:<Sparkles size={16}/>} {result?t('Buat ulang','Regenerate'):t('Buat penjelasan','Generate explanation')}
        </button>}
      {!generating&&needsSettings&&<button type="button" className={configured?'text-button':'primary-button'} onClick={onOpenSettings}><Settings size={16}/>{t('Buka Pengaturan','Open Settings')}</button>}
    </footer>}
  </>;

  return docked
    ?<aside className="grammar-ai-panel" id={id} aria-labelledby={headingId}>{contents}</aside>
    :<dialog ref={dialog} className="grammar-ai-panel grammar-ai-overlay" id={id} aria-labelledby={headingId} onCancel={event=>{event.preventDefault();onClose();}}>{contents}</dialog>;
}

function ExplanationExamples({content:{examples,correction}}:{content:GrammarExplanationContent}) {
  const {t}=useLanguage();
  return <>
    <h3>{t('Dua contoh baru','Two new examples')}</h3>
    <ul className="grammar-ai-examples">{examples.map(({ja,translation,note},index)=><li key={index}>
      <p><Japanese text={ja}/></p>
      <p><LessonText text={translation}/></p>
      <p><LessonText text={note}/></p>
    </li>)}</ul>
    <h3>{t('Kesalahan umum','Common mistake')}</h3>
    <dl className="grammar-ai-correction" data-kind={correction.kind}>
      <dt>{correction.kind==='form'?t('Bentuk keliru','Incorrect form'):t('Kurang sesuai dalam konteks','Less suitable in context')}</dt>
      <dd><Japanese text={correction.before}/></dd>
      <dt>{correction.kind==='form'?t('Bentuk yang benar','Correct form'):t('Pilihan yang lebih sesuai','Better fit')}</dt>
      <dd><Japanese text={correction.after}/></dd>
    </dl>
    <p><LessonText text={correction.reason}/></p>
  </>;
}
