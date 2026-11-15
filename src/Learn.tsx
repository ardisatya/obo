import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { LearnCatalog, LearnLesson, LearnPractice, LearnProgress, LearnUnitDetail } from './learn-shared';
import './learn.css';
import CurriculumIndex from './LearnCatalog';
import UnitWorkspace from './LearnUnit';
import Practice from './LearnPractice';
import GuidedLesson from './LearnLesson';
import {LearnScriptContext} from './LearnJapanese';
import type {LearnScript} from './learn-script';
import {useLearnTokenizerStatus,retryLearnTokenizer} from './learn-tokenizer';
const course='jlpt-n5';
type Route={kind:'catalog'}|{kind:'unit';id:string}|{kind:'lesson';id:string}|{kind:'review';id:string}|{kind:'kana'};
const message=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function Learn({active,script,onScriptChange}:{active:boolean;script:LearnScript;onScriptChange:(script:LearnScript)=>Promise<void>}){
  const [catalog,setCatalog]=useState<LearnCatalog|null>(null),[route,setRoute]=useState<Route>({kind:'catalog'}),[unit,setUnit]=useState<LearnUnitDetail|null>(null),[lesson,setLesson]=useState<LearnLesson|null>(null),[practice,setPractice]=useState<LearnPractice|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false);
  const epoch=useRef(0),root=useRef<HTMLElement>(null),lock=useRef(false);
  const [practiceFocusRequest,setPracticeFocusRequest]=useState(0);
  const [scriptBusy,setScriptBusy]=useState(false),[pendingScript,setPendingScript]=useState<LearnScript|null>(null);const scriptLock=useRef(false);
  const shownScript=pendingScript??script;
  const tokenizerStatus=useLearnTokenizerStatus();
  const [scriptError,setScriptError]=useState(''),[retryScript,setRetryScript]=useState<LearnScript|null>(null);
  async function changeScript(next:LearnScript){if(scriptLock.current)return;scriptLock.current=true;setScriptBusy(true);setPendingScript(next);setScriptError('');setRetryScript(null);try{await onScriptChange(next);}catch(e){setScriptError(message(e));setRetryScript(next);}finally{scriptLock.current=false;setScriptBusy(false);setPendingScript(null);}}
  const fail=(e:unknown)=>setError(message(e));
  const progress=catalog?.progress;
  function updateProgress(value:LearnProgress){setCatalog(c=>c?{...c,progress:value}:c);}
  async function loadCatalog(){setLoading(true);setError('');try{setCatalog(await window.obo.learn.catalog());}catch(e){fail(e);}finally{setLoading(false);}}
  useEffect(()=>{void loadCatalog();},[]);
  useEffect(()=>{const id=++epoch.current;setError('');setPractice(null);setLesson(null);setUnit(null);root.current?.scrollTo(0,0);
    if(route.kind==='catalog'){if(catalog)setLoading(false);return;}
    const run=async()=>{setLoading(true);try{
      if(route.kind==='unit'){const data=await window.obo.learn.unit(course,route.id);if(epoch.current===id)setUnit(data);}
      if(route.kind==='lesson'){const data=await window.obo.learn.lesson(course,route.id);if(epoch.current===id)setLesson(data);}
      if(route.kind==='review'){const data=await window.obo.learn.startPractice(course,route.id);if(epoch.current===id)setPractice(data);}
      const data=await window.obo.learn.progress(course);if(epoch.current===id)updateProgress(data);
    }catch(e){if(epoch.current===id)fail(e);}finally{if(epoch.current===id)setLoading(false);}};
    void run();return()=>{epoch.current++;};
  },[route]);
  function go(next:Route){if(lock.current)return;setRoute(next);}
  async function mutate(action:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await action();}catch(e){fail(e);}finally{lock.current=false;setBusy(false);}}
  async function start(id:string,fresh=false){await mutate(async()=>{const next=await window.obo.learn.startPractice(course,id,fresh);if(route.kind==='lesson'&&!catalog?.progress.objectives[next.contextId]?.read)updateProgress(await window.obo.learn.markRead(course,next.contextId));setPractice(next);setPracticeFocusRequest(n=>n+1);});}
  const heading=route.kind==='catalog'?'Learn · Grammar Jepang':route.kind==='unit'?unit?.unit.title:route.kind==='lesson'?lesson?.title:route.kind==='kana'?'Persiapan kana':catalog?.reviews.find(r=>r.id===route.id)?.title;
  return <LearnScriptContext.Provider value={shownScript}><section ref={root} className={`learn-page ${route.kind==='catalog'?'curriculum-page':route.kind==='unit'?'unit-page':''}`} aria-label="Learn Grammar" tabIndex={0} aria-busy={loading}>
    <div className={`learn-shell ${route.kind==='catalog'?'curriculum-shell':route.kind==='unit'?'unit-shell':route.kind==='lesson'?'lesson-shell':''}`}>
      {route.kind!=='catalog'&&<div className="learn-breadcrumb"><button className="text-button" disabled={busy} onClick={()=>go(route.kind==='lesson'&&lesson?{kind:'unit',id:lesson.unitId}:{kind:'catalog'})}><ArrowLeft size={15}/>{route.kind==='lesson'?'Kembali ke unit':'Semua unit'}</button><span>LEARN / N5{route.kind!=='kana'?' / '+('id' in route?route.id:''):''}</span></div>}
      {error&&<div className="learn-error" role="alert"><p>{error}</p><button className="secondary-button" onClick={()=>route.kind==='catalog'?void loadCatalog():setRoute({...route})}>Coba lagi</button></div>}
      {scriptError&&<div className="learn-error" role="alert"><p>Mode tulisan belum tersimpan. {scriptError}</p><button className="secondary-button" disabled={scriptBusy} onClick={()=>retryScript&&void changeScript(retryScript)}>Coba simpan lagi</button></div>}
      {shownScript==='kana'&&tokenizerStatus.error&&<div className="learn-error" role="alert"><p>Pemisahan kata belum tersedia. Teks Kana tetap dapat dibaca.</p><button className="secondary-button" onClick={retryLearnTokenizer}>Coba pisahkan lagi</button></div>}
      {loading?<div className="learn-loading" role="status">Menyiapkan ruang belajar…</div>:!catalog?<div className="learn-loading">Materi belum dapat dibuka.</div>:<>
      {route.kind==='catalog'?<CurriculumIndex catalog={catalog} onUnit={id=>go({kind:'unit',id})} onLesson={id=>go({kind:'lesson',id})} onReview={id=>go({kind:'review',id})} onKana={()=>go({kind:'kana'})}/>:route.kind==='unit'&&unit?<UnitWorkspace key={unit.unit.id} detail={unit} progress={catalog.progress} onLesson={id=>go({kind:'lesson',id})}/>:route.kind==='lesson'&&lesson?<GuidedLesson key={lesson.id} script={shownScript} scriptBusy={scriptBusy} onScriptChange={next=>void changeScript(next)} lesson={lesson} progress={catalog.progress.objectives[lesson.id]} active={active} busy={busy} practice={practice} focusRequest={practiceFocusRequest} onBack={()=>go({kind:'unit',id:lesson.unitId})} onStart={()=>void start(lesson.id)} onRestart={()=>void start(lesson.id,true)} onAnswer={(questionId,optionId)=>{if(practice)void mutate(async()=>{const result=await window.obo.learn.answer({sessionId:practice.id,questionId,optionId,submissionId:crypto.randomUUID()});setPractice(result.practice);updateProgress(result.progress);});}} onLesson={id=>go({kind:'lesson',id})}/>:route.kind==='review'&&practice?<>
        <header className="learn-detail-heading"><h1>{heading}</h1><p>20 soal dari unit yang telah diperkenalkan. Boleh diulang kapan saja.</p><span>Nilai terakhir: {progress?.reviews[route.id].latest??'—'} · Terbaik: {progress?.reviews[route.id].best??'—'}</span></header>
        <Practice key={practice.id} practice={practice} focusRequest={practiceFocusRequest} busy={busy} active={active} onAnswer={(questionId,optionId)=>void mutate(async()=>{const result=await window.obo.learn.answer({sessionId:practice.id,questionId,optionId,submissionId:crypto.randomUUID()});setPractice(result.practice);updateProgress(result.progress);})} onRestart={()=>void start(route.id,true)}/>
      </>:route.kind==='kana'?<Kana/>:null}
      </>}
    </div>
  </section></LearnScriptContext.Provider>;
}
const kanaRows=[['a i u e o','あいうえお','アイウエオ'],['ka ki ku ke ko','かきくけこ','カキクケコ'],['sa shi su se so','さしすせそ','サシスセソ'],['ta chi tsu te to','たちつてと','タチツテト'],['na ni nu ne no','なにぬねの','ナニヌネノ'],['ha hi fu he ho','はひふへほ','ハヒフヘホ'],['ma mi mu me mo','まみむめも','マミムメモ'],['ya yu yo','やゆよ','ヤユヨ'],['ra ri ru re ro','らりるれろ','ラリルレロ'],['wa wo n','わをん','ワヲン']];
function Kana(){return <><header className="learn-detail-heading"><h1>Kenali hiragana & katakana.</h1><p>U00 · Opsional. Bekal membaca sebelum Unit 01. Bagian ini tidak dihitung dalam progres N5.</p></header><div className="learn-kana"><table><thead><tr><th>Bacaan</th><th>Hiragana</th><th>Katakana</th></tr></thead><tbody>{kanaRows.map(row=><tr key={row[0]}><td>{row[0]}</td><td lang="ja">{[...row[1]].join('　')}</td><td lang="ja">{[...row[2]].join('　')}</td></tr>)}</tbody></table><article><h2>Tanda kecil, perubahan besar</h2><p>Dakuten mengubah bunyi: か → が (ka → ga), さ → ざ (sa → za), た → だ (ta → da), は → ば (ha → ba). Handakuten mengubah baris は menjadi ぱ (pa).</p><p>ゃ・ゅ・ょ kecil bergabung dengan kana berakhiran i: きゃ (kya), しゅ (shu), ちょ (cho). Bedakan きや (ki-ya) dengan きゃ (kya).</p><p>っ kecil memberi jeda sebelum konsonan berikutnya: きて (kite) dan きって (kitte) berbeda. Dalam katakana bentuknya ッ.</p><p>Vokal panjang perlu dibaca lebih lama: おばさん (obasan) dan おばあさん (obaasan) berbeda makna. おう dan おお sering menyatakan o panjang; katakana memakai ー, misalnya コーヒー (kōhī).</p><p>Partikel は dibaca wa, へ dibaca e, dan を dibaca o. Di luar fungsi partikel, は dan へ dibaca ha dan he.</p></article></div></>;}
