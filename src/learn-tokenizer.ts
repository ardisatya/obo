import {useEffect,useState,useSyncExternalStore} from 'react';
import type {LearnMorphToken} from './learn-morphology';
type Status={error:string;generation:number};
let worker:Worker|undefined,sequence=0,status:Status={error:'',generation:0};
const listeners=new Set<()=>void>(),pending=new Map<number,{resolve:(words:LearnMorphToken[])=>void;reject:(error:Error)=>void}>(),cache=new Map<string,Promise<LearnMorphToken[]>>();
const notify=()=>listeners.forEach(listener=>listener());
const subscribe=(listener:()=>void)=>{listeners.add(listener);return()=>{listeners.delete(listener);};};
function fail(message:string){status={...status,error:message};for(const request of pending.values())request.reject(Error(message));pending.clear();notify();}
function requestWords(text:string):Promise<LearnMorphToken[]>{
 const existing=cache.get(text);if(existing)return existing;
 if(status.error)return Promise.reject(Error(status.error));
 if(!worker){
  worker=new Worker(new URL('./learn-tokenizer.worker.ts',import.meta.url),{type:'module'});
  worker.onmessage=event=>{const {id,words,error}=event.data,request=pending.get(id);if(!request)return;pending.delete(id);if(error){request.reject(Error(error));fail(error);}else request.resolve(words);};
  worker.onerror=()=>fail('Data pemisahan kata belum dapat dimuat.');
 }
 const id=++sequence,promise=new Promise<LearnMorphToken[]>((resolve,reject)=>pending.set(id,{resolve,reject}));
 if(cache.size>=512)cache.delete(cache.keys().next().value!);cache.set(text,promise);
 worker.postMessage({id,text,dicPath:new URL('./learn-tokenizer/',document.baseURI).pathname});return promise;
}
export function retryLearnTokenizer(){worker?.terminate();worker=undefined;pending.clear();cache.clear();status={error:'',generation:status.generation+1};notify();}
export function useLearnTokenizerStatus(){return useSyncExternalStore(subscribe,()=>status);}
export function useLearnWords(text:string,enabled:boolean){
 const {generation,error}=useLearnTokenizerStatus(),[result,setResult]=useState<{text:string;words:LearnMorphToken[]}|null>(null);
 useEffect(()=>{let alive=true;if(enabled)requestWords(text).then(words=>{if(alive)setResult({text,words});}).catch(()=>{if(alive)setResult(null);});return()=>{alive=false;};},[text,enabled,generation]);
 const words=enabled&&result?.text===text?result.words:undefined;
 return {words,pending:enabled&&!words&&!error};
}
