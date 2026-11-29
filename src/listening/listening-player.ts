import type {LearnCourseId} from '../learn-shared';
import type {ListeningAudioResult,ListeningSpeakerRole,ListeningTurn} from '../listening-shared';

export type PlaybackSource='bundled'|'cache'|'voicevox'|'elevenlabs'|'openai'|'system';

export type SequenceCallbacks={
 onTurnStart?:(turn:ListeningTurn,index:number)=>void;
 onSource?:(source:PlaybackSource,notice?:string)=>void;
 onFinish?:()=>void;
};

function sleep(ms:number,signal:AbortSignal){
 return new Promise<void>(resolve=>{
  if(signal.aborted||ms<=0){resolve();return;}
  const timer=setTimeout(()=>{signal.removeEventListener('abort',onAbort);resolve();},ms);
  const onAbort=()=>{clearTimeout(timer);resolve();};
  signal.addEventListener('abort',onAbort,{once:true});
 });
}

function playSoftChime(signal:AbortSignal){
 if(signal.aborted||typeof window==='undefined')return Promise.resolve();
 const Ctx=(window.AudioContext||(window as unknown as {webkitAudioContext?:typeof AudioContext}).webkitAudioContext);
 if(!Ctx)return Promise.resolve();
 try{
  const ctx=new Ctx();
  const osc=ctx.createOscillator();
  const gain=ctx.createGain();
  osc.type='sine';
  osc.frequency.setValueAtTime(660,ctx.currentTime);
  gain.gain.setValueAtTime(0.0001,ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.06,ctx.currentTime+0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.24);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime+0.26);
  return sleep(260,signal).then(()=>ctx.close().catch(()=>{}));
 }catch{
  return Promise.resolve();
 }
}

function playBase64Audio(mimeType:string,dataBase64:string,speed:number,signal:AbortSignal){
 return new Promise<void>(resolve=>{
  if(signal.aborted){resolve();return;}
  const audio=new Audio(`data:${mimeType};base64,${dataBase64}`);
  audio.playbackRate=Math.max(0.7,Math.min(1.3,speed));
  const finish=()=>{
   signal.removeEventListener('abort',onAbort);
   audio.onended=null;
   audio.onerror=null;
   resolve();
  };
  const onAbort=()=>{
   try{audio.pause();}catch{}
   finish();
  };
  signal.addEventListener('abort',onAbort,{once:true});
  audio.onended=finish;
  audio.onerror=finish;
  void audio.play().catch(finish);
 });
}

function speakSystemJapanese(text:string,role:ListeningSpeakerRole,speed:number,signal:AbortSignal){
 return new Promise<void>(resolve=>{
  if(signal.aborted||typeof window==='undefined'||!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){
   resolve();
   return;
  }
  try{
   const synth=window.speechSynthesis;
   const utter=new SpeechSynthesisUtterance(text);
   utter.lang='ja-JP';
   utter.rate=Math.max(0.7,Math.min(1.3,speed));
   utter.pitch=role==='male'?0.86:role==='female'?1.12:1.0;
   const voices=synth.getVoices().filter(v=>/^ja/i.test(v.lang));
   if(voices.length){
    const idx=role==='narrator'?0:role==='female'?Math.min(1,voices.length-1):voices.length-1;
    utter.voice=voices[idx];
   }
   let settled=false;
   const done=()=>{
    if(settled)return;
    settled=true;
    clearTimeout(guard);
    signal.removeEventListener('abort',onAbort);
    resolve();
   };
   const onAbort=()=>{try{synth.cancel();}catch{} done();};
   // Guard timeout in headless environments where onend may never fire.
   const guard=setTimeout(done,Math.max(3000,text.length*260));
   signal.addEventListener('abort',onAbort,{once:true});
   utter.onend=done;
   utter.onerror=done;
   synth.cancel();
   synth.speak(utter);
  }catch{
   resolve();
  }
 });
}

export class ListeningPlayer{
 private controller:AbortController|null=null;

 stop(){
  this.controller?.abort();
  this.controller=null;
  try{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();}catch{}
 }

 private async playResolved(result:ListeningAudioResult,speed:number,signal:AbortSignal,onSource?:(source:PlaybackSource,notice?:string)=>void){
  if(result.available){
   onSource?.(result.source);
   const playbackRate=result.source==='bundled'?speed:1.0;
   await playBase64Audio(result.mimeType,result.dataBase64,playbackRate,signal);
   return;
  }
  onSource?.('system',result.reason);
  await speakSystemJapanese(result.plainText,result.role,speed,signal);
 }

 async playTurns(params:{
  sessionId:string;
  courseId:LearnCourseId;
  questionId:string;
  turns:ListeningTurn[];
  speed:number;
  callbacks?:SequenceCallbacks;
  fetchAudio?:(turn:ListeningTurn)=>Promise<ListeningAudioResult>;
 }):Promise<boolean>{
  this.stop();
  const controller=new AbortController();
  this.controller=controller;
  const {signal}=controller;
  try{
   let prevSection:string|null=null;
   for(let i=0;i<params.turns.length;i++){
    if(signal.aborted)return false;
    const turn=params.turns[i];
    if(prevSection&&prevSection!==turn.section&&(turn.section==='choice'||turn.section==='question')){
     await playSoftChime(signal);
     if(signal.aborted)return false;
    }
    params.callbacks?.onTurnStart?.(turn,i);
    const audio=params.fetchAudio
     ?await params.fetchAudio(turn)
     :await window.obo.listening.audio({
      sessionId:params.sessionId,
      courseId:params.courseId,
      questionId:params.questionId,
      turnId:turn.id,
      speed:params.speed,
     });
    if(signal.aborted)return false;
    await this.playResolved(audio,params.speed,signal,params.callbacks?.onSource);
    if(signal.aborted)return false;
    prevSection=turn.section;
    const pause=turn.pauseAfterMs??420;
    if(i<params.turns.length-1)await sleep(pause,signal);
   }
   return !signal.aborted;
  }finally{
   if(this.controller===controller)this.controller=null;
   params.callbacks?.onFinish?.();
  }
 }
}
