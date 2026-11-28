import {useContext,useEffect,useMemo,useRef,type MouseEvent} from 'react';
import type {ReadingBlock,ReadingDocumentHeader,ReadingFormat,ReadingGlossaryEntry,ReadingSpan} from '../reading-shared';
import {Japanese,LearnScriptContext} from '../LearnJapanese';
import type {LearnScript} from '../learn-script';
import {useLanguage} from '../language';
import {prefersReducedMotion} from '../motion';
import type {ReadingLookupRequest} from './ReadingDictionaryPopup';

type Props={
 format:ReadingFormat;
 header?:ReadingDocumentHeader;
 blocks:ReadingBlock[];
 glossary:ReadingGlossaryEntry[];
 activeUnderlineIds:string[];
 activeEvidenceIds:string[];
 evidenceNonce:number;
 showTranslations:boolean;
 lookupEnabled:boolean;
 scriptOverride?:LearnScript;
 onLookup:(request:ReadingLookupRequest)=>void;
};

const plainJapanese=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');
const escapeRegExp=(value:string)=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

type GlossarySegment={text:string;entry?:ReadingGlossaryEntry};

function buildGlossaryMatcher(glossary:ReadingGlossaryEntry[]):{regex:RegExp;byPlain:Map<string,ReadingGlossaryEntry>}|null{
 if(!glossary.length)return null;
 const sorted=[...glossary].sort((a,b)=>b.term.length-a.term.length);
 const byPlain=new Map<string,ReadingGlossaryEntry>();
 const patterns:string[]=[];
 for(const item of sorted){
  if(!item.term.trim()||byPlain.has(item.term))continue;
  byPlain.set(item.term,item);
  // Match term even when inline furigana brackets follow any Kanji characters.
  const pattern=[...item.term].map(ch=>`${escapeRegExp(ch)}(?:\\[[^\\]]+\\])?`).join('');
  patterns.push(pattern);
 }
 if(!patterns.length)return null;
 return {regex:new RegExp(`(${patterns.join('|')})`,'gu'),byPlain};
}

function splitByGlossary(text:string,matcher:{regex:RegExp;byPlain:Map<string,ReadingGlossaryEntry>}|null):GlossarySegment[]{
 if(!matcher)return [{text}];
 const parts=text.split(matcher.regex);
 if(parts.length<=1)return [{text}];
 const segments:GlossarySegment[]=[];
 for(let i=0;i<parts.length;i++){
  const chunk=parts[i];
  if(!chunk)continue;
  if(i%2===1){
   const plain=plainJapanese(chunk);
   const entry=matcher.byPlain.get(plain);
   segments.push(entry?{text:chunk,entry}:{text:chunk});
  }else{
   segments.push({text:chunk});
  }
 }
 return segments;
}

function offsetInNode(root:HTMLElement,targetNode:Node|null,targetOffset:number):number{
 if(!targetNode||!root.contains(targetNode))return 0;
 let total=0;
 const walk=(node:Node):boolean=>{
  if(node.nodeType===Node.ELEMENT_NODE&&(node as HTMLElement).tagName==='RT')return false;
  if(node===targetNode){
   if(node.nodeType===Node.TEXT_NODE)total+=Math.min(targetOffset,(node.textContent??'').length);
   return true;
  }
  if(node.nodeType===Node.TEXT_NODE){
   total+=(node.textContent??'').length;
   return false;
  }
  for(const child of Array.from(node.childNodes)){
   if(walk(child))return true;
  }
  return false;
 };
 walk(root);
 return total;
}

function clickedOffsetInElement(el:HTMLElement,clientX:number,clientY:number):number{
 const doc=document as Document & {
  caretPositionFromPoint?:(x:number,y:number)=>{offsetNode:Node;offset:number}|null;
  caretRangeFromPoint?:(x:number,y:number)=>Range|null;
 };
 if(typeof doc.caretRangeFromPoint==='function'){
  const range=doc.caretRangeFromPoint(clientX,clientY);
  if(range&&el.contains(range.startContainer))return offsetInNode(el,range.startContainer,range.startOffset);
 }
 if(typeof doc.caretPositionFromPoint==='function'){
  const pos=doc.caretPositionFromPoint(clientX,clientY);
  if(pos&&el.contains(pos.offsetNode))return offsetInNode(el,pos.offsetNode,pos.offset);
 }
 return 0;
}

