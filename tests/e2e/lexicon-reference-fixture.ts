import type {ElectronApplication} from '@playwright/test';
import {readFile} from 'node:fs/promises';

/** Explicit partial-course response fixture: release resources now author every unit. */
export async function referenceUnits(app:ElectronApplication,units=['U02','U20']){
 const inventory=JSON.parse(await readFile('resources/learn/n5.json','utf8'));
 await app.evaluate(({ipcMain},{inventory,units})=>{
  const handlers=(ipcMain as any)._invokeHandlers,originals=new Map<string,any>();
  const reference=(track:string,id:string)=>{
   const item=inventory[track].find((item:any)=>item.id===id);if(!item||!units.includes(item.unitId))return;
   const kanji=track==='kanji';
   return {id,track,unitId:item.unitId,term:kanji?item.character:item.term,reading:kanji?'':item.reading,meaning:item.meaningEn,sourceMeaningEn:item.meaningEn,available:false,usage:'',examples:kanji?[{word:item.example,reading:item.reading,ja:item.example,translation:''}]:[],questionCount:0,...(kanji?{on:item.on,kun:item.kun}:{})};
  };
  for(const name of ['obo:lexicon:unit','obo:lexicon:item'])originals.set(name,handlers.get(name));
  handlers.set('obo:lexicon:unit',async(event:any,track:string,id:string)=>{const result=await originals.get('obo:lexicon:unit')(event,track,id);return units.includes(id)?{...result,batches:[],items:result.items.map((item:any)=>reference(track,item.id))}:result;});
  handlers.set('obo:lexicon:item',(event:any,track:string,id:string)=>reference(track,id)??originals.get('obo:lexicon:item')(event,track,id));
  (globalThis as any).__restoreReferenceUnits=()=>{for(const [name,handler]of originals)handlers.set(name,handler);};
 },{inventory,units});
}
export async function restoreReferenceUnits(app:ElectronApplication){await app.evaluate(()=>(globalThis as any).__restoreReferenceUnits());}
