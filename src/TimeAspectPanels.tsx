import {ArrowRight} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {Quote} from './TutorPanels';
import {useLanguage} from './language';
import type {LearnTeachingBase,TimeAspectGuide} from './learn-shared';
import {StrandExamples,StrandNote as Note,StrandWriting} from './StrandLessonPanels';

type Props={guide:TimeAspectGuide;teaching:LearnTeachingBase};

export function TimeAspectMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <ol className="time-aspect-timeline" aria-label={t('Garis waktu kegiatan','Activity timeline')}>
   {guide.phases.map(({ja,label,note},index)=><li key={label} data-focus={index===guide.focus||undefined}>
    <strong>{label}</strong><span className="time-aspect-marker" aria-hidden="true"/>
    <p className="time-aspect-form"><Japanese text={ja}/></p><p><LessonText text={note}/></p>
   </li>)}
  </ol>
  <Quote {...(guide.meaningExample??teaching.examples[0])} className="lesson-meaning-example strand-quote"/>
  <Note title={guide.change?t('Apa yang berubah?','What changed?'):t('Tahap yang disorot','The stage in focus')} checked>
   <LessonText text={guide.change?.meaningNote??teaching.meaning}/>
  </Note>
 </>;
}

export function TimeAspectFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 const {steps,rows,note}=teaching.formation;
 const labels=guide.change
  ?[t('Bentuk kamus','Dictionary form'),t('Bentuk potensial','Potential form'),t('Kemampuan yang diperoleh','Ability gained')]
  :[t('Bentuk awal','Starting form'),...steps.map((_,index)=>index===steps.length-1?t('Pola lengkap','Complete pattern'):t('Bentuk antara','Intermediate form'))];
 const forms=[steps[0].from,...steps.map(step=>step.to)];
 if(guide.change)forms[forms.length-1]=guide.change.worked;
 const descriptions=guide.change?[t('membaca','to read'),t('bisa membaca','can read'),t('sekarang sudah bisa membaca','can now read')]:['',...steps.map(step=>step.note)];
 return <div className="time-aspect-formation">
  <p className="strand-lead">{guide.change?t('Untuk kemampuan baru, mulai dari bentuk potensial. Tambahkan pola perubahan setelahnya.','For a newly gained ability, start with the potential form and add the change pattern.'):t('Perhatikan bagian yang berubah di setiap langkah.','Notice what changes at each step.')}</p>
  <ol className="time-aspect-sequence" aria-label={t('Tahapan membentuk kalimat','Formation steps')}>
   {forms.map((form,index)=><li key={index} data-result={index===forms.length-1||undefined}>
    <strong><LessonText text={labels[index]??t('Bentuk lanjutan','Next form')}/></strong>
    <p className="time-aspect-form"><Japanese text={form}/></p>
    {descriptions[index]&&<p><LessonText text={descriptions[index]}/></p>}
    {index<forms.length-1&&<ArrowRight className="time-aspect-step-arrow" size={15} aria-hidden="true"/>}
   </li>)}
  </ol>
  {rows.length>0&&<table className="time-aspect-table"><thead><tr>
   <th scope="col">{guide.change?<>{t('Bentuk sebelum','Form before')} <Japanese text="ように"/></>:t('Bentuk awal','Base form')}</th>
   <th scope="col">{t('Pola lengkap','Full pattern')}</th><th scope="col">{t('Makna','Meaning')}</th>
  </tr></thead><tbody>{rows.map(({base,formed,note},index)=><tr key={index}>
   <th scope="row"><Japanese text={base}/></th><td><Japanese text={formed}/></td><td><LessonText text={note}/></td>
  </tr>)}</tbody></table>}
  <Note title={t('Catatan bentuk','Formation note')}><LessonText text={note}/></Note>
 </div>;
}

export function TimeAspectExamples({guide,teaching}:Props){
 const {t}=useLanguage();
 return <div className="time-aspect-examples">
  <p className="strand-lead">{guide.change?t('Baca tiap contoh dan perhatikan apa yang bisa dilakukan, menjadi rutin, atau berhenti dilakukan.','Read each example and notice what became possible, became a routine, or stopped happening.'):t('Perhatikan bagaimana kalimat, percakapan, dan bacaan menempatkan tahap kegiatan.','Notice how the sentence, dialogue, and short passage locate the stage of the activity.')}</p>
  <StrandExamples examples={teaching.examples}/>
 </div>;
}

