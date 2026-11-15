import type {GrammarVisual,ParticleMeaningPage,ParticlePages} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {ReferenceNumbered} from './DemonstrativePanels';
import './particle-pages.css';

export function ParticleMeaning({visual,data}:{visual:GrammarVisual;data:ParticleMeaningPage}){
 return <>
  <figure className="grammar-concept grammar-concept-particles" data-kind={visual.kind} aria-label="Model konsep">
   <div className="grammar-concept-items">{visual.items.map((item,index)=><div className="grammar-concept-item" key={index}><p className="grammar-concept-form"><Japanese text={item.form}/></p><p className="particle-model-role"><strong>{item.label}</strong> — <LessonText text={item.description}/></p></div>)}</div>
   <figcaption><LessonText text={visual.caption}/></figcaption>
  </figure>
  <div className="particle-meaning-cases">{data.examples.map((example,index)=><article className="particle-meaning-case" key={index}><h3><Japanese text={example.label}/></h3><p><LessonText text={example.description}/></p><div className="particle-context-quote"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation"><LessonText text={example.translation}/></p></div></article>)}</div>
  <p className="particle-meaning-note"><LessonText text={data.note}/></p>
 </>;
}
export function ParticleUsage({data}:{data:ParticlePages['usage']}){
 return <div className="particle-usage"><ReferenceNumbered items={data.steps}/><section className="particle-boundary lesson-borderline"><h3>{data.borderlineTitle}</h3><div className="particle-boundary-cases">{data.cases.map((entry,index)=><article className="particle-boundary-case" key={index}><h4><Japanese text={entry.ja}/></h4><p><LessonText text={entry.description}/></p></article>)}</div><p className="particle-usage-note"><LessonText text={data.note}/></p></section></div>;
}
