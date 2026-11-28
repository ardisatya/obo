import {useRef,useState,type ChangeEvent,type ReactNode} from 'react';
import {Check,Keyboard} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {LearnTeachingBase,LearnTeachingExample} from './learn-shared';
import {Quote} from './TutorPanels';
import {readRomajiPref,writeRomajiPref} from './practice/ProductionQuestion';
import {convertRomajiAtCursor} from './romaji-kana';
import './strand-lesson.css';

export function splitContrastLabels(title:string,fallback:[string,string]):[string,string]{
 const parts=title.split(/\s+vs\.?\s+/iu).map(part=>part.trim()).filter(Boolean);
 return parts.length===2?[parts[0],parts[1]]:fallback;
}

export function StrandNote({title,children,checked=false,tone='mint'}:{title:string;children:ReactNode;checked?:boolean;tone?:'mint'|'neutral'}){
 return <aside className="strand-note" data-tone={tone}>
  {checked&&<Check size={17} aria-hidden="true"/>}
  <div><strong><LessonText text={title}/></strong><p>{children}</p></div>
 </aside>;
}

export function StrandFormTable({rows,className,renderForm}:{rows:LearnTeachingBase['formation']['rows'];className:string;renderForm?:(base:string,formed:string)=>ReactNode}){
 const {t}=useLanguage();
 return <table className={className}>
  <thead><tr><th scope="col">{t('Bentuk awal','Starting form')}</th><th scope="col">{t('Bentuk hasil','Resulting form')}</th><th scope="col">{t('Petunjuk','Clue')}</th></tr></thead>
  <tbody>{rows.map(({base,formed,note})=><tr key={base+formed}>
   <th scope="row"><Japanese text={base}/></th>
   <td>{renderForm?renderForm(base,formed):<Japanese text={formed}/>}</td>
   <td><LessonText text={note}/></td>
  </tr>)}</tbody>
 </table>;
}

export function StrandCorrections({mistakes}:{mistakes:LearnTeachingBase['mistakes']}){
 const {t}=useLanguage();
 return <>{mistakes.map(({wrong,right,reason})=><StrandNote key={wrong} title={t('Koreksi dan alasan','Correction and explanation')} tone="neutral">
  <del><Japanese text={wrong}/></del> {'→'} <ins><Japanese text={right}/></ins> <LessonText text={reason}/>
 </StrandNote>)}</>;
}

export function StrandExamples({examples,sentenceAside,showNotes=true,renderJapanese}:{examples:LearnTeachingExample[];sentenceAside?:ReactNode;showNotes?:boolean;renderJapanese?:(text:string)=>ReactNode}){
 const {t}=useLanguage();
 const labels={sentence:t('Kalimat','Sentence'),dialogue:t('Percakapan','Dialogue'),reading:t('Bacaan singkat','Short reading')};
 return <div className="strand-example-grid" data-sentence-aside={sentenceAside?true:undefined}>{sentenceAside&&<div className="strand-sentence-aside">{sentenceAside}</div>}{examples.map(example=><article key={example.kind} data-kind={example.kind}>
  <header><span className="lesson-context-label">{labels[example.kind]}</span><h3><LessonText text={example.context}/></h3></header>
  <Quote {...example} pairDialogue={example.kind==='dialogue'} className="strand-quote" renderJapanese={renderJapanese}/>
  {showNotes&&<p className="strand-annotation"><LessonText text={example.note}/></p>}
 </article>)}</div>;
}

export function StrandWriting({id,title,prompt,note,draft,onDraft}:{id:string;title:string;prompt:string;note?:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const [romajiMode,setRomajiMode]=useState<boolean>(readRomajiPref);
 const composing=useRef(false),areaRef=useRef<HTMLTextAreaElement>(null);
 const inputId=`lesson-writing-${id}`;
 function toggle(){const next=!romajiMode;setRomajiMode(next);writeRomajiPref(next);}
 function handleChange(event:ChangeEvent<HTMLTextAreaElement>){
  const raw=event.target.value;
  if(romajiMode&&!composing.current){
   const caret=event.target.selectionStart??raw.length;
   const converted=convertRomajiAtCursor(raw,caret);
   onDraft(converted.value);
   requestAnimationFrame(()=>{if(areaRef.current&&document.activeElement===areaRef.current)areaRef.current.setSelectionRange(converted.cursor,converted.cursor);});
   return;
  }
  onDraft(raw);
 }
 return <article className="strand-writing">
  <h3><LessonText text={title}/></h3><p><LessonText text={prompt}/></p>
  <div className="lesson-writing-toolbar">
   <label className="lesson-writing-label" htmlFor={inputId}>{t('Kalimatmu','Your sentence')}</label>
   <button type="button" role="switch" aria-checked={romajiMode} className={`romaji-toggle${romajiMode?' is-active':''}`} onClick={toggle}><Keyboard size={15} aria-hidden="true"/><span>あ Romaji → Hiragana</span><span className="romaji-toggle-state">{romajiMode?t('Aktif','On'):t('Nonaktif','Off')}</span></button>
  </div>
  <textarea ref={areaRef} id={inputId} value={draft} onCompositionStart={()=>{composing.current=true;}} onCompositionEnd={e=>{composing.current=false;onDraft(e.currentTarget.value);}} onChange={handleChange} lang="ja" spellCheck={false} placeholder={romajiMode?t('Ketik romaji atau bahasa Jepangmu di sini…','Type romaji or your Japanese sentence here…'):t('Tulis kalimat Jepangmu di sini…','Write your Japanese sentence here…')}/>
  {note&&<p className="lesson-explanation"><LessonText text={note}/></p>}
 </article>;
}
