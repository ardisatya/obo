import {useEffect,useRef,useState,type Ref} from 'react';
import {Check,ChevronLeft,ChevronRight,Eye,Pause,PenTool,Play,RotateCcw} from 'lucide-react';
import data from './data/kanji-strokes.json';
import {useLanguage} from './language';
import KanjiWritingCanvas,{isKanjiPracticedWriting} from './KanjiWritingCanvas';

const characters:Record<string,string[]>=data.characters;
export const hasKanjiStrokes=(character:string)=>Boolean(characters[character]?.length);

type GlyphProps={character:string;headingRef?:Ref<HTMLHeadingElement>;step?:number|null;drawing?:boolean;strokeRef?:Ref<SVGPathElement>;highlightedStrokes?:number[]|null};

/** The complete glyph and the animation share the same local KanjiVG paths. */
export function KanjiStrokeGlyph({character,headingRef,step=null,drawing=false,strokeRef,highlightedStrokes=null}:GlyphProps){
 const strokes=characters[character];
 const hasStrokes=hasKanjiStrokes(character);
 const highlightSet=highlightedStrokes?.length?new Set(highlightedStrokes):null;
 return <div className="kanji-stroke-glyph" data-vector={hasStrokes||undefined} data-highlighting={highlightSet?'true':undefined}>
  {headingRef!==undefined?<h1 ref={headingRef} tabIndex={-1} lang="ja"><span>{character}</span></h1>
   :!hasStrokes&&<p className="kanji-ghost-character" lang="ja">{character}</p>}
  {hasStrokes&&<svg viewBox="0 0 109 109" aria-hidden="true" className="kanji-stroke-svg">
   {step!==null&&step<strokes.length&&<g className="kanji-stroke-guide">{strokes.map((d,index)=><path key={index} d={d}/>)}</g>}
   <g className="kanji-stroke-ink">{strokes.map((d,index)=>{
    const finished=step===null||index<step;
    const activeStroke=index===step&&drawing;
    const isHighlighted=highlightSet?highlightSet.has(index):false;
    const isDimmed=Boolean(highlightSet&&!isHighlighted);
    return <path key={index} ref={activeStroke?strokeRef:undefined} d={d} pathLength={1}
     data-stroke={index+1} data-drawing={activeStroke||undefined}
     data-highlighted={isHighlighted?'true':undefined}
     data-dimmed={isDimmed?'true':undefined}
     style={{strokeDasharray:'1 2',strokeDashoffset:finished?0:1,
      visibility:finished||activeStroke?undefined:'hidden',opacity:activeStroke?0:undefined}}/>;
   })}</g>
  </svg>}
 </div>;
}

