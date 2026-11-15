import type { Locator, TextRange } from './shared';
export function baseNodes(root:Node):Text[] {
  const result:Text[]=[];
  const walker=root.ownerDocument!.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('rt,rp')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
  let node;while((node=walker.nextNode()))result.push(node as Text);
  return result;
}
function units(root:Node):{node:Node;text:string}[]{
  const result:{node:Node;text:string}[]=[];
  const walker=root.ownerDocument!.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode(node){
    const element=node.nodeType===Node.ELEMENT_NODE?node as Element:node.parentElement;
    if(element?.closest('rt,rp'))return NodeFilter.FILTER_REJECT;
    return node.nodeType===Node.TEXT_NODE || node.nodeName==='BR'?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;
  }});
  let node;while((node=walker.nextNode()))result.push({node,text:node.nodeName==='BR'?'\n':node.textContent??''});
  return result;
}
export const nodeText=(root:Node)=>units(root).map(n=>n.text).join('');
export function locatorAt(chapter:string,node:Node,offset:number):Locator|null {
  let element=node.nodeType===Node.ELEMENT_NODE?node as Element:node.parentElement;
  if(element?.closest('rt,rp')){const ruby=element.closest('ruby');const first=ruby?baseNodes(ruby)[0]:undefined;if(first){node=first;offset=0;element=first.parentElement;}}
  const block=element?.closest<HTMLElement>('[data-block]');
  if(!block)return null;
  const nodes=units(block);
  const probe=block.ownerDocument.createRange();probe.setStart(block,0);probe.setEnd(node,offset);
  let count=0;
  for(const unit of nodes){if(unit.node===node){count+=Math.min(offset,unit.text.length);break;}if(probe.intersectsNode(unit.node)){const r=block.ownerDocument.createRange();r.selectNode(unit.node);if(probe.compareBoundaryPoints(Range.END_TO_END,r)>=0)count+=unit.text.length;}}
  return {chapter,block:block.dataset.block!,offset:count,quote:nodeText(block).slice(count,count+80)};
}
export function selectionRange(chapter:string,selection:Selection):TextRange|null {
  if(!selection.rangeCount || selection.isCollapsed)return null;
  const range=selection.getRangeAt(0);
  const start=locatorAt(chapter,range.startContainer,range.startOffset),end=locatorAt(chapter,range.endContainer,range.endOffset);
  if(!start || !end)return null;
  const doc=range.startContainer.ownerDocument!;
  const blocks=Array.from(doc.querySelectorAll<HTMLElement>('[data-block]'));
  const a=blocks.findIndex(b=>b.dataset.block===start.block),b=blocks.findIndex(e=>e.dataset.block===end.block);
  if(a<0 || b<a)return null;
  const text=blocks.slice(a,b+1).map((block,i,arr)=>{const value=nodeText(block);return value.slice(i===0?start.offset:0,i===arr.length-1?end.offset:undefined);}).join('\n');
  return text.trim()?{start,end,text}:null;
}
export function restoreLocator(doc:Document,locator:Locator) {
  let block=Array.from(doc.querySelectorAll<HTMLElement>('[data-block]')).find(b=>b.dataset.block===locator.block);
  if(locator.quote && (!block || !nodeText(block).includes(locator.quote)))block=Array.from(doc.querySelectorAll<HTMLElement>('[data-block]')).find(b=>nodeText(b).includes(locator.quote));
  if(!block){doc.getElementById(locator.block)?.scrollIntoView({block:'start'});return;}
  const nodes=units(block);let remaining=locator.offset;
  for(const unit of nodes){if(remaining<=unit.text.length){const range=doc.createRange();if(unit.node.nodeType===Node.TEXT_NODE)range.setStart(unit.node,remaining);else range.setStartBefore(unit.node);range.collapse(true);const rect=range.getBoundingClientRect();doc.defaultView?.scrollBy(0,rect.top-70);return;}remaining-=unit.text.length;}
  block.scrollIntoView({block:'start'});
}

/** Resolve canonical base-text offsets without wrapping or changing EPUB markup. */
export function rangeForText(doc: Document, source: TextRange): Range | null {
  const find = (id: string) => Array.from(doc.querySelectorAll<HTMLElement>('[data-block]')).find(block => block.dataset.block === id);
  const first = find(source.start.block), last = find(source.end.block);
  if (!first || !last) return null;
  const endpoint = (block: HTMLElement, offset: number): [Node, number] | null => {
    if (offset < 0 || offset > nodeText(block).length) return null;
    for (const unit of units(block)) {
      if (offset <= unit.text.length) {
        if (unit.node.nodeType === Node.TEXT_NODE) return [unit.node, offset];
        const parent = unit.node.parentNode!;
        return [parent, Array.from(parent.childNodes).indexOf(unit.node as ChildNode) + (offset ? 1 : 0)];
      }
      offset -= unit.text.length;
    }
    return [block, block.childNodes.length];
  };
  const start = endpoint(first, source.start.offset), end = endpoint(last, source.end.offset);
  if (!start || !end) return null;
  if (first === last && nodeText(first).slice(source.start.offset, source.end.offset) !== source.text) return null;
  try { const range = doc.createRange(); range.setStart(...start); range.setEnd(...end); return range; } catch { return null; }
}
