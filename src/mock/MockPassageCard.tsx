import {useMemo,type MouseEvent} from 'react';
import type {MockClozePassage,MockReadingPassage} from '../mock-shared';
import type {ReadingGlossaryEntry} from '../reading-shared';
import {Japanese} from '../LearnJapanese';
import type {ReadingLookupRequest} from '../reading/ReadingDictionaryPopup';

const plainJapanese=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');
const escapeRegExp=(value:string)=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

function buildGlossaryMatcher(glossary:ReadingGlossaryEntry[]){
 if(!glossary.length)return null;
 const sorted=[...glossary].sort((a,b)=>b.term.length-a.term.length);
 const byPlain=new Map<string,ReadingGlossaryEntry>();
 const patterns:string[]=[];
 for(const item of sorted){
  if(!item.term.trim()||byPlain.has(item.term))continue;
  byPlain.set(item.term,item);
  patterns.push([...item.term].map(ch=>`${escapeRegExp(ch)}(?:\\[[^\\]]+\\])?`).join(''));
 }
 return patterns.length?{regex:new RegExp(`(${patterns.join('|')})`,'gu'),byPlain}:null;
}

function renderJapaneseWithGlossary(
 text:string,
 matcher:{regex:RegExp;byPlain:Map<string,ReadingGlossaryEntry>}|null,
 lookupEnabled:boolean,
){
 if(!lookupEnabled||!matcher)return <Japanese text={text}/>;
 const parts=text.split(matcher.regex);
 return parts.map((chunk,i)=>{
  if(!chunk)return null;
  if(i%2===1){
   const entry=matcher.byPlain.get(plainJapanese(chunk));
   if(entry){
    return <span key={i} className="mock-glossary-term" title={`${entry.term}（${entry.reading}）: ${entry.meaning}`}><Japanese text={chunk}/></span>;
   }
  }
  return <Japanese key={i} text={chunk}/>;
 });
}

function lookupFromClick(event:MouseEvent<HTMLElement>,rawJa:string,onLookup?:(req:ReadingLookupRequest)=>void){
 if(!onLookup)return;
 const selection=window.getSelection();
 if(selection&&!selection.isCollapsed)return;
 const plain=plainJapanese(rawJa);
 if(!plain.trim())return;
 let offset=0;
 const doc=document as Document & {caretRangeFromPoint?:(x:number,y:number)=>Range|null;caretPositionFromPoint?:(x:number,y:number)=>{offsetNode:Node;offset:number}|null};
 const targetEl=event.currentTarget;
 const range=doc.caretRangeFromPoint?.(event.clientX,event.clientY);
 if(range&&targetEl.contains(range.startContainer)){
  const pre=document.createRange();
  pre.selectNodeContents(targetEl);
  pre.setEnd(range.startContainer,range.startOffset);
  const clone=pre.cloneContents();
  clone.querySelectorAll('rt,rp').forEach(n=>n.remove());
  offset=(clone.textContent??'').length;
 }
 offset=Math.max(0,Math.min(Math.max(0,plain.length-1),offset));
 onLookup({
  text:plain,
  offset,
  x:event.clientX,
  y:event.clientY,
 });
}

type ReadingProps={
 passage:MockReadingPassage;
 evidenceIds?:string[];
 showTranslation?:boolean;
 lookupEnabled?:boolean;
 onLookup?:(req:ReadingLookupRequest)=>void;
};

