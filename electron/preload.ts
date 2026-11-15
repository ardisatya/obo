import { contextBridge, ipcRenderer, webUtils } from 'electron';
import type { OboApi } from '../src/shared';
const invoke=(operation:string,...args:unknown[])=>ipcRenderer.invoke('obo:'+operation,...args);
const api:OboApi={
  lexicon:{state:()=>invoke('lexicon:state'),select:track=>invoke('lexicon:select',track),position:(track,position)=>invoke('lexicon:position',track,position),catalog:track=>invoke('lexicon:catalog',track),unit:(track,id)=>invoke('lexicon:unit',track,id),item:(track,id)=>invoke('lexicon:item',track,id),markRead:(track,ids)=>invoke('lexicon:markRead',track,ids),start:(track,context,fresh)=>invoke('lexicon:start',track,context,fresh),answer:input=>invoke('lexicon:answer',input),saveCards:input=>invoke('lexicon:saveCards',input)},
  learn:{catalog:()=>invoke('learn:catalog'),unit:(course,id)=>invoke('learn:unit',course,id),previewUnit:(course,id)=>invoke('learn:previewUnit',course,id),lesson:(course,id)=>invoke('learn:lesson',course,id),previewLesson:(course,id)=>invoke('learn:previewLesson',course,id),progress:course=>invoke('learn:progress',course),markRead:(course,id)=>invoke('learn:markRead',course,id),startPractice:(course,id,fresh)=>invoke('learn:startPractice',course,id,fresh),answer:input=>invoke('learn:answer',input)},
  study: {
    defaults:()=>invoke('study:defaults'),decks:()=>invoke('study:decks'),createDeck:name=>invoke('study:createDeck',name),updateDeck:(id,input)=>invoke('study:updateDeck',id,input),deleteDeck:id=>invoke('study:deleteDeck',id),
    cards:id=>invoke('study:cards',id),saveVocabulary:input=>invoke('study:saveVocabulary',input),updateCard:input=>invoke('study:updateCard',input),deleteCard:id=>invoke('study:deleteCard',id),marks:(id,chapter)=>invoke('study:marks',id,chapter),
    queue:id=>invoke('study:queue',id),rate:input=>invoke('study:rate',input),undo:id=>invoke('study:undo',id),translate:input=>invoke('study:translate',input),
    optimize:id=>invoke('study:optimize',id),optimization:id=>invoke('study:optimization',id),cancelOptimization:id=>invoke('study:cancelOptimization',id),applyOptimization:id=>invoke('study:applyOptimization',id),
  },
  books:()=>invoke('books'),importBook:path=>invoke('importBook',path),droppedPath:file=>webUtils.getPathForFile(file),
  prepareImport:path=>invoke('prepareImport',path),confirmImport:(token,name)=>invoke('confirmImport',token,name),cancelImport:token=>invoke('cancelImport',token),
  book:id=>invoke('book',id),chapter:(id,chapter)=>invoke('chapter',id,chapter),progress:(id,locator)=>invoke('progress',id,locator),removeBook:id=>invoke('removeBook',id),
  lookup:(text,offset)=>invoke('lookup',text,offset),dictionaries:()=>invoke('dictionaries'),importDictionary:()=>invoke('importDictionary'),toggleDictionary:(id,enabled)=>invoke('toggleDictionary',id,enabled),
  explain:input=>invoke('explain',input),cancel:id=>invoke('cancel',id),history:id=>invoke('history',id),settings:()=>invoke('settings'),saveSettings:p=>invoke('saveSettings',p),chooseEnv:()=>invoke('chooseEnv'),
};
contextBridge.exposeInMainWorld('obo',api);
