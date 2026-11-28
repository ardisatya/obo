import {Fragment,useMemo} from 'react';
import {ArrowRight} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {LearnTeachingBase,WordChangeForm,WordChangeGuide} from './learn-shared';
import {StrandCorrections,StrandNote,StrandWriting} from './StrandLessonPanels';
import './word-change.css';

type Props={guide:WordChangeGuide;teaching:LearnTeachingBase};
type Highlights=WordChangeGuide['highlights'];

function HighlightedQuote({ja,translation,highlights,legend=false}:{ja:string;translation?:string;highlights:Highlights;legend?:boolean}){
 const {t}=useLanguage();
 const parts=useMemo(()=>{
  const phrases=[...highlights.context,...highlights.focus].sort((a,b)=>b.length-a.length);
  const pattern=phrases.map(phrase=>phrase.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  return pattern?ja.split(new RegExp(`(${pattern})`,'u')):[ja];
 },[ja,highlights]);
 const hasRole=(role:keyof Highlights)=>parts.some(part=>highlights[role].includes(part));
 return <>
  <div className="word-change-quote">
   <p className="word-change-japanese">{parts.map((part,index)=>{
    if(!part)return null;
    const role=highlights.context.includes(part)?'context':highlights.focus.includes(part)?'focus':undefined;
    return role?<mark key={index} data-role={role}><Japanese text={part}/></mark>:<Japanese key={index} text={part}/>;
   })}</p>
   {translation&&<p className="word-change-translation"><LessonText text={translation}/></p>}
  </div>
  {legend&&<div className="word-change-legend">
   {hasRole('context')&&<span data-role="context">{t('Konteks','Context')}</span>}
   {hasRole('focus')&&<span data-role="focus">{t('Bentuk kata','Word form')}</span>}
  </div>}
 </>;
}

function FormWithEnding({stem,ending}:{stem:string;ending:string}){
 return <span className="word-change-form"><Japanese text={stem}/><mark data-role="focus"><Japanese text={ending}/></mark></span>;
}

function FormTable({forms}:{forms:WordChangeForm[]}){
 const {t}=useLanguage();
 return <table className="word-change-table">
  <thead><tr>
   <th scope="col">{t('Fungsi','Function')}</th>
   <th scope="col">{t('Bentuk asal','Original form')}</th>
   <th scope="col">{t('Bagian yang dipertahankan','Part that stays')}</th>
   <th scope="col">{t('Bentuk baru','New form')}</th>
  </tr></thead>
  <tbody>{forms.map(form=><tr key={form.base}>
   <th scope="row">{form.label}</th>
   <td><Japanese text={form.base}/></td>
   <td><Japanese text={form.stem}/></td>
   <td><FormWithEnding stem={form.stem} ending={form.plain}/><small><LessonText text={form.gloss}/></small></td>
  </tr>)}</tbody>
 </table>;
}

export function WordChangeMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <HighlightedQuote {...guide.meaning} highlights={guide.highlights} legend/>
  <div className="strand-columns word-change-notes">
   <StrandNote title={t('Konteks','Context')} tone="neutral"><LessonText text={guide.contextNote}/></StrandNote>
   <StrandNote title={t('Makna ungkapan','Meaning of the expression')}><LessonText text={teaching.meaning}/></StrandNote>
  </div>
 </>;
}

export function WordChangeFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 const {base,stem,plain,polite}=guide.forms[0];
 const removed=base.slice(stem.length);
 const stages=[
  {ja:base,label:t('Bentuk asal','Original form')},
  {ja:stem,label:t(`Lepas ${removed}`,`Drop ${removed}`),role:'context'},
  {ja:stem+plain,label:t(`Tambah ${plain}`,`Add ${plain}`),role:'focus'},
  {ja:stem+polite,label:t('Bentuk sopan','Polite form')},
 ];
 return <>
  <p className="strand-lead">{t('Ikuti perubahan bentuknya sebelum memakai kata dalam kalimat.','Follow the changes before using the word in a sentence.')}</p>
  <ol className="word-change-stages">{stages.map(({ja,label,role},index)=><li key={label} data-role={role}>
   <Japanese text={ja}/><strong><LessonText text={label}/></strong>
   {index<stages.length-1&&<ArrowRight size={14} aria-hidden="true"/>}
  </li>)}</ol>
  <FormTable forms={guide.forms}/>
  <StrandNote title={t('Bentuk sopan','Polite form')}><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
}

