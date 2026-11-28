import {useLanguage} from './language';
import type {VerbMeaningPage,VerbPages} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';
import './verb-pages.css';

export function VerbMeaning({data}:{data:VerbMeaningPage}){
 const {t}=useLanguage();
 const {columns:_,scrollable,...layout}=useFrameLayout<HTMLDivElement>(data.parts.length);
 return <>
  <figure className="grammar-concept grammar-concept-verb" data-kind="formation">
   <SequenceViewport scrollable={scrollable} label={t("Unsur makna","Meaning elements")}><div className="verb-meaning-parts single-row-track" {...layout}>{data.parts.map((part,index)=><div className="verb-meaning-part" key={index}>
    {index>0&&<span className="verb-meaning-plus" aria-hidden="true">＋</span>}
    <p className="grammar-concept-form"><Japanese text={part.form}/></p><h3>{part.label}</h3>{part.note&&<p className="verb-part-note"><LessonText text={part.note}/></p>}
   </div>)}</div></SequenceViewport>
   <figcaption><LessonText text={data.caption}/></figcaption>
  </figure>
  <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={data.example.ja}/></p><p className="lesson-translation"><LessonText text={data.example.translation}/></p></div>
 </>;
}
export function VerbFormation({data}:{data:VerbPages['formation']}){
 const {t}=useLanguage();
 const headers=data.headers??{verb:t("Bentuk awal","Base form"),stem:t("Pangkal","Stem"),result:t("Hasil","Result")};
 return <>
  <div className="lesson-formula"><h3>{t("Pola utama","Main pattern")}</h3><p className="lesson-ja"><Japanese text={data.pattern}/></p></div>
  {data.groups.length>0&&<table className="verb-group-table"><thead><tr>{[t("Grup","Group"),headers.verb,headers.stem,headers.result].map((label,i)=><th scope="col" key={i}><LessonText text={label}/></th>)}</tr></thead><tbody>{data.groups.map((row,index)=><tr key={index}><th scope="row">{row.group}</th><td><Japanese text={row.verb}/></td><td><Japanese text={row.stem}/></td><td><Japanese text={row.result}/></td></tr>)}</tbody></table>}
  {data.variants.length>0&&<table className="demonstrative-formation-table verb-variant-table"><thead><tr><th scope="col">{t("Bentuk","Form")}</th><th scope="col">{t("Contoh","Example")}</th><th scope="col">{t("Arti","Meaning")}</th></tr></thead><tbody>{data.variants.map((row,index)=><tr key={index}><th scope="row">{row.use}</th><td><Japanese text={row.ja}/></td><td><LessonText text={row.translation}/></td></tr>)}</tbody></table>}
  <p className="demonstrative-note"><LessonText text={data.note}/></p>
 </>;
}
