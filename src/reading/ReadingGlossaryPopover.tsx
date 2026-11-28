import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {BookmarkPlus,X} from 'lucide-react';
import type {ReadingGlossaryEntry} from '../reading-shared';
import {IconButton} from '../Workspace';
import {useLanguage} from '../language';

type Props={
 entries:ReadingGlossaryEntry[];
 anchorEl:HTMLElement|null;
 onClose:()=>void;
 onSave:(entry:ReadingGlossaryEntry)=>void;
};

export default function ReadingGlossaryPopover({entries,anchorEl,onClose,onSave}:Props){
 const {t}=useLanguage();
 const popover=useRef<HTMLDivElement>(null);
 const [position,setPosition]=useState({left:16,top:96});

 useEffect(()=>{
  const onPointer=(event:PointerEvent)=>{
   const target=event.target as Element|null;
   if(target?.closest('.reading-glossary-popover'))return;
   if(anchorEl&&target&&anchorEl.contains(target))return;
   onClose();
  };
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape')onClose();
  };
  document.addEventListener('pointerdown',onPointer);
  window.addEventListener('keydown',onKey);
  return()=>{
   document.removeEventListener('pointerdown',onPointer);
   window.removeEventListener('keydown',onKey);
  };
 },[anchorEl,onClose]);

 useLayoutEffect(()=>{
  const node=popover.current;
  if(!node||!anchorEl)return;
  const place=()=>{
   const rect=anchorEl.getBoundingClientRect();
   const {width,height}=node.getBoundingClientRect();
   const margin=16;
   const preferredLeft=rect.right-width;
   const left=Math.max(margin,Math.min(preferredLeft,window.innerWidth-width-margin));
   const top=Math.max(80,Math.min(rect.bottom+8,window.innerHeight-height-margin));
   setPosition(prev=>prev.left===left&&prev.top===top?prev:{left,top});
  };
  place();
  const observer=new ResizeObserver(place);
  observer.observe(node);
  window.addEventListener('resize',place);
  return()=>{observer.disconnect();window.removeEventListener('resize',place);};
 },[anchorEl]);

 return <div ref={popover} className="floating-action reading-glossary-popover" style={position} role="dialog" aria-label={t('Glosarium bacaan','Passage glossary')}>
  <header className="popup-header">
   <span>{t('Glosarium bacaan','Passage glossary')}</span>
   <IconButton label={t('Tutup glosarium','Close glossary')} onClick={onClose}><X size={17}/></IconButton>
  </header>
  <ul className="reading-glossary-popover-list">
   {entries.map(item=><li key={`${item.term}-${item.reading}`}>
    <div className="reading-glossary-popover-info">
     <div className="reading-glossary-term">
      <strong lang="ja">{item.term}</strong>
      <span lang="ja">{item.reading}</span>
     </div>
     <p>{item.meaning}</p>
    </div>
    <button type="button" className="secondary-button reading-save-mini" onClick={()=>onSave(item)}>
     <BookmarkPlus size={14}/>{t('Simpan','Save')}
    </button>
   </li>)}
  </ul>
 </div>;
}
