import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import Grammar from './Learn';
import Lexicon from './Lexicon';
import type {LearnScript} from './learn-script';
import type {LearnTrack,ItemTrack,TrackState} from './lexicon-shared';
import './learn-tracks.css';
const tracks:{id:LearnTrack;label:string}[]=[{id:'grammar',label:'Grammar'},{id:'vocabulary',label:'Kosakata'},{id:'kanji',label:'Kanji'}];
export default function LearnTracks(props:{active:boolean;script:LearnScript;onScriptChange:(script:LearnScript)=>Promise<void>}){
 const [state,setState]=useState<TrackState|null>(null),[visited,setVisited]=useState<LearnTrack[]>(['grammar']),[error,setError]=useState(''),[busy,setBusy]=useState(false),[jump,setJump]=useState<{track:ItemTrack;unitId:string;nonce:number}>();
 const tabs=useRef(new Map<LearnTrack,HTMLButtonElement>()),lock=useRef(false),alive=useRef(true);
 async function load(){setError('');try{const saved=await window.obo.lexicon.state();if(alive.current){setState(saved);setVisited(v=>[...new Set([...v,saved.selected])]);}}catch(e){if(alive.current)setError(String(e));}}
 useEffect(()=>{alive.current=true;void load();return()=>{alive.current=false;};},[]);
 async function select(track:LearnTrack,unitId?:string){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{
  if(unitId&&track!=='grammar')await window.obo.lexicon.position(track,{view:'unit',unitId});
  await window.obo.lexicon.select(track);if(alive.current){setState(s=>s?{...s,selected:track}:s);setVisited(v=>[...new Set([...v,track])]);if(unitId&&track!=='grammar')setJump({track,unitId,nonce:Date.now()});}
 }catch(e){if(alive.current)setError(String(e));}finally{lock.current=false;if(alive.current)setBusy(false);}}
 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){const n=event.key==='ArrowRight'?(index+1)%3:event.key==='ArrowLeft'?(index+2)%3:event.key==='Home'?0:event.key==='End'?2:null;if(n===null)return;event.preventDefault();if(!lock.current){void select(tracks[n].id);tabs.current.get(tracks[n].id)?.focus();}}
 return <div className="learn-tracks">
  <div className="learn-track-tabs" role="tablist" aria-label="Bagian Learn">{tracks.map((track,index)=><button key={track.id} ref={el=>{if(el)tabs.current.set(track.id,el);}} role="tab" id={`track-tab-${track.id}`} aria-controls={`track-panel-${track.id}`} aria-selected={state?.selected===track.id} tabIndex={state?.selected===track.id?0:-1} disabled={busy||!state} onClick={()=>void select(track.id)} onKeyDown={event=>key(event,index)}>{track.label}</button>)}</div>
  {error&&<div className="learn-error" role="alert"><p>Bagian Learn belum dapat dibuka. {error}</p><button className="secondary-button" onClick={()=>state?void select(state.selected):void load()}>Coba lagi</button></div>}
  {!state&&!error&&<p role="status">Menyiapkan Learn…</p>}
  {state&&tracks.filter(track=>visited.includes(track.id)).map(track=><div className="learn-track-view" role="tabpanel" tabIndex={-1} key={track.id} id={`track-panel-${track.id}`} aria-labelledby={`track-tab-${track.id}`} hidden={state.selected!==track.id} inert={state.selected!==track.id}>
   {track.id==='grammar'?<Grammar {...props} active={props.active&&state.selected==='grammar'}/>:<Lexicon track={track.id} active={props.active&&state.selected===track.id} initialPosition={state.positions[track.id]} jump={jump?.track===track.id?jump:undefined}/>}
  </div>)}
 </div>;
}
