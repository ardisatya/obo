import type { TextAction } from './Reader';
import type { DictionaryEntry, TextRange } from './shared';
import { graphemeAt } from './graphemes';

/** Match the clicked occurrence, using UTF-16 offsets shared with EPUB locators. */
export function vocabularyRange(action:TextAction,entry?:Pick<DictionaryEntry,'matched'>):TextRange {
  if(!action.lookupText || action.sourceOffset===undefined)return action.range;
  const text=action.range.text,offset=action.sourceOffset;
  const matched=entry?.matched;
  const start=matched?text.lastIndexOf(matched,offset):-1;
  if(matched && start>=0 && offset<start+matched.length){
    return {...action.range,start:{...action.range.start,offset:start},end:{...action.range.end,offset:start+matched.length},text:matched};
  }
  const part=graphemeAt(text,offset),startOffset=part?.index??offset,glyph=part?.segment??' ';
  return {...action.range,start:{...action.range.start,offset:startOffset},end:{...action.range.end,offset:startOffset+glyph.length},text:glyph};
}

/** A literal source sentence, bounded around the match for unusually long paragraphs. */
export function sourcePreview(text:string,start:number,end:number){
  start=Math.max(0,Math.min(start,text.length));end=Math.max(start,Math.min(end,text.length));
  let from=0,to=text.length;
  for(let i=start-1;i>=0;i--)if(/[。！？!?\n]/u.test(text[i])){from=i+1;break;}
  for(let i=end;i<text.length;i++)if(/[。！？!?\n]/u.test(text[i])){to=i+1;break;}
  from=Math.max(from,start-72);to=Math.min(to,end+72);
  // Don't split a supplementary character at an excerpt boundary.
  if(from>0 && /[\uDC00-\uDFFF]/u.test(text[from]??''))from--;
  if(to<text.length && /[\uDC00-\uDFFF]/u.test(text[to]??''))to++;
  return {before:(from>0&&!/[。！？!?\n]/u.test(text[from-1])?'…':'')+text.slice(from,start),match:text.slice(start,end),after:text.slice(end,to)+(to<text.length&&!/[。！？!?\n]/u.test(text[to-1])?'…':'')};
}

/** Preview the nearest literal surface match, matching the save-source selection rule. */
export function savedSourcePreview(text:string,surface:string,anchor:number){
  const target=surface.trim();let nearest=-1,distance=Infinity;
  if(target)for(let index=text.indexOf(target);index!==-1;index=text.indexOf(target,index+1)){
    const delta=index<=anchor&&anchor<index+target.length?0:Math.abs(index-anchor);
    if(delta<distance){nearest=index;distance=delta;}
  }
  return nearest<0?sourcePreview(text,anchor,anchor):sourcePreview(text,nearest,nearest+target.length);
}
