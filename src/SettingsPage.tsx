import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, BookOpen, Check, Database, FileText, Folder, GraduationCap, Info, LoaderCircle, Mic, Monitor, Moon, Sparkles, Sun, Upload, Volume2 } from 'lucide-react';
import type { DictionaryInfo, Preferences, Settings } from './shared';
import type { SpeakingVoiceTestResult, SttProvider, TtsProvider } from './speaking-shared';
import './settings.css';
import { version } from '../package.json';
import {useLanguage} from './language';
import {useSlidingIndicator} from './motion';

const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
type Props={settings:Settings;pending:number;saveError:string;onSave:(patch:Partial<Preferences>)=>Promise<void>;onUpdate:(settings:Settings)=>void;onClose:()=>void};
function Group({title,description,icon,children}:{title:string;description:string;icon:ReactNode;children:ReactNode}){
  return <section className="calm-group"><div className="calm-group-label">{icon}<div><h2>{title}</h2><p>{description}</p></div></div><div className="calm-group-content">{children}</div></section>;
}
export default function SettingsPage({settings,pending,saveError,onSave,onUpdate,onClose}:Props){
  const {t,locale}=useLanguage();
  const [pendingFurigana,setPendingFurigana]=useState<boolean|null>(null);
  const [dictionaries,setDictionaries]=useState<DictionaryInfo[]|null>(null),[dictError,setDictError]=useState(''),[summary,setSummary]=useState('');
  const [operationError,setOperationError]=useState(''),[dictBusy,setDictBusy]=useState(false),[envBusy,setEnvBusy]=useState(false);
  const [voiceBusy,setVoiceBusy]=useState<'tts'|'stt'|null>(null),[voiceTest,setVoiceTest]=useState<SpeakingVoiceTestResult|null>(null);
  const alive=useRef(true),back=useRef<HTMLButtonElement>(null),operationLock=useRef(false);
  const themeGroup=useRef<HTMLDivElement>(null),themePill=useRef<HTMLSpanElement>(null);
  const langGroup=useRef<HTMLDivElement>(null),langPill=useRef<HTMLSpanElement>(null);
  useSlidingIndicator(themeGroup,themePill,settings.theme);
  useSlidingIndicator(langGroup,langPill,settings.language);
  useEffect(()=>{
    alive.current=true;const previous=document.activeElement as HTMLElement|null;back.current?.focus();void loadDictionaries();
    return()=>{alive.current=false;previous?.focus();};
  },[]);
  async function loadDictionaries(){
    setDictError('');try{const result=await window.obo.dictionaries();if(alive.current)setDictionaries(result);}catch(error){if(alive.current)setDictError(message(error));}
  }
  function save(patch:Partial<Preferences>){return onSave(patch).catch(()=>{});}
  async function setFurigana(enabled:boolean){
    setPendingFurigana(enabled);
    try{await save({learnScript:enabled?'furigana':'kanji'});}
    finally{if(alive.current)setPendingFurigana(null);}
  }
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
  async function testVoice(kind:'tts'|'stt'){
    const speaking=window.obo.speaking;
    if(voiceBusy||!speaking)return;setVoiceBusy(kind);setVoiceTest(null);
    try{const res=await speaking.testVoice(kind);if(alive.current)setVoiceTest(res);}
    catch(error){if(alive.current)setVoiceTest({ok:false,provider:kind,message:message(error)});}
    finally{if(alive.current)setVoiceBusy(null);}
  }
  const error=saveError||operationError||dictError;
  return <section className="calm-settings" role="region" aria-labelledby="calm-title" tabIndex={0}>
    <header className="calm-header"><button ref={back} className="text-button calm-back" aria-label={t("Tutup pengaturan","Close settings")} onClick={onClose}><ArrowLeft size={17}/>{t("Kembali","Back")}</button><h1 id="calm-title">{t("Pengaturan","Settings")}</h1><p>{t("Sesuaikan ruang membacamu.","Customize your reading workspace.")}</p></header>
    <div className="calm-scroll">
      <Group title={t("Tampilan","Appearance")} description={t("Atur tema dan kenyamanan membaca sesuai preferensimu.","Adjust the theme and reading layout.")} icon={<Monitor size={24}/>}>
        <div ref={themeGroup} className="segmented calm-theme" role="group" aria-label={t("Tema aplikasi","App theme")}><span ref={themePill} className="sliding-pill" aria-hidden="true"/><button aria-pressed={settings.theme==='light'} className={settings.theme==='light'?'active':''} onClick={()=>void save({theme:'light'})}><Sun size={18}/>{t("Terang","Light")}</button><button aria-pressed={settings.theme==='dark'} className={settings.theme==='dark'?'active':''} onClick={()=>void save({theme:'dark'})}><Moon size={18}/>{t("Gelap","Dark")}</button></div>
        <div className="calm-sliders">
          <label><span>{t("Ukuran teks","Text size")}</span><input aria-label={t("Ukuran teks","Text size")} type="range" min="16" max="36" value={settings.fontSize} onChange={e=>void save({fontSize:+e.target.value})}/><output>{settings.fontSize}px</output></label>
          <label><span>{t("Tinggi baris","Line height")}</span><input aria-label={t("Tinggi baris","Line height")} type="range" min="1.4" max="2.8" step="0.1" value={settings.lineHeight} onChange={e=>void save({lineHeight:+e.target.value})}/><output>{settings.lineHeight.toFixed(1)}</output></label>
          <label><span>{t("Lebar bacaan","Reading width")}</span><input aria-label={t("Lebar bacaan","Reading width")} type="range" min="24" max="44" value={settings.width} onChange={e=>void save({width:+e.target.value})}/><output>{settings.width}em</output></label>
        </div>
        {saveError&&<p className="calm-error" role="alert">{t("Perubahan belum tersimpan.","Changes could not be saved.")} {saveError} {t("Coba ubah pengaturan lagi.","Try changing the setting again.")}</p>}
      </Group>
      <Group title={t('Bahasa aplikasi','App language')} description={t('Pilih bahasa antarmuka, materi Learn, dan jawaban AI.','Choose the language for the interface, Learn content, and AI responses.')} icon={<FileText size={24}/>}>
        <div ref={langGroup} className="segmented calm-theme" role="group" aria-label={t('Bahasa aplikasi','App language')}>
          <span ref={langPill} className="sliding-pill" aria-hidden="true"/>
          <button type="button" lang="id" aria-pressed={settings.language==='id'} className={settings.language==='id'?'active':''} disabled={pending>0} onClick={()=>void save({language:'id'})}>Bahasa Indonesia</button>
          <button type="button" lang="en" aria-pressed={settings.language==='en'} className={settings.language==='en'?'active':''} disabled={pending>0} onClick={()=>void save({language:'en'})}>English</button>
        </div>
      </Group>
      <Group title="Learn" description={t('Atur bantuan membaca materi Jepang.','Adjust reading aids for Japanese text.')} icon={<GraduationCap size={24}/>}>
        <label className="calm-dictionary"><input type="checkbox" role="switch" aria-label="Furigana" checked={pendingFurigana??(settings.learnScript==='furigana')} disabled={pending>0||pendingFurigana!==null} onChange={event=>void setFurigana(event.target.checked)}/><span><strong>Furigana</strong><small>{t('Tampilkan bacaan di atas kanji.','Show readings above kanji.')}</small></span></label>
      </Group>
      <Group title={t("Penjelasan AI","AI explanations")} description={t("Kelola konfigurasi untuk penjelasan teks Jepang.","Manage the connection used to explain Japanese text.")} icon={<Sparkles size={24}/>}>
        <div className="calm-ai"><dl><div><dt>{t("Penyedia","Provider")}</dt><dd>OpenRouter</dd></div><div><dt>Model</dt><dd>{settings.model}</dd></div></dl><div className="calm-ai-actions"><span className={`calm-key-status ${settings.configured?'configured':''}`}><span className={`status-dot ${settings.configured?'':'unconfigured'}`}/>{settings.configured?t("Kunci tersedia","Key available"):t("Kunci belum tersedia","Key unavailable")}</span><button className="primary-button" disabled={envBusy||dictBusy} onClick={()=>void chooseEnv()}>{envBusy?<LoaderCircle size={17} className="spin"/>:<FileText size={17}/>} {t('Pilih file .env','Select .env file')}</button></div></div>
        {settings.envPath&&<p className="calm-env-path">{settings.envPath}</p>}
        <p className="calm-help"><Info size={16}/><span>{t("AI hanya digunakan saat kamu meminta penjelasan. Kunci dibaca dari file .env oleh aplikasi desktop.","AI runs when you request an explanation. The desktop app reads the key from the .env file.")}</span></p>
      </Group>
      {__OBO_SPEAKING__&&<Group title={t("Suara & Percakapan","Voice & Speaking")} description={t("Atur mesin suara ekspresif (TTS) dan mikrofon (STT) untuk latihan bicara.","Configure expressive speech synthesis (TTS) and speech recognition (STT).")} icon={<Volume2 size={24}/>}>
        <div className="calm-voice-grid">
          <label className="calm-voice-field">
            <span>{t("Suara lawan bicara (TTS)","Partner voice (TTS)")}</span>
            <select aria-label={t("Suara lawan bicara (TTS)","Partner voice (TTS)")} value={settings.ttsProvider} onChange={e=>void save({ttsProvider:e.target.value as TtsProvider})}>
              <option value="off">{t("Nonaktif (teks / suara sistem)","Off (text / system voice)")}</option>
              <option value="voicevox">{t("VOICEVOX / AivisSpeech lokal (gratis & ekspresif)","Local VOICEVOX / AivisSpeech (free & expressive)")}</option>
              <option value="elevenlabs">{t("ElevenLabs (natural multi-pembicara via .env)","ElevenLabs (natural multi-speaker via .env)")}</option>
              <option value="openai">{t("Cloud TTS (OpenAI-compatible via .env)","Cloud TTS (OpenAI-compatible via .env)")}</option>
            </select>
          </label>
          <label className="calm-voice-field">
            <span>{t("Input suara mikrofon (STT)","Microphone speech input (STT)")}</span>
            <select aria-label={t("Input suara mikrofon (STT)","Microphone speech input (STT)")} value={settings.sttProvider} onChange={e=>void save({sttProvider:e.target.value as SttProvider})}>
              <option value="off">{t("Nonaktif (ketik saja)","Off (typing only)")}</option>
              <option value="openai">{t("Cloud STT (Whisper / OpenAI-compatible via .env)","Cloud STT (Whisper / OpenAI-compatible via .env)")}</option>
              <option value="whisper-local">{t("Whisper lokal (whisper.cpp server)","Local Whisper (whisper.cpp server)")}</option>
            </select>
          </label>
        </div>
        <div className="calm-sliders">
          <label><span>{t("Kecepatan suara","Speech speed")}</span><input aria-label={t("Kecepatan suara","Speech speed")} type="range" min="0.7" max="1.3" step="0.05" value={settings.voiceSpeed} onChange={e=>void save({voiceSpeed:+e.target.value})}/><output>{settings.voiceSpeed.toFixed(2)}x</output></label>
          {settings.ttsProvider==='voicevox'&&<label><span>{t("ID Speaker","Speaker ID")}</span><input aria-label={t("ID Speaker VOICEVOX","VOICEVOX speaker ID")} type="number" min="0" max="500" className="calm-voice-number" value={settings.voicevoxSpeaker} onChange={e=>void save({voicevoxSpeaker:Math.max(0,Math.min(500,Number(e.target.value)||0))})}/><output>#{settings.voicevoxSpeaker}</output></label>}
        </div>
        <div className="calm-voice-actions">
          <button type="button" className="secondary-button" disabled={voiceBusy!==null} onClick={()=>void testVoice('tts')}>{voiceBusy==='tts'?<LoaderCircle size={15} className="spin"/>:<Volume2 size={15}/>}{t("Uji TTS","Test TTS")}</button>
          <button type="button" className="secondary-button" disabled={voiceBusy!==null} onClick={()=>void testVoice('stt')}>{voiceBusy==='stt'?<LoaderCircle size={15} className="spin"/>:<Mic size={15}/>}{t("Uji STT","Test STT")}</button>
        </div>
        {voiceTest&&<p className={voiceTest.ok?'calm-import-summary':'calm-error'} role="status">{voiceTest.message}</p>}
        {voiceTest?.speakers&&voiceTest.speakers.length>0&&<div className="calm-voice-speakers">{voiceTest.speakers.slice(0,8).map(sp=><button key={sp.id} type="button" className={`calm-speaker-chip ${settings.voicevoxSpeaker===sp.id?'active':''}`} onClick={()=>void save({voicevoxSpeaker:sp.id})}>#{sp.id} {sp.name}</button>)}</div>}
        <p className="calm-help"><Info size={16}/><span>{t("Suara hanya diputar atau ditranskripsi saat kamu memintanya. Untuk ElevenLabs tambahkan ELEVENLABS_API_KEY di file .env; untuk OpenAI TTS/STT tambahkan OPENAI_API_KEY; untuk lokal jalankan VOICEVOX (port 50021) atau whisper.cpp.","Audio runs only when requested. Add ELEVENLABS_API_KEY or OPENAI_API_KEY in .env for cloud TTS/STT, or run local VOICEVOX (port 50021) / whisper.cpp.")}</span></p>
      </Group>}
      <Group title={t("Kamus offline","Offline dictionary")} description={t("Kelola kamus lokal untuk pencarian kosakata.","Manage local dictionaries for word lookup.")} icon={<BookOpen size={24}/>}>
        <div className="calm-dictionaries"><div className="calm-dictionary-list">
          {dictError?<div><p className="calm-error" role="alert">{dictError}</p><button className="text-button" onClick={()=>void loadDictionaries()}>{t("Coba lagi","Try again")}</button></div>:dictionaries===null?<p className="calm-help" role="status"><LoaderCircle size={16} className="spin"/>{t('Menyiapkan indeks kamus…','Preparing dictionary index…')}</p>:!dictionaries.length?<p className="calm-help">{t("Belum ada kamus. Impor ZIP Yomitan untuk mulai mencari kosakata.","Import a Yomitan ZIP to start looking up words.")}</p>:dictionaries.map(dictionary=><label className="calm-dictionary" key={dictionary.id}><input type="checkbox" aria-label={dictionary.name} disabled={dictBusy||envBusy} checked={dictionary.enabled} onChange={event=>toggleDictionary(dictionary,event.target.checked)}/><span><strong>{dictionary.name}</strong>{dictionary.builtin&&<span className="calm-badge">{t("Bawaan","Built in")}</span>}<small>{dictionary.count.toLocaleString(locale)} {t('entri','entries')} · {dictionary.enabled?t('Aktif','Enabled'):t('Nonaktif','Disabled')}</small></span></label>)}
        </div><button className="secondary-button" disabled={dictBusy||envBusy} onClick={()=>void dictionaryOperation(async()=>{const result=await window.obo.importDictionary();if(result){await loadDictionaries();if(alive.current)setSummary(`${result.name}: ${result.count.toLocaleString(locale)} ${t("entri","entries")}. ${result.warnings.join(' ')}`);}})}>{dictBusy?<LoaderCircle size={17} className="spin"/>:<Upload size={17}/>} {t('Impor ZIP Yomitan','Import Yomitan ZIP')}</button></div>
        <p className="calm-help">{t("Lookup kosakata tersedia offline. Mendukung term bank Yomitan versi 3; media, pitch accent dan frekuensi tidak diimpor.","Look up words offline. Import Yomitan version 3 term banks. Media, pitch accent, and frequency data are omitted.")}</p>
        {summary&&<p className="calm-import-summary" role="status">{summary}</p>}
      </Group>
      <Group title={t("Penyimpanan & atribusi","Storage and attribution")} description={t("Buku dan riwayat tersimpan di komputer ini.","Books and history are stored on this computer.")} icon={<Database size={24}/>}>
        <div className="calm-storage"><div><span className="calm-caption">{t("Folder data lokal","Local data folder")}</span><div className="calm-data-location"><Folder size={17}/><span className="calm-data-path">{settings.dataPath}</span></div></div><div className="calm-attribution"><span className="calm-caption">{t("Atribusi","Attribution")}</span><p>JMdict / EDRDG · CC BY-SA 4.0</p><details><summary>{t("Lisensi & sumber","Licenses and sources")}</summary><p>{t("Data JSON oleh scriptin/jmdict-simplified. Urutan goresan KanjiVG oleh Ulrich Apel dan kontributor: CC BY-SA 3.0. Plus Jakarta Sans dan Noto Serif JP: SIL Open Font License 1.1. Versi sumber dan lisensi lengkap tersedia di folder resources aplikasi.","JSON data by scriptin/jmdict-simplified. KanjiVG stroke order by Ulrich Apel and contributors under CC BY-SA 3.0. Plus Jakarta Sans and Noto Serif JP use SIL Open Font License 1.1. Source versions and full licenses are in the app’s resources folder.")}</p></details></div></div>
      </Group>
      {operationError&&<p className="calm-error calm-operation-error" role="alert">{operationError} {t("Silakan coba lagi.","Try again.")}</p>}
    </div>
    <footer className="calm-footer"><span><Info size={16}/>Obo {version}</span><span className={error?'calm-error':'calm-save-status'} role="status">{pending||envBusy||dictBusy?<><LoaderCircle size={16} className="spin"/>{t('Menyimpan…','Saving…')}</>:error?<><Info size={16}/>{t("Periksa pesan pengaturan","Check settings messages")}</>:<><Check size={16}/>{t("Perubahan tersimpan otomatis","Changes save automatically")}</>}</span></footer>
  </section>;
}
