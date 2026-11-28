import {verbColumns} from './verb-layout';
import {useCallback,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';

/** Balance wrapping rows according to the actual space, rather than an item quota. */
export function frameColumnCount(count:number,width:number,minimum:number,gap:number){
 const capacity=Math.max(1,Math.min(count,Math.floor((width+gap)/(minimum+gap))));
 return Math.max(1,Math.ceil(count/Math.ceil(count/capacity)));
}
type FrameDensity='normal'|'compact'|'dense';
type DensitySize={density:FrameDensity;minimum:number;gap:number};
export function frameDensityLayout(count:number,width:number,sizes:DensitySize[],singleRow=false){
 const size=sizes.find(x=>count*x.minimum+(count-1)*x.gap<=width)??sizes[sizes.length-1];
 return {density:size.density,columns:singleRow?count:frameColumnCount(count,width,size.minimum,size.gap)};
}
export const frameSequence=(count:number,columns=count)=>({
 style:verbColumns(columns,columns),'data-frame-count':count,'data-flow':columns===1&&count>1?'stacked':undefined,
});
/** Fill one row, sharing spare space or compression without losing each slot's proportions. */
export function contentRowLayout(available:number,slots:{minimum:number;natural:number}[],gap:number){
 const gaps=Math.max(0,slots.length-1)*gap,minimum=slots.reduce((sum,x)=>sum+x.minimum,0),natural=slots.reduce((sum,x)=>sum+Math.max(x.minimum,x.natural),0);
 const budget=Math.max(minimum,available-gaps),extra=Math.max(0,budget-natural),ratio=natural>minimum?Math.min(1,(budget-minimum)/(natural-minimum)):0;
 const widths=slots.map(x=>x.minimum+(Math.max(x.minimum,x.natural)-x.minimum)*ratio+(extra?(natural?extra*Math.max(x.minimum,x.natural)/natural:extra/slots.length):0));
 return {widths,width:budget+gaps,scrollable:minimum+gaps>available+1};
}
export function useFrameLayout<T extends HTMLElement=HTMLOListElement>(count:number,gapless=false){
 const ref=useRef<T>(null),[layout,setLayout]=useState({columns:count,density:'normal' as FrameDensity,scrollable:false,template:'',width:0});
 const measure=useCallback(()=>{
  const root=ref.current;if(!root?.clientWidth||!root.firstElementChild)return;
  const viewport=root.parentElement?.classList.contains('single-row-viewport')?root.parentElement:root,width=viewport.clientWidth;if(!width)return;
  const css=getComputedStyle(root),token=(name:string)=>parseFloat(css.getPropertyValue(`--${name}`)),small=matchMedia('(max-width:850px)').matches;
  const context=document.createElement('canvas').getContext('2d');
  const candidates=(['normal','compact','dense']as const).map(density=>{
   const font=density==='normal'?(small?token('text-lg'):token('text-title')-token('space-1')):density==='compact'?token('text-lg'):token('text-base');
   const padding=density==='normal'?(small?token('space-2'):token('space-3')):density==='compact'?token('space-2'):token('space-1');
   const gap=gapless?0:density==='normal'?(small?token('space-4'):token('space-8')):density==='compact'?token('space-4'):token('space-3');
   const floor=density==='dense'?token('space-10')+token('space-8'):token('space-10')*2+token('space-4');
   const slots=Array.from(root.children).map(item=>{
    let minimum=floor,natural=floor;
    if(context){
     for(const node of item.querySelectorAll<HTMLElement>('.lesson-ja,.grammar-concept-form')){
      const text=node.querySelector<HTMLElement>('.learn-japanese')??node,style=getComputedStyle(text);
      context.font=`${style.fontWeight} ${font}px ${style.fontFamily}`;
      const measured=Math.max(0,...(node.textContent??'').split('\n').map(line=>context.measureText(line).width));
      if(density!=='dense')minimum=Math.max(minimum,Math.min(measured,font*8)+padding*2);
      natural=Math.max(natural,Math.min(measured,font*24)+padding*2);
     }
     for(const node of item.querySelectorAll<HTMLElement>('p:not(.lesson-ja):not(.grammar-concept-form),h3,.verb-part-note,.lesson-explanation')){
      const style=getComputedStyle(node),label=density==='dense'?token('text-xs'):token('text-sm');
      context.font=`${style.fontWeight} ${label}px ${style.fontFamily}`;
      natural=Math.max(natural,Math.min(context.measureText(node.textContent??'').width,font*8)+padding*2);
     }
    }
    return {minimum,natural};
   });
   return {density,...contentRowLayout(width,slots,gap)};
  });
  if(candidates.every(x=>Number.isFinite(x.width)&&x.width>0)){
   const chosen=candidates.find(x=>!x.scrollable)??candidates[candidates.length-1],next={columns:count,density:chosen.density,scrollable:chosen.scrollable,template:chosen.widths.map(x=>`${x.toFixed(3)}px`).join(' '),width:chosen.width};
   setLayout(prior=>prior.columns===next.columns&&prior.density===next.density&&prior.scrollable===next.scrollable&&prior.template===next.template&&Math.abs(prior.width-next.width)<.01?prior:next);
  }
 },[count,gapless]);
 // A previously hidden panel must measure synchronously when it becomes visible.
 useLayoutEffect(()=>{measure();});
 useLayoutEffect(()=>{
  const root=ref.current;if(!root)return;
  let active=true;const observer=new ResizeObserver(measure);observer.observe(root);
  if(root.parentElement?.classList.contains('single-row-viewport'))observer.observe(root.parentElement);
  void document.fonts.ready.then(()=>{if(active)measure();});
  return()=>{active=false;observer.disconnect();};
 },[measure]);
 const sequence=frameSequence(count,layout.columns),style={...sequence.style,...(layout.template?{'--sequence-columns':layout.template,'--sequence-width':`${layout.width}px`}:{})} as CSSProperties;
 return {ref,columns:layout.columns,scrollable:layout.scrollable,'data-gapless':gapless?'true':undefined,'data-density':layout.density,...sequence,style};
}
