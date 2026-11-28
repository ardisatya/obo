import {useRef,useState,type KeyboardEvent,type ReactNode,type Ref} from 'react';
import {ArrowRight,ChevronDown} from 'lucide-react';
import type {LexiconUnit,TrackCatalog} from './lexicon-shared';
import {Japanese} from './LearnJapanese';
import strokeData from './data/kanji-strokes.json';
import {useLanguage} from './language';
import './vocabulary-home.css';
import './kanji-home.css';

type Batch=LexiconUnit['batches'][number];
type Props={catalog:TrackCatalog;detail:LexiconUnit;level:'N4'|'N5';unitId:string;busy:boolean;words:ReactNode;headingRef:Ref<HTMLHeadingElement>;onUnit:(id:string)=>void;onSession:(batch:Batch)=>void};
const strokes:Record<string,string[]>=strokeData.characters;
const strokeLabel=(term:string,t:(id:string,en:string)=>string)=>strokes[term]?t(`${strokes[term].length} goresan`,`${strokes[term].length} strokes`):t('Data goresan belum tersedia','Stroke order unavailable');

/** Browsing characters never saves a position, records study or starts a practice. */
export default function KanjiHome({catalog,detail,level,unitId,busy,words,headingRef,onUnit,onSession}:Props){
 const {t}=useLanguage();
 const {unit,items,batches,progress}=detail;
 const referenceCount=catalog.units.filter(value=>!value.available).length;
 const [selectedId,setSelectedId]=useState<string>();
 const selected=batches.find(batch=>batch.id===selectedId)??batches.find(batch=>batch.itemIds.some(id=>!progress[id]?.completed))??batches[0];
 const sessionItems=selected?.itemIds.map(id=>items.find(item=>item.id===id)!).filter(Boolean)??[];
 const [characterId,setCharacterId]=useState<string>();
 const rows=useRef(new Map<string,HTMLButtonElement>());
 const character=sessionItems.find(item=>item.id===characterId)??sessionItems.find(item=>!progress[item.id]?.completed)??sessionItems[0];
 const completed=sessionItems.filter(item=>progress[item.id]?.completed).length;
 const started=selected?.practiceStarted||sessionItems.some(item=>progress[item.id]?.read||progress[item.id]?.latest!=null);
 const action=selected?`${completed===sessionItems.length?t("Buka","Open"):started?t("Lanjutkan","Continue"):t("Mulai","Start")} ${selected.title}`:'';
 const example=character?.examples[0];
 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const next=event.key==='ArrowDown'?Math.min(index+1,sessionItems.length-1):event.key==='ArrowUp'?Math.max(index-1,0):event.key==='Home'?0:event.key==='End'?sessionItems.length-1:null;
  if(next===null)return;event.preventDefault();setCharacterId(sessionItems[next].id);rows.current.get(sessionItems[next].id)?.focus();
 }
 return <div className="kanji-home">
  <header className="lexicon-heading vocabulary-heading"><div><h1 ref={headingRef} tabIndex={-1}>{t('Kanji Jepang','Japanese Kanji')}</h1><p>{t(`${catalog.units.length} unit ${level} · ${catalog.total} kanji dalam inventaris`,`${catalog.units.length} ${level} ${catalog.units.length===1?'unit':'units'} · ${catalog.total} kanji`)}</p></div></header>
  <div className="learn-course-progress lexicon-course-progress vocabulary-progress"><p><strong>{catalog.completed}</strong> {t(`dari ${catalog.availableTotal} kanji selesai`,`of ${catalog.availableTotal} kanji completed`)}</p><progress aria-label={t("Progres kanji tersedia","Available kanji progress")} value={catalog.completed} max={catalog.availableTotal}/></div>
  <div className="vocabulary-unit-bar"><div className="vocabulary-unit-picker"><label htmlFor="kanji-unit">{t("Unit kanji","Kanji unit")}</label><select id="kanji-unit" value={unitId} disabled={busy} onChange={event=>onUnit(event.target.value)}>{catalog.units.map(value=><option key={value.id} value={value.id}>Unit {value.id.slice(1)} · {value.title}{value.available?'':t(" · Referensi (Inggris)"," · Reference (English)")}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></div><p>{referenceCount?t(`${referenceCount} unit tersedia sebagai referensi (Inggris)`,`${referenceCount} units are available as English references`):t("Seluruh unit tersedia untuk dipelajari","All units are available to study")}</p></div>
  {unit.id!==unitId?<p className="vocabulary-loading" role="status">{t(`Menyiapkan Unit ${unitId.slice(1)}…`,`Loading Unit ${unitId.slice(1)}…`)}</p>:!batches.length?<section className="vocabulary-directory"><header><h2>Unit {unit.id.slice(1)} · {unit.title}</h2><span className="learn-badge">{t("Referensi sumber (Inggris)","Source reference (English)")}</span><p>{t(`Semua ${items.length} kanji dapat dibaca. Materi Indonesia dan latihan untuk unit ini belum tersedia.`,`Read all ${items.length} kanji as a reference. This unit has no lessons or practice yet.`)}</p></header>{words}</section>:<div className="kanji-home-layout">
   <section className="kanji-home-syllabus" aria-label={t('Sesi kanji','Kanji sessions')}><h2 tabIndex={-1}>{batches.length>1?t('Pilih sesi','Choose a session'):t('Belajar dalam satu sesi','Study in one session')}</h2>
    {batches.length>1&&<div className="study-field"><label htmlFor="kanji-session-picker">{t('Sesi','Session')}</label><select id="kanji-session-picker" value={selected?.id??''} onChange={event=>{setSelectedId(event.target.value);setCharacterId(undefined);}}>{batches.map(batch=><option key={batch.id} value={batch.id}>{batch.title}</option>)}</select></div>}
    {selected&&<p className="kanji-home-session">{selected.title} · {sessionItems.length} kanji · {sessionItems.reduce((sum,item)=>sum+item.questionCount,0)} {t('soal','questions')} <span className="kanji-home-session-status">{started||completed?t(`${completed}/${sessionItems.length} dipelajari`,`${completed}/${sessionItems.length} studied`):t("Belum dimulai","Not started")}</span></p>}
    <div className="kanji-catalog-list" aria-label={t("Daftar pratinjau kanji","Kanji preview list")}>{sessionItems.map((item,index)=><button key={item.id} ref={element=>{if(element)rows.current.set(item.id,element);else rows.current.delete(item.id);}} className="kanji-catalog-row" aria-label={t(`Pratinjau kanji ${item.term}`,`Preview kanji ${item.term}`)} aria-pressed={character?.id===item.id} aria-controls="kanji-home-preview" onClick={()=>setCharacterId(item.id)} onKeyDown={event=>key(event,index)}>
     <span className="kanji-catalog-character" lang="ja">{item.term}</span><span className="kanji-catalog-meaning">{item.meaning}</span><span className="kanji-catalog-strokes">{strokeLabel(item.term,t)}</span><ArrowRight size={18} aria-hidden="true"/>
    </button>)}</div>
   </section>
   {selected&&character&&<section className="kanji-home-preview" id="kanji-home-preview" aria-label="Pratinjau kanji"><h2>{t("Pratinjau kanji","Kanji preview")}</h2>
    <div className="kanji-home-identity"><h3 className="kanji-home-character" lang="ja">{character.term}</h3><p className="kanji-home-meaning">{character.meaning}</p><p className="kanji-home-strokes">{strokeLabel(character.term,t)}</p><dl className="kanji-home-readings"><div><dt>On</dt><dd lang="ja">{character.on||'—'}</dd></div><div><dt>Kun</dt><dd lang="ja">{character.kun||'—'}</dd></div></dl></div>
    {example&&<div className="kanji-home-example"><div className="kanji-home-context-word"><h4 className="kanji-home-word" lang="ja">{example.word||character.term}</h4>{example.reading&&<p className="kanji-home-reading" lang="ja">{example.reading}</p>}</div><blockquote><p><Japanese text={example.ja}/></p>{example.translation&&<p>{example.translation}</p>}</blockquote></div>}
    <p className="kanji-home-animation-note">{t("Animasi goresan tersedia di materi.","Open the lesson for stroke order.")}</p><button className="primary-button kanji-home-entry" disabled={busy} onClick={()=>onSession(selected)}>{action}<ArrowRight size={17}/></button>
   </section>}
  </div>}
 </div>;
}
