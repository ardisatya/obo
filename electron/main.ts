import { app, BrowserWindow, dialog, ipcMain, session } from 'electron';
import { Worker } from 'node:worker_threads';
import path from 'node:path';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { parse as parseEnv } from 'dotenv';
import { z } from 'zod';
import { Store } from './store';
import { EpubImports } from './epub-imports';
import { themes } from '../src/design-system';
import { getBlocks } from './epub';
import { generateExplanation } from './ai';
import { registerStudy } from './study-service';
import {registerLexicon} from './lexicon-service';
import { registerLearn } from './learn-service';
import type { ExplainInput, Locator, Settings } from '../src/shared';

const locator=z.object({chapter:z.string().max(2000),block:z.string().max(200),offset:z.number().int().min(0),quote:z.string().max(1000)});
const rangeSchema=z.object({start:locator,end:locator,text:z.string().min(1).max(12000)});
const idSchema=z.string().regex(/^[a-f\d]{64}$/);
let window:BrowserWindow,store:Store,worker:Worker;
const pending=new Map<number,{resolve:(v:any)=>void;reject:(e:Error)=>void}>();let sequence=0;
const controllers=new Map<string,AbortController>();
function task(operation:string,payload?:unknown):Promise<any>{return new Promise((resolve,reject)=>{const id=++sequence;pending.set(id,{resolve,reject});worker.postMessage({id,operation,payload});});}
let dictionaryReady:Promise<any>;
let studyService:ReturnType<typeof registerStudy>|undefined;
async function credentials(){const preferences=store.preferences();const filename=preferences.envPath || (!app.isPackaged?path.join(app.getAppPath(),'.env'):undefined);let env:Record<string,string>={};try{if(filename)env=parseEnv(await fs.readFile(filename));}catch{}return {key:env.OPENROUTER_API_KEY||process.env.OPENROUTER_API_KEY||'',model:env.OPENROUTER_MODEL||'deepseek/deepseek-v4.1-flash'};}
async function settings():Promise<Settings>{const creds=await credentials();return {...store.preferences(),configured:!!creds.key,model:creds.model,dataPath:app.getPath('userData'),dictionaryVersion:'JMdict · lihat Atribusi'};}
function register(name:string,handler:(...args:any[])=>unknown){ipcMain.handle('obo:'+name,async(event,...args)=>{
  if(event.sender!==window.webContents || event.senderFrame!==window.webContents.mainFrame)throw new Error('Akses ditolak.');
  try{return await handler(...args);}catch(error){if(error instanceof z.ZodError)throw new Error('Data permintaan tidak valid.');throw new Error(error instanceof Error?error.message:'Operasi gagal.');}
});}
function checkedId(value:unknown){return idSchema.parse(value);}
function actualSelection(bookId:string,input:ExplainInput){
  const {start,end}=input.range;
  if(start.chapter!==end.chapter)throw new Error('Pilih teks dalam satu bab.');
  const chapter=store.chapter(bookId,start.chapter),blocks=getBlocks(chapter.html);
  const a=blocks.findIndex(b=>b.id===start.block),b=blocks.findIndex(block=>block.id===end.block);
  if(a<0 || b<a || start.offset>blocks[a].text.length || end.offset>blocks[b].text.length)throw new Error('Lokasi pilihan tidak valid. Pilih teks lagi.');
  const all=blocks.map(b=>b.text).join('\n');
  const offset=(index:number,local:number)=>blocks.slice(0,index).reduce((n,item)=>n+item.text.length+1,0)+local;
  const from=offset(a,start.offset),to=offset(b,end.offset);
  const selected=all.slice(from,to);
  if(to<=from || !selected.trim() || [...selected].length>6000)throw new Error('Pilih teks antara 1 dan 6.000 karakter.');
  return {text:selected,before:[...all.slice(0,from)].slice(-1000).join(''),after:[...all.slice(to)].slice(0,1000).join('')};
}
async function initialize(){
  app.setName('Obo');
  if(process.platform==='win32')app.setAppUserModelId('id.obo.reader');
  if(process.env.OBO_DATA_DIR && !app.isPackaged)app.setPath('userData',path.resolve(process.env.OBO_DATA_DIR));
  const dataPath=app.getPath('userData');await fs.mkdir(path.join(dataPath,'books'),{recursive:true});
  store=new Store(path.join(dataPath,'obo.sqlite'));
  studyService=registerStudy(register,store,credentials,controllers);
  const resourcePath=app.isPackaged?path.join(process.resourcesPath,'resources'):path.join(app.getAppPath(),'resources');
  const learnResourcePath=!app.isPackaged&&process.env.OBO_LEARN_PREVIEW==='1'?path.join(app.getAppPath(),'.obo-preview'):resourcePath;
  registerLearn(register,store,learnResourcePath);
  registerLexicon(register,store,learnResourcePath,studyService.saveCourseCards);
  worker=new Worker(path.join(__dirname,'worker.cjs'),{workerData:{dataPath,resourcePath}});
  worker.on('message',({id,result,error})=>{const promise=pending.get(id);pending.delete(id);if(error)promise?.reject(new Error(error));else promise?.resolve(result);});
  worker.on('error',()=>{for(const p of pending.values())p.reject(new Error('Layanan pemrosesan berhenti. Tutup dan buka kembali aplikasi.'));pending.clear();});
  dictionaryReady=task('init');dictionaryReady.catch(()=>{});
  window=new BrowserWindow({width:1460,height:980,minWidth:760,minHeight:620,backgroundColor:themes.light.canvas,title:'Obo',icon:path.join(resourcePath,'obo.ico'),autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true,webviewTag:false}});
  window.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  window.webContents.on('will-navigate',event=>event.preventDefault());
  session.defaultSession.setPermissionRequestHandler((_wc,_permission,callback)=>callback(false));
  session.defaultSession.webRequest.onBeforeRequest((details,callback)=>{
    const url=details.url;
    const devAllowed=!app.isPackaged && /^(http|ws):\/\/127\.0\.0\.1:5173\//.test(url);
    callback({cancel:!devAllowed && !url.startsWith('file://') && !url.startsWith('data:') && !url.startsWith('about:') && !url.startsWith('blob:')});
  });
  session.defaultSession.webRequest.onHeadersReceived((details,callback)=>callback({responseHeaders:{...details.responseHeaders,'Content-Security-Policy':["default-src 'self'; script-src 'self'"+(!app.isPackaged?" 'unsafe-inline'":"")+"; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' ws://127.0.0.1:5173; frame-src 'self' about:; object-src 'none'; base-uri 'none'"]}}));
  register('books',()=>store.books());
  const imports=new EpubImports(store,path.join(dataPath,'books'),filename=>task('parse',filename));
  let importOwner=0;
  const invalidateImports=()=>{importOwner++;imports.invalidate();};
  window.webContents.on('did-start-navigation',details=>{if(details.isMainFrame && !details.isSameDocument)invalidateImports();});
  window.webContents.on('render-process-gone',invalidateImports);
  async function prepareImport(input?:unknown){
    const owner=importOwner;
    let filename=input==null?undefined:z.string().max(32768).parse(input);
    if(filename==='obo:sample')filename=path.join(resourcePath,'sample.epub');
    if(!filename){const selected=await dialog.showOpenDialog(window,{title:'Buka EPUB',properties:['openFile'],filters:[{name:'Buku EPUB',extensions:['epub']}]});if(selected.canceled)return null;filename=selected.filePaths[0];}
    if(owner!==importOwner)throw new Error('Impor dibatalkan karena halaman dimuat ulang. Pilih file EPUB kembali.');
    return imports.prepare(filename);
  }
  register('prepareImport',prepareImport);
  register('confirmImport',(token,name)=>imports.confirm(z.string().uuid().parse(token),z.string().max(800).parse(name)));
  register('cancelImport',token=>imports.cancel(z.string().uuid().parse(token)));
  register('importBook',async(input?:unknown)=>{
    const preview=await prepareImport(input);
    if(!preview || preview.duplicate)return preview;
    return imports.confirm(preview.token,preview.suggestedName);
  });
  register('book',(id)=>store.book(checkedId(id)));
  register('chapter',(id,chapter)=>store.chapter(checkedId(id),z.string().max(2000).parse(chapter)));
  register('progress',(id,input)=>{const loc=locator.parse(input);store.chapter(checkedId(id),loc.chapter);store.progress(id,loc);});
  register('removeBook',async(id)=>{checkedId(id);for(const controller of controllers.values())controller.abort();store.remove(id);await fs.unlink(path.join(dataPath,'books',id+'.epub')).catch(()=>{});});
  register('lookup',async(text,offset)=>{await dictionaryReady;const s=z.string().max(1000).parse(text);const o=offset==null?undefined:z.number().int().min(0).max(Math.max(0,s.length-1)).parse(offset);return task('lookup',{text:s,offset:o});});
  register('dictionaries',async()=>{await dictionaryReady;return task('dictionaries');});
  register('toggleDictionary',async(id,enabled)=>{await dictionaryReady;return task('toggle',{id:z.string().max(100).parse(id),enabled:z.boolean().parse(enabled)});});
  register('importDictionary',async()=>{const selected=await dialog.showOpenDialog(window,{title:'Impor kamus Yomitan',filters:[{name:'ZIP kamus Yomitan',extensions:['zip']}],properties:['openFile']});if(selected.canceled)return null;await dictionaryReady;const info=await fs.stat(selected.filePaths[0]);if(info.size>128*1024*1024)throw new Error('ZIP kamus terlalu besar (maksimal 128 MB).');return task('import',selected.filePaths[0]);});
  register('settings',settings);
  register('saveSettings',async(input)=>{const parsed=z.object({theme:z.enum(['light','dark']).optional(),fontSize:z.number().min(16).max(36).optional(),lineHeight:z.number().min(1.4).max(2.8).optional(),width:z.number().min(24).max(44).optional(),learnScript:z.enum(['kanji','kana']).optional()}).strict().parse(input);store.savePreferences(parsed);return settings();});
  register('chooseEnv',async()=>{const selected=await dialog.showOpenDialog(window,{title:'Pilih file .env OpenRouter',properties:['openFile','showHiddenFiles']});if(selected.canceled)return null;const stat=await fs.stat(selected.filePaths[0]);if(stat.size>65536)throw new Error('File konfigurasi terlalu besar.');const values=parseEnv(await fs.readFile(selected.filePaths[0]));if(!values.OPENROUTER_API_KEY?.trim())throw new Error('File tidak memiliki OPENROUTER_API_KEY.');store.savePreferences({envPath:selected.filePaths[0]});return settings();});
  register('history',(id)=>store.history(checkedId(id)));
  register('cancel',(id)=>{controllers.get(z.string().max(100).parse(id))?.abort();});
  register('explain',async(raw)=>{
    const input=z.object({requestId:z.string().min(1).max(100),bookId:idSchema,range:rangeSchema,kind:z.enum(['sentence','word']),regenerate:z.boolean().optional()}).parse(raw);
    const selection=actualSelection(input.bookId,input);
    const creds=await credentials();
    const cacheKey=createHash('sha256').update(JSON.stringify({version:1,book:input.bookId,range:input.range,...selection,model:creds.model,kind:input.kind})).digest('hex');
    if(!input.regenerate){const cached=store.cached(cacheKey);if(cached)return cached;}
    if(controllers.size)throw new Error('Tunggu penjelasan aktif selesai atau batalkan terlebih dahulu.');
    const controller=new AbortController();controllers.set(input.requestId,controller);const timer=setTimeout(()=>controller.abort(),120000);
    try{const content=await generateExplanation({...creds,...selection,kind:input.kind},controller.signal);if(controller.signal.aborted)throw new Error('Permintaan dibatalkan.');return store.saveExplanation(input.bookId,{...input.range,text:selection.text},content,creds.model,input.kind,cacheKey);}
    catch(error){if(controller.signal.aborted)throw new Error('Permintaan dibatalkan atau melewati batas waktu. Coba lagi.');if(error instanceof TypeError)throw new Error('Tidak dapat terhubung ke OpenRouter. Periksa koneksi internet.');throw error;}
    finally{clearTimeout(timer);controllers.delete(input.requestId);}
  });
  if(process.env.OBO_DEV_URL && !app.isPackaged)await window.loadURL('http://127.0.0.1:5173');else await window.loadFile(path.join(__dirname,'../dist/index.html'));
}
app.whenReady().then(initialize).catch(()=>{dialog.showErrorBox('Obo tidak dapat dibuka','Penyimpanan atau resource aplikasi tidak tersedia. Instal ulang aplikasi atau periksa izin folder data.');app.quit();});
app.on('window-all-closed',()=>app.quit());
let quitScheduled=false,quitReady=false;
app.on('before-quit',event=>{
  // Inspector-driven quit can interrupt a synchronous SQLite row callback.
  // Finish that stack before closing the shared connection.
  if(!quitReady){event.preventDefault();if(!quitScheduled){quitScheduled=true;setImmediate(()=>{quitReady=true;app.quit();});}return;}
  for(const controller of controllers.values())controller.abort();studyService?.close();worker?.terminate();store?.db.close();
});
