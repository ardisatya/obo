import {ArrowRight} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {LearnTeachingBase,PolitenessExample,PolitenessGuide} from './learn-shared';
import {StrandCorrections,StrandFormTable,StrandNote,StrandWriting,splitContrastLabels} from './StrandLessonPanels';
import {Quote} from './TutorPanels';
import './politeness.css';

type Props={guide?:PolitenessGuide;teaching:LearnTeachingBase};

function contrastTones({contrast}:LearnTeachingBase,fallback:[string,string]){
 const labels=splitContrastLabels(contrast.title,fallback);
 return [
  {...contrast.left,label:labels[0],context:contrast.left.note,tone:'sky'},
  {...contrast.right,label:labels[1],context:contrast.right.note,tone:'mint'},
 ];
}

function ContextRows({examples,banded=false}:{examples:(PolitenessExample&{tone?:string;note?:string})[];banded?:boolean}){
 return <div className="politeness-context-rows" data-banded={banded||undefined}>{examples.map(({label,context,ja,translation,tone,note})=><article key={label} data-tone={tone}>
  <header><h3><LessonText text={label}/></h3><p><LessonText text={context}/></p>{!banded&&note&&note!==context&&<p className="strand-annotation"><LessonText text={note}/></p>}</header>
  <Quote ja={ja} translation={translation} pairDialogue className="strand-quote politeness-quote"/>
 </article>)}</div>;
}

export function PolitenessMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 const tones=guide?.tones??contrastTones(teaching,[t('Ungkapan pertama','First expression'),t('Ungkapan kedua','Second expression')]);
 return <>
  <p className="strand-lead"><LessonText text={guide?t('Perhatikan hubungan, tujuan, dan situasi sebelum memilih ungkapan.','Consider the relationship, purpose, and situation before choosing an expression.'):teaching.situation}/></p>
  <div className="politeness-cards" data-two-tones={!guide||undefined}>{tones.map(({label,context,ja,translation,note,tone})=><article key={tone} data-tone={tone}>
   <header><h3><LessonText text={label}/></h3>{guide&&<p><LessonText text={context}/></p>}</header>
   <div className="politeness-card-body">
    <Quote ja={ja} translation={translation} className="strand-quote politeness-quote"/>
    <p className="politeness-function"><LessonText text={note}/></p>
   </div>
  </article>)}</div>
  <StrandNote title={t('Fokus pelajaran ini','Focus of this lesson')}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function PolitenessFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 const [first,second]=teaching.formation.steps;
 if(!guide)return <>
  <StrandFormTable rows={teaching.formation.rows} className="politeness-table politeness-form-table strand-form-table"/>
  <StrandNote title={t('Contoh pembentukan','Worked example')}>
   <span className="politeness-formation-sequence">
    <Japanese text={first.from}/><ArrowRight size={13} aria-hidden="true"/><Japanese text={first.to}/>
    {second&&<><ArrowRight size={13} aria-hidden="true"/><Japanese text={second.to}/></>}
   </span>
   <span className="politeness-formation-gloss"><LessonText text={second?second.note:first.note}/></span>
  </StrandNote>
  <StrandNote title={t('Catatan bentuk','Formation note')} tone="neutral"><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
 const example=teaching.formation.rows.find(({formed})=>formed===second.to);
 return <>
  <p className="strand-lead"><LessonText text={t('Mulai dari 確認[かくにん]して untuk membuat tiga ucapan yang berbeda.','Start with 確認[かくにん]して to make three different requests.')}/></p>
  <table className="politeness-table politeness-form-table">
   <thead><tr><th scope="col">{t('Tujuan','Purpose')}</th><th scope="col">{t('Contoh ucapan','Example')}</th><th scope="col">{t('Situasi yang sesuai','When it fits')}</th></tr></thead>
   <tbody>{guide.tones.map(({label,context,ja,translation,tone})=><tr key={tone}>
    <th scope="row"><span className="lesson-context-label" data-tone={tone}>{label}</span></th>
    <td><Japanese text={ja}/><small><LessonText text={translation}/></small></td><td><LessonText text={context}/></td>
   </tr>)}</tbody>
  </table>
  <StrandNote title={t('Menerapkan ke kata kerja lain','Apply it to another verb')}>
   <span className="politeness-formation-sequence">
    <Japanese text={first.from}/><ArrowRight size={13} aria-hidden="true"/>
    <Japanese text={first.to}/><ArrowRight size={13} aria-hidden="true"/><Japanese text={second.to}/>
   </span>
   {example&&<span className="politeness-formation-gloss"><LessonText text={example.note}/></span>}
  </StrandNote>
 </>;
}

