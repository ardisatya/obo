import { useLanguage } from './language';
import { localizeMessage } from './language-messages';
import { useEffect, useState } from 'react';
import { Layers, LoaderCircle } from 'lucide-react';
import StudyDialog from './StudyDialog';
import type { FsrsSettings } from './study-shared';
import './deck-dialogs.css';

type Props={name:string;onName:(name:string)=>void;busy:boolean;error:string;onClose:()=>void;onCreate:()=>void};
export default function CreateDeckDialog({name,onName,busy,error,onClose,onCreate}:Props){
  const { t, language } = useLanguage();
  const [defaults,setDefaults]=useState<FsrsSettings|null>(null),[failed,setFailed]=useState(false);
  useEffect(()=>{let active=true;window.obo.study.defaults().then(value=>{if(active)setDefaults(value);}).catch(()=>{if(active)setFailed(true);});return()=>{active=false;};},[]);
  return <StudyDialog title={t('Buat dek', 'Create deck')} className="focus-create-dialog" onClose={()=>!busy&&onClose()}>
    <form onSubmit={event=>{event.preventDefault();onCreate();}}>
      <div className="focus-create-body">
        <p className="deck-dialog-help">{t('Beri nama tempat untuk menyimpan kosakatamu.', 'Name a deck for your vocabulary.')}</p>
        <label className="study-field">{t('Nama dek', 'Deck name')}<input required maxLength={120} value={name} disabled={busy} onChange={event=>onName(event.target.value)} placeholder={t('Misalnya, Kata dari novel', 'For example, Words from novels')}/></label>
        <div className="deck-default-summary" role="status"><Layers size={19}/>{defaults?<span>{t(`${defaults.newCardsPerDay} kartu baru/hari · Retensi ${Math.round(defaults.desiredRetention*100)}%`, `${defaults.newCardsPerDay} new ${defaults.newCardsPerDay===1?'card':'cards'} per day · ${Math.round(defaults.desiredRetention*100)}% retention`)}</span>:failed?<span>{t('Ringkasan bawaan belum tersedia.', 'Default settings summary unavailable.')}</span>:<><LoaderCircle size={16} className="spin"/>{t('Memuat pengaturan bawaan…', 'Loading default settings…')}</>}</div>
        <p className="deck-dialog-help deck-create-note">{t('Jadwal bisa diubah setelah dek dibuat.', 'You can change the schedule after creating the deck.')}</p>
        {error&&<p className="study-error" role="alert">{localizeMessage(error, language)}</p>}
      </div>
      <footer><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>{t('Batal', 'Cancel')}</button><button className="primary-button" disabled={busy||!name.trim()}>{busy?<><LoaderCircle className="spin" size={16}/>{t('Membuat…', 'Creating…')}</>:t('Buat dek', 'Create deck')}</button></footer>
    </form>
  </StudyDialog>;
}
