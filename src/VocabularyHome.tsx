import {useEffect,useRef,useState,type KeyboardEvent,type ReactNode,type Ref} from 'react';
import {ArrowRight,BookmarkCheck,Check,ChevronDown,Layers,Repeat,Search,X} from 'lucide-react';
import type {LearnCourseId} from './learn-shared';
import type {LexiconSearchHit,LexiconUnit,TrackCatalog} from './lexicon-shared';
import {Japanese} from './LearnJapanese';
import LexiconAudioButton from './LexiconAudioButton';
import PitchReading from './PitchReading';
import {formatVocabPos} from './WordSpotlight';
import './vocabulary-home.css';
import {useLanguage} from './language';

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
};

/** The syllabus and its preview are read-only; only explicit callbacks leave the homepage. */
export default function VocabularyHome({course,catalog,detail,level,unitId,busy,words,headingRef,onUnit,onSession,onOpenSearchHit,onUnitReview,onWeakPractice}:Props){
 const {t}=useLanguage();
 const {unit,items,batches,progress,unitReview,weakItemIds=[]}=detail;
 const referenceCount=catalog.units.filter(value=>!value.available).length;
 const complete=(batch:Batch)=>batch.itemIds.filter(id=>progress[id]?.completed).length;
 const masteredCount=(batch:Batch)=>batch.itemIds.filter(id=>progress[id]?.mastered).length;
 const reviewCount=(batch:Batch)=>batch.itemIds.filter(id=>progress[id]?.needsReview).length;
 const next=batches.find(batch=>complete(batch)<batch.itemIds.length);
 const [selection,setSelection]=useState(next?.id??batches[0]?.id),[wordId,setWordId]=useState<string>();
 const [query,setQuery]=useState(''),[hits,setHits]=useState<LexiconSearchHit[]>([]),[searching,setSearching]=useState(false);
 const searchVersion=useRef(0);
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const selected=batches.find(batch=>batch.id===selection)??next??batches[0];
 const selectedItems=selected?.itemIds.map(id=>items.find(item=>item.id===id)!).filter(Boolean)??[];
 const word=selectedItems.find(item=>item.id===wordId)??selectedItems.find(item=>!progress[item.id]?.completed)??selectedItems[0];
 const completed=selected?complete(selected):0;
 const readingStarted=selected?.itemIds.some(id=>progress[id]?.read||progress[id]?.latest!==null);
 const action=selected?(completed===selected.itemIds.length?t("Buka","Open"):selected.practiceStarted||readingStarted?t("Lanjutkan","Continue"):t("Mulai","Start"))+' '+selected.title:'';

 useEffect(()=>{
  const trimmed=query.trim();
  if(!trimmed){setHits([]);setSearching(false);return;}
  const id=++searchVersion.current;
  setSearching(true);
  const timer=setTimeout(()=>{
   void window.obo.lexicon.search('vocabulary',trimmed,course).then(result=>{
    if(searchVersion.current===id){setHits(result);setSearching(false);}
   }).catch(()=>{
    if(searchVersion.current===id){setHits([]);setSearching(false);}
   });
  },140);
  return()=>clearTimeout(timer);
 },[query,course]);

 function choose(id:string){setSelection(id);setWordId(undefined);}
 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const at=event.key==='ArrowDown'?Math.min(index+1,batches.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?batches.length-1:null;
  if(at===null)return;event.preventDefault();choose(batches[at].id);rows.current.get(batches[at].id)?.focus();
 }
 const trimmedQuery=query.trim();
 return <div className="vocabulary-home">
  <header className="lexicon-heading vocabulary-heading">
   <div>
    <h1 ref={headingRef} tabIndex={-1}>{t('Kosakata Jepang','Japanese Vocabulary')}</h1>
    <p>{t(`${catalog.units.length} unit ${level} · ${catalog.total} kata dalam inventaris`,`${catalog.units.length} ${level} ${catalog.units.length===1?'unit':'units'} · ${catalog.total} words`)}</p>
   </div>
   <div className="vocabulary-search-box" role="search">
    <Search size={16} aria-hidden="true"/>
    <input
     type="search"
     value={query}
     onChange={event=>setQuery(event.target.value)}
     placeholder={t('Cari kata, bacaan, atau arti lintas unit…','Search words, readings, or meanings…')}
     aria-label={t('Cari kosakata lintas unit','Search vocabulary across units')}
    />
    {query&&<button type="button" className="vocabulary-search-clear" aria-label={t('Hapus pencarian','Clear search')} onClick={()=>setQuery('')}><X size={15}/></button>}
   </div>
  </header>
  <div className="learn-course-progress lexicon-course-progress vocabulary-progress">
   <p>
    <strong>{catalog.completed}</strong> {t(`dari ${catalog.availableTotal} kata selesai`,`of ${catalog.availableTotal} words completed`)}
    {catalog.mastered>0&&<span className="vocabulary-progress-meta"> · {t(`${catalog.mastered} dikuasai`,`${catalog.mastered} mastered`)}</span>}
    {catalog.needsReview>0&&<span className="vocabulary-progress-meta is-review"> · {t(`${catalog.needsReview} perlu diulang`,`${catalog.needsReview} to review`)}</span>}
   </p>
   <progress aria-label={t("Progres kosakata tersedia","Available vocabulary progress")} value={catalog.completed} max={catalog.availableTotal}/>
  </div>
  {trimmedQuery?<section className="vocabulary-search-results" aria-label={t('Hasil pencarian kosakata','Vocabulary search results')}>
   <header>
    <h2>{searching?t('Mencari kosakata…','Searching vocabulary…'):t(`${hits.length} kata ditemukan untuk “${trimmedQuery}”`,`${hits.length} ${hits.length===1?'word':'words'} matching “${trimmedQuery}”`)}</h2>
    <button type="button" className="text-button" onClick={()=>setQuery('')}>{t('Kembali ke daftar sesi','Back to sessions')}</button>
   </header>
   {!searching&&!hits.length?<p className="vocabulary-search-empty">{t('Tidak ada kata yang cocok. Coba kanji, hiragana, atau arti Indonesia/Inggris.','No matching words. Try kanji, kana, or a meaning.')}</p>:
    <ul className="vocabulary-search-list">{hits.map(hit=><li key={hit.id}>
     <button type="button" className="vocabulary-search-row" disabled={busy} onClick={()=>{setQuery('');onOpenSearchHit?.(hit);}}>
      <span className="vocabulary-search-term"><strong lang="ja">{hit.term}</strong>{hit.reading&&hit.reading!==hit.term&&<small lang="ja">{hit.reading}</small>}</span>
      <span className="vocabulary-search-meaning">{hit.meaning}</span>
      <span className="vocabulary-search-meta">
       <span className="vocabulary-search-unit">Unit {hit.unitId.slice(1)}</span>
       {hit.pos&&<span className="vocabulary-search-pos">{formatVocabPos(hit.pos,t).split(' · ')[0]}</span>}
       {hit.inFlashcards&&<span className="vocabulary-search-saved"><BookmarkCheck size={12} aria-hidden="true"/>{t('Hafalan','SRS')}</span>}
       {hit.progress.mastered?<span className="vocabulary-session-status complete"><Check size={12}/>{t('Dikuasai','Mastered')}</span>:hit.progress.needsReview?<span className="vocabulary-session-status review"><Repeat size={12}/>{t('Ulangi','Review')}</span>:null}
      </span>
      <ArrowRight size={15} aria-hidden="true"/>
     </button>
    </li>)}</ul>}
  </section>:<>
  <div className="vocabulary-unit-bar"><div className="vocabulary-unit-picker"><label htmlFor="vocabulary-unit">{t("Unit kosakata","Vocabulary unit")}</label><select id="vocabulary-unit" value={unitId} disabled={busy} onChange={event=>onUnit(event.target.value)}>{catalog.units.map(value=><option key={value.id} value={value.id}>Unit {value.id.slice(1)} · {value.title}{value.available?'':t(" · Referensi (Inggris)"," · Reference (English)")}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></div>{referenceCount>0&&<p>{t(`${referenceCount} unit tersedia sebagai referensi (Inggris)`,`${referenceCount} units are available as English references`)}</p>}</div>
  {unit.id!==unitId?<p className="vocabulary-loading" role="status">{t(`Menyiapkan Unit ${unitId.slice(1)}…`,`Loading Unit ${unitId.slice(1)}…`)}</p>:!batches.length?<section className="vocabulary-directory"><header><h2>Unit {unit.id.slice(1)} · {unit.title}</h2><span className="learn-badge">{t("Referensi sumber (Inggris)","Source reference (English)")}</span><p>{t(`Semua ${items.length} kata dapat dibaca. Materi Indonesia dan latihan untuk unit ini belum tersedia.`,`Read all ${items.length} words as a reference. This unit has no lessons or practice yet.`)}</p></header>{words}</section>:<div className="vocabulary-session-layout">
   <section className="vocabulary-syllabus" aria-label={t("Sesi kosakata","Vocabulary sessions")}><h2 tabIndex={-1}>{t("Belajar dalam sesi singkat","Study in short sessions")}</h2><p className="vocabulary-syllabus-description">{t("5 kata dan 10 soal di setiap sesi.","5 words and 10 questions in each session.")}</p>
    <div className="vocabulary-session-list" aria-label={t("Daftar sesi kosakata","Vocabulary session list")}>{batches.map((batch,index)=>{
     const done=complete(batch),mastered=masteredCount(batch),toReview=reviewCount(batch),started=batch.practiceStarted||batch.itemIds.some(id=>progress[id]?.read||progress[id]?.latest!==null);
     const statusClass=done===batch.itemIds.length?(toReview>0?'review':'complete'):'';
     return <button className="vocabulary-session-row" key={batch.id} ref={element=>{if(element)rows.current.set(batch.id,element);else rows.current.delete(batch.id);}} disabled={busy} aria-label={t(`Pilih ${batch.title}`,`Select ${batch.title}`)} aria-pressed={selected?.id===batch.id} aria-controls="vocabulary-session-preview" onClick={()=>choose(batch.id)} onKeyDown={event=>key(event,index)}>
      <span className="vocabulary-session-name"><strong>{batch.title}</strong><small>{t(`${batch.itemIds.length} kata · ${batch.itemIds.length*2} soal`,`${batch.itemIds.length} words · ${batch.itemIds.length*2} questions`)}</small></span><span className="vocabulary-session-words" lang="ja">{batch.itemIds.map(id=>items.find(item=>item.id===id)!.term).join(' · ')}</span><span className={`vocabulary-session-status ${statusClass}`}>{done===batch.itemIds.length&&mastered===batch.itemIds.length&&<Check size={15} aria-hidden="true"/>}{done===batch.itemIds.length&&toReview>0&&<Repeat size={13} aria-hidden="true"/>}{done||started?t(`${done}/${batch.itemIds.length} dipelajari`,`${done}/${batch.itemIds.length} studied`):t("Belum dimulai","Not started")}</span><span className="vocabulary-session-pick" aria-hidden="true">{t('Pilih','Select')}<ArrowRight size={15}/></span>
     </button>;
    })}</div>
   </section>
   {selected&&word&&<section className="vocabulary-preview" id="vocabulary-session-preview" aria-label={t("Pratinjau sesi","Session preview")}>
    <header><h2>{selected.id===next?.id?t("Berikutnya:","Next:"):t("Pratinjau","Preview")} {selected.title}</h2><p>{t(`${selected.itemIds.length} kata · ${selected.itemIds.length*2} soal`,`${selected.itemIds.length} words · ${selected.itemIds.length*2} questions`)}</p></header>
    <div className="vocabulary-word-chips" aria-label={t("Kata dalam sesi","Words in this session")}>{selectedItems.map(item=><button key={item.id} lang="ja" aria-label={t(`Pratinjau kata ${item.term}`,`Preview word ${item.term}`)} aria-pressed={word.id===item.id} onClick={()=>setWordId(item.id)}>{item.term}</button>)}</div>
    <p className="vocabulary-preview-caption">{t("Salah satu kata yang akan dipelajari","Sample word")}</p>
    <div className="vocabulary-preview-definition">
     {(word.guide?.pos||word.inFlashcards||progress[word.id]?.needsReview||progress[word.id]?.mastered)&&<div className="vocabulary-preview-tags">
      {word.guide?.pos&&<span className="vocabulary-preview-pos">{formatVocabPos(word.guide.pos,t).split(' · ')[0]}</span>}
      {word.inFlashcards&&<span className="vocabulary-preview-saved"><BookmarkCheck size={12} aria-hidden="true"/>{t('Di Hafalan','In Flashcards')}</span>}
      {progress[word.id]?.mastered?<span className="vocabulary-session-status complete">{t('Dikuasai','Mastered')}</span>:progress[word.id]?.needsReview?<span className="vocabulary-session-status review">{t('Perlu diulang','Review')}</span>:null}
     </div>}
     <div className="vocabulary-preview-term-row">
      <h3 className="vocabulary-preview-word" lang="ja" data-wide={[...word.term].length>8||undefined}>{word.available&&(!word.reading||word.reading===word.term)&&word.guide?.pitch?<PitchReading reading={word.term} pitch={word.guide.pitch}/>:word.term}</h3>
      {word.available&&<LexiconAudioButton courseId={course} itemId={word.id} slotId="term" text={word.reading||word.term} role="narrator" label={t(`Dengarkan ${word.term}`,`Listen to ${word.term}`)}/>}
     </div>
     {word.reading&&word.reading!==word.term&&<div className="vocabulary-preview-reading-row">
      <p className="vocabulary-preview-reading" lang="ja"><PitchReading reading={word.reading} pitch={word.available?word.guide?.pitch:undefined}/></p>
     </div>}
     <p className="vocabulary-preview-meaning">{word.meaning}</p>
    </div>
    {word.examples[0]&&<blockquote className="vocabulary-preview-example"><p><Japanese text={word.examples[0].ja}/></p><p>{word.examples[0].translation}</p></blockquote>}
    <div className="vocabulary-preview-actions"><button className="primary-button" disabled={busy} onClick={()=>onSession(selected)}>{action}<ArrowRight size={17}/></button><p>{t("Membuka sesi tidak menandai materi selesai.","Progress is recorded through practice.")}</p></div>
   </section>}
  </div>}
  {unit.id===unitId&&batches.length>0&&(unitReview||weakItemIds.length>0)&&<section className="vocabulary-unit-review-strip" aria-label={t('Latihan penguatan unit','Unit reinforcement practice')}>
   <div className="vocabulary-review-strip-head">
    <h3>{t('Uji & perkuat unit ini','Review & strengthen this unit')}</h3>
    <p>{t('Latihan lintas sesi dengan urutan soal acak untuk menguji retensi aktif.','Cross-session shuffled drills to test active recall.')}</p>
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
    {weakItemIds.length>0&&onWeakPractice&&<div className="vocabulary-review-card is-weak">
     <span className="vocabulary-review-icon" aria-hidden="true"><Repeat size={18}/></span>
     <div className="vocabulary-review-copy">
      <div className="vocabulary-review-title-row">
       <strong>{t('Drill kata perlu diulang','Weak-word drill')}</strong>
       <span className="vocabulary-review-pill is-weak">{t(`${weakItemIds.length} kata`,`${weakItemIds.length} ${weakItemIds.length===1?'word':'words'}`)}</span>
      </div>
      <p>{t('Fokus melatih ulang kata di unit ini yang skornya belum 100%.','Focuses on words in this unit that have not reached 100% yet.')}</p>
     </div>
     <button type="button" className="secondary-button" disabled={busy} onClick={onWeakPractice}><Repeat size={15}/>{t(`Latih ${weakItemIds.length} kata`,`Practice ${weakItemIds.length}`)}</button>
    </div>}
   </div>
  </section>}
  </>}
 </div>;
}