export function PolitenessExamples({guide,teaching}:Props){
 const {t}=useLanguage();
 if(!guide){
  const labels={sentence:t('Kalimat','Sentence'),dialogue:t('Percakapan','Dialogue'),reading:t('Bacaan singkat','Short reading')};
  return <ContextRows examples={teaching.examples.map(example=>({...example,label:labels[example.kind]}))}/>;
 }
 return <>
  <p className="strand-lead">{t('Pola yang sama bisa dipakai di email, percakapan kantor, dan pesan tertulis.','The same pattern works in email, office conversations, and written messages.')}</p>
  <ContextRows examples={guide.examples}/>
  <StrandNote title={t('Lihat siapa yang meminta','Notice who is asking')}>
   {t('Pilihan bentuk mengikuti tujuan pembicara, termasuk saat petugas meminta bantuan pengunjung.','The form fits the speaker’s purpose, including when a clerk asks a visitor for help.')}
  </StrandNote>
 </>;
}

export function PolitenessUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 const tones=guide?.tones??contrastTones(teaching,[t('Ungkapan pertama','First expression'),t('Ungkapan kedua','Second expression')]);
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <ContextRows examples={tones} banded/>
  <StrandNote title={t('Sesuaikan dengan tujuan','Match the form to the purpose')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function PolitenessComparison({guide,teaching}:Props){
 const {t}=useLanguage();
 const tones=guide?.tones??contrastTones(teaching,[t('Ungkapan pertama','First expression'),t('Ungkapan kedua','Second expression')]);
 return <>
  {guide&&<p className="strand-lead">{t('Tiga ucapan ini meminta pemeriksaan berkas. Bandingkan keadaan yang membuat masing-masing ucapan sesuai.','All three ask someone to check a document. Compare the situations where each one fits.')}</p>}
  <table className="politeness-table politeness-matrix" data-columns={tones.length+1}>
   <thead><tr><th scope="col">{t('Aspek','Aspect')}</th>{tones.map(({label,tone})=><th scope="col" key={tone} data-tone={tone}><LessonText text={label}/></th>)}</tr></thead>
   <tbody>
    {guide&&<tr><th scope="row">{t('Konteks','Context')}</th>{guide.tones.map(({context,tone})=><td key={tone}><LessonText text={context}/></td>)}</tr>}
    {guide&&<tr><th scope="row">{t('Bentuk','Form')}</th>{guide.tones.map(({pattern,tone})=><td key={tone}><Japanese text={pattern}/></td>)}</tr>}
    <tr><th scope="row">{t('Contoh ucapan','Example')}</th>{tones.map(({ja,translation,tone})=><td key={tone}><Japanese text={ja}/>{!guide&&<small><LessonText text={translation}/></small>}</td>)}</tr>
    <tr><th scope="row">{t('Fungsi','Purpose')}</th>{tones.map(({note,tone})=><td key={tone}><LessonText text={note}/></td>)}</tr>
   </tbody>
  </table>
  <StrandNote title={t('Cara memilih','How to choose')}><LessonText text={teaching.contrast.takeaway}/></StrandNote>
  {!guide&&<StrandCorrections mistakes={teaching.mistakes}/>}
 </>;
}

export function PolitenessAnswerDetail({guide,questionId,correct,text}:{guide?:PolitenessGuide;questionId:string;correct:boolean;text:string}){
 const {t}=useLanguage();
 const context=guide?.practiceCases[questionId];
 if(!guide)return <section className="politeness-answer">
  <h3>{t('Ucapan yang dipilih','Selected expression')}</h3>
  <p className="strand-quote politeness-quote"><Japanese text={text}/></p>
 </section>;
 if(!context)return null;
 return <section className="politeness-answer">
  <h3>{correct?t('Alasan pilihan','Why it fits'):t('Petunjuk situasi','Clues to the situation')}</h3>
  <StrandNote title={t('Hubungan','Relationship')} tone="neutral"><LessonText text={context.relationship}/></StrandNote>
  <StrandNote title={t('Tujuan','Purpose')} tone="neutral"><LessonText text={context.goal}/></StrandNote>
 </section>;
}

export function PolitenessSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const labels=guide?[t('Hubungan','Relationship'),t('Tujuan','Purpose'),t('Bentuk','Form')]:[t('Makna','Meaning'),t('Bentuk','Form'),t('Pemakaian','Usage')];
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns politeness-summary">
   <article>
    <h3>{guide?t('Tentukan pilihanmu','Decide how to ask'):t('Periksa maksud dan nada','Check the intent and tone')}</h3>
    <dl>{teaching.summary.map((point,index)=><div key={point}><dt>{labels[index]}</dt><dd><LessonText text={point}/></dd></div>)}</dl>
   </article>
   <StrandWriting id={id} title={guide?t('Tulis permintaanmu','Write your request'):t('Tulis ucapanmu','Write your own expression')} prompt={teaching.production.prompt} note={guide?undefined:teaching.production.note} draft={draft} onDraft={onDraft}/>
  </div>
 </>;
}
