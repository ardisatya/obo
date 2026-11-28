import {Plus} from 'lucide-react';
import type {DemonstrativePages,GrammarVisual,SentenceTutor,TutorFrameFormation,TutorFrameMeaning} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {Intro,TutorMeaning,Quote,Note} from './TutorPanels';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';
import './sentence-tutor.css';
import {useLanguage} from './language';

export function SentenceTutorMeaning({visual,example,tutor}:{visual:GrammarVisual;example:{ja:string;translation:string};tutor:SentenceTutor}){
 return <TutorMeaning data={{parts:visual.items,example}} tutor={tutor}/>;
}
export function FrameFormula({parts,className='',relation='sequence',worked}:{parts:{form:string;label:string}[];className?:string;relation?:'sequence'|'alternatives';worked?:{parts:string[];translation:string}}){
 const {t}=useLanguage();
 const {columns,scrollable,...layout}=useFrameLayout(parts.length);
 return <><SequenceViewport scrollable={scrollable}><ol className={`sentence-tutor-formula sentence-frame-grid single-row-track ${className}`} data-relation={relation} data-worked={worked?'true':undefined} {...layout}>{parts.map((part,i)=><li className="sentence-frame-slot" data-row-start={i>0&&i%columns===0?'true':undefined} key={i}>
  <div className="sentence-frame-part">{i>0&&relation==='sequence'&&<Plus size={20} aria-label={t('ditambah','plus')}/>}<div><p className="lesson-ja"><Japanese text={part.form}/></p><p><LessonText text={part.label}/></p></div></div>
  {worked&&<div className="sentence-tutor-worked"><p className="lesson-ja"><span><Japanese text={worked.parts[i]}/></span></p></div>}
 </li>)}</ol></SequenceViewport>{worked&&<p className="sentence-frame-translation"><LessonText text={worked.translation}/></p>}</>;
}
export function FrameTutorMeaning({visual,data,className='',relation='sequence',pairDialogue}:{visual:GrammarVisual;data:TutorFrameMeaning;className?:string;relation?:'sequence'|'alternatives';pairDialogue?:boolean}){
 return <><Quote {...data.example} className="lesson-meaning-example" pairDialogue={pairDialogue}/>
  <div className="tutor-note particle-tutor-explanation"><p><LessonText text={data.explanation}/></p></div>
  <FrameFormula parts={visual.items} className={className} relation={relation}/>
  <p><LessonText text={data.conclusion}/></p><Note {...data.note}/>
  <section className="particle-tutor-contrast"><h3 className="tutor-subheading"><LessonText text={data.contrast.heading}/></h3><p><LessonText text={data.contrast.body}/></p></section></>;
}
export function FrameTutorFormation({data}:{data:{formation:DemonstrativePages['formation'];tutor:{formation:TutorFrameFormation}}}){
 const {t}=useLanguage();
 const {formation,tutor}=data,form=tutor.formation;
 const headers=form.headers??{type:form.typeHeading??t('Jenis','Type'),example:t('Contoh','Example'),translation:t('Arti','Meaning')};
 return <><Intro text={form.intro}/>
  <FrameFormula parts={form.parts} worked={form.worked}/>
  <h3 className="tutor-subheading"><LessonText text={form.rowsHeading}/></h3>
  <table className="tutor-table sentence-tutor-type-table"><thead><tr>{[headers.type,headers.example,headers.translation].map((header,i)=><th scope="col" key={i}><LessonText text={header}/></th>)}</tr></thead><tbody>{formation.rows.map((row,i)=><tr key={i}><th scope="row"><LessonText text={row.use}/></th><td><Japanese text={row.ja}/></td><td><LessonText text={row.translation}/></td></tr>)}</tbody></table>
  {form.typeNote&&<p className="sentence-tutor-type-note"><LessonText text={form.typeNote}/></p>}
  <h3 className="tutor-subheading"><LessonText text={form.questionHeading}/></h3>
  {form.questionContext&&<p className="tutor-example-context"><LessonText text={form.questionContext}/></p>}
  <table className="tutor-table sentence-tutor-question-table"><thead className="sentence-tutor-sr-only"><tr><th scope="col">{t('Pemakaian','Use')}</th><th scope="col">{t('Kalimat','Sentence')}</th><th scope="col">{t('Arti','Meaning')}</th></tr></thead><tbody>{form.turns.map((turn,i)=><tr key={i}><th scope="row"><LessonText text={turn.label}/></th><td><Japanese text={turn.ja}/></td><td><LessonText text={turn.translation}/></td></tr>)}</tbody></table>
  {form.answerNote&&<p className="sentence-tutor-type-note"><LessonText text={form.answerNote}/></p>}
  <Note heading={form.noteHeading} body={formation.note}/></>;
}
export const SentenceTutorFormation=FrameTutorFormation;
