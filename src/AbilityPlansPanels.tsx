import {ArrowRight} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {AbilityPlansGuide,LearnTeachingBase} from './learn-shared';
import {StrandExamples,StrandNote,StrandWriting} from './StrandLessonPanels';
import {Quote} from './TutorPanels';
import './ability-plans.css';

type Props={guide:AbilityPlansGuide;teaching:LearnTeachingBase};

export function AbilityPlansMeaning({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <ol className="ability-plans-path" aria-label={t('Alur situasi','How the situation develops')}>
   {guide.path.map(({label,text},index)=><li key={label}>
    <div><h3><LessonText text={label}/></h3><p><LessonText text={text}/></p></div>
    {index<guide.path.length-1&&<ArrowRight size={16} aria-hidden="true"/>}
   </li>)}
  </ol>
  <Quote {...teaching.examples[0]} className="lesson-meaning-example strand-quote"/>
  <StrandNote title={guide.meaningNote}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function AbilityPlansFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={guide.formation.lead}/></p>
  <section className="ability-plans-branches">
   <h3><LessonText text={guide.formation.question}/></h3>
   <ul data-branches={teaching.formation.rows.length}>{teaching.formation.rows.map(({base,formed,note},index)=><li key={base}>
    <h4><LessonText text={guide.formation.labels[index]}/></h4>
    <p className="ability-plans-forms"><Japanese text={base}/><ArrowRight size={17} aria-hidden="true"/><Japanese text={formed}/></p>
    <p><LessonText text={note}/></p>
   </li>)}</ul>
  </section>
  <StrandNote title={t('Perhatikan bentuk akhirnya','Pay attention to the ending')}>
   <LessonText text={guide.formation.note}/>{' '}<LessonText text={teaching.formation.note}/>
  </StrandNote>
 </>;
}

export function AbilityPlansExamples({teaching}:{teaching:LearnTeachingBase}){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead">{t('Perhatikan tujuan pembicara dalam setiap situasi.','Notice the speaker’s goal in each situation.')}</p>
  <StrandExamples examples={teaching.examples}/>
 </>;
}

export function AbilityPlansUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <dl className="ability-plans-decisions">{guide.cases.map(({label,ja,translation})=><div key={label}>
   <dt><LessonText text={label}/></dt>
   <dd><ArrowRight size={16} aria-hidden="true"/><div><p className="ability-plans-form"><Japanese text={ja}/></p><p><LessonText text={translation}/></p></div></dd>
  </div>)}</dl>
  <StrandNote title={t('Petunjuk dari konteks','A clue from the context')}>
   <LessonText text={guide.usageClue}/>{' '}<LessonText text={teaching.usage.nuance}/>
  </StrandNote>
 </>;
}

export function AbilityPlansComparison({guide,teaching}:Props){
 const {t}=useLanguage();
 return <>
  <p className="strand-lead"><LessonText text={guide.comparison.lead}/></p>
  <div className="ability-plans-contrast">{[teaching.contrast.left,teaching.contrast.right].map((side,index)=><article key={side.ja}>
   <h3><LessonText text={guide.comparison.labels[index]}/></h3>
   <Quote {...side} className="strand-quote"/>
  </article>)}</div>
  <StrandNote title={t('Perhatikan yang ingin disampaikan','Notice what the speaker wants to say')}><LessonText text={teaching.contrast.takeaway}/></StrandNote>
  {teaching.mistakes.map(({wrong,right,reason})=><StrandNote key={wrong} title={t('Perbaiki bentuknya','Correct the form')} tone="neutral">
   <span className="ability-plans-correction"><del><Japanese text={wrong}/></del>
   <ArrowRight size={16} aria-hidden="true"/><ins><Japanese text={right}/></ins></span>
   <span><LessonText text={reason}/></span>
  </StrandNote>)}
 </>;
}

export function AbilityPlansSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 return <div className="ability-plans-summary">
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns">
   <article><h3>{t('Pilih bentuk sesuai situasi','Choose a form for the situation')}</h3>
    <dl>{guide.cases.map(({label,ja,translation})=><div key={label}>
     <dt><LessonText text={label}/></dt><dd><Japanese text={ja}/><p><LessonText text={translation}/></p></dd>
    </div>)}</dl>
   </article>
   <StrandWriting id={id} title={guide.writingHeading} prompt={teaching.production.prompt} draft={draft} onDraft={onDraft}/>
  </div>
  <StrandNote title={t('Periksa kalimatmu','Check your sentence')}>
   <LessonText text={guide.summaryCheck}/>{' '}<LessonText text={teaching.production.note}/>
  </StrandNote>
 </div>;
}
