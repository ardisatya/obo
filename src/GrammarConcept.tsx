import {useLanguage} from './language';
import type {GrammarVisual} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';

function ConceptItems({visual,presentation,singleRow}:{visual:GrammarVisual;presentation?:'demonstratives'|'sentence-patterns';singleRow:boolean}){
 const {t}=useLanguage();
 const {columns:_,scrollable,...layout}=useFrameLayout<HTMLDivElement>(visual.items.length);
 const content=<div className={`grammar-concept-items${singleRow?' single-row-track':''}`} {...(singleRow?layout:{})}>{visual.items.map((item,index)=><div className="grammar-concept-item" key={index}>{presentation?<><p className="grammar-concept-form"><Japanese text={item.form}/></p><p><strong><LessonText text={item.label}/></strong> — <LessonText text={item.description}/></p></>:<><h3><LessonText text={item.label}/></h3><p className="grammar-concept-form"><Japanese text={item.form}/></p><p><LessonText text={item.description}/></p></>}</div>)}</div>;
 return singleRow?<SequenceViewport scrollable={scrollable} label={t("Model makna","Meaning model")}>{content}</SequenceViewport>:content;
}

/** Static authored models explain relationships without changing learning state. */
export default function GrammarConcept({visual,presentation,singleRow=true}:{visual:GrammarVisual;presentation?:'demonstratives'|'sentence-patterns';singleRow?:boolean}){
 const {t}=useLanguage();
 return <figure className={`grammar-concept${presentation?` grammar-concept-${presentation}`:''}`} data-kind={visual.kind} aria-label={t("Model konsep","Concept model")}>
  {visual.kind==='formation'&&!singleRow?<table><thead><tr><th scope="col">{t("Kelompok atau bentuk","Group or form")}</th><th scope="col">{t("Perubahan","Change")}</th><th scope="col">{t("Perhatikan","Note")}</th></tr></thead><tbody>{visual.items.map((item,index)=><tr key={index}><th scope="row"><LessonText text={item.label}/></th><td className="grammar-concept-form"><Japanese text={item.form}/></td><td><LessonText text={item.description}/></td></tr>)}</tbody></table>:<ConceptItems visual={visual} presentation={presentation} singleRow={singleRow}/>}
  <figcaption><LessonText text={visual.caption}/></figcaption>
 </figure>;
}
