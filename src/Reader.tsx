import { useLanguage } from './language';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Check, BookOpen } from 'lucide-react';
import type { BookDetail, Chapter, Locator, Preferences, TextRange } from './shared';
import { locatorAt, nodeText, restoreLocator, selectionRange, rangeForText } from './text';
import { fontFamilies, themes } from './design-system';
import { readerTextHit } from './reader-hit-test';
import { graphemeAt } from './graphemes';
import type { SavedVocabularyMark } from './study-shared';
export type TextAction={range:TextRange;x:number;y:number;lookupText?:string;offset?:number;sourceOffset?:number;saved?:SavedVocabularyMark[]};
export function buildReaderSrcDoc({html,css,markCss,fontRules}:{html:string;css:string;markCss:string;fontRules:string}):string{
  return `<!doctype html><html lang="ja"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src data:; script-src 'none'; base-uri 'none'"><style id="reader-fonts">${fontRules}</style><style id="reader-style">${css}</style><style id="reader-mark-style">${markCss}</style></head><body>${html}</body></html>`;
}
function collectFontRules():string{
  if(typeof document==='undefined')return '';
  const fontRules:string[]=[];
  for(const sheet of Array.from(document.styleSheets)) {
    try {for(const rule of Array.from(sheet.cssRules))if(rule.type===CSSRule.FONT_FACE_RULE)fontRules.push(rule.cssText.replace(/url\(["']?([^"')]+)["']?\)/g,(_match,url)=>`url("${new URL(url,sheet.href??document.baseURI).href}")`));}catch{/* Only local application stylesheets are eligible. */}
  }
  return fontRules.join('\n');
}
type Props={book:BookDetail;chapter:Chapter;direction?:'next'|'prev'|'none';preferences:Preferences;target?:Locator;marks?:SavedVocabularyMark[];onAction:(action:TextAction|null)=>void;onChapter:(path:string,location?:Locator)=>void;onError:(error:unknown)=>void};
export default function Reader({book,chapter,direction='none',preferences,target,marks=[],onAction,onChapter,onError}:Props){
  const { t } = useLanguage();
  const frame=useRef<HTMLIFrameElement>(null),ready=useRef(false),saveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const callbacks=useRef({onAction,onError});callbacks.current={onAction,onError};
  const currentMarks=useRef(marks);currentMarks.current=marks;
  function paintMarks(doc:Document){
    const view=doc.defaultView as any;
    if(!view?.CSS?.highlights || !view.Highlight)return;
    const ranges=currentMarks.current.map(mark=>rangeForText(doc,mark.range)).filter((range):range is Range=>!!range);
    view.CSS.highlights.set('obo-saved-vocabulary',new view.Highlight(...ranges));
  }
  useEffect(()=>{const doc=frame.current?.contentDocument;if(ready.current&&doc)paintMarks(doc);},[marks]);
  const latestPosition=useRef<{bookId:string;locator:Locator}|undefined>(undefined);
  const mounted=useRef(true);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  const [saved,setSaved]=useState(true),[percent,setPercent]=useState(0),[frameReady,setFrameReady]=useState(false);
  const position=book.chapters.findIndex(c=>c.path===chapter.path);
  const palette=themes[preferences.theme];
  const markCss=`::highlight(obo-saved-vocabulary){text-decoration:underline;text-decoration-color:${palette.focus};text-decoration-thickness:2px;background-color:${palette.mint}}`;
  const typography=()=>`html{color-scheme:${preferences.theme};background:${palette['reader-bg']};color:${palette['reader-ink']};scrollbar-color:${palette['scroll-thumb']} ${palette['reader-bg']};scrollbar-width:thin;scroll-padding-top:70px}body{box-sizing:border-box;font-family:${fontFamilies.japanese};font-size:${preferences.fontSize}px;line-height:${preferences.lineHeight};max-width:${preferences.width}em;margin:0 auto;padding:20px 48px 120px;overflow-wrap:anywhere;word-break:normal}p{margin:0 0 1.3em}h1{font-size:1.55em;font-weight:500;line-height:1.6;margin:0 0 1.1em}h2,h3{font-weight:500;margin:1.8em 0 .8em}ruby{ruby-position:over}rt{font-size:.52em}img{max-width:100%;height:auto;display:block;margin:2em auto}a{color:inherit;text-decoration:underline;text-underline-offset:4px;cursor:pointer}a:focus-visible{outline:2px solid ${palette.focus};outline-offset:4px}hr{border:0;text-align:center;margin:2em auto}hr:after{content:'＊　＊　＊';opacity:.5}::selection{background:${palette['reader-selection']};color:${palette['reader-ink']}}pre{white-space:pre-wrap}table{max-width:100%;border-collapse:collapse}td,th{padding:.4em;border:1px solid ${palette.border}}blockquote{margin:1em;padding:0 1em}[data-block]{scroll-margin-top:70px}@media(max-width:700px){body{padding:16px 30px 100px}}`;
  const css=typography();
  const latestStyles=useRef({css,markCss});latestStyles.current={css,markCss};
  // Pre-style initial srcDoc once per mounted chapter to prevent dark-mode/FOUC flashes without reloading on theme/font edits.
  const [initialSrcDoc]=useState(()=>buildReaderSrcDoc({html:chapter.html,css,markCss,fontRules:collectFontRules()}));
  const layout=`${preferences.fontSize}:${preferences.lineHeight}:${preferences.width}`;
  const previousLayout=useRef(layout);
  useEffect(()=>{
    setFrameReady(false);
    const fallback=setTimeout(()=>{if(mounted.current)setFrameReady(true);},300);
    return()=>clearTimeout(fallback);
  },[chapter.path]);
  useEffect(()=>{
    const reflow=previousLayout.current!==layout;previousLayout.current=layout;
    const doc=frame.current?.contentDocument;
    if(ready.current && doc){
      const old=doc.querySelector<HTMLStyleElement>('#reader-style');
      const markedStyle=doc.querySelector<HTMLStyleElement>('#reader-mark-style');if(markedStyle)markedStyle.textContent=markCss;
      if(old){const anchor=reflow?visibleAnchor(doc):undefined;old.textContent=css;if(anchor)requestAnimationFrame(()=>restoreLocator(doc,anchor));}
    }
  },[css,layout,markCss]);
  function visibleAnchor(doc:Document):Locator|undefined{
    const win=doc.defaultView;if(!win)return;
    const caret=(doc as any).caretRangeFromPoint?.(Math.max(30,win.innerWidth*.2),80) as Range|undefined;
    if(caret){const loc=locatorAt(chapter.path,caret.startContainer,caret.startOffset);if(loc)return loc;}
    const blocks=Array.from(doc.querySelectorAll<HTMLElement>('[data-block]'));
    const block=blocks.find(b=>b.getBoundingClientRect().bottom>70);
    return block?{chapter:chapter.path,block:block.dataset.block!,offset:0,quote:nodeText(block).slice(0,80)}:undefined;
  }
  function persist(doc:Document){
    const loc=visibleAnchor(doc);if(!loc)return;
    latestPosition.current={bookId:book.id,locator:loc};
    setSaved(false);clearTimeout(saveTimer.current);
    saveTimer.current=setTimeout(()=>{window.obo.progress(book.id,loc).then(()=>setSaved(true)).catch(callbacks.current.onError);},450);
  }
  function loaded(){
    const doc=frame.current?.contentDocument,win=frame.current?.contentWindow;if(!doc || !win)return;
    ready.current=true;
    let style=doc.querySelector<HTMLStyleElement>('#reader-style');
    if(!style){style=doc.createElement('style');style.id='reader-style';doc.head.append(style);}
    style.textContent=latestStyles.current.css;
    let markedStyle=doc.querySelector<HTMLStyleElement>('#reader-mark-style');
    if(!markedStyle){markedStyle=doc.createElement('style');markedStyle.id='reader-mark-style';doc.head.append(markedStyle);}
    markedStyle.textContent=latestStyles.current.markCss;
    let fonts=doc.querySelector<HTMLStyleElement>('#reader-fonts');
    if(!fonts){fonts=doc.createElement('style');fonts.id='reader-fonts';doc.head.insertBefore(fonts,style);}
    if(!fonts.textContent)fonts.textContent=collectFontRules();
    paintMarks(doc);
    const restore=target?.chapter===chapter.path?target:book.progress?.chapter===chapter.path?book.progress:undefined;
    if(restore)restoreLocator(doc,restore);
    setFrameReady(true);
    const settle=()=>{if(!mounted.current || frame.current?.contentDocument!==doc)return;if(restore)restoreLocator(doc,restore);persist(doc);};
    void doc.fonts.ready.then(()=>{settle();setTimeout(settle,250);});
    let down={x:0,y:0};
    doc.addEventListener('pointerdown',event=>{down={x:event.clientX,y:event.clientY};callbacks.current.onAction(null);});
    doc.addEventListener('mouseup',event=>{
      if(event.button!==0)return;
      const selection=win.getSelection();
      const origin=frame.current!.getBoundingClientRect();
      // An explicit text selection always uses the compact AI action; word clicks use lookup below.
      if(selection && !selection.isCollapsed){const selected=selectionRange(chapter.path,selection);if(selected){const rect=selection.getRangeAt(0).getBoundingClientRect();callbacks.current.onAction({range:selected,x:origin.left+rect.left,y:origin.top+Math.min(rect.bottom,win.innerHeight-80)});}return;}
      if(Math.hypot(event.clientX-down.x,event.clientY-down.y)>5)return;
      const anchor=(event.target as Element).closest?.('a[data-target]');
      if(anchor){event.preventDefault();const path=anchor.getAttribute('data-target'),id=anchor.getAttribute('data-fragment');if(path===chapter.path){if(id)restoreLocator(doc,{chapter:path,block:id,offset:0,quote:''});}else if(path && book.chapters.some(c=>c.path===path))onChapter(path,id?{chapter:path,block:id,offset:0,quote:''}:undefined);return;}
      const hit=readerTextHit(doc,event.clientX,event.clientY);
      if(!hit)return;
      const loc=locatorAt(chapter.path,hit.node,hit.offset);
      const element=hit.node.parentElement;
      const block=element?.closest('[data-block]');if(!block || !loc)return;
      const text=nodeText(block),offset=loc.offset;
      if(!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/u.test(graphemeAt(text,offset)?.segment??''))return;
      const from=Math.max(0,offset-32),slice=text.slice(from,offset+33);
      callbacks.current.onAction({range:{start:{...loc,offset:0},end:{...loc,offset:text.length},text},x:origin.left+event.clientX,y:origin.top+event.clientY+15,lookupText:slice,offset:offset-from,sourceOffset:offset,saved:currentMarks.current.filter(mark=>mark.range.start.block===loc.block&&mark.range.start.offset<=offset&&offset<mark.range.end.offset)});
    });
    win.addEventListener('scroll',()=>{callbacks.current.onAction(null);setPercent(Math.round(win.scrollY/Math.max(1,doc.documentElement.scrollHeight-win.innerHeight)*100));persist(doc);},{passive:true});
    doc.addEventListener('keydown',event=>{if(event.key==='Escape'){win.getSelection()?.removeAllRanges();callbacks.current.onAction(null);}});
  }
  useEffect(()=>{if(ready.current && target?.chapter===chapter.path && frame.current?.contentDocument)restoreLocator(frame.current.contentDocument,target);},[target]);
  useEffect(()=>()=>{clearTimeout(saveTimer.current);const last=latestPosition.current;if(last)void window.obo.progress(last.bookId,last.locator).catch(()=>{});ready.current=false;},[chapter.path]);
  return <div className="reader-shell"><iframe key={chapter.path} ref={frame} title={t('Teks EPUB', 'EPUB text')} sandbox="allow-same-origin" data-direction={direction!=='none'?direction:undefined} data-ready={frameReady?'true':undefined} srcDoc={initialSrcDoc} onLoad={loaded}/><footer className="reader-footer"><div className="chapter-pager"><button aria-label={t('Bab sebelumnya', 'Previous chapter')} disabled={position===0} onClick={()=>onChapter(book.chapters[position-1].path)}><ChevronLeft size={17}/></button><span>{t(`Bab ${position+1} dari ${book.chapterCount}`, `Chapter ${position+1} of ${book.chapterCount}`)}</span><button aria-label={t('Bab berikutnya', 'Next chapter')} disabled={position===book.chapters.length-1} onClick={()=>onChapter(book.chapters[position+1].path)}><ChevronRight size={17}/></button></div><span className="save-state">{saved?<Check size={14}/>:<BookOpen size={14}/>} {saved?t('Posisi tersimpan', 'Position saved'):t('Menyimpan…', 'Saving…')}</span><span className="chapter-percent">{t(`${percent}% bab`, `${percent}% of chapter`)}</span></footer></div>;
}
