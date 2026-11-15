import { useEffect, useState } from 'react';
import { Layers, LoaderCircle } from 'lucide-react';
import StudyDialog from './StudyDialog';
import type { FsrsSettings } from './study-shared';
import './deck-dialogs.css';

type Props={name:string;onName:(name:string)=>void;busy:boolean;error:string;onClose:()=>void;onCreate:()=>void};
export default function CreateDeckDialog({name,onName,busy,error,onClose,onCreate}:Props){
  const [defaults,setDefaults]=useState<FsrsSettings|null>(null),[failed,setFailed]=useState(false);
  useEffect(()=>{let active=true;window.obo.study.defaults().then(value=>{if(active)setDefaults(value);}).catch(()=>{if(active)setFailed(true);});return()=>{active=false;};},[]);
  return <StudyDialog title="Buat dek" className="focus-create-dialog" onClose={()=>!busy&&onClose()}>
    <form onSubmit={event=>{event.preventDefault();onCreate();}}>
      <div className="focus-create-body">
        <p className="deck-dialog-help">Beri nama tempat untuk menyimpan kosakatamu.</p>
        <label className="study-field">Nama dek<input required maxLength={120} value={name} disabled={busy} onChange={event=>onName(event.target.value)} placeholder="Misalnya, Kata dari novel"/></label>
        <div className="deck-default-summary" role="status"><Layers size={19}/>{defaults?<span>{defaults.newCardsPerDay} kartu baru/hari · Retensi {Math.round(defaults.desiredRetention*100)}%</span>:failed?<span>Ringkasan bawaan belum tersedia.</span>:<><LoaderCircle size={16} className="spin"/>Memuat pengaturan bawaan…</>}</div>
        <p className="deck-dialog-help deck-create-note">Jadwal bisa diubah setelah dek dibuat.</p>
        {error&&<p className="study-error" role="alert">{error}</p>}
      </div>
      <footer><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>Batal</button><button className="primary-button" disabled={busy||!name.trim()}>{busy?<><LoaderCircle className="spin" size={16}/>Membuat…</>:'Buat dek'}</button></footer>
    </form>
  </StudyDialog>;
}
