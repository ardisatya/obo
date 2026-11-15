import { graphemes } from './graphemes';

type TextHit={node:Text;offset:number};
type CaretDocument=Document & {
  caretRangeFromPoint?:(x:number,y:number)=>Range|null;
  caretPositionFromPoint?:(x:number,y:number)=>{offsetNode:Node;offset:number}|null;
};
const nonText='img,svg,video,audio,canvas,button,input,textarea,select,rp';
const contains=(range:Range,x:number,y:number)=>Array.from(range.getClientRects()).some(rect=>rect.width>0 && rect.height>0 && x>=rect.left && x<rect.right && y>=rect.top && y<rect.bottom);

/** A caret is only a hint: browsers snap whitespace clicks to nearby text. */
export function readerTextHit(doc:Document,x:number,y:number):TextHit|null {
  const target=doc.elementFromPoint(x,y),block=target?.closest('[data-block]');
  if(!target || !block || target.closest(nonText))return null;
  const range=doc.createRange();
  const probe=(node:Text,caretOffset?:number):TextHit|null=>{
    if(node.parentElement?.closest(nonText) || node.parentElement?.closest('[data-block]')!==block)return null;
    range.selectNodeContents(node);
    if(!contains(range,x,y))return null;
    for(const part of graphemes(node.data)){
      const end=part.index+part.segment.length;
      if(caretOffset!==undefined && end<caretOffset)continue;
      if(caretOffset!==undefined && part.index>caretOffset)break;
      if(!part.segment.trim())continue;
      range.setStart(node,part.index);range.setEnd(node,end);
      if(contains(range,x,y))return {node,offset:part.index};
    }
    return null;
  };
  const caretDoc=doc as CaretDocument;
  const caret=caretDoc.caretRangeFromPoint?.(x,y);
  const position=!caret?caretDoc.caretPositionFromPoint?.(x,y):null;
  const node=caret?.startContainer??position?.offsetNode,offset=caret?.startOffset??position?.offset;
  if(node?.nodeType===3){const hit=probe(node as Text,offset);if(hit)return hit;}
  // Resolve inline boundaries and ruby annotations locally; never scan the chapter.
  const walker=doc.createTreeWalker(target,NodeFilter.SHOW_TEXT);
  let next:Node|null;
  while((next=walker.nextNode())){const hit=probe(next as Text);if(hit)return hit;}
  return null;
}