export function TimeAspectUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 const reading=guide.change?(teaching.examples.find(example=>example.kind==='reading')??teaching.examples[0]):teaching.examples[0];
 return <div className="time-aspect-usage">
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <div className="strand-columns">
   <article className="time-aspect-reading"><h3><LessonText text={reading.context}/></h3>
    {guide.change?<ol>{guide.change.usage.map(({label,ja,note},index)=><li key={label}>
     <strong data-phase={index}>{label}</strong><div><p><Japanese text={ja}/></p><p><LessonText text={note}/></p></div>
    </li>)}</ol>:<><Quote {...reading} className="strand-quote"/><p className="strand-annotation"><LessonText text={reading.note}/></p></>}
   </article>
   <article><h3>{guide.change?t('Pilih bentuk sesuai perubahan','Choose a form for the change'):t('Lihat tahap dalam contoh','Locate the stage in the example')}</h3>
    <dl className="time-aspect-decisions">{(guide.change?.forms??guide.phases).map((item,index)=><div key={item.label} data-focus={index===guide.focus||undefined}>
     <dt>{item.label}</dt><dd><Japanese text={'base' in item?item.base:item.ja}/><LessonText text={'form' in item?item.form:item.note}/></dd>
    </div>)}</dl>
   </article>
  </div>
  <Note title={t('Petunjuk dari konteks','A clue from the context')}><LessonText text={guide.change?.usageNote??teaching.usage.nuance}/></Note>
 </div>;
}

export function TimeAspectComparison({guide,teaching}:Props){
 const {t}=useLanguage();
 return <div className="time-aspect-comparison">
  <p className="strand-lead">{t('Gunakan situasi yang sama untuk melihat bagaimana pilihan bentuk mengubah fokus ucapan.','Use the same situation to see how the choice of form changes the focus.')}</p>
  <div className="time-aspect-pair">{([teaching.contrast.left,teaching.contrast.right]).map((side,index)=><article key={index} data-focus={index===guide.comparisonFocus||undefined}>
   <header><h3><LessonText text={guide.comparison[index].label}/></h3><p><LessonText text={guide.comparison[index].context??side.note}/></p></header>
   <Quote {...side} className="strand-quote"/>
  </article>)}</div>
  <Note title={t('Bandingkan fokus kedua ucapan.','Compare the focus of the two statements.')}><LessonText text={teaching.contrast.takeaway}/></Note>
  {teaching.mistakes.length>0&&<details className="time-aspect-mistakes"><summary>{t('Kesalahan yang perlu diperhatikan','Mistakes to watch for')}</summary>
   <ul>{teaching.mistakes.map(({wrong,right,reason},index)=><li key={index}>
    <p><strong>{t('Keliru','Incorrect')}</strong> <del><Japanese text={wrong}/></del></p>
    <p><strong>{t('Perbaikan','Correction')}</strong> <Japanese text={right}/></p><p><LessonText text={reason}/></p>
   </li>)}</ul>
  </details>}
 </div>;
}

export function TimeAspectSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const {prompt,note}=teaching.production;
 return <div className="time-aspect-summary">
  <p className="strand-lead"><LessonText text={teaching.meaning}/></p>
  <div className="strand-columns">
   <article><h3>{guide.change?t('Tiga cara memakai pola ini','Three uses of this pattern'):t('Yang perlu diingat','What to remember')}</h3>
    {guide.change?<dl className="time-aspect-summary-forms">{guide.change.forms.map(({label,formed,note})=><div key={label}>
     <dt>{label}</dt><dd><Japanese text={formed}/><span><LessonText text={note}/></span></dd>
    </div>)}</dl>:<ul className="time-aspect-summary-points">{teaching.summary.map(point=><li key={point}><LessonText text={point}/></li>)}</ul>}
   </article>
   <StrandWriting id={id} title={guide.change?t('Coba ceritakan perubahanmu','Try describing a change'):t('Coba tulis contoh','Try writing an example')} prompt={prompt} draft={draft} onDraft={onDraft}/>
  </div>
  <Note title={t('Cek kalimatmu sendiri','Check your own sentence')}><LessonText text={note}/></Note>
 </div>;
}
