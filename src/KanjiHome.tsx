import {useEffect,useMemo,useRef,useState,type KeyboardEvent,type ReactNode,type Ref} from 'react';
import {ArrowRight,BookmarkCheck,Check,ChevronDown,Grid2x2,Layers,List,PenTool,Repeat,Search,X} from 'lucide-react';
import type {LearnCourseId} from './learn-shared';
import type {LexiconSearchHit,LexiconUnit,TrackCatalog} from './lexicon-shared';
import {Japanese} from './LearnJapanese';
import LexiconAudioButton from './LexiconAudioButton';
import KanjiMasteryMap from './KanjiMasteryMap';
import strokeData from './data/kanji-strokes.json';
import {useLanguage} from './language';
import {readWriteMasteryMap,subscribeKanjiMastery} from './utils/kanji-mastery';
import './vocabulary-home.css';
import './kanji-home.css';

type Batch=LexiconUnit['batches'][number];
type Props={
 course:LearnCourseId;
 catalog:TrackCatalog;
 detail:LexiconUnit;
 level:'N3'|'N4'|'N5';
 unitId:string;
 busy:boolean;
 words:ReactNode;
 headingRef:Ref<HTMLHeadingElement>;
 onUnit:(id:string)=>void;
 onSession:(batch:Batch)=>void;
 onOpenSearchHit?:(hit:LexiconSearchHit)=>void;
 onUnitReview?:()=>void;
 onWeakPractice?:()=>void;
 onWriteDrill?:()=>void;
 onOpenKanjiItem?:(itemId:string,unitId:string)=>void;
 onStartSmartWriteDrill?:(itemIds:string[],title:string)=>void;
 onImportToFlashcards?:(itemIds:string[])=>void;
 viewMode?: 'unit'|'map';
 onViewModeChange?:(mode:'unit'|'map')=>void;
 refreshNonce?:number;
};
const strokes:Record<string,string[]>=strokeData.characters;
const strokeLabel=(term:string,t:(id:string,en:string)=>string)=>strokes[term]?t(`${strokes[term].length} goresan`,`${strokes[term].length} strokes`):t('Data goresan belum tersedia','Stroke order unavailable');