export default function ReadingPassageView({
 format,
 header,
 blocks,
 glossary,
 activeUnderlineIds,
 activeEvidenceIds,
 evidenceNonce,
 showTranslations,
 lookupEnabled,
 scriptOverride,
 onLookup,
}:Props){
 const {t}=useLanguage();
 const inheritedScript=useContext(LearnScriptContext);
 const effectiveScript=scriptOverride??inheritedScript;
 const containerRef=useRef<HTMLElement>(null);
 const underlineSet=useMemo(()=>new Set(activeUnderlineIds),[activeUnderlineIds]);
 const evidenceSet=useMemo(()=>new Set(activeEvidenceIds),[activeEvidenceIds]);
 const glossaryMatcher=useMemo(()=>lookupEnabled?buildGlossaryMatcher(glossary):null,[lookupEnabled,glossary]);

 useEffect(()=>{
  if(!activeEvidenceIds.length||!containerRef.current)return;
  const first=containerRef.current.querySelector<HTMLElement>('.reading-span.is-evidence');
  if(!first)return;
  first.scrollIntoView({block:'nearest',behavior:prefersReducedMotion()?'auto':'smooth'});
 },[activeEvidenceIds.join(','),evidenceNonce]);

 function findGlossaryAt(plainText:string,offset:number):ReadingGlossaryEntry|undefined{
  if(!lookupEnabled||!glossary.length)return undefined;
  for(const item of glossary){
   const len=item.term.length;
   const from=Math.max(0,offset-len+1);
   const idx=plainText.indexOf(item.term,from);
   if(idx>=0&&idx<=offset&&offset<idx+len)return item;
  }
  return undefined;
 }

 function renderSpans(spans:ReadingSpan[],keyPrefix:string){
  const plainParts=spans.map(span=>plainJapanese(span.text));
  const fullPlain=plainParts.join('');
  let cursor=0;
  return spans.map((span,idx)=>{
   const startOffset=cursor;
   cursor+=plainParts[idx].length;
   const isUnderline=Boolean(span.id&&underlineSet.has(span.id));
   const isEvidence=Boolean(span.id&&evidenceSet.has(span.id));
   const classes=['reading-span',isUnderline?'is-underlined':'',isEvidence?'is-evidence':'',lookupEnabled?'is-lookupable':''].filter(Boolean).join(' ');
   const segments=splitByGlossary(span.text,glossaryMatcher);

   const handleClick=(event:MouseEvent<HTMLSpanElement>)=>{
    if(!lookupEnabled||!fullPlain.trim())return;
    const local=clickedOffsetInElement(event.currentTarget,event.clientX,event.clientY);
    const offset=Math.min(Math.max(0,startOffset+local),Math.max(0,fullPlain.length-1));
    const hitEl=(event.target as Element|null)?.closest?.('[data-glossary-term]');
    const hitTerm=hitEl?.getAttribute('data-glossary-term');
    const glossaryMatch=(hitTerm?glossary.find(g=>g.term===hitTerm):undefined)??findGlossaryAt(fullPlain,offset);
    onLookup({text:fullPlain,offset,x:event.clientX,y:event.clientY,glossaryMatch});
   };

   return <span key={`${keyPrefix}-${idx}`} data-span-id={span.id} className={classes} onClick={handleClick}>
    {segments.map((seg,sIdx)=>seg.entry
     ?<span key={sIdx} className="reading-glossary-hit" data-glossary-term={seg.entry.term}><Japanese text={seg.text}/></span>
     :<Japanese key={sIdx} text={seg.text}/>)}
   </span>;
  });
 }

 return <LearnScriptContext.Provider value={effectiveScript}>
  <article ref={containerRef} className={`reading-document-card is-${format}`} aria-label={t('Teks bacaan','Reading passage')}>
   {header&&<header className="reading-doc-header">
    {header.badge&&<span className="reading-doc-badge"><Japanese text={header.badge}/></span>}
    {header.title&&<h2 className="reading-doc-title"><Japanese text={header.title}/></h2>}
    {(header.to||header.from||header.date||header.subject)&&<dl className="reading-doc-meta">
     {header.to&&<div><dt lang="ja"><Japanese text="宛先[あてさき]"/></dt><dd><Japanese text={header.to}/></dd></div>}
     {header.from&&<div><dt lang="ja"><Japanese text="差出人[さしだしにん]"/></dt><dd><Japanese text={header.from}/></dd></div>}
     {header.date&&(header.date.includes('：')
      ?<div className="reading-doc-meta-single"><dd><Japanese text={header.date}/></dd></div>
      :<div><dt lang="ja"><Japanese text="日付[ひづけ]"/></dt><dd><Japanese text={header.date}/></dd></div>)}
     {header.subject&&<div><dt lang="ja"><Japanese text="件名[けんめい]"/></dt><dd><Japanese text={header.subject}/></dd></div>}
    </dl>}
   </header>}

   <div className="reading-doc-body">
    {blocks.map(block=>{
     if(block.type==='paragraph'){
      return <div key={block.id} className="reading-paragraph-block">
       <p className="reading-paragraph">{renderSpans(block.spans,block.id)}</p>
       {showTranslations&&block.translation&&<p className="reading-block-translation">{block.translation}</p>}
      </div>;
     }
     if(block.type==='table'){
      return <section key={block.id} className="reading-table-block" aria-label={block.caption?plainJapanese(block.caption):t('Tabel informasi','Information table')}>
       {block.caption&&<h3 className="reading-block-caption"><Japanese text={block.caption}/></h3>}
       <div className="reading-table-wrap">
        <table className="reading-info-table">
         <thead><tr>{block.headers.map((head,idx)=><th key={idx} scope="col"><Japanese text={head}/></th>)}</tr></thead>
         <tbody>
          {block.rows.map(row=><tr key={row.id}>
           {row.cells.map((cellSpans,cIdx)=><td key={cIdx}>{renderSpans(cellSpans,`${block.id}-${row.id}-${cIdx}`)}</td>)}
          </tr>)}
         </tbody>
        </table>
       </div>
       {showTranslations&&block.rows.some(r=>r.translation)&&<ul className="reading-table-translations">
        {block.rows.filter(r=>r.translation).map(row=><li key={row.id}>{row.translation}</li>)}
       </ul>}
      </section>;
     }
     return <section key={block.id} className="reading-notes-block" aria-label={block.title?plainJapanese(block.title):t('Catatan penting','Important notes')}>
      {block.title&&<h3 className="reading-notes-title"><Japanese text={block.title}/></h3>}
      <ul>
       {block.items.map(item=><li key={item.id}>
        <p className="reading-note-ja">{renderSpans(item.spans,`${block.id}-${item.id}`)}</p>
        {showTranslations&&item.translation&&<p className="reading-block-translation">{item.translation}</p>}
       </li>)}
      </ul>
     </section>;
    })}
   </div>
  </article>
 </LearnScriptContext.Provider>;
}
