import { app, BrowserWindow, dialog, ipcMain, session } from 'electron';
import { Worker } from 'node:worker_threads';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import fs from 'node:fs/promises';
import { parse as parseEnv } from 'dotenv';
import { z } from 'zod';
import { Store } from './store';
import { EpubImports } from './epub-imports';
import { themes } from '../src/design-system';
import { getBlocks } from './epub';
import { explanationCacheKey, generateExplanation } from './ai';
import { registerStudy } from './study-service';
import {registerLexicon} from './lexicon-service';
import { registerLearn } from './learn-service';
import { registerReading } from './reading-service';
import { registerListening } from './listening-service';
import { registerMock } from './mock-service';
import type { SpeakingCredentials } from './speaking-service';
import type { ExplainInput, Locator, Settings } from '../src/shared';
import {localizeMessage} from '../src/language-messages';
import {resolveProfilePath} from './profile-path';

const locator=z.object({chapter:z.string().max(2000),block:z.string().max(200),offset:z.number().int().min(0),quote:z.string().max(1000)});
const rangeSchema=z.object({start:locator,end:locator,text:z.string().min(1).max(12000)});
const idSchema=z.string().regex(/^[a-f\d]{64}$/);
let window:BrowserWindow,store:Store,worker:Worker;
const pending=new Map<number,{resolve:(v:any)=>void;reject:(e:Error)=>void}>();let sequence=0;
const controllers=new Map<string,AbortController>();
function task(operation:string,payload?:unknown):Promise<any>{return new Promise((resolve,reject)=>{const id=++sequence;pending.set(id,{resolve,reject});worker.postMessage({id,operation,payload});});}
let dictionaryReady:Promise<any>;
let studyService:ReturnType<typeof registerStudy>|undefined;
async function readEnvFile(){const preferences=store.preferences();const filename=preferences.envPath || (!app.isPackaged?path.join(app.getAppPath(),'.env'):undefined);let env:Record<string,string>={};try{if(filename)env=parseEnv(await fs.readFile(filename));}catch{}return env;}
async function credentials(){const env=await readEnvFile();return {key:env.OPENROUTER_API_KEY||process.env.OPENROUTER_API_KEY||'',model:env.OPENROUTER_MODEL||'deepseek/deepseek-v4.1-flash'};}
async function speakingCredentials():Promise<SpeakingCredentials>{
  const prefs=store.preferences();const env=await readEnvFile();
  const baseKey=env.OPENAI_API_KEY||process.env.OPENAI_API_KEY||'';
  return {
    key:env.OPENROUTER_API_KEY||process.env.OPENROUTER_API_KEY||'',
    model:env.OPENROUTER_MODEL||'deepseek/deepseek-v4.1-flash',
    voice:{
      ttsProvider:prefs.ttsProvider,
      sttProvider:prefs.sttProvider,
      voiceSpeed:prefs.voiceSpeed,
      voicevoxUrl:env.VOICEVOX_URL||process.env.VOICEVOX_URL||'http://127.0.0.1:50021',
      voicevoxSpeaker:Number.isFinite(prefs.voicevoxSpeaker)?prefs.voicevoxSpeaker:Number(env.VOICEVOX_SPEAKER||3),
      voicevoxSpeakerNarrator:env.VOICEVOX_SPEAKER_NARRATOR?Number(env.VOICEVOX_SPEAKER_NARRATOR):undefined,
      voicevoxSpeakerMale:env.VOICEVOX_SPEAKER_MALE?Number(env.VOICEVOX_SPEAKER_MALE):undefined,
      voicevoxSpeakerFemale:env.VOICEVOX_SPEAKER_FEMALE?Number(env.VOICEVOX_SPEAKER_FEMALE):undefined,
      elevenlabsApiKey:env.ELEVENLABS_API_KEY||process.env.ELEVENLABS_API_KEY||'',
      elevenlabsBaseUrl:env.ELEVENLABS_BASE_URL||process.env.ELEVENLABS_BASE_URL||'https://api.elevenlabs.io',
      elevenlabsModel:env.ELEVENLABS_MODEL||process.env.ELEVENLABS_MODEL||undefined,
      elevenlabsVoiceNarrator:env.ELEVENLABS_VOICE_NARRATOR||process.env.ELEVENLABS_VOICE_NARRATOR||env.ELEVENLABS_VOICE_ID||undefined,
      elevenlabsVoiceMale:env.ELEVENLABS_VOICE_MALE||process.env.ELEVENLABS_VOICE_MALE||undefined,
      elevenlabsVoiceFemale:env.ELEVENLABS_VOICE_FEMALE||process.env.ELEVENLABS_VOICE_FEMALE||undefined,
      ttsApiKey:env.OBO_TTS_API_KEY||process.env.OBO_TTS_API_KEY||baseKey,
      ttsBaseUrl:env.OBO_TTS_BASE_URL||process.env.OBO_TTS_BASE_URL||'https://api.openai.com/v1',
      ttsModel:env.OBO_TTS_MODEL||process.env.OBO_TTS_MODEL||'gpt-4o-mini-tts',
      ttsVoice:env.OBO_TTS_VOICE||process.env.OBO_TTS_VOICE||'coral',
      sttApiKey:env.OBO_STT_API_KEY||process.env.OBO_STT_API_KEY||baseKey,
      sttBaseUrl:env.OBO_STT_BASE_URL||process.env.OBO_STT_BASE_URL||'https://api.openai.com/v1',
      sttModel:env.OBO_STT_MODEL||process.env.OBO_STT_MODEL||'gpt-4o-mini-transcribe',
      whisperUrl:env.WHISPER_URL||process.env.WHISPER_URL||'http://127.0.0.1:8178',
    },
  };
}
const ui=(id:string,en:string)=>store.preferences().language==='en'?en:id;
async function settings():Promise<Settings>{
  const speaking=__OBO_SPEAKING__?await speakingCredentials():undefined;
  const creds=speaking??await credentials();
  return {
    ...store.preferences(),
    configured:!!creds.key,
    model:creds.model,
    dataPath:app.getPath('userData'),
    dictionaryVersion:ui('JMdict · lihat Atribusi','JMdict · see Attribution'),
    ...(speaking?{voiceConfigured:{
      ttsCloud:!!speaking.voice.ttsApiKey,
      sttCloud:!!speaking.voice.sttApiKey,
      voicevoxUrl:speaking.voice.voicevoxUrl,
      ttsModel:speaking.voice.ttsModel,
      sttModel:speaking.voice.sttModel,
    }}:{}),
  };
}
function register(name:string,handler:(...args:any[])=>unknown){ipcMain.handle('obo:'+name,async(event,...args)=>{
  if(event.sender!==window.webContents || event.senderFrame!==window.webContents.mainFrame)throw new Error(ui('Akses ditolak.','Access denied.'));
  try{return await handler(...args);}catch(error){if(error instanceof z.ZodError)throw new Error(ui('Data permintaan tidak valid.','Invalid request data.'));throw new Error(error instanceof Error?localizeMessage(error.message,store.preferences().language):ui('Operasi gagal.','The operation failed.'));}
});}
function checkedId(value:unknown){return idSchema.parse(value);}
function actualSelection(bookId:string,input:ExplainInput){
  const {start,end}=input.range;
  if(start.chapter!==end.chapter)throw new Error(ui('Pilih teks dalam satu bab.','Select text within one chapter.'));
  const chapter=store.chapter(bookId,start.chapter),blocks=getBlocks(chapter.html);
  const a=blocks.findIndex(b=>b.id===start.block),b=blocks.findIndex(block=>block.id===end.block);
  if(a<0 || b<a || start.offset>blocks[a].text.length || end.offset>blocks[b].text.length)throw new Error(ui('Lokasi pilihan tidak valid. Pilih teks lagi.','Selection location is invalid. Select the passage again.'));
  const all=blocks.map(b=>b.text).join('\n');
  const offset=(index:number,local:number)=>blocks.slice(0,index).reduce((n,item)=>n+item.text.length+1,0)+local;
  const from=offset(a,start.offset),to=offset(b,end.offset);
  const selected=all.slice(from,to);
  if(to<=from || !selected.trim() || [...selected].length>6000)throw new Error(ui('Pilih teks antara 1 dan 6.000 karakter.','Select between 1 and 6,000 characters.'));
  return {text:selected,before:[...all.slice(0,from)].slice(-1000).join(''),after:[...all.slice(to)].slice(0,1000).join('')};
}
async function initialize(){
  if(process.platform==='win32')app.setAppUserModelId('id.obo.reader');
  const dataPath=app.getPath('userData');await fs.mkdir(path.join(dataPath,'books'),{recursive:true});
  store=new Store(path.join(dataPath,'obo.sqlite'));
  const resourcePath=app.isPackaged?path.join(process.resourcesPath,'resources'):path.join(app.getAppPath(),'resources');
  const learnResourcePath=!app.isPackaged&&process.env.OBO_LEARN_PREVIEW==='1'?path.join(app.getAppPath(),'.obo-preview'):resourcePath;
  studyService=registerStudy(register,store,credentials,controllers,learnResourcePath);
  const audioFallbackPaths=learnResourcePath!==resourcePath?[resourcePath]:undefined;
  const cancelGrammarExplanation=registerLearn(register,store,learnResourcePath,{credentials,controllers},{dataPath,voiceConfig:async()=>(await speakingCredentials()).voice,fallbackResourcePaths:audioFallbackPaths});
  registerLexicon(register,store,learnResourcePath,studyService.saveCourseCards,{dataPath,voiceConfig:async()=>(await speakingCredentials()).voice,fallbackResourcePaths:audioFallbackPaths});
  registerReading(register,store,learnResourcePath);
  registerListening(register,store,learnResourcePath,dataPath,async()=>(await speakingCredentials()).voice,audioFallbackPaths);
  registerMock(register,store,learnResourcePath,dataPath,async()=>(await speakingCredentials()).voice,audioFallbackPaths);
  const speakingService=__OBO_SPEAKING__?(await import('./speaking-service')).registerSpeaking(register,store,resourcePath,{credentials:speakingCredentials,controllers}):undefined;
  worker=new Worker(path.join(__dirname,'worker.cjs'),{workerData:{dataPath,resourcePath}});
  worker.on('message',({id,result,error})=>{const promise=pending.get(id);pending.delete(id);if(error)promise?.reject(new Error(error));else promise?.resolve(result);});
  worker.on('error',()=>{for(const p of pending.values())p.reject(new Error('Layanan pemrosesan berhenti. Tutup dan buka kembali aplikasi.'));pending.clear();});
  dictionaryReady=task('init');dictionaryReady.catch(()=>{});
  window=new BrowserWindow({width:1460,height:980,minWidth:760,minHeight:620,backgroundColor:themes.light.canvas,title:'Obo',icon:path.join(resourcePath,'obo.ico'),autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true,webviewTag:false}});
  window.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  window.webContents.on('will-navigate',event=>event.preventDefault());
  session.defaultSession.setPermissionRequestHandler((wc,permission,callback,details)=>{
    if(!__OBO_SPEAKING__){callback(false);return;}
    const mediaTypes='mediaTypes' in details && Array.isArray(details.mediaTypes)?details.mediaTypes:null;
    const allowed=permission==='media' && wc===window.webContents && details.isMainFrame && (!mediaTypes || mediaTypes.every((t:string)=>t==='audio'));
    callback(allowed);
  });
  session.defaultSession.webRequest.onBeforeRequest((details,callback)=>{
    const url=details.url;
    const devAllowed=!app.isPackaged && /^(http|ws):\/\/127\.0\.0\.1:5173\//.test(url);
    callback({cancel:!devAllowed && !url.startsWith('file://') && !url.startsWith('data:') && !url.startsWith('about:') && !url.startsWith('blob:')});
  });
  session.defaultSession.webRequest.onHeadersReceived((details,callback)=>callback({responseHeaders:{...details.responseHeaders,'Content-Security-Policy':["default-src 'self'; script-src 'self'"+(!app.isPackaged?" 'unsafe-inline'":"")+"; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; media-src 'self' blob: data:; connect-src 'self' ws://127.0.0.1:5173; frame-src 'self' about:; object-src 'none'; base-uri 'none'"]}}));
  register('books',()=>store.books());
  const imports=new EpubImports(store,path.join(dataPath,'books'),filename=>task('parse',filename));
  let importOwner=0;
  const invalidateImports=()=>{importOwner++;imports.invalidate();};
  const resetRendererRequests=()=>{invalidateImports();cancelGrammarExplanation();speakingService?.cancelAll();};
  window.webContents.on('did-start-navigation',details=>{if(details.isMainFrame && !details.isSameDocument)resetRendererRequests();});
  window.webContents.on('render-process-gone',resetRendererRequests);
  async function prepareImport(input?:unknown){
    const owner=importOwner;
    let filename=input==null?undefined:z.string().max(32768).parse(input);
    if(filename==='obo:sample')filename=path.join(resourcePath,'sample.epub');
    if(!filename){const selected=await dialog.showOpenDialog(window,{title:ui('Buka EPUB','Open EPUB'),properties:['openFile'],filters:[{name:ui('Buku EPUB','EPUB books'),extensions:['epub']}]});if(selected.canceled)return null;filename=selected.filePaths[0];}
    if(owner!==importOwner)throw new Error(ui('Impor dibatalkan karena halaman dimuat ulang. Pilih file EPUB kembali.','Import canceled after the page reloaded. Select the EPUB again.'));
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
  register('importDictionary',async()=>{const selected=await dialog.showOpenDialog(window,{title:ui('Impor kamus Yomitan','Import Yomitan dictionary'),filters:[{name:ui('ZIP kamus Yomitan','Yomitan dictionary ZIP'),extensions:['zip']}],properties:['openFile']});if(selected.canceled)return null;await dictionaryReady;const info=await fs.stat(selected.filePaths[0]);if(info.size>128*1024*1024)throw new Error(ui('ZIP kamus terlalu besar (maksimal 128 MB).','Dictionary ZIP exceeds 128 MB.'));return task('import',selected.filePaths[0]);});
  register('settings',settings);
  register('saveSettings',async(input)=>{const parsed=z.object({theme:z.enum(['light','dark']).optional(),fontSize:z.number().min(16).max(36).optional(),lineHeight:z.number().min(1.4).max(2.8).optional(),width:z.number().min(24).max(44).optional(),learnScript:z.enum(['kanji','furigana','kana']).optional(),language:z.enum(['id','en']).optional(),learnCourse:z.enum(['jlpt-n5','jlpt-n4','jlpt-n3']).optional(),ttsProvider:z.enum(['off','voicevox','elevenlabs','openai']).optional(),sttProvider:z.enum(['off','openai','whisper-local']).optional(),voiceSpeed:z.number().min(0.7).max(1.3).optional(),voicevoxSpeaker:z.number().int().min(0).max(500).optional()}).strict().parse(input);store.savePreferences(parsed);return settings();});
  register('chooseEnv',async()=>{const selected=await dialog.showOpenDialog(window,{title:ui('Pilih file .env OpenRouter','Select OpenRouter .env file'),properties:['openFile','showHiddenFiles']});if(selected.canceled)return null;const stat=await fs.stat(selected.filePaths[0]);if(stat.size>65536)throw new Error(ui('File konfigurasi terlalu besar.','The configuration file is too large.'));const values=parseEnv(await fs.readFile(selected.filePaths[0]));if(!values.OPENROUTER_API_KEY?.trim())throw new Error(ui('File tidak memiliki OPENROUTER_API_KEY.','The file is missing OPENROUTER_API_KEY.'));store.savePreferences({envPath:selected.filePaths[0]});return settings();});
  register('history',(id)=>store.history(checkedId(id)));
  register('cancel',(id)=>{controllers.get(z.string().max(100).parse(id))?.abort();});
  register('explain',async(raw)=>{
    const input=z.object({requestId:z.string().min(1).max(100),bookId:idSchema,range:rangeSchema,kind:z.enum(['sentence','word']),regenerate:z.boolean().optional()}).parse(raw);
    const selection=actualSelection(input.bookId,input);
    const language=store.preferences().language,creds=await credentials();
    const cacheKey=explanationCacheKey({book:input.bookId,range:input.range,...selection,model:creds.model,kind:input.kind},language);
    if(!input.regenerate){const cached=store.cached(cacheKey);if(cached)return cached;}
    if(controllers.size)throw new Error(ui('Tunggu penjelasan aktif selesai atau batalkan terlebih dahulu.','Wait for the current explanation or cancel it first.'));
    const controller=new AbortController();controllers.set(input.requestId,controller);const timer=setTimeout(()=>controller.abort(),120000);
    try{const content=await generateExplanation({...creds,...selection,kind:input.kind,language},controller.signal);if(controller.signal.aborted)throw new Error(ui('Permintaan dibatalkan.','Request canceled.'));return store.saveExplanation(input.bookId,{...input.range,text:selection.text},content,creds.model,input.kind,cacheKey);}
    catch(error){if(controller.signal.aborted)throw new Error(ui('Permintaan dibatalkan atau melewati batas waktu. Coba lagi.','The request was canceled or timed out. Try again.'));if(error instanceof TypeError)throw new Error(ui('Tidak dapat terhubung ke OpenRouter. Periksa koneksi internet.','Could not reach OpenRouter. Check your internet connection.'));throw error;}
    finally{clearTimeout(timer);controllers.delete(input.requestId);}
  });
  if(process.env.OBO_DEV_URL && !app.isPackaged)await window.loadURL('http://127.0.0.1:5173');else await window.loadFile(path.join(__dirname,'../dist/index.html'));
}
function reportStartupFailure(){
  dialog.showErrorBox('Obo tidak dapat dibuka','Penyimpanan atau resource aplikasi tidak tersedia. Pastikan folder pemasangan Obo bisa ditulis oleh akun Windows yang menjalankan aplikasi.');
  app.quit();
}

function start(){
  app.setName('Obo');
  const profile=resolveProfilePath({
    packaged:app.isPackaged,platform:process.platform,executable:app.getPath('exe'),
    explicit:app.commandLine.getSwitchValue('user-data-dir'),development:process.env.OBO_DATA_DIR,
  });
  if(profile){
    mkdirSync(profile,{recursive:true});
    app.setPath('userData',profile);
    app.setPath('sessionData',profile);
  }
  return app.whenReady().then(initialize);
}
app.on('window-all-closed',()=>app.quit());
let quitScheduled=false,quitReady=false;
app.on('before-quit',event=>{
  // Inspector-driven quit can interrupt a synchronous SQLite row callback.
  // Finish that stack before closing the shared connection.
  if(!quitReady){event.preventDefault();if(!quitScheduled){quitScheduled=true;setImmediate(()=>{quitReady=true;app.quit();});}return;}
  for(const controller of controllers.values())controller.abort();studyService?.close();worker?.terminate();store?.db.close();
});
try{void start().catch(reportStartupFailure);}catch{reportStartupFailure();}
