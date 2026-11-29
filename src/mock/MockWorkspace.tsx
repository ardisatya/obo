import {useEffect,useMemo,useRef,useState} from 'react';
import {AlertCircle,ArrowLeft,ArrowRight,CheckCircle2,ChevronLeft,ChevronRight,Clock,Flag,Headphones,Lock,MapPin,Pause,Play,RotateCcw,Settings,Square,Star,Volume2} from 'lucide-react';
import type {MockDraftEntry,MockQuestionBase,MockSaveDraftInput,MockSession,MockSubmitSectionInput} from '../mock-shared';
import {Japanese,LearnScriptContext} from '../LearnJapanese';
import {ListeningPlayer,type PlaybackSource} from '../listening/listening-player';
import ListeningVisualOption,{hasListeningVisual,isPurePictureVisual} from '../listening/ListeningVisualOption';
import {listeningSceneUrl} from '../listening/listening-scenes';
import {MockClozePassageCard,MockReadingPassageCard} from './MockPassageCard';
import {useLanguage} from '../language';

type Props={
 session:MockSession;
 active:boolean;
 busy:boolean;
 onBack:()=>void;
 onSaveDraft:(input:MockSaveDraftInput)=>Promise<void>;
 onSubmitSection:(input:MockSubmitSectionInput)=>Promise<void>;
 onAdvanceBreak:()=>Promise<void>;
 onOpenSettings:()=>void;
};

const optionLetters=['A','B','C','D'];

