import {useState} from 'react';
import {Award,CheckCircle2,Clock,History,PauseCircle,Play,RotateCcw,ShieldCheck,Timer} from 'lucide-react';
import type {MockCatalog as MockCatalogData,MockHistoryItem,MockTimerMode} from '../mock-shared';
import {useLanguage} from '../language';

type Props={
 catalog:MockCatalogData;
 selectedId:string;
 history:MockHistoryItem[];
 busy:boolean;
 onSelect:(examId:string)=>void;
 onStart:(examId:string,timerMode:MockTimerMode,fresh:boolean)=>void;
 onOpenSession:(sessionId:string)=>void;
};

function formatMinutes(sec:number,lang:'id'|'en'){
 const m=Math.round(sec/60);
 return lang==='en'?`${m} min`:`${m} menit`;
}

function formatDate(iso:string,lang:'id'|'en'){
 if(!iso)return '—';
 try{
  return new Intl.DateTimeFormat(lang==='en'?'en-US':'id-ID',{dateStyle:'medium',timeStyle:'short'}).format(new Date(iso));
 }catch{
  return iso.slice(0,16).replace('T',' ');
 }
}

export default function MockCatalog({catalog,selectedId,history,busy,onSelect,onStart,onOpenSession}:Props){
 const {t,language}=useLanguage();
 const [timerMode,setTimerMode]=useState<MockTimerMode>('strict');
 const selected=catalog.exams.find(e=>e.id===selectedId)??catalog.exams[0];
 const levelLabel=catalog.courseId==='jlpt-n4'?'N4':'N5';
 const completedCount=catalog.exams.filter(e=>e.attempts>0).length;

 const totalQuestions=catalog.exams.reduce((sum,e)=>sum+e.totalQuestions,0);

 return <div className="learn-shell mock-catalog-shell">
  <section className="mock-catalog" aria-label={t('Katalog Simulasi JLPT','JLPT Mock Exam Catalog')}>
   <header className="lexicon-heading mock-heading">
    <div>
     <h1>{t(`Simulasi Ujian JLPT ${levelLabel}`,`JLPT ${levelLabel} Mock Exams`)}</h1>
     <p>{t(`${catalog.exams.length} paket ${levelLabel} · ${totalQuestions} soal`,`${catalog.exams.length} ${levelLabel} packs · ${totalQuestions} questions`)}</p>
    </div>
   </header>
   <div className="learn-course-progress">
    <p><strong>{completedCount}</strong> {t(`dari ${catalog.exams.length} paket dicoba`,`of ${catalog.exams.length} packs tried`)}</p>
    <progress aria-label={t('Progres simulasi','Mock exam progress')} value={completedCount} max={Math.max(1,catalog.exams.length)}/>
   </div>

  <div className="mock-catalog-layout">
   <div className="mock-pack-list" role="listbox" aria-label={t('Daftar paket simulasi','Mock exam packs')}>
    {catalog.exams.map(exam=>{
     const isSelected=selected?.id===exam.id;
     return <button
      key={exam.id}
      type="button"
      role="option"
      aria-selected={isSelected}
      className={`mock-pack-card${isSelected?' is-selected':''}`}
      onClick={()=>onSelect(exam.id)}
     >
      <div className="mock-pack-card-top">
       <span className={`mock-format-pill${exam.format==='full'?' is-full':''}`}>
        {exam.format==='full'?t('Simulasi Penuh','Full JLPT'):t('Simulasi Ringkas','Mini Mock')}
       </span>
       {exam.activeSessionId
        ?<span className="mock-status-pill is-progress">{t('Sedang berlangsung','In progress')}</span>
        :exam.latestScore!==null
         ?<span className={`mock-status-pill ${exam.latestPassed?'is-pass':'is-fail'}`}>
          {exam.latestPassed?t('LULUS','PASS'):t('BELUM LULUS','NOT PASSED')} · {exam.latestScore}/180
         </span>
         :<span className="mock-status-pill">{t('Belum dicoba','Not tried')}</span>}
      </div>
      <strong>{exam.title}</strong>
      <div className="mock-pack-card-meta">
       <span><Clock size={14} aria-hidden="true"/> {formatMinutes(exam.totalDurationSec,language)}</span>
       <span>· {exam.totalQuestions} {t('soal','questions')}</span>
       {exam.bestScore!==null&&<span>· {t('Terbaik','Best')}: {exam.bestScore}/180</span>}
      </div>
     </button>;
    })}
   </div>

   {selected&&<div className="mock-inspector">
    <div className="mock-inspector-head">
     <span className={`mock-format-pill${selected.format==='full'?' is-full':''}`}>
      JLPT {levelLabel} · {selected.format==='full'?t('Simulasi Penuh','Full Mock'):t('Simulasi Ringkas','Mini Mock')}
     </span>
     <h2>{selected.title}</h2>
    </div>

    <div className="mock-sections-table" aria-label={t('Rincian 3 seksi ujian','3 exam sections')}>
     {selected.sections.map(sec=><div key={sec.code} className="mock-section-row">
      <div>
       <span className="mock-section-ja" lang="ja">{sec.titleJa}</span>
       <strong>{sec.title}</strong>
      </div>
      <div className="mock-section-nums">
       <span>{formatMinutes(sec.durationSec,language)}</span>
       <small>{sec.questionCount} {t('soal','Qs')}</small>
      </div>
     </div>)}
    </div>

    <div className="mock-pass-rules">
     <div className="mock-pass-rule-title"><Award size={16} aria-hidden="true"/> {t('Syarat Kelulusan JLPT (Estimasi Skala 180)','JLPT Pass Criteria (Estimated 180 Scale)')}</div>
     <div className="mock-pass-rule-grid">
      <div>
       <span>{t('Skor Total','Total Score')}</span>
       <strong>≥ {selected.passThreshold} / 180</strong>
      </div>
      <div>
       <span>{t('Bahasa + Membaca','Lang. + Reading')}</span>
       <strong>≥ {selected.langReadThreshold} / 120</strong>
      </div>
      <div>
       <span>{t('Mendengarkan','Listening')}</span>
       <strong>≥ {selected.listeningThreshold} / 60</strong>
      </div>
     </div>
    </div>

    <div className="mock-timer-picker">
     <span className="mock-timer-picker-label">{t('Mode Timer Ujian','Exam Timer Mode')}</span>
     <div className="mock-timer-options" role="radiogroup" aria-label={t('Mode Timer Ujian','Exam Timer Mode')}>
      <button
       type="button"
       role="radio"
       aria-checked={timerMode==='strict'}
       className={`mock-timer-choice${timerMode==='strict'?' is-active':''}`}
       onClick={()=>setTimerMode('strict')}
      >
       <ShieldCheck size={16} aria-hidden="true"/>
       <span>
        <strong>{t('Ketat JLPT','Strict JLPT')}</strong>
        <small>{t('Timer berjalan terus, otomatis dikunci saat waktu habis.','Continuous countdown; locks automatically when time expires.')}</small>
       </span>
      </button>
      <button
       type="button"
       role="radio"
       aria-checked={timerMode==='pauseable'}
       className={`mock-timer-choice${timerMode==='pauseable'?' is-active':''}`}
       onClick={()=>setTimerMode('pauseable')}
      >
       <PauseCircle size={16} aria-hidden="true"/>
       <span>
        <strong>{t('Boleh Jeda (Pause)','Allow Pause')}</strong>
        <small>{t('Tetap memakai timer per seksi, tapi bisa dijeda bila ada keperluan.','Uses section timers, with a Pause button if interrupted.')}</small>
       </span>
      </button>
     </div>
    </div>

    <div className="mock-inspector-actions">
     {selected.activeSessionId
      ?<>
       <button type="button" className="primary-button" disabled={busy} onClick={()=>onOpenSession(selected.activeSessionId!)}>
        <Play size={16} aria-hidden="true"/> {t('Lanjutkan Simulasi','Resume Mock Exam')}
       </button>
       <button type="button" className="secondary-button" disabled={busy} onClick={()=>onStart(selected.id,timerMode,true)}>
        <RotateCcw size={15} aria-hidden="true"/> {t('Mulai Baru','Start Fresh')}
       </button>
      </>
      :<button type="button" className="primary-button" disabled={busy} onClick={()=>onStart(selected.id,timerMode,true)}>
       <Timer size={16} aria-hidden="true"/> {t('Mulai Simulasi','Start Mock Exam')}
      </button>}
     {selected.latestCompletedSessionId&&<button type="button" className="secondary-button" disabled={busy} onClick={()=>onOpenSession(selected.latestCompletedSessionId!)}>
      <CheckCircle2 size={15} aria-hidden="true"/> {t('Lihat Hasil Terakhir','View Latest Report')}
     </button>}
    </div>

    {history.length>0&&<div className="mock-history">
     <h3><History size={15} aria-hidden="true"/> {t('Riwayat Percobaan','Attempt History')}</h3>
     <div className="mock-history-list">
      {history.map(item=><button key={item.sessionId} type="button" className="mock-history-row" onClick={()=>onOpenSession(item.sessionId)}>
       <span className={`mock-status-pill ${item.passed?'is-pass':'is-fail'}`}>
        {item.passed?t('LULUS','PASS'):t('BELUM LULUS','NOT PASSED')}
       </span>
       <strong>{item.totalScore} / 180</strong>
       <small>{t('Bahasa+Baca','Lang+Read')} {item.langReadScore}/120 · {t('Dengar','Listen')} {item.listeningScore}/60</small>
       <time>{formatDate(item.completedAt,language)}</time>
      </button>)}
     </div>
    </div>}
   </div>}
  </div>
  </section>
 </div>;
}
