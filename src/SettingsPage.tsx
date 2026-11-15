import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, BookOpen, Check, Database, FileText, Folder, GraduationCap, Info, LoaderCircle, Monitor, Moon, Sparkles, Sun, Upload } from 'lucide-react';
import type { DictionaryInfo, Preferences, Settings } from './shared';
import './settings.css';
import { version } from '../package.json';

const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
type Props={settings:Settings;pending:number;saveError:string;onSave:(patch:Partial<Preferences>)=>Promise<void>;onUpdate:(settings:Settings)=>void;onClose:()=>void};
function Group({title,description,icon,children}:{title:string;description:string;icon:ReactNode;children:ReactNode}){
  return <section className="calm-group"><div className="calm-group-label">{icon}<div><h2>{title}</h2><p>{description}</p></div></div><div className="calm-group-content">{children}</div></section>;
}
export default function SettingsPage({settings,pending,saveError,onSave,onUpdate,onClose}:Props){
  const [dictionaries,setDictionaries]=useState<DictionaryInfo[]|null>(null),[dictError,setDictError]=useState(''),[summary,setSummary]=useState('');
  const [operationError,setOperationError]=useState(''),[dictBusy,setDictBusy]=useState(false),[envBusy,setEnvBusy]=useState(false);
  const alive=useRef(true),back=useRef<HTMLButtonElement>(null),operationLock=useRef(false);
  useEffect(()=>{
    alive.current=true;const previous=document.activeElement as HTMLElement|null;back.current?.focus();void loadDictionaries();
    return()=>{alive.current=false;previous?.focus();};
  },[]);
  async function loadDictionaries(){
    setDictError('');try{const result=await window.obo.dictionaries();if(alive.current)setDictionaries(result);}catch(error){if(alive.current)setDictError(message(error));}
  }
  function save(patch:Partial<Preferences>){return onSave(patch).catch(()=>{});}
  async function chooseEnv(){
    if(operationLock.current)return;operationLock.current=true;setEnvBusy(true);setOperationError('');
    try{const result=await window.obo.chooseEnv();if(result&&alive.current)onUpdate(result);}catch(error){if(alive.current)setOperationError(message(error));}finally{operationLock.current=false;if(alive.current)setEnvBusy(false);}
  }
  async function dictionaryOperation(operation:()=>Promise<void>){
    if(operationLock.current)return;operationLock.current=true;setDictBusy(true);setOperationError('');setSummary('');
    try{await operation();}catch(error){if(alive.current)setOperationError(message(error));}finally{operationLock.current=false;if(alive.current)setDictBusy(false);}
  }
  function toggleDictionary(dictionary:DictionaryInfo,enabled:boolean){
    if(operationLock.current)return;
    setDictionaries(current=>current?.map(item=>item.id===dictionary.id?{...item,enabled}:item)??null);
    void dictionaryOperation(async()=>{
      try{await window.obo.toggleDictionary(dictionary.id,enabled);}catch(error){await loadDictionaries();throw error;}
      await loadDictionaries();
    });
  }
  const error=saveError||operationError||dictError;
  return <section className="calm-settings" role="region" aria-labelledby="calm-title" tabIndex={0}>
    <header className="calm-header"><button ref={back} className="text-button calm-back" aria-label="Tutup pengaturan" onClick={onClose}><ArrowLeft size={17}/>Kembali</button><h1 id="calm-title">Pengaturan</h1><p>Sesuaikan ruang membacamu.</p></header>
    <div className="calm-scroll">
      <Group title="Tampilan" description="Atur tema dan kenyamanan membaca sesuai preferensimu." icon={<Monitor size={24}/>}>
        <div className="segmented calm-theme" role="group" aria-label="Tema aplikasi"><button aria-pressed={settings.theme==='light'} className={settings.theme==='light'?'active':''} onClick={()=>void save({theme:'light'})}><Sun size={18}/>Terang</button><button aria-pressed={settings.theme==='dark'} className={settings.theme==='dark'?'active':''} onClick={()=>void save({theme:'dark'})}><Moon size={18}/>Gelap</button></div>
        <div className="calm-sliders">
          <label><span>Ukuran teks</span><input aria-label="Ukuran teks" type="range" min="16" max="36" value={settings.fontSize} onChange={e=>void save({fontSize:+e.target.value})}/><output>{settings.fontSize}px</output></label>
          <label><span>Tinggi baris</span><input aria-label="Tinggi baris" type="range" min="1.4" max="2.8" step="0.1" value={settings.lineHeight} onChange={e=>void save({lineHeight:+e.target.value})}/><output>{settings.lineHeight.toFixed(1)}</output></label>
          <label><span>Lebar bacaan</span><input aria-label="Lebar bacaan" type="range" min="24" max="44" value={settings.width} onChange={e=>void save({width:+e.target.value})}/><output>{settings.width}em</output></label>
        </div>
        {saveError&&<p className="calm-error" role="alert">Perubahan belum tersimpan. {saveError} Coba ubah pengaturan lagi.</p>}
      </Group>
      <Group title="Materi grammar" description="Pilih tulisan Jepang untuk materi dan latihan grammar." icon={<GraduationCap size={24}/>}>
        <div className="segmented calm-theme" role="group" aria-label="Tulisan materi grammar"><button aria-pressed={settings.learnScript==='kanji'} className={settings.learnScript==='kanji'?'active':''} disabled={pending>0} onClick={()=>void save({learnScript:'kanji'})}>Kanji</button><button aria-pressed={settings.learnScript==='kana'} className={settings.learnScript==='kana'?'active':''} disabled={pending>0} onClick={()=>void save({learnScript:'kana'})}>Kana</button></div>
        <p className="calm-help calm-script-help">Kana mengganti kanji dengan bacaannya. Katakana tetap seperti aslinya. Pilihan ini juga mengikuti toggle Kana di halaman materi dan tersimpan otomatis.</p>
      </Group>
      <Group title="Penjelasan AI" description="Kelola konfigurasi untuk penjelasan teks Jepang." icon={<Sparkles size={24}/>}>
        <div className="calm-ai"><dl><div><dt>Penyedia</dt><dd>OpenRouter</dd></div><div><dt>Model</dt><dd>{settings.model}</dd></div></dl><div className="calm-ai-actions"><span className={`calm-key-status ${settings.configured?'configured':''}`}><span className={`status-dot ${settings.configured?'':'unconfigured'}`}/>{settings.configured?'Kunci tersedia':'Kunci belum tersedia'}</span><button className="primary-button" disabled={envBusy||dictBusy} onClick={()=>void chooseEnv()}>{envBusy?<LoaderCircle size={17} className="spin"/>:<FileText size={17}/>}Pilih file .env</button></div></div>
        {settings.envPath&&<p className="calm-env-path">{settings.envPath}</p>}
        <p className="calm-help"><Info size={16}/><span>AI hanya digunakan saat kamu meminta penjelasan. Kunci dibaca dari file .env oleh aplikasi desktop.</span></p>
      </Group>
      <Group title="Kamus offline" description="Kelola kamus lokal untuk pencarian kosakata." icon={<BookOpen size={24}/>}>
        <div className="calm-dictionaries"><div className="calm-dictionary-list">
          {dictError?<div><p className="calm-error" role="alert">{dictError}</p><button className="text-button" onClick={()=>void loadDictionaries()}>Coba lagi</button></div>:dictionaries===null?<p className="calm-help" role="status"><LoaderCircle size={16} className="spin"/>Menyiapkan indeks kamus…</p>:!dictionaries.length?<p className="calm-help">Belum ada kamus. Impor ZIP Yomitan untuk mulai mencari kosakata.</p>:dictionaries.map(dictionary=><label className="calm-dictionary" key={dictionary.id}><input type="checkbox" aria-label={dictionary.name} disabled={dictBusy||envBusy} checked={dictionary.enabled} onChange={event=>toggleDictionary(dictionary,event.target.checked)}/><span><strong>{dictionary.name}</strong>{dictionary.builtin&&<span className="calm-badge">Bawaan</span>}<small>{dictionary.count.toLocaleString('id-ID')} entri · {dictionary.enabled?'Aktif':'Nonaktif'}</small></span></label>)}
        </div><button className="secondary-button" disabled={dictBusy||envBusy} onClick={()=>void dictionaryOperation(async()=>{const result=await window.obo.importDictionary();if(result){await loadDictionaries();if(alive.current)setSummary(`${result.name}: ${result.count.toLocaleString('id-ID')} entri. ${result.warnings.join(' ')}`);}})}>{dictBusy?<LoaderCircle size={17} className="spin"/>:<Upload size={17}/>}Impor ZIP Yomitan</button></div>
        <p className="calm-help">Lookup kosakata tersedia offline. Mendukung term bank Yomitan versi 3; media, pitch accent dan frekuensi tidak diimpor.</p>
        {summary&&<p className="calm-import-summary" role="status">{summary}</p>}
      </Group>
      <Group title="Penyimpanan & atribusi" description="Buku dan riwayat tersimpan di komputer ini." icon={<Database size={24}/>}>
        <div className="calm-storage"><div><span className="calm-caption">Folder data lokal</span><div className="calm-data-location"><Folder size={17}/><span className="calm-data-path">{settings.dataPath}</span></div></div><div className="calm-attribution"><span className="calm-caption">Atribusi</span><p>JMdict / EDRDG · CC BY-SA 4.0</p><details><summary>Lisensi & sumber</summary><p>Data JSON oleh scriptin/jmdict-simplified. Urutan goresan KanjiVG oleh Ulrich Apel dan kontributor: CC BY-SA 3.0. Plus Jakarta Sans dan Noto Serif JP: SIL Open Font License 1.1. Versi sumber dan lisensi lengkap tersedia di folder resources aplikasi.</p></details></div></div>
      </Group>
      {operationError&&<p className="calm-error calm-operation-error" role="alert">{operationError} Silakan coba lagi.</p>}
    </div>
    <footer className="calm-footer"><span><Info size={16}/>Obo {version}</span><span className={error?'calm-error':'calm-save-status'} role="status">{pending||envBusy||dictBusy?<><LoaderCircle size={16} className="spin"/>Menyimpan…</>:error?<><Info size={16}/>Periksa pesan pengaturan</>:<><Check size={16}/>Perubahan tersimpan otomatis</>}</span></footer>
  </section>;
}