function formatClock(totalSec:number){
 const s=Math.max(0,Math.floor(totalSec));
 const mins=Math.floor(s/60);
 const secs=s%60;
 return `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}

function renderPromptWithUnderline(prompt:string,target?:string,noFurigana?:boolean){
 const inner=(text:string)=>noFurigana
  ?<LearnScriptContext.Provider value="kanji"><Japanese text={text}/></LearnScriptContext.Provider>
  :<Japanese text={text}/>;
 if(!target)return inner(prompt);
 const idx=prompt.indexOf(target);
 if(idx<0)return inner(prompt);
 const before=prompt.slice(0,idx);
 const after=prompt.slice(idx+target.length);
 return <>
  {before&&inner(before)}
  <span className="mock-underlined-target">{inner(target)}</span>
  {after&&inner(after)}
 </>;
}

export default function MockWorkspace({session,active,busy,onBack,onSaveDraft,onSubmitSection,onAdvanceBreak,onOpenSettings}:Props){
 const {t}=useLanguage();
 const sectionIndex:0|1|2|null=session.status==='section_1'?0:session.status==='section_2'?1:session.status==='section_3'?2:null;
 const isBreak=session.status==='break_1'||session.status==='break_2';

 const sectionMeta=sectionIndex!==null?session.sections[sectionIndex]:null;
 const sectionQuestions=useMemo(
  ()=>sectionIndex!==null?session.questions.filter(q=>q.sectionIndex===sectionIndex):[],
  [session.questions,sectionIndex],
 );

 const [qIdx,setQIdx]=useState(0);
 const [drafts,setDrafts]=useState<Record<string,MockDraftEntry>>(()=>({...session.state.drafts}));
 const [flaggedIds,setFlaggedIds]=useState<string[]>(()=>[...session.state.flaggedIds]);
 const [listeningPlays,setListeningPlays]=useState<Record<string,number>>(()=>({...session.state.listeningPlays}));
 const [remainingSec,setRemainingSec]=useState<number>(()=>sectionIndex!==null?(session.state.sectionRemainingSec[sectionIndex]??session.sections[sectionIndex].durationSec):0);
 const [elapsedSec,setElapsedSec]=useState<number>(()=>sectionIndex!==null?(session.state.sectionElapsedSec[sectionIndex]??0):0);
 const [paused,setPaused]=useState<boolean>(()=>session.timerMode==='pauseable'&&session.state.paused);
 const [confirmSubmit,setConfirmSubmit]=useState(false);
 const [confirmExit,setConfirmExit]=useState(false);
 const [playing,setPlaying]=useState(false);
 const [audioSource,setAudioSource]=useState<PlaybackSource|null>(null);
 const [audioNotice,setAudioNotice]=useState('');
 const [starActiveSlot,setStarActiveSlot]=useState<number|null>(null);

 const playerRef=useRef<ListeningPlayer|null>(null);
 if(!playerRef.current)playerRef.current=new ListeningPlayer();
 const autoSubmittedRef=useRef<string>('');
 const stateRef=useRef({drafts,flaggedIds,listeningPlays,remainingSec,elapsedSec,paused});
 stateRef.current={drafts,flaggedIds,listeningPlays,remainingSec,elapsedSec,paused};

 // Reset local section view whenever session ID or section status changes.
 useEffect(()=>{
  playerRef.current?.stop();
  setPlaying(false);
  setAudioNotice('');
  setConfirmSubmit(false);
  setConfirmExit(false);
  setQIdx(0);
  setStarActiveSlot(null);
  setDrafts({...session.state.drafts});
  setFlaggedIds([...session.state.flaggedIds]);
  setListeningPlays({...session.state.listeningPlays});
  if(sectionIndex!==null){
   setRemainingSec(session.state.sectionRemainingSec[sectionIndex]??session.sections[sectionIndex].durationSec);
   setElapsedSec(session.state.sectionElapsedSec[sectionIndex]??0);
   setPaused(session.timerMode==='pauseable'&&session.state.paused);
  }
 },[session.id,session.status]);

 useEffect(()=>()=>{playerRef.current?.stop();},[]);
 useEffect(()=>{if(!active)playerRef.current?.stop();},[active]);
 useEffect(()=>{setStarActiveSlot(null);playerRef.current?.stop();setPlaying(false);},[qIdx]);

 const flushDraft=async(overrides?:Partial<{drafts:Record<string,MockDraftEntry>;flaggedIds:string[];listeningPlays:Record<string,number>;remainingSec:number;elapsedSec:number;paused:boolean}>)=>{
  if(sectionIndex===null)return;
  const cur=stateRef.current;
  await onSaveDraft({
   sessionId:session.id,
   sectionIndex,
   remainingSec:overrides?.remainingSec??cur.remainingSec,
   elapsedSec:overrides?.elapsedSec??cur.elapsedSec,
   drafts:overrides?.drafts??cur.drafts,
   flaggedIds:overrides?.flaggedIds??cur.flaggedIds,
   listeningPlays:overrides?.listeningPlays??cur.listeningPlays,
   paused:overrides?.paused??cur.paused,
  });
 };

 // Countdown timer tick (pauses only when pauseable+paused or inactive/break/modal-done).
 useEffect(()=>{
  if(sectionIndex===null||!active||paused||busy)return;
  const timer=setInterval(()=>{
   setRemainingSec(prev=>{
    const next=Math.max(0,prev-1);
    return next;
   });
   setElapsedSec(prev=>prev+1);
  },1000);
  return()=>clearInterval(timer);
 },[sectionIndex,active,paused,busy]);

 // Periodic persistence every 10s so timer/drafts survive restart.
 useEffect(()=>{
  if(sectionIndex===null||!active)return;
  const saver=setInterval(()=>{void flushDraft();},10000);
  return()=>clearInterval(saver);
 },[sectionIndex,active,session.id]);

 // Auto-submit section when timer reaches 0.
 useEffect(()=>{
  if(sectionIndex===null||remainingSec>0||busy)return;
  const key=`${session.id}:${sectionIndex}`;
  if(autoSubmittedRef.current===key)return;
  autoSubmittedRef.current=key;
  playerRef.current?.stop();
  void onSubmitSection({
   sessionId:session.id,
   sectionIndex,
   remainingSec:0,
   elapsedSec:stateRef.current.elapsedSec,
   drafts:stateRef.current.drafts,
   listeningPlays:stateRef.current.listeningPlays,
  });
 },[sectionIndex,remainingSec,busy,session.id,onSubmitSection]);

 const question:MockQuestionBase|undefined=sectionQuestions[qIdx]??sectionQuestions[0];
 const clozeMap=useMemo(()=>new Map(session.clozePassages.map(p=>[p.id,p])),[session.clozePassages]);
 const readingMap=useMemo(()=>new Map(session.readingPassages.map(p=>[p.id,p])),[session.readingPassages]);

 const answeredInSection=useMemo(()=>{
  let count=0;
  for(const q of sectionQuestions){
   const d=drafts[q.id];
   if(!d)continue;
   if(q.kind==='star-order'){
    if(d.orderedOptionIds?.length===4&&d.orderedOptionIds.every(Boolean))count++;
   }else if(d.optionId){
    count++;
   }
  }
  return count;
 },[sectionQuestions,drafts]);

 const flaggedSet=useMemo(()=>new Set(flaggedIds),[flaggedIds]);
 const flaggedInSection=sectionQuestions.filter(q=>flaggedSet.has(q.id)).length;

 function selectOption(q:MockQuestionBase,optionId:string){
  if(paused||busy)return;
  const next={...drafts,[q.id]:{optionId}};
  setDrafts(next);
  void flushDraft({drafts:next});
 }

 function updateStarSlots(q:MockQuestionBase,slots:(string|null)[]){
  if(paused||busy||!q.starOrder)return;
  const filled=slots.every((s):s is string=>Boolean(s));
  const nextEntry:MockDraftEntry={
   optionId:filled?(slots[q.starOrder.starSlot]??''):'',
   orderedOptionIds:slots.map(s=>s??''),
  };
  const next={...drafts,[q.id]:nextEntry};
  setDrafts(next);
  if(filled){
   void flushDraft({drafts:next});
  }
 }

 function toggleFlag(questionId:string){
  if(paused||busy)return;
  const next=flaggedSet.has(questionId)?flaggedIds.filter(id=>id!==questionId):[...flaggedIds,questionId];
  setFlaggedIds(next);
  void flushDraft({flaggedIds:next});
 }

 function togglePause(){
  if(session.timerMode!=='pauseable'||busy)return;
  const next=!paused;
  if(next)playerRef.current?.stop();
  setPaused(next);
  void flushDraft({paused:next});
 }

 async function handleConfirmSubmitSection(){
  if(sectionIndex===null||busy)return;
  setConfirmSubmit(false);
  playerRef.current?.stop();
  // Clean partial star-order drafts so only complete 4-slot entries send orderedOptionIds.
  const cleanDrafts:Record<string,MockDraftEntry>={};
  for(const q of sectionQuestions){
   const d=drafts[q.id];
   if(!d)continue;
   if(q.kind==='star-order'){
    const valid4=d.orderedOptionIds?.length===4&&d.orderedOptionIds.every(Boolean);
    cleanDrafts[q.id]=valid4?{optionId:d.optionId,orderedOptionIds:d.orderedOptionIds}:{optionId:''};
   }else{
    cleanDrafts[q.id]={optionId:d.optionId};
   }
  }
  await onSubmitSection({
   sessionId:session.id,
   sectionIndex,
   remainingSec,
   elapsedSec,
   drafts:cleanDrafts,
   listeningPlays,
  });
 }

 async function playListeningQuestion(q:MockQuestionBase){
  if(!q.listening||paused||busy)return;
  if(playing){
   playerRef.current?.stop();
   setPlaying(false);
   return;
  }
  if((listeningPlays[q.id]??0)>=1)return;
  const nextPlays={...listeningPlays,[q.id]:1};
  setListeningPlays(nextPlays);
  void flushDraft({listeningPlays:nextPlays});
  setPlaying(true);
  setAudioNotice('');
  await playerRef.current!.playTurns({
   sessionId:session.id,
   courseId:session.courseId,
   questionId:q.id,
   turns:q.listening.turns,
   speed:1.0,
   fetchAudio:turn=>window.obo.mock.audio({
    sessionId:session.id,
    courseId:session.courseId,
    questionId:q.id,
    turnId:turn.id,
    speed:1.0,
   }),
   callbacks:{
    onSource:(src,notice)=>{
     setAudioSource(src);
     if(notice)setAudioNotice(notice);
    },
    onFinish:()=>setPlaying(false),
   },
  });
 }

 async function handleExitWorkspace(){
  playerRef.current?.stop();
  if(sectionIndex!==null)await flushDraft();
  onBack();
 }

 // ===== BREAK SCREEN BETWEEN SECTIONS =====
 if(isBreak){
  const finishedIdx=session.status==='break_1'?0:1;
  const nextIdx=finishedIdx+1;
  const nextSec=session.sections[nextIdx];
  return <section className="mock-break-screen" aria-label={t('Jeda antar seksi','Inter-section break')}>
   <div className="mock-break-card">
    <span className="mock-status-pill is-pass"><CheckCircle2 size={14} aria-hidden="true"/> {t(`Seksi ${finishedIdx+1} Selesai`,`Section ${finishedIdx+1} Saved`)}</span>
    <h2>{t(`Lanjut ke Seksi ${nextIdx+1}`,`Continue to Section ${nextIdx+1}`)}</h2>

    <div className="mock-break-next">
     <div>
      <span className="mock-section-ja" lang="ja">{nextSec.titleJa}</span>
      <strong>{nextSec.title}</strong>
     </div>
     <div className="mock-break-meta">
      <span><Clock size={15} aria-hidden="true"/> {Math.round(nextSec.durationSec/60)} {t('menit','min')}</span>
      <span>· {nextSec.questionCount} {t('soal','Qs')}</span>
     </div>
    </div>

    {nextIdx===2&&<div className="mock-break-audio-note">
     <Headphones size={15} aria-hidden="true"/>
     <span>{t('Audio diputar 1× per soal — pastikan suara aktif.','Audio plays once per question — check your volume.')}</span>
    </div>}

    <div className="mock-break-actions">
     <button type="button" className="secondary-button" disabled={busy} onClick={onBack}>
      <ArrowLeft size={15} aria-hidden="true"/> {t('Simpan & Keluar','Save & Exit')}
     </button>
     <button type="button" className="primary-button" disabled={busy} onClick={()=>void onAdvanceBreak()}>
      {t(`Mulai Seksi ${nextIdx+1}`,`Start Section ${nextIdx+1}`)} <ArrowRight size={16} aria-hidden="true"/>
     </button>
    </div>
   </div>
  </section>;
 }

 if(sectionIndex===null||!sectionMeta||!question)return null;

 const timerTone=remainingSec<=60?'is-urgent':remainingSec<=300?'is-warn':'';
 const currentDraft=drafts[question.id];
 const isListening=sectionIndex===2&&question.kind==='listening'&&Boolean(question.listening);
 const hasPassage=question.kind==='cloze'||question.kind==='reading';
 const activeCloze=question.clozePassageId?clozeMap.get(question.clozePassageId):undefined;
 const activeReading=question.readingPassageId?readingMap.get(question.readingPassageId):undefined;
 const listeningPlayed=(listeningPlays[question.id]??0)>=1;

 const sourceLabel=(src:PlaybackSource)=>{
  switch(src){
   case 'bundled':return t('Audio Offline','Offline Audio');
   case 'cache':return t('Cache Lokal','Local Cache');
   case 'elevenlabs':return 'ElevenLabs';
   case 'voicevox':return 'VOICEVOX';
   case 'openai':return 'OpenAI TTS';
   case 'system':return t('Suara Windows','System Voice');
  }
 };

 return <section className="mock-workspace" aria-label={t('Ruang Simulasi JLPT','JLPT Mock Exam Workspace')}>
  {/* Sticky Exam Top Bar */}
  <header className="mock-topbar">
   <div className="mock-topbar-left">
    <button type="button" className="secondary-button mock-exit-btn" onClick={()=>setConfirmExit(true)}>
     <ArrowLeft size={15} aria-hidden="true"/> {t('Keluar','Exit')}
    </button>
    <div className="mock-topbar-section">
     <span className="mock-section-step">{t(`Seksi ${sectionIndex+1}/3`,`Section ${sectionIndex+1}/3`)}</span>
     <strong lang="ja">{sectionMeta.titleJa}</strong>
    </div>
   </div>

   <div className="mock-topbar-right">
    <span className="mock-answered-pill">{answeredInSection}/{sectionQuestions.length} {t('terjawab','answered')}</span>
    <div className={`mock-timer-badge ${timerTone}${paused?' is-paused':''}`} role="timer" aria-live="off">
     <Clock size={15} aria-hidden="true"/>
     <span>{formatClock(remainingSec)}</span>
    </div>
    {session.timerMode==='pauseable'&&<button type="button" className="secondary-button mock-pause-btn" onClick={togglePause}>
     {paused?<><Play size={14} aria-hidden="true"/> {t('Lanjut','Resume')}</>:<><Pause size={14} aria-hidden="true"/> {t('Jeda','Pause')}</>}
    </button>}
    <button type="button" className="primary-button mock-submit-btn" disabled={busy} onClick={()=>setConfirmSubmit(true)}>
     <Lock size={14} aria-hidden="true"/> {sectionIndex===2?t('Selesaikan Ujian','Finish Exam'):t(`Selesai Seksi ${sectionIndex+1}`,`Finish Section ${sectionIndex+1}`)}
    </button>
   </div>
  </header>

  {/* Bubble Grid Question Navigator (Seksi 1 & 2, compact strip for Seksi 3) */}
  <nav className="mock-navigator" aria-label={t('Navigasi nomor soal','Question number navigator')}>
   <div className="mock-bubble-grid">
    {sectionQuestions.map((q,idx)=>{
     const d=drafts[q.id];
     const isDone=q.kind==='star-order'?(d?.orderedOptionIds?.length===4&&d.orderedOptionIds.every(Boolean)):Boolean(d?.optionId);
     const isFlagged=flaggedSet.has(q.id);
     return <button
      key={q.id}
      type="button"
      className={`mock-bubble${idx===qIdx?' is-current':''}${isDone?' is-answered':''}${isFlagged?' is-flagged':''}`}
      aria-current={idx===qIdx?'step':undefined}
      aria-label={`${t('Soal','Question')} ${q.number}${isDone?t(', terjawab',', answered'):''}${isFlagged?t(', ragu-ragu',', flagged'):''}`}
      onClick={()=>setQIdx(idx)}
     >
      {q.number}
      {isFlagged&&<span className="mock-bubble-flag-dot" aria-hidden="true"/>}
     </button>;
    })}
   </div>
   <div className="mock-nav-legend">
    <span><i className="dot is-answered"/> {t('Terjawab','Answered')}</span>
    {sectionIndex!==2&&<span><i className="dot is-flagged"/> {t('Ragu','Flagged')} ({flaggedInSection})</span>}
   </div>
  </nav>

  {/* Paused Curtain */}
  {paused&&<div className="mock-paused-banner" role="status">
   <Pause size={18} aria-hidden="true"/>
   <div>
    <strong>{t('Timer Simulasi Dijeda','Mock Exam Timer Paused')}</strong>
    <p>{t('Soal disembunyikan sementara agar waktu ujian tetap jujur. Klik Lanjut untuk meneruskan.', 'Questions are hidden while paused to keep exam timing fair. Click Resume to continue.')}</p>
   </div>
   <button type="button" className="primary-button" onClick={togglePause}><Play size={15} aria-hidden="true"/> {t('Lanjut Ujian','Resume Exam')}</button>
  </div>}

  {/* Active Question Content */}
  {!paused&&<div className={`mock-body${hasPassage?' has-passage':''}`}>
   {hasPassage&&<div className="mock-passage-col">
    {activeCloze&&<MockClozePassageCard passage={activeCloze} activeBlank={question.blankNumber}/>}
    {activeReading&&<MockReadingPassageCard passage={activeReading}/>}
   </div>}

   <div className="mock-question-col">
    <div className="mock-question-card">
     <div className="mock-question-head">
      <div className="mock-question-tags">
       <span className="mock-q-num">{t(`Soal ${question.number}`,`Question ${question.number}`)}</span>
       {question.mondaiLabel&&<span className="mock-mondai-tag">{question.mondaiLabel}</span>}
      </div>
      {sectionIndex!==2&&<button
       type="button"
       className={`mock-flag-btn${flaggedSet.has(question.id)?' is-flagged':''}`}
       aria-pressed={flaggedSet.has(question.id)}
       onClick={()=>toggleFlag(question.id)}
      >
       <Flag size={14} aria-hidden="true"/> {flaggedSet.has(question.id)?t('Ditandai Ragu','Flagged'):t('Tandai Ragu','Flag')}
      </button>}
     </div>

     {/* Section 3 Listening Controls & Situation Card */}
     {isListening&&question.listening&&<div className="mock-listening-box">
      {question.listening.situationCard&&(()=>{
       const sceneSrc=listeningSceneUrl(question.listening.situationCard.illustration);
       return <div className="mock-situation-card">
        <div className="mock-situation-meta">
         <span><MapPin size={14} aria-hidden="true"/> <Japanese text={question.listening.situationCard.place}/></span>
         <span><Japanese text={question.listening.situationCard.speakerRole}/> → <Japanese text={question.listening.situationCard.listenerRole}/></span>
        </div>
        {sceneSrc&&<figure className="listening-situation-illustration is-mock">
         <img src={sceneSrc} alt={t('Ilustrasi situasi soal mendengarkan','Listening situation illustration')}/>
        </figure>}
        <p lang="ja"><Japanese text={question.listening.situationCard.description}/></p>
       </div>;
      })()}

      <div className="mock-audio-bar">
       <button
        type="button"
        className="primary-button"
        disabled={listeningPlayed&&!playing}
        onClick={()=>void playListeningQuestion(question)}
       >
        {playing
         ?<><Square size={15} aria-hidden="true"/> {t('Hentikan','Stop')}</>
         :listeningPlayed
          ?<><Lock size={15} aria-hidden="true"/> {t('Sudah Diputar (1×)','Played (1× limit)')}</>
          :<><Volume2 size={16} aria-hidden="true"/> {t('Putar Audio Soal (1×)','Play Audio (1× only)')}</>}
       </button>
       <span className="mock-audio-meta">1.0× · {audioSource?sourceLabel(audioSource):t('Mode Ujian','Exam Mode')}</span>
      </div>
      {audioNotice&&<p className="mock-audio-notice">
       <span>{audioNotice}</span>
       <button type="button" className="text-button" onClick={onOpenSettings}><Settings size={13} aria-hidden="true"/> {t('Pengaturan Suara','Voice Settings')}</button>
      </p>}
     </div>}

     {/* Prompt */}
     {question.subSkill==='word-usage'&&question.underlinedTarget
      ?<div className="mock-usage-header">
        <span className="mock-usage-target" lang="ja">
         {question.noFurigana
          ?<LearnScriptContext.Provider value="kanji"><Japanese text={question.underlinedTarget}/></LearnScriptContext.Provider>
          :<Japanese text={question.underlinedTarget}/>}
        </span>
        <p className="mock-question-prompt is-instruction" lang="ja">
         {renderPromptWithUnderline(question.prompt,undefined,question.noFurigana)}
        </p>
       </div>
      :<p className="mock-question-prompt" lang="ja">
        {renderPromptWithUnderline(question.prompt,question.underlinedTarget,question.noFurigana)}
       </p>}

     {/* Star-Order Interactive Draft Builder */}
     {question.kind==='star-order'&&question.starOrder?(()=>{
      const star=question.starOrder;
      const slots:(string|null)[]=currentDraft?.orderedOptionIds?.length===4
       ?currentDraft.orderedOptionIds.map(id=>id||null)
       :[null,null,null,null];
      const byId=new Map(question.options.map(o=>[o.id,o]));
      const used=new Set(slots.filter((s):s is string=>Boolean(s)));
      const targetSlot=starActiveSlot!==null?starActiveSlot:slots.findIndex(s=>s===null);

      const handlePlace=(optId:string)=>{
       if(slots.includes(optId)){
        updateStarSlots(question,slots.map(s=>s===optId?null:s));
        return;
       }
       const idx=starActiveSlot!==null?starActiveSlot:slots.findIndex(s=>s===null);
       if(idx<0)return;
       const next=slots.slice();
       next[idx]=optId;
       updateStarSlots(question,next);
       setStarActiveSlot(null);
      };

      const handleSlotClick=(idx:number)=>{
       if(slots[idx]){
        const next=slots.slice();
        next[idx]=null;
        updateStarSlots(question,next);
        setStarActiveSlot(idx);
       }else{
        setStarActiveSlot(idx);
       }
      };

      const shortAfter=Boolean(star.after&&star.after.replace(/\[[^\]]+\]/gu,'').trim().length<=3);
      return <div className="mock-star-order">
       <div className="star-order-frame">
        {star.before&&<span className="star-order-context" lang="ja"><Japanese text={star.before}/></span>}
        <div className="star-order-slots">
         {[0,1,2,3].map(slotIndex=>{
          const optId=slots[slotIndex];
          const opt=optId?byId.get(optId):undefined;
          const isStar=slotIndex===star.starSlot;
          const slotBtn=<button
           key={slotIndex}
           type="button"
           className={`star-slot${isStar?' is-star':''}${opt?' is-filled':''}${targetSlot===slotIndex?' is-target':''}`}
           aria-label={isStar?t(`Slot ${slotIndex+1} (bintang ★)`,`Slot ${slotIndex+1} (star ★)`):`Slot ${slotIndex+1}`}
           onClick={()=>handleSlotClick(slotIndex)}
          >
           <span className="star-slot-badge" aria-hidden="true">{isStar?<Star size={13} fill="currentColor"/>:slotIndex+1}</span>
           <span className="star-slot-text" lang="ja">{opt?<Japanese text={opt.text}/>:'＿＿'}</span>
          </button>;
          if(slotIndex===3&&shortAfter&&star.after){
           return <span key={slotIndex} className="star-slot-tail">{slotBtn}<span className="star-order-context" lang="ja"><Japanese text={star.after}/></span></span>;
          }
          return slotBtn;
         })}
        </div>
        {star.after&&!shortAfter&&<span className="star-order-context" lang="ja"><Japanese text={star.after}/></span>}
       </div>
       <div className="star-order-tray">
        {question.options.map((opt,oi)=><button
         key={opt.id}
         type="button"
         className={`star-chip${used.has(opt.id)?' is-used':''}`}
         onClick={()=>handlePlace(opt.id)}
        >
         <span className="star-chip-letter">{optionLetters[oi]}</span>
         <span lang="ja"><Japanese text={opt.text}/></span>
        </button>)}
       </div>
       <div className="mock-star-actions">
        <button type="button" className="text-button" onClick={()=>{updateStarSlots(question,[null,null,null,null]);setStarActiveSlot(null);}}>
         <RotateCcw size={14} aria-hidden="true"/> {t('Ulang susunan','Reset order')}
        </button>
       </div>
      </div>;
     })():(()=>{
      const audioOnly=Boolean(question.listening?.audioOnlyOptions);
      const visualGrid=!audioOnly&&question.options.every(o=>hasListeningVisual(o.visualId));
      const stackedOptions=!audioOnly&&!visualGrid&&(question.subSkill==='word-usage'||question.options.some(o=>o.text.replace(/\[[^\]]+\]/gu,'').length>=16));
      return <div className={`mock-options-list${visualGrid?' is-visual':stackedOptions?' is-stacked':''}`} role="radiogroup" aria-label={t('Pilihan jawaban','Answer choices')}>
       {question.options.map((opt,oi)=>{
        const selected=currentDraft?.optionId===opt.id;
        const hideCaption=visualGrid&&isPurePictureVisual(opt.visualId);
        return <button
         key={opt.id}
         type="button"
         role="radio"
         aria-checked={selected}
         aria-label={hideCaption?t(`Pilihan gambar ${oi+1}`,`Picture choice ${oi+1}`):undefined}
         className={`mock-option-btn${visualGrid?' is-visual':''}${selected?' is-selected':''}`}
         onClick={()=>selectOption(question,opt.id)}
        >
         <span className="mock-option-letter">{audioOnly||visualGrid?String(oi+1):optionLetters[oi]}</span>
         {visualGrid&&opt.visualId&&<ListeningVisualOption visualId={opt.visualId}/>}
         {(!visualGrid||!hideCaption)&&<span className={visualGrid?'listening-visual-caption':'mock-option-text'} lang="ja">
          {audioOnly
           ?t(`Pilihan ${oi+1} (dari audio)`,`Choice ${oi+1} (from audio)`)
           :question.noFurigana
            ?<LearnScriptContext.Provider value="kanji"><Japanese text={opt.text}/></LearnScriptContext.Provider>
            :<Japanese text={opt.text}/>}
         </span>}
        </button>;
       })}
      </div>;
     })()}

     {/* Prev / Next Footer */}
     <footer className="mock-question-footer">
      <button type="button" className="secondary-button" disabled={qIdx===0} onClick={()=>setQIdx(i=>Math.max(0,i-1))}>
       <ChevronLeft size={16} aria-hidden="true"/> {t('Sebelumnya','Previous')}
      </button>
      <span className="mock-q-counter">{qIdx+1} / {sectionQuestions.length}</span>
      {qIdx<sectionQuestions.length-1
       ?<button type="button" className="primary-button" onClick={()=>setQIdx(i=>Math.min(sectionQuestions.length-1,i+1))}>
        {t('Soal Berikutnya','Next Question')} <ChevronRight size={16} aria-hidden="true"/>
       </button>
       :<button type="button" className="primary-button" disabled={busy} onClick={()=>setConfirmSubmit(true)}>
        <Lock size={15} aria-hidden="true"/> {sectionIndex===2?t('Kumpulkan & Lihat Skor','Submit & View Score'):t(`Kunci Seksi ${sectionIndex+1}`,`Lock Section ${sectionIndex+1}`)}
       </button>}
     </footer>
    </div>
   </div>
  </div>}

  {/* Confirm Submit Section Dialog */}
  {confirmSubmit&&<div className="mock-modal-backdrop" role="dialog" aria-modal="true" aria-label={t('Konfirmasi selesai seksi','Confirm section submission')}>
   <div className="mock-modal-card">
    <h3><AlertCircle size={18} aria-hidden="true"/> {sectionIndex===2?t('Selesaikan seluruh ujian?','Finish the entire mock exam?'):t(`Kunci Seksi ${sectionIndex+1} dan lanjut?`,`Lock Section ${sectionIndex+1} and continue?`)}</h3>
    <p>{t(
     `Terjawab: ${answeredInSection} dari ${sectionQuestions.length} soal${flaggedInSection>0?` · ${flaggedInSection} ditandai ragu`:''}. Setelah dikunci, kamu tidak dapat kembali ke seksi ini.`,
     `Answered: ${answeredInSection} of ${sectionQuestions.length} questions${flaggedInSection>0?` · ${flaggedInSection} flagged`:''}. Once locked, you cannot return to this section.`,
    )}</p>
    {answeredInSection<sectionQuestions.length&&<p className="mock-modal-warn">
     {t(`Masih ada ${sectionQuestions.length-answeredInSection} soal yang belum terjawab.`, `${sectionQuestions.length-answeredInSection} question(s) are still unanswered.`)}
    </p>}
    <div className="mock-modal-actions">
     <button type="button" className="secondary-button" onClick={()=>setConfirmSubmit(false)}>{t('Kembali Cek','Review Again')}</button>
     <button type="button" className="primary-button" disabled={busy} onClick={()=>void handleConfirmSubmitSection()}>
      {sectionIndex===2?t('Kumpulkan Ujian','Submit Exam'):t('Kunci & Lanjut','Lock & Continue')}
     </button>
    </div>
   </div>
  </div>}

  {/* Confirm Exit Dialog */}
  {confirmExit&&<div className="mock-modal-backdrop" role="dialog" aria-modal="true" aria-label={t('Konfirmasi keluar sementara','Confirm temporary exit')}>
   <div className="mock-modal-card">
    <h3>{t('Keluar sementara dari simulasi?','Pause and leave the exam screen?')}</h3>
    <p>{t(
     'Jawaban draf dan sisa waktu seksi ini akan tersimpan otomatis. Kamu bisa melanjutkannya kapan saja dari katalog Simulasi.',
     'Your draft answers and remaining section time will be saved automatically. You can resume anytime from the Mock Test catalog.',
    )}</p>
    <div className="mock-modal-actions">
     <button type="button" className="secondary-button" onClick={()=>setConfirmExit(false)}>{t('Tetap di Ujian','Stay in Exam')}</button>
     <button type="button" className="primary-button" onClick={()=>void handleExitWorkspace()}>{t('Simpan & Keluar','Save & Exit')}</button>
    </div>
   </div>
  </div>}
 </section>;
}
