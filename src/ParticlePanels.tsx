import {useLanguage} from './language';
import type {GrammarVisual,ParticleMeaningPage,ParticlePages,ParticleTutor} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {ReferenceNumbered} from './DemonstrativePanels';
import './particle-pages.css';
import {FrameTutorMeaning} from './SentenceTutorPanels';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';

export function ParticleTutorMeaning({visual,data}:{visual:GrammarVisual;data:NonNullable<ParticleTutor['meaning']>}){
 return <FrameTutorMeaning visual={visual} data={data} className="particle-tutor-concept"/>;
}

export function ParticleMeaning({visual,data}:{visual:GrammarVisual;data:ParticleMeaningPage}){
 const {t}=useLanguage();
 const {columns:_,scrollable,...layout}=useFrameLayout<HTMLDivElement>(visual.items.length);
 return <>
  <figure className="grammar-concept grammar-concept-particles" data-kind={visual.kind} aria-label={t("Model konsep","Concept model")}>
   <SequenceViewport scrollable={scrollable} label={t("Model makna","Meaning model")}><div className="grammar-concept-items single-row-track" {...layout}>{visual.items.map((item,index)=><div className="grammar-concept-item" key={index}><p className="grammar-concept-form"><Japanese text={item.form}/></p><p className="particle-model-role"><strong>{item.label}</strong> — <LessonText text={item.description}/></p></div>)}</div></SequenceViewport>
   <figcaption><LessonText text={visual.caption}/></figcaption>
  </figure>
  <div className="particle-meaning-cases">{data.examples.map((example,index)=><article className="particle-meaning-case" key={index}><h3><Japanese text={example.label}/></h3><p><LessonText text={example.description}/></p><div className="particle-context-quote"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation"><LessonText text={example.translation}/></p></div></article>)}</div>
  <p className="particle-meaning-note"><LessonText text={data.note}/></p>
 </>;
}
export function ParticleUsage({data}:{data:ParticlePages['usage']}){
 return <div className="particle-usage"><ReferenceNumbered items={data.steps}/><section className="particle-boundary lesson-borderline"><h3>{data.borderlineTitle}</h3><div className="particle-boundary-cases">{data.cases.map((entry,index)=><article className="particle-boundary-case" key={index}><h4><Japanese text={entry.ja}/></h4><p><LessonText text={entry.description}/></p></article>)}</div><p className="particle-usage-note"><LessonText text={data.note}/></p></section></div>;
}
