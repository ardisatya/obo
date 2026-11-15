import type {VerbMeaningPage,VerbPages} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import './verb-pages.css';

export function VerbMeaning({data}:{data:VerbMeaningPage}){
 return <>
  <figure className="grammar-concept grammar-concept-verb" data-kind="formation">
   <div className="verb-meaning-parts">{data.parts.map((part,index)=><div className="verb-meaning-part" key={index}>
    {index>0&&<span className="verb-meaning-plus" aria-hidden="true">＋</span>}
    <p className="grammar-concept-form"><Japanese text={part.form}/></p><h3>{part.label}</h3>{part.note&&<p className="verb-part-note"><LessonText text={part.note}/></p>}
   </div>)}</div>
   <figcaption><LessonText text={data.caption}/></figcaption>
  </figure>
  <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={data.example.ja}/></p><p className="lesson-translation"><LessonText text={data.example.translation}/></p></div>
 </>;
}
export function VerbFormation({data}:{data:VerbPages['formation']}){
 return <>
  <div className="lesson-formula"><h3>Pola utama</h3><p className="lesson-ja"><Japanese text={data.pattern}/></p></div>
  <table className="verb-group-table"><thead><tr>{['Grup','Kata kerja','Masu stem','＋ たいです'].map(label=><th scope="col" key={label}><LessonText text={label}/></th>)}</tr></thead><tbody>{data.groups.map((row,index)=><tr key={index}><th scope="row">{row.group}</th><td><Japanese text={row.verb}/></td><td><Japanese text={row.stem}/></td><td><Japanese text={row.result}/></td></tr>)}</tbody></table>
  <table className="demonstrative-formation-table verb-variant-table"><thead><tr><th scope="col">Bentuk</th><th scope="col">Contoh</th><th scope="col">Arti</th></tr></thead><tbody>{data.variants.map((row,index)=><tr key={index}><th scope="row">{row.use}</th><td><Japanese text={row.ja}/></td><td><LessonText text={row.translation}/></td></tr>)}</tbody></table>
  <p className="demonstrative-note"><LessonText text={data.note}/></p>
 </>;
}
