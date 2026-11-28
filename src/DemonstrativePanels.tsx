import {useLanguage} from './language';
import type {DemonstrativePages} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import './demonstrative-pages.css';

export function ReferenceQuotation({ja,translation}:{ja:string;translation:string}){
 return <div className="demonstrative-quotation"><p className="lesson-ja"><Japanese text={ja}/></p><p className="lesson-translation"><LessonText text={translation}/></p></div>;
}
export function ReferenceNumbered({items,className=''}:{items:string[];className?:string}){
 return <ol className={`demonstrative-numbered ${className}`}>{items.map((text,index)=><li key={index}><p><LessonText text={text}/></p></li>)}</ol>;
}
export function DemonstrativeFormation({data}:{data:DemonstrativePages['formation']}){
 const {t}=useLanguage();
 return <>
  <div className="lesson-formula"><h3>{t("Pola utama","Main pattern")}</h3><p className="lesson-ja"><Japanese text={data.pattern}/></p></div>
  <table className="demonstrative-formation-table"><thead><tr><th scope="col">{t("Pemakaian","Use")}</th><th scope="col">{t("Contoh","Example")}</th><th scope="col">{t("Arti","Meaning")}</th></tr></thead><tbody>{data.rows.map((row,index)=><tr key={index}><th scope="row"><LessonText text={row.use}/></th><td><Japanese text={row.ja}/></td><td><LessonText text={row.translation}/></td></tr>)}</tbody></table>
  {data.explanation&&<p className="reference-formation-explanation"><LessonText text={data.explanation}/></p>}
  <p className="demonstrative-note"><LessonText text={data.note}/></p>
 </>;
}
export function DemonstrativeExamples({data}:{data:DemonstrativePages['examples']}){
 return <div className="demonstrative-examples">
  <article className="demonstrative-example"><p className="lesson-context-label">{data.sentence.label}</p><ReferenceQuotation {...data.sentence}/></article>
  <article className="demonstrative-example demonstrative-dialogue"><p className="lesson-context-label">{data.dialogue.label}</p>{data.dialogue.turns.map((turn,index)=><ReferenceQuotation key={index} {...turn}/>)}<p className="demonstrative-note"><LessonText text={data.dialogue.note}/></p></article>
  <article className="demonstrative-example"><p className="lesson-context-label">{data.reading.label}</p><ReferenceQuotation {...data.reading}/></article>
 </div>;
}
export function DemonstrativeUsage({data}:{data:DemonstrativePages['usage']}){
 return <><ReferenceNumbered items={data.steps}/><section className="demonstrative-boundary"><h3>{data.borderlineTitle}</h3><div className="lesson-borderline demonstrative-note"><p><LessonText text={data.borderline}/></p></div></section></>;
}
export function DemonstrativeComparison({data}:{data:DemonstrativePages['comparison']}){
 const {t}=useLanguage();
 return <>
  <table className="lesson-comparison-table demonstrative-comparison-table"><thead><tr><th scope="col" aria-label={t("Aspek","Aspect")}/><th scope="col"><LessonText text={data.leftLabel}/></th><th scope="col"><LessonText text={data.rightLabel}/></th></tr></thead><tbody>{data.rows.map((row,index)=><tr key={index}><th scope="row">{row.aspect}</th><td><LessonText text={row.left}/></td><td><LessonText text={row.right}/></td></tr>)}</tbody></table>
  {data.note&&<p className="reference-comparison-note"><LessonText text={data.note}/></p>}
  {data.mistakes.length>0&&<section className="demonstrative-corrections"><h3>{data.mistakesHeading}</h3>{data.mistakes.map((mistake,index)=><article className="demonstrative-correction" key={index}><p><del><LessonText text={mistake.wrong}/></del><span aria-label={t("menjadi","becomes")}> → </span><strong><LessonText text={mistake.right}/></strong></p><p><LessonText text={mistake.reason}/></p></article>)}</section>}
 </>;
}
export function DemonstrativeSummary({data,id,draft,onDraft}:{data:DemonstrativePages['summary'];id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const production=data.production;
 return <><ReferenceNumbered items={data.points} className="demonstrative-summary"/><section className="demonstrative-production"><h3>{production.heading}</h3><p><LessonText text={production.prompt}/></p>
  <div className="lesson-writing demonstrative-writing"><label className="lesson-writing-label" htmlFor={`lesson-writing-${id}`}>{t("Kalimatmu","Your sentence")}</label><textarea id={`lesson-writing-${id}`} lang="ja" value={draft} onChange={event=>onDraft(event.target.value)} placeholder={t("Tulis kalimat Jepangmu di sini…","Write your Japanese sentence here…")} spellCheck={false}/><p className="lesson-explanation">{t("Latihan mandiri · tidak dinilai otomatis. Draf hanya disimpan selama materi ini terbuka.","Self-guided practice. Your draft is kept while the lesson is open.")}</p></div>
 </section></>;
}
