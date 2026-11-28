import {ArrowRight} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {ClausePair,ClausePairGuide,ClauseRoles,LearnTeachingBase} from './learn-shared';
import {StrandNote,StrandWriting} from './StrandLessonPanels';
import './clause-pairs.css';

type Props={guide:ClausePairGuide;teaching:LearnTeachingBase};

function Pair({pair,roles}:{pair:ClausePair;roles:ClauseRoles}){
 const labels=pair.roles??roles;
 return <div className="clause-pair">
  <dl className="clause-pair-blocks">
   <div><dt><LessonText text={labels.left}/></dt><dd><Japanese text={pair.left}/></dd></div>
   <div><dt><LessonText text={labels.right}/></dt><dd><Japanese text={pair.right}/></dd></div>
  </dl>
  {pair.translation&&<p className="clause-translation"><LessonText text={pair.translation}/></p>}
 </div>;
}

function PairList({pairs,roles}:{pairs:(ClausePair&{label:string})[];roles:ClauseRoles}){
 return <div className="clause-pair-list">{pairs.map(pair=><article key={pair.label}>
  <h3><LessonText text={pair.label}/></h3><Pair pair={pair} roles={roles}/>
 </article>)}</div>;
}

export function ClausePairMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <Pair pair={guide.meaning} roles={guide.roles}/>
  <StrandNote title={t('Kedua bagian bekerja bersama','The clauses work together')}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function ClausePairFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 const {base,past,result}=guide.forms[0];
 const forms=[{text:base,label:t('Bentuk awal','Starting form')},{text:past,label:t('Bentuk sambung','Connecting form')},{text:result,label:t('Pola lengkap','Complete pattern')}];
 return <>
  <p className="strand-lead">{t('Ikuti perubahan dari bentuk awal hingga pola lengkap.','Follow the change from the starting form to the complete pattern.')}</p>
  <div className="strand-columns clause-formation-display">
   <table className="clause-formation-table"><thead><tr>
    <th scope="col">{t('Contoh','Example')}</th><th scope="col">{forms[0].label}</th>
    <th scope="col">{forms[1].label}</th><th scope="col">{forms[2].label}</th>
   </tr></thead><tbody>{guide.forms.map(row=><tr key={row.label}>
    <th scope="row"><LessonText text={row.label}/></th><td><Japanese text={row.base}/></td><td><Japanese text={row.past}/></td><td><Japanese text={row.result}/></td>
   </tr>)}</tbody></table>
   <article><h3>{t('Contoh pembentukan','Worked example')}</h3>
    <ol className="clause-formation-steps">{forms.map(({text,label},index)=><li key={label}>
     <Japanese text={text}/><strong>{label}</strong>{index<forms.length-1&&<ArrowRight size={15} aria-hidden="true"/>}
    </li>)}</ol>
    <StrandNote title={t('Gabungkan kedua bagian','Join the two parts')}>
     <Japanese text={guide.meaning.left+'、'+guide.meaning.right}/>
    </StrandNote>
   </article>
  </div>
  <StrandNote title={t('Catatan bentuk','Formation note')}><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
}

export function ClausePairExamples({guide}:Pick<Props,'guide'>){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead">{t('Perhatikan peran setiap bagian dalam ketiga contoh.','Notice the role of each part in the three examples.')}</p>
  <PairList pairs={guide.examples} roles={guide.roles}/>
  <p className="clause-example-note"><LessonText text={guide.examplesNote}/></p>
 </>;
}

export function ClausePairUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <PairList pairs={guide.uses} roles={guide.roles}/>
  <StrandNote title={t('Perhatikan hubungannya','Look at the relationship')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function ClausePairComparison({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <div className="clause-comparison">{guide.comparison.map(pair=><section key={pair.label}>
   <h3><LessonText text={pair.label}/></h3><Pair pair={pair} roles={guide.roles}/>
  </section>)}</div>
  <StrandNote title={t('Pilih sesuai tujuan ucapan','Choose the pattern that fits your intent')}><LessonText text={teaching.contrast.takeaway}/></StrandNote>
  {teaching.mistakes.map(({wrong,right,reason})=><StrandNote key={wrong} title={t('Perbaiki bentuknya','Correct the pattern')} tone="neutral">
   <del><Japanese text={wrong}/></del>{' → '}<ins><Japanese text={right}/></ins>{' '}<LessonText text={reason}/>
  </StrandNote>)}
 </>;
}

export function ClauseAnswerDetail({text,correct,roles}:{text:string;correct:boolean;roles:ClauseRoles}){
 const {t}=useLanguage();
 // The option is public, but this view is mounted only after the attempt records a selection.
 const divider=text.indexOf('、');
 if(divider<=0||divider===text.length-1)return null;
 const left=text.slice(0,divider),right=text.slice(divider+1);
 const labels=correct?roles:{left:t('Bagian pertama','First clause'),right:t('Bagian kedua','Second clause')};
 return <section className="clause-answer-detail">
  <h3>{t('Jawaban yang dipilih','Selected answer')}</h3><Pair pair={{left,right}} roles={labels}/>
 </section>;
}

export function ClausePairSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns clause-summary">
   <article><h3>{t('Contoh pasangan klausa','An example clause pair')}</h3>
    <Pair pair={guide.meaning} roles={guide.roles}/>
    <ul>{teaching.summary.map(point=><li key={point}><LessonText text={point}/></li>)}</ul>
   </article>
   <StrandWriting id={id} title={guide.writingHeading} prompt={teaching.production.prompt} draft={draft} onDraft={onDraft}/>
  </div>
 </>;
}