/** Browsing characters never saves a position, records study or starts a practice. */
export default function KanjiHome({course,catalog,detail,level,unitId,busy,words,headingRef,onUnit,onSession,onOpenSearchHit,onUnitReview,onWeakPractice,onWriteDrill,onOpenKanjiItem,onStartSmartWriteDrill,onImportToFlashcards,viewMode:controlledViewMode,onViewModeChange,refreshNonce=0}:Props){
 const {t}=useLanguage();
 const {unit,items,batches,progress,unitReview,weakItemIds=[]}=detail;
 const writableCount=items.filter(item=>Boolean(strokes[item.term]?.length)).length;
 const referenceCount=catalog.units.filter(value=>!value.available).length;
 const [internalViewMode,setInternalViewMode]=useState<'unit'|'map'>('unit');
 const viewMode=controlledViewMode??internalViewMode;
 const setViewMode=(mode:'unit'|'map')=>{setInternalViewMode(mode);onViewModeChange?.(mode);};
 const [masteryTick,setMasteryTick]=useState(0);
 useEffect(()=>subscribeKanjiMastery(()=>setMasteryTick(n=>n+1)),[]);
 const writeMap=useMemo(()=>readWriteMasteryMap(),[masteryTick]);
 const [selectedId,setSelectedId]=useState<string>();
 const selected=batches.find(batch=>batch.id===selectedId)??batches.find(batch=>batch.itemIds.some(id=>!progress[id]?.completed))??batches[0];
 const sessionItems=selected?.itemIds.map(id=>items.find(item=>item.id===id)!).filter(Boolean)??[];
 const [characterId,setCharacterId]=useState<string>();
 const [query,setQuery]=useState(''),[hits,setHits]=useState<LexiconSearchHit[]>([]),[searching,setSearching]=useState(false);
 const searchVersion=useRef(0);
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const character=sessionItems.find(item=>item.id===characterId)??sessionItems.find(item=>!progress[item.id]?.completed)??sessionItems[0];
 const completed=sessionItems.filter(item=>progress[item.id]?.completed).length;
 const started=selected?.practiceStarted||sessionItems.some(item=>progress[item.id]?.read||progress[item.id]?.latest!=null);
 const action=selected?`${completed===sessionItems.length?t("Buka","Open"):started?t("Lanjutkan","Continue"):t("Mulai","Start")} ${selected.title}`:'';
 const example=character?.examples[0];

 useEffect(()=>{
  const trimmed=query.trim();
  if(!trimmed){setHits([]);setSearching(false);return;}
  const id=++searchVersion.current;
  setSearching(true);
  const timer=setTimeout(()=>{
   void window.obo.lexicon.search('kanji',trimmed,course).then(result=>{
    if(searchVersion.current===id){setHits(result);setSearching(false);}
   }).catch(()=>{
    if(searchVersion.current===id){setHits([]);setSearching(false);}
   });
  },140);
  return()=>clearTimeout(timer);
 },[query,course]);

 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==='ArrowDown'?Math.min(index+1,sessionItems.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?sessionItems.length-1:null;
  if(next===null)return;event.preventDefault();setCharacterId(sessionItems[next].id);rows.current.get(sessionItems[next].id)?.focus();
 }
 const trimmedQuery=query.trim();
 return <div className="kanji-home">
  <header className="lexicon-heading vocabulary-heading">
   <div>
    <h1 ref={headingRef} tabIndex={-1}>{t('Kanji Jepang','Japanese Kanji')}</h1>
    <p>{t(`${catalog.units.length} unit ${level} · ${catalog.total} kanji dalam inventaris`,`${catalog.units.length} ${level} ${catalog.units.length===1?'unit':'units'} · ${catalog.total} kanji`)}</p>
   </div>
   <div className="kanji-home-head-tools">
    {onOpenKanjiItem&&<div className="kanji-view-switch" role="group" aria-label={t('Mode tampilan kanji','Kanji view mode')}>
     <button type="button" aria-pressed={viewMode==='unit'} onClick={()=>setViewMode('unit')}>
      <List size={14} aria-hidden="true"/>
      <span>{t('Per Unit','By Unit')}</span>
     </button>
     <button type="button" aria-pressed={viewMode==='map'} onClick={()=>{setQuery('');setViewMode('map');}}>
      <Grid2x2 size={14} aria-hidden="true"/>
      <span>{t('Peta Kanji','Mastery Map')}</span>
     </button>
    </div>}
    <div className="vocabulary-search-box" role="search">
     <Search size={16} aria-hidden="true"/>
     <input
      type="search"
      value={query}
      onChange={event=>setQuery(event.target.value)}
      placeholder={t('Cari kanji, on/kun, atau arti lintas unit…','Search kanji, readings, or meanings…')}
      aria-label={t('Cari kanji lintas unit','Search kanji across units')}
     />
     {query&&<button type="button" className="vocabulary-search-clear" aria-label={t('Hapus pencarian','Clear search')} onClick={()=>setQuery('')}><X size={15}/></button>}
    </div>
   </div>
  </header>
  <div className="learn-course-progress lexicon-course-progress vocabulary-progress">
   <p>
    <strong>{catalog.completed}</strong> {t(`dari ${catalog.availableTotal} kanji selesai`,`of ${catalog.availableTotal} kanji completed`)}
    {catalog.mastered>0&&<span className="vocabulary-progress-meta"> · {t(`${catalog.mastered} dikuasai`,`${catalog.mastered} mastered`)}</span>}
    {catalog.needsReview>0&&<span className="vocabulary-progress-meta is-review"> · {t(`${catalog.needsReview} perlu diulang`,`${catalog.needsReview} to review`)}</span>}
   </p>
   <progress aria-label={t("Progres kanji tersedia","Available kanji progress")} value={catalog.completed} max={catalog.availableTotal}/>
  </div>
  {trimmedQuery?<section className="vocabulary-search-results" aria-label={t('Hasil pencarian kanji','Kanji search results')}>
   <header>
    <h2>{searching?t('Mencari kanji…','Searching kanji…'):t(`${hits.length} kanji ditemukan untuk “${trimmedQuery}”`,`${hits.length} kanji matching “${trimmedQuery}”`)}</h2>
    <button type="button" className="text-button" onClick={()=>setQuery('')}>{t('Kembali ke daftar sesi','Back to sessions')}</button>
   </header>
   {!searching&&!hits.length?<p className="vocabulary-search-empty">{t('Tidak ada kanji yang cocok. Coba huruf kanji, bacaan on/kun, kata contoh, atau arti.','No matching kanji. Try a character, on/kun reading, example word, or meaning.')}</p>:
    <ul className="vocabulary-search-list">{hits.map(hit=><li key={hit.id}>
     <button type="button" className="vocabulary-search-row kanji-search-row" disabled={busy} onClick={()=>{setQuery('');onOpenSearchHit?.(hit);}}>
      <span className="kanji-search-glyph" lang="ja">{hit.term}</span>
      <span className="kanji-search-info">
       <strong className="vocabulary-search-meaning">{hit.meaning}</strong>
       {(hit.on||hit.kun)&&<small className="kanji-search-readings" lang="ja">{[hit.on&&`On: ${hit.on}`,hit.kun&&`Kun: ${hit.kun}`].filter(Boolean).join(' · ')}</small>}
      </span>
      <span className="vocabulary-search-meta">
       <span className="vocabulary-search-unit">Unit {hit.unitId.slice(1)}</span>
       <span className="vocabulary-search-pos">{strokeLabel(hit.term,t)}</span>
       {hit.inFlashcards&&<span className="vocabulary-search-saved"><BookmarkCheck size={12} aria-hidden="true"/>{t('Hafalan','SRS')}</span>}
       {hit.progress.mastered?<span className="vocabulary-session-status complete"><Check size={12}/>{t('Dikuasai','Mastered')}</span>:hit.progress.needsReview?<span className="vocabulary-session-status review"><Repeat size={12}/>{t('Ulangi','Review')}</span>:null}
      </span>
      <ArrowRight size={15} aria-hidden="true"/>
     </button>
    </li>)}</ul>}
  </section>:viewMode==='map'&&onOpenKanjiItem?<KanjiMasteryMap course={course} busy={busy} refreshNonce={refreshNonce} onOpenKanjiItem={onOpenKanjiItem} onStartSmartWriteDrill={(ids,title)=>onStartSmartWriteDrill?.(ids,title)} onImportToFlashcards={ids=>onImportToFlashcards?.(ids)}/>:<>
  <div className="vocabulary-unit-bar"><div className="vocabulary-unit-picker"><label htmlFor="kanji-unit">{t("Unit kanji","Kanji unit")}</label><select id="kanji-unit" value={unitId} disabled={busy} onChange={event=>onUnit(event.target.value)}>{catalog.units.map(value=><option key={value.id} value={value.id}>Unit {value.id.slice(1)} · {value.title}{value.available?'':t(" · Referensi (Inggris)"," · Reference (English)")}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></div>{referenceCount>0&&<p>{t(`${referenceCount} unit tersedia sebagai referensi (Inggris)`,`${referenceCount} units are available as English references`)}</p>}</div>
  {unit.id!==unitId?<p className="vocabulary-loading" role="status">{t(`Menyiapkan Unit ${unitId.slice(1)}…`,`Loading Unit ${unitId.slice(1)}…`)}</p>:!batches.length?<section className="vocabulary-directory"><header><h2>Unit {unit.id.slice(1)} · {unit.title}</h2><span className="learn-badge">{t("Referensi sumber (Inggris)","Source reference (English)")}</span><p>{t(`Semua ${items.length} kanji dapat dibaca. Materi Indonesia dan latihan untuk unit ini belum tersedia.`,`Read all ${items.length} kanji as a reference. This unit has no lessons or practice yet.`)}</p></header>{words}</section>:<div className="kanji-home-layout">
   <section className="kanji-home-syllabus" aria-label={t('Sesi kanji','Kanji sessions')}><h2 tabIndex={-1}>{batches.length>1?t('Pilih sesi','Choose a session'):t('Belajar dalam satu sesi','Study in one session')}</h2>
    {batches.length>1&&<div className="study-field"><label htmlFor="kanji-session-picker">{t('Sesi','Session')}</label><select id="kanji-session-picker" value={selected?.id??''} onChange={event=>{setSelectedId(event.target.value);setCharacterId(undefined);}}>{batches.map(batch=><option key={batch.id} value={batch.id}>{batch.title}</option>)}</select></div>}
    {selected&&<p className="kanji-home-session">{selected.title} · {sessionItems.length} kanji · {sessionItems.reduce((sum,item)=>sum+item.questionCount,0)} {t('soal','questions')} <span className="kanji-home-session-status">{started||completed?t(`${completed}/${sessionItems.length} dipelajari`,`${completed}/${sessionItems.length} studied`):t("Belum dimulai","Not started")}</span></p>}
    <div className="kanji-catalog-list" aria-label={t("Daftar pratinjau kanji","Kanji preview list")}>{sessionItems.map((item,index)=>{
     const status=progress[item.id];
     const writeStatus=writeMap[item.term]?.status;
     return <button key={item.id} ref={element=>{if(element)rows.current.set(item.id,element);else rows.current.delete(item.id);}} className="kanji-catalog-row" aria-label={t(`Pratinjau kanji ${item.term}`,`Preview kanji ${item.term}`)} aria-pressed={character?.id===item.id} aria-controls="kanji-home-preview" onClick={()=>setCharacterId(item.id)} onKeyDown={event=>key(event,index)}>
      <span className="kanji-catalog-character" lang="ja">{item.term}</span>
      <span className="kanji-catalog-meaning">{item.meaning}</span>
      <span className="kanji-catalog-meta">
       {writeStatus==='fluent'&&<span className="kanji-written-pill" title={t('Lancar ditulis dari ingatan','Fluent recall writing')}><PenTool size={11} aria-hidden="true"/></span>}
       {item.inFlashcards&&<span className="vocabulary-search-saved" title={t('Sudah di Hafalan','In Flashcards')}><BookmarkCheck size={12} aria-hidden="true"/></span>}
       {status?.mastered?<span className="vocabulary-session-status complete" aria-label={t('Dikuasai','Mastered')}><Check size={12}/></span>:status?.needsReview?<span className="vocabulary-session-status review" aria-label={t('Perlu diulang','Review')}><Repeat size={12}/></span>:null}
       <span className="kanji-catalog-strokes">{strokeLabel(item.term,t)}</span>
      </span>
      <ArrowRight size={18} aria-hidden="true"/>
     </button>;
    })}</div>
   </section>
   {selected&&character&&<section className="kanji-home-preview" id="kanji-home-preview" aria-label="Pratinjau kanji"><h2>{t("Pratinjau kanji","Kanji preview")}</h2>
    <div className="kanji-home-identity">
     {(character.inFlashcards||progress[character.id]?.mastered||progress[character.id]?.needsReview)&&<div className="vocabulary-preview-tags">
      {character.inFlashcards&&<span className="vocabulary-preview-saved"><BookmarkCheck size={12} aria-hidden="true"/>{t('Di Hafalan','In Flashcards')}</span>}
      {progress[character.id]?.mastered?<span className="vocabulary-session-status complete">{t('Dikuasai','Mastered')}</span>:progress[character.id]?.needsReview?<span className="vocabulary-session-status review">{t('Perlu diulang','Review')}</span>:null}
     </div>}
     <h3 className="kanji-home-character" lang="ja">{character.term}</h3>
     <p className="kanji-home-meaning">{character.meaning}</p>
     <p className="kanji-home-strokes">{strokeLabel(character.term,t)}</p>
     <dl className="kanji-home-readings"><div><dt>On</dt><dd lang="ja">{character.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{character.kun||'—'}</dd></div></dl>
    </div>
    {example&&<div className="kanji-home-example">
     <div className="kanji-home-context-word">
      <div className="kanji-home-word-row">
       <h4 className="kanji-home-word" lang="ja">{example.word||character.term}</h4>
       <LexiconAudioButton courseId={course} itemId={character.id} slotId="word-0" text={example.reading||example.word||character.term} role="narrator" label={t(`Dengarkan ${example.word||character.term}`,`Listen to ${example.word||character.term}`)}/>
      </div>
      {example.reading&&<p className="kanji-home-reading" lang="ja">{example.reading}</p>}
     </div>
     <blockquote><p><Japanese text={example.ja}/></p>{example.translation&&<p>{example.translation}</p>}</blockquote>
    </div>}
    <p className="kanji-home-animation-note">{t("Animasi & kanvas latihan tulis goresan tersedia di materi.","Stroke animation & interactive writing canvas are inside the lesson.")}</p>
    <button className="primary-button kanji-home-entry" disabled={busy} onClick={()=>onSession(selected)}>{action}<ArrowRight size={17}/></button>
   </section>}
  </div>}
  {unit.id===unitId&&batches.length>0&&(unitReview||weakItemIds.length>0||(onWriteDrill&&writableCount>0))&&<section className="vocabulary-unit-review-strip" aria-label={t('Latihan penguatan kanji unit','Unit kanji reinforcement practice')}>
   <div className="vocabulary-review-strip-head">
    <h3>{t('Uji & perkuat kanji unit ini','Review & strengthen this unit')}</h3>
    <p>{t('Latihan acak untuk menguji bacaan & tulisan kanji langsung dalam konteks kalimat.','Shuffled drills testing kanji reading & recall writing directly in sentence context.')}</p>
   </div>
   <div className="vocabulary-review-grid">
    {unitReview&&onUnitReview&&<div className="vocabulary-review-card">
     <span className="vocabulary-review-icon" aria-hidden="true"><Layers size={18}/></span>
     <div className="vocabulary-review-copy">
      <div className="vocabulary-review-title-row">
       <strong>{t(`Mini-review Unit ${unit.id.slice(1)}`,`Unit ${unit.id.slice(1)} mini-review`)}</strong>
       {unitReview.best!==null&&<span className="vocabulary-review-pill">{t(`Terbaik ${unitReview.best}%`,`Best ${unitReview.best}%`)}</span>}
      </div>
      <p>{t(`${unitReview.questionCount} soal acak · pilihan ganda & ketik bacaan kanji`,`${unitReview.questionCount} shuffled questions · MCQ & typed kanji reading`)}</p>
     </div>
     <button type="button" className="secondary-button" disabled={busy} onClick={onUnitReview}>{unitReview.inProgress?t('Lanjutkan mini-review','Continue mini-review'):t('Mulai mini-review','Start mini-review')}<ArrowRight size={15}/></button>
    </div>}
    {onWriteDrill&&writableCount>0&&<div className="vocabulary-review-card">
     <span className="vocabulary-review-icon" aria-hidden="true"><PenTool size={18}/></span>
     <div className="vocabulary-review-copy">
      <div className="vocabulary-review-title-row">
       <strong>{t(`Latih tulis Unit ${unit.id.slice(1)}`,`Unit ${unit.id.slice(1)} write drill`)}</strong>
       <span className="vocabulary-review-pill">{t('Mode Ingatan','Recall mode')}</span>
      </div>
      <p>{t(`Tulis ${writableCount} kanji dari konteks kalimat tanpa contekan`,`Write ${writableCount} kanji from sentence context without hints`)}</p>
     </div>
     <button type="button" className="secondary-button" disabled={busy} onClick={onWriteDrill}>{t('Mulai latih tulis','Start write drill')}<ArrowRight size={15}/></button>
    </div>}
    {weakItemIds.length>0&&onWeakPractice&&<div className="vocabulary-review-card is-weak">
     <span className="vocabulary-review-icon" aria-hidden="true"><Repeat size={18}/></span>
     <div className="vocabulary-review-copy">
      <div className="vocabulary-review-title-row">
       <strong>{t('Drill kanji perlu diulang','Weak-kanji drill')}</strong>
       <span className="vocabulary-review-pill is-weak">{t(`${weakItemIds.length} kanji`,`${weakItemIds.length} kanji`)}</span>
      </div>
      <p>{t('Fokus melatih ulang kanji di unit ini yang skornya belum 100%.','Focuses on kanji in this unit that have not reached 100% yet.')}</p>
     </div>
     <button type="button" className="secondary-button" disabled={busy} onClick={onWeakPractice}><Repeat size={15}/>{t(`Latih ${weakItemIds.length} kanji`,`Practice ${weakItemIds.length}`)}</button>
    </div>}
   </div>
  </section>}
  </>}
 </div>;
}