export default function KanjiStrokePlayer({character,active,headingRef,highlightedStrokes=null}:{character:string;active:boolean;headingRef:Ref<HTMLHeadingElement>;highlightedStrokes?:number[]|null}){
 const {t}=useLanguage();
 const strokes=characters[character];
 const replayLabel=t('Ulangi urutan goresan','Replay stroke order');
 const previousLabel=t('Goresan sebelumnya','Previous stroke');
 const nextLabel=t('Goresan berikutnya','Next stroke');
 const [mode,setMode]=useState<'watch'|'write'>('watch');
 const [step,setStep]=useState<number|null>(null),[playing,setPlaying]=useState(false),[revision,setRevision]=useState(0);
 const [practicedWriting,setPracticedWriting]=useState(()=>isKanjiPracticedWriting(character));
 const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const current=useRef<SVGPathElement|null>(null),animation=useRef<Animation|null>(null),playback=useRef(false);
 playback.current=playing;
 useEffect(()=>{setPracticedWriting(isKanjiPracticedWriting(character));},[character]);
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>{setReduced(media.matches);setPlaying(false);};media.addEventListener('change',change);return()=>media.removeEventListener('change',change);},[]);
 useEffect(()=>{if(!active)setPlaying(false);},[active]);
 useEffect(()=>{const hide=()=>{if(document.hidden)setPlaying(false);};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide);},[]);
 useEffect(()=>{
  if(mode!=='watch')return;
  const path=current.current;
  if(step===null||!strokes||step>=strokes.length||reduced||!path)return;
  const duration=Math.min(760,Math.max(340,250+path.getTotalLength()*5));
  const drawing=path.animate([
   {strokeDashoffset:1,opacity:0},
   {offset:.08,opacity:1},
   {strokeDashoffset:0,opacity:1},
  ],{duration,easing:'cubic-bezier(.35, .15, .55, 1)',fill:'forwards'});
  animation.current=drawing;
  if(!playback.current){drawing.pause();drawing.currentTime=0;}
  drawing.onfinish=()=>{setStep(step+1);if(step+1===strokes.length)setPlaying(false);};
  return()=>{drawing.onfinish=null;drawing.cancel();if(animation.current===drawing)animation.current=null;};
 },[step,revision,strokes,reduced,mode]);
 useEffect(()=>{if(mode==='watch'&&playing)animation.current?.play();else animation.current?.pause();},[playing,mode]);
 function play(){if(!active||document.hidden)return;if(step===null||step===strokes.length){setStep(0);setRevision(value=>value+1);}setPlaying(true);}
 function replay(){setStep(0);setRevision(value=>value+1);setPlaying(!reduced&&active&&!document.hidden);}
 function move(direction:number){setPlaying(false);setRevision(value=>value+1);setStep(value=>Math.max(0,Math.min(strokes.length,(value??0)+direction)));}
 function switchMode(next:'watch'|'write'){
  if(next===mode)return;
  setPlaying(false);
  setMode(next);
 }
 return <div className="kanji-stroke-player" data-mode={mode} role="group" aria-label={t(`Studio goresan ${character}`,`Stroke studio for ${character}`)}>
  {strokes?.length?<div className="kanji-studio-mode-switch" role="group" aria-label={t('Mode studio goresan','Stroke studio mode')}>
   <button type="button" aria-pressed={mode==='watch'} onClick={()=>switchMode('watch')}><Eye size={14} aria-hidden="true"/><span>{t('Tonton','Watch')}</span></button>
   <button type="button" aria-pressed={mode==='write'} onClick={()=>switchMode('write')}><PenTool size={14} aria-hidden="true"/><span>{t('Latih Tulis','Write')}</span></button>
  </div>:null}
  {mode==='write'&&strokes?.length?<KanjiWritingCanvas character={character} strokes={strokes} active={active} headingRef={headingRef} highlightedStrokes={highlightedStrokes} onPracticed={()=>setPracticedWriting(true)}/>:<>
   <KanjiStrokeGlyph character={character} headingRef={headingRef} step={step} drawing={!reduced} strokeRef={current} highlightedStrokes={highlightedStrokes}/>
   {!strokes?.length?<p className="kanji-stroke-note">{t('Urutan goresan belum tersedia.','Stroke order is unavailable.')}</p>:<>
    <p className="kanji-stroke-status" role="status" aria-live={playing?'off':'polite'}>{step===null?t(`${strokes.length} goresan`,`${strokes.length} ${strokes.length===1?'stroke':'strokes'}`):t(`Goresan ${step} dari ${strokes.length}`,`Stroke ${step} of ${strokes.length}`)}</p>
    <div className="kanji-stroke-controls">
     {!reduced&&<button className="secondary-button" disabled={!active} aria-label={playing?t('Jeda animasi','Pause animation'):t('Putar urutan goresan','Play stroke order')} onClick={()=>playing?setPlaying(false):play()}>{playing?<Pause size={15}/>:<Play size={15}/>}<span>{playing?t('Jeda','Pause'):t('Putar','Play')}</span></button>}
     <button className="secondary-button kanji-stroke-icon" disabled={!active} aria-label={replayLabel} title={replayLabel} onClick={replay}><RotateCcw size={16}/></button>
     <button className="secondary-button kanji-stroke-icon" disabled={!active||step===null||step===0} aria-label={previousLabel} title={previousLabel} onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
     <button className="secondary-button kanji-stroke-icon" disabled={!active||step===strokes.length} aria-label={nextLabel} title={nextLabel} onClick={()=>move(1)}><ChevronRight size={18}/></button>
    </div>
    {practicedWriting&&<p className="kanji-written-badge"><Check size={13} aria-hidden="true"/><span>{t('Pernah ditulis','Practiced writing')}</span></p>}
    {reduced&&<p className="kanji-stroke-note">{t('Mode gerak minim · lihat per goresan.','Reduced motion · view one stroke at a time.')}</p>}
   </>}
  </>}
 </div>;
}
