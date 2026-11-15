import {useEffect,useRef,useState,type Ref} from 'react';
import {Pause,Play,RotateCcw,ChevronLeft,ChevronRight} from 'lucide-react';
import data from './data/kanji-strokes.json';

const characters:Record<string,string[]>=data.characters;

/** Only local ordered paths enter the SVG; the original documents are never injected. */
export default function KanjiStrokePlayer({character,active,headingRef}:{character:string;active:boolean;headingRef:Ref<HTMLHeadingElement>}){
 const strokes=characters[character];
 const [step,setStep]=useState<number|null>(null),[playing,setPlaying]=useState(false),[revision,setRevision]=useState(0);
 const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const current=useRef<SVGPathElement|null>(null),animation=useRef<Animation|null>(null),playback=useRef(false);
 playback.current=playing;
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>{setReduced(media.matches);setPlaying(false);};media.addEventListener('change',change);return()=>media.removeEventListener('change',change);},[]);
 useEffect(()=>{if(!active)setPlaying(false);},[active]);
 useEffect(()=>{const hide=()=>{if(document.hidden)setPlaying(false);};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide);},[]);
 useEffect(()=>{
  if(step===null||!strokes||step>=strokes.length||reduced||!current.current)return;
  const drawing=current.current.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:700,easing:'linear',fill:'forwards'});
  animation.current=drawing;if(!playback.current)drawing.pause();
  drawing.onfinish=()=>{setStep(step+1);if(step+1===strokes.length)setPlaying(false);};
  return()=>{drawing.onfinish=null;drawing.cancel();if(animation.current===drawing)animation.current=null;};
 },[step,revision,strokes,reduced]);
 useEffect(()=>{if(playing)animation.current?.play();else animation.current?.pause();},[playing]);
 function play(){if(!active||document.hidden)return;if(step===null||step===strokes.length){setStep(0);setRevision(value=>value+1);}setPlaying(true);}
 function replay(){setStep(0);setRevision(value=>value+1);setPlaying(!reduced&&active&&!document.hidden);}
 function move(direction:number){setPlaying(false);setRevision(value=>value+1);setStep(value=>Math.max(0,Math.min(strokes.length,(value??0)+direction)));}
 return <div className="kanji-stroke-player" role="group" aria-label={`Urutan goresan ${character}`}>
  <div className="kanji-stroke-glyph" data-started={step!==null}>
   <h1 ref={headingRef} tabIndex={-1} lang="ja"><span>{character}</span></h1>
   {strokes&&<svg viewBox="0 0 109 109" aria-hidden="true" className="kanji-stroke-svg">
    <g className="kanji-stroke-guide">{strokes.map((d,index)=><path key={index} d={d}/>)}</g>
    <g className="kanji-stroke-ink">{strokes.map((d,index)=><path key={index} ref={index===step?current:undefined} d={d} pathLength={1} data-stroke={index+1} data-drawing={index===step&&!reduced||undefined} style={{strokeDasharray:1,strokeDashoffset:step===null||index<step?0:1}}/>)}</g>
   </svg>}
  </div>
  {!strokes?<p className="kanji-stroke-position">Urutan goresan belum tersedia.</p>:<>
   <p className="kanji-stroke-position" role="status" aria-live={playing?'off':'polite'}>{step===null?`${strokes.length} goresan`:`Goresan ${step} dari ${strokes.length}`}</p>
   <div className="kanji-stroke-controls">
    {!reduced&&<button className="secondary-button" disabled={!active} aria-label={playing?'Jeda animasi':'Putar urutan goresan'} onClick={()=>playing?setPlaying(false):play()}>{playing?<Pause size={15}/>:<Play size={15}/>}<span>{playing?'Jeda':'Putar'}</span></button>}
    <button className="secondary-button kanji-stroke-icon" disabled={!active} aria-label="Ulangi urutan goresan" title="Ulangi urutan goresan" onClick={replay}><RotateCcw size={16}/></button>
    <button className="secondary-button kanji-stroke-icon" disabled={!active||step===null||step===0} aria-label="Goresan sebelumnya" title="Goresan sebelumnya" onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
    <button className="secondary-button kanji-stroke-icon" disabled={!active||step===strokes.length} aria-label="Goresan berikutnya" title="Goresan berikutnya" onClick={()=>move(1)}><ChevronRight size={18}/></button>
   </div>
   {reduced&&<p className="kanji-stroke-note">Mode gerak minim · lihat per goresan.</p>}
   <p className="kanji-stroke-credit">© Ulrich Apel · KanjiVG · CC BY-SA 3.0</p>
  </>}
 </div>;
}
