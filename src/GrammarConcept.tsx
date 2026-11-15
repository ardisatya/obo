import type {GrammarVisual} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';

/** Static authored models explain relationships without changing learning state. */
export default function GrammarConcept({visual,presentation}:{visual:GrammarVisual;presentation?:'demonstratives'|'sentence-patterns'}){
 return <figure className={`grammar-concept${presentation?` grammar-concept-${presentation}`:''}`} data-kind={visual.kind} aria-label="Model konsep">
  {visual.kind==='formation'?<table><thead><tr><th scope="col">Kelompok atau bentuk</th><th scope="col">Perubahan</th><th scope="col">Perhatikan</th></tr></thead><tbody>{visual.items.map((item,index)=><tr key={index}><th scope="row"><LessonText text={item.label}/></th><td className="grammar-concept-form"><Japanese text={item.form}/></td><td><LessonText text={item.description}/></td></tr>)}</tbody></table>:<div className="grammar-concept-items">{visual.items.map((item,index)=><div className="grammar-concept-item" key={index}>{presentation?<><p className="grammar-concept-form"><Japanese text={item.form}/></p><p><strong><LessonText text={item.label}/></strong> — <LessonText text={item.description}/></p></>:<><h3><LessonText text={item.label}/></h3><p className="grammar-concept-form"><Japanese text={item.form}/></p><p><LessonText text={item.description}/></p></>}</div>)}</div>}
  <figcaption><LessonText text={visual.caption}/></figcaption>
 </figure>;
}
