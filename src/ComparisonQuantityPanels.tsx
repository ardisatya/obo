import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {ComparisonQuantityGuide,LearnTeachingBase,ParallelScaleGuide} from './learn-shared';
import {StrandExamples,StrandNote,StrandWriting} from './StrandLessonPanels';
import {Quote} from './TutorPanels';
import './comparison-quantity.css';

type Props={guide:ComparisonQuantityGuide;teaching:LearnTeachingBase};

export function ParallelScale({scale}:{scale:ParallelScaleGuide}){
 const {language}=useLanguage();
 const number=new Intl.NumberFormat(language);
 return <figure className="comparison-scale">
  <figcaption>{scale.title}</figcaption>
  <div className="comparison-scale-axis" aria-hidden="true"><span>0 {scale.unit}</span><span>{number.format(scale.max)} {scale.unit}</span></div>
  <dl>{scale.rows.map(({label,value,focus})=><div key={label} data-focus={focus||undefined}>
   <dt>{label}</dt><dd><span className="comparison-scale-track" aria-hidden="true"><span style={{width:`${value/scale.max*100}%`}}/></span><strong>{number.format(value)} {scale.unit}</strong></dd>
  </div>)}</dl>
 </figure>;
}

export function ComparisonQuantityMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <div className="comparison-scale-pair">
   <ParallelScale scale={guide.scales[guide.mainScale]}/>
   <Quote {...teaching.examples[0]} className="lesson-meaning-example strand-quote"/>
  </div>
  <StrandNote title={t('Baca maknanya','Read the meaning')}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function ComparisonQuantityFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 const {reference,subject,predicate}=guide.formationRows[0];
 const roles=[t('Bagian pertama','First part'),t('Bagian kedua','Second part'),t('Predikat','Predicate')];
 return <>
  <p className="strand-lead">{t('Perhatikan urutan dan fungsi tiap bagian dalam contoh.','Notice the order and function of each part of the example.')}</p>
  <ol className="comparison-formula" aria-label={t('Bagian pola','Parts of the pattern')}>
   {[reference,subject,predicate].map((form,index)=><li key={index}><Japanese text={form}/><strong>{roles[index]}</strong></li>)}
  </ol>
  <table className="comparison-formation-table"><thead><tr><th scope="col">{t('Situasi','Situation')}</th>{roles.map(role=><th key={role} scope="col">{role}</th>)}</tr></thead>
   <tbody>{guide.formationRows.map(row=><tr key={row.context}>
    <th scope="row">{row.context}<span><LessonText text={row.translation}/></span></th>
    <td><Japanese text={row.reference}/></td><td><Japanese text={row.subject}/></td><td><Japanese text={row.predicate}/></td>
   </tr>)}</tbody>
  </table>
  <StrandNote title={t('Catatan bentuk','Formation note')}><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
}

export function ComparisonQuantityExamples({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead">{t('Lihat hubungan antara data dan kalimat dalam tiga konteks.','See how the numbers relate to the wording in three contexts.')}</p>
  <StrandExamples examples={teaching.examples} sentenceAside={<ParallelScale scale={guide.scales[guide.mainScale]}/>}/>
 </>;
}

export function ComparisonQuantityUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <div className="comparison-scale-pair comparison-uses">{guide.uses.map(use=><article key={use.heading}>
   <h3><LessonText text={use.heading}/></h3>
   <ParallelScale scale={guide.scales[use.scale]}/>
   <Quote ja={use.ja} translation={use.translation} className="strand-quote"/>
  </article>)}</div>
  <StrandNote title={t('Tentukan predikatnya','Choose the predicate')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function ComparisonQuantityContrast({guide,teaching}:Props){
 const {t}=useLanguage();
 const {left,right,takeaway}=teaching.contrast;
 return <>
  <div className="comparison-scale-pair">
   <ParallelScale scale={guide.scales[guide.mainScale]}/>
   <div className="comparison-contrast-quotes"><Quote {...left} className="strand-quote"/><Quote {...right} className="strand-quote"/></div>
  </div>
  <StrandNote title={t('Perbedaan makna','Difference in meaning')}><LessonText text={takeaway}/></StrandNote>
  {teaching.mistakes.map(({wrong,right,reason})=><StrandNote key={wrong} title={t('Perbaiki penandanya','Correct the marker')} tone="neutral">
   <del><Japanese text={wrong}/></del>{' → '}<ins><Japanese text={right}/></ins>{' '}<LessonText text={reason}/>
  </StrandNote>)}
 </>;
}

export function ComparisonQuantitySummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="comparison-scale-pair">
   <ParallelScale scale={guide.scales[guide.mainScale]}/>
   <StrandWriting id={id} title={t('Tulis perbandinganmu','Write your comparison')} prompt={teaching.production.prompt} draft={draft} onDraft={onDraft}/>
  </div>
  <section className="comparison-summary-check">
   <h3>{t('Periksa kalimatmu','Check your sentence')}</h3>
   <ul>{teaching.summary.map(point=><li key={point}><LessonText text={point}/></li>)}</ul>
  </section>
 </>;
}