export function WordChangeExamples({guide,teaching}:Props){
 const {t}=useLanguage();
 const labels={sentence:t('Kalimat','Sentence'),dialogue:t('Dialog','Dialogue'),reading:t('Bacaan','Reading')};
 return <>
  <p className="strand-lead">{t('Perhatikan bentuk yang sama ketika konteks dan situasinya berubah.','Notice how the form is used in different contexts and situations.')}</p>
  <div className="word-change-examples">{teaching.examples.map(({kind,context,ja,translation,note})=><article key={kind}>
   <h3>{labels[kind]}</h3>
   <div>
    <p className="word-change-example-context"><LessonText text={context}/></p>
    <HighlightedQuote ja={ja} translation={translation} highlights={guide.highlights}/>
    <p className="word-change-example-note"><LessonText text={note}/></p>
   </div>
  </article>)}</div>
 </>;
}

export function WordChangeUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <FormTable forms={guide.forms}/>
  <div className="strand-columns word-change-notes">
   <article><h3>{guide.usageLabels?.[0]??t('Dengan objek','With an object')}</h3><HighlightedQuote {...guide.withObject} highlights={guide.highlights}/></article>
   <article><h3>{guide.usageLabels?.[1]??t('Tanpa objek','Without an object')}</h3><HighlightedQuote {...guide.withoutObject} highlights={guide.highlights}/></article>
  </div>
  <StrandNote title={guide.usageLabels?t('Nuansa','Nuance'):t('Fungsi を','What を marks')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function WordChangeComparison({guide,teaching}:Props){
 const {t}=useLanguage();
 const {left,right,takeaway}=teaching.contrast;
 const cases=[
  {heading:guide.comparisonLabels?.[0]??t('Reaksi berulang','Usual reaction'),quote:left},
  {heading:guide.comparisonLabels?.[1]??t('Reaksi saat ini','Current reaction'),quote:right},
 ];
 return <>
  {!guide.comparisonLabels&&<p className="strand-lead">{t('Lihat petunjuk waktunya, lalu perhatikan perubahan akhiran.','Find the time clue and notice how the ending changes.')}</p>}
  <div className="word-change-comparison">{cases.map(({heading,quote})=><article key={heading}>
   <h3>{heading}</h3><HighlightedQuote {...quote} highlights={guide.highlights}/>
  </article>)}</div>
  <StrandNote title={t('Cara membaca perubahannya','How to read the change')}><LessonText text={takeaway}/></StrandNote>
  {teaching.mistakes.length>0&&<StrandCorrections mistakes={teaching.mistakes}/>}
 </>;
}

export function WordChangeAnswerDetail({text,guide,teaching}:{text:string}&Props){
 const {t}=useLanguage();
 const translation=[guide.meaning,guide.withObject,teaching.contrast.right,...teaching.examples].find(quote=>quote.ja===text)?.translation;
 return <section className="word-change-answer">
  <h3>{t('Bagian jawaban yang dipilih','Parts of your selected answer')}</h3>
  <HighlightedQuote ja={text} translation={translation} highlights={guide.highlights} legend/>
 </section>;
}

export function WordChangeSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const {base,stem,plain,polite,gloss}=guide.forms[guide.summaryForm];
 const forms=[<Japanese text={base}/>,<FormWithEnding stem={stem} ending={plain}/>,<FormWithEnding stem={stem} ending={polite}/>];
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns word-change-summary">
   <article>
    <h3><LessonText text={t(`Dari ${base} ke bentuk sopan`,`From ${base} to the polite form`)}/></h3>
    <div className="word-change-quote">
     <p className="word-change-japanese word-change-summary-forms">{forms.map((form,index)=><Fragment key={index}>
      {index>0&&<ArrowRight size={16} aria-hidden="true"/>}{form}
     </Fragment>)}</p>
     <p className="word-change-translation"><LessonText text={gloss}/></p>
    </div>
    <dl className="word-change-checklist">{guide.checklist.map(({label,note})=><div key={label}><dt>{label}</dt><dd><LessonText text={note}/></dd></div>)}</dl>
   </article>
   <StrandWriting id={id} title={t('Tulis satu pengamatanmu','Write an observation')} prompt={teaching.production.prompt} draft={draft} onDraft={onDraft}/>
  </div>
 </>;
}