export function MockReadingPassageCard({passage,evidenceIds=[],showTranslation=false,lookupEnabled=false,onLookup}:ReadingProps){
 const evidenceSet=useMemo(()=>new Set(evidenceIds),[evidenceIds]);
 const matcher=useMemo(()=>lookupEnabled?buildGlossaryMatcher(passage.glossary):null,[lookupEnabled,passage.glossary]);

 return <article className={`mock-document-card${lookupEnabled?' is-lookup':''}`}>
  <header className="mock-document-header">
   <span className="mock-document-label">{passage.documentLabel}</span>
   <h3 lang="ja"><Japanese text={passage.title}/></h3>
   {passage.header&&<dl className="mock-document-meta">
    {passage.header.to&&<div><dt>宛先</dt><dd lang="ja"><Japanese text={passage.header.to}/></dd></div>}
    {passage.header.from&&<div><dt>差出人</dt><dd lang="ja"><Japanese text={passage.header.from}/></dd></div>}
    {passage.header.date&&<div><dt>日付</dt><dd lang="ja"><Japanese text={passage.header.date}/></dd></div>}
    {passage.header.subject&&<div><dt>件名</dt><dd lang="ja"><Japanese text={passage.header.subject}/></dd></div>}
   </dl>}
  </header>

  <div className="mock-document-body">
   {passage.blocks.map((block,bIdx)=>{
    if(block.type==='table'){
     return <div key={bIdx} className="mock-doc-table-wrap">
      {block.caption&&<p className="mock-doc-table-caption" lang="ja"><Japanese text={block.caption}/></p>}
      <table className="mock-doc-table">
       <thead>
        <tr>{block.headers.map((h,i)=><th key={i} lang="ja"><Japanese text={h}/></th>)}</tr>
       </thead>
       <tbody>
        {block.rows.map(row=>{
         const isEv=evidenceSet.has(row.id);
         return <tr key={row.id} className={isEv?'is-evidence':undefined}>
          {row.cells.map((cell,ci)=><td key={ci} lang="ja" onClick={e=>lookupEnabled&&lookupFromClick(e,cell,onLookup)}>
           {renderJapaneseWithGlossary(cell,matcher,lookupEnabled)}
          </td>)}
         </tr>;
        })}
       </tbody>
      </table>
     </div>;
    }

    if(block.type==='notice-box'){
     return <div key={bIdx} className="mock-doc-notice">
      {block.heading&&<p className="mock-doc-notice-heading" lang="ja"><Japanese text={block.heading}/></p>}
      <ul>
       {block.sentences.map(s=>{
        const isEv=evidenceSet.has(s.id);
        return <li key={s.id} className={isEv?'is-evidence':undefined}>
         <span lang="ja" onClick={e=>lookupEnabled&&lookupFromClick(e,s.ja,onLookup)}>
          {renderJapaneseWithGlossary(s.ja,matcher,lookupEnabled)}
         </span>
         {showTranslation&&<small className="mock-doc-translation">{s.translation}</small>}
        </li>;
       })}
      </ul>
     </div>;
    }

    return <p key={bIdx} className="mock-doc-paragraph">
     {block.sentences.map(s=>{
      const isEv=evidenceSet.has(s.id);
      return <span key={s.id} className={`mock-doc-sentence${isEv?' is-evidence':''}`}>
       <span lang="ja" onClick={e=>lookupEnabled&&lookupFromClick(e,s.ja,onLookup)}>
        {renderJapaneseWithGlossary(s.ja,matcher,lookupEnabled)}
       </span>
       {showTranslation&&<small className="mock-doc-translation">{s.translation}</small>}
      </span>;
     })}
    </p>;
   })}
  </div>

  {showTranslation&&passage.fullTranslation&&<div className="mock-doc-full-translation">
   <p>{passage.fullTranslation}</p>
  </div>}
 </article>;
}

type ClozeProps={
 passage:MockClozePassage;
 activeBlank?:number;
 showTranslation?:boolean;
 lookupEnabled?:boolean;
 onLookup?:(req:ReadingLookupRequest)=>void;
};

export function MockClozePassageCard({passage,activeBlank,showTranslation=false,lookupEnabled=false,onLookup}:ClozeProps){
 return <article className={`mock-document-card${lookupEnabled?' is-lookup':''}`}>
  <header className="mock-document-header">
   <span className="mock-document-label">文章の文法</span>
   <h3>{passage.title}</h3>
   {passage.intro&&<p className="mock-cloze-intro">{passage.intro}</p>}
  </header>
  <div className="mock-document-body">
   {passage.paragraphs.map((para,idx)=>{
    const chunks=para.split(/(【\d+】)/g);
    return <p key={idx} className="mock-doc-paragraph" lang="ja" onClick={e=>lookupEnabled&&lookupFromClick(e,para,onLookup)}>
     {chunks.map((chunk,ci)=>{
      const m=chunk.match(/^【(\d+)】$/);
      if(m){
       const num=Number(m[1]);
       return <span key={ci} className={`mock-cloze-marker${activeBlank===num?' is-active':''}`}>{num}</span>;
      }
      return <Japanese key={ci} text={chunk}/>;
     })}
    </p>;
   })}
  </div>
  {showTranslation&&passage.fullTranslation&&<div className="mock-doc-full-translation">
   <p>{passage.fullTranslation}</p>
  </div>}
 </article>;
}
