import {useLanguage} from './language';
import {ArrowRight} from 'lucide-react';
import type {ReactNode} from 'react';
import type {BalancedTutor,DemonstrativePages,VerbMeaningPage,VerbPages,VerbTutor} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {ReferenceNumbered} from './DemonstrativePanels';
import {verbColumns} from './verb-layout';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';
import './verb-tutor.css';

type TutorPages=Pick<DemonstrativePages,'examples'|'usage'|'comparison'|'summary'> & {tutor:Omit<BalancedTutor,'meaning'>};
const prose=(text:string)=><LessonText text={text}/>;
export function Intro({text}:{text:string}){return <div className="tutor-intro">{text.split(/\n\s*\n/u).map((paragraph,i)=><p key={i}>{prose(paragraph)}</p>)}</div>;}
function pairDialogueTurns(ja:string,translation:string){
 const readTurns=(text:string)=>text.split(/\r?\n/u).map(line=>line.trim()).filter(Boolean)
  .map(line=>line.match(/^([A-ZＡ-Ｚ])[ \t]*[:：][ \t]*(.+)$/u));
 const original=readTurns(ja),translated=readTurns(translation);
 if(original.length<2||original.length!==translated.length)return;
 const turns:{speaker:string;ja:string;translation:string}[]=[];
 for(const [index,line] of original.entries()){
  const equivalent=translated[index];
  if(!line||!equivalent)return;
  const speaker=line[1].normalize('NFKC');
  if(speaker!==equivalent[1].normalize('NFKC'))return;
  turns.push({speaker,ja:line[2],translation:equivalent[2]});
 }
 return turns;
}
const japanese=(text:string)=><Japanese text={text}/>;
export function Quote({ja,translation,className='',pairDialogue=false,renderJapanese=japanese}:{ja:string;translation:string;className?:string;pairDialogue?:boolean;renderJapanese?:(text:string)=>ReactNode}){
 const turns=pairDialogue?pairDialogueTurns(ja,translation):undefined;
 if(turns)return <ol className={`tutor-quote tutor-quote-dialogue ${className}`}>
  {turns.map((turn,index)=><li className="tutor-quote-turn" key={index}>
   <span className="tutor-quote-speaker">{turn.speaker}</span>
   <div><p className="lesson-ja">{renderJapanese(turn.ja)}</p><p className="lesson-translation">{prose(turn.translation)}</p></div>
  </li>)}
 </ol>;
 return <div className={`tutor-quote ${className}`}><p className="lesson-ja">{renderJapanese(ja)}</p><p className="lesson-translation">{prose(translation)}</p></div>;
}
export function Note({heading,body,tone,children}:{heading?:string;body:string;tone?:'sand';children?:ReactNode}){
 const {t}=useLanguage();
 return <aside className="tutor-note" data-tone={tone}>{heading&&<h3>{prose(heading)}</h3>}<p>{!heading&&<strong>{t("Catatan: ","Note: ")}</strong>}{prose(body)}</p>{children}</aside>;
}
export function TutorMeaning({data,tutor}:{data:Pick<VerbMeaningPage,'example'|'parts'>;tutor:BalancedTutor}){
 const {t}=useLanguage();
 const {columns:_,scrollable,...layout}=useFrameLayout<HTMLDivElement>(data.parts.length,true);
 return <><Quote {...data.example} className="lesson-meaning-example"/><div className="tutor-note particle-tutor-explanation"><p>{prose(tutor.meaning.explanation)}</p></div>
  <SequenceViewport scrollable={scrollable} label={t("Unsur makna","Meaning elements")}><div className="tutor-meaning-strip single-row-track" {...layout}>{data.parts.map((part,i)=><div className="sequence-card" key={i}><p className="grammar-concept-form"><Japanese text={part.form}/></p><p>{prose(part.label)}</p></div>)}</div></SequenceViewport>
  <p>{prose(tutor.meaning.conclusion)}</p><Note {...tutor.meaning.note}/></>;
}
export function VerbTutorFormation({data}:{data:VerbPages & {tutor:VerbTutor}}){
 const {t}=useLanguage();
 const form=data.formation,tutor=data.tutor.formation,headers=tutor.headers??{verb:t("Bentuk awal","Base form"),stem:t("Pangkal","Stem"),result:t("Hasil","Result")};
 const {columns:_,scrollable,...layout}=useFrameLayout(tutor.worked.length);
 return <><Intro text={tutor.intro}/>
  <SequenceViewport scrollable={scrollable} label={t("Urutan pembentukan","Formation sequence")}><ol className="tutor-worked single-row-track" {...layout}>{tutor.worked.map((step,i)=><li key={i}>{i>0&&<ArrowRight aria-label={t("menjadi","becomes")} size={24}/>}<div><p className="lesson-ja"><Japanese text={step.form}/></p><p>{prose(step.label)}</p></div></li>)}</ol></SequenceViewport><p className="tutor-worked-caption">{prose(tutor.translation)}</p>
  <h3 className="tutor-subheading">{prose(tutor.rowsHeading)}</h3>
  <table className="tutor-table tutor-stem-table"><thead><tr>{[headers.verb,headers.stem,headers.result].map((x,i)=><th scope="col" key={i}>{prose(x)}</th>)}</tr></thead><tbody>{tutor.rows.map((row,i)=><tr key={i}><td><Japanese text={row.verb}/></td><td><Japanese text={row.stem}/></td><td><Japanese text={row.result}/></td></tr>)}</tbody></table>
  {form.variants.length>0&&<><h3 className="tutor-subheading">{prose(tutor.variantsHeading)}</h3>
  <table className="tutor-table verb-variant-table"><thead><tr><th scope="col">{t("Bentuk","Form")}</th><th scope="col">{t("Contoh","Example")}</th><th scope="col">{t("Arti","Meaning")}</th></tr></thead><tbody>{form.variants.map((row,i)=><tr key={i}><th scope="row">{prose(row.use)}</th><td><Japanese text={row.ja}/></td><td>{prose(row.translation)}</td></tr>)}</tbody></table></>}
  <Note heading={tutor.noteHeading} body={form.note}/></>;
}
export function TutorExamples({data}:{data:TutorPages}){
 const {t}=useLanguage();
 const {examples,tutor}=data;
 return <><Intro text={tutor.examples.intro}/><div className="tutor-examples">
  <article><header><span className="lesson-context-label">{t("Kalimat","Sentence")}</span><h3>{prose(examples.sentence.label)}</h3></header>{tutor.examples.sentenceContext&&<p className="tutor-example-context">{prose(tutor.examples.sentenceContext)}</p>}<Quote {...examples.sentence}/><Note body={tutor.examples.sentenceNote}/></article>
  <article className="tutor-dialogue"><header><span className="lesson-context-label">{t("Percakapan","Dialogue")}</span><h3>{prose(examples.dialogue.label)}</h3></header>{tutor.examples.dialogueContext&&<p className="tutor-example-context">{prose(tutor.examples.dialogueContext)}</p>}<div className="tutor-turns">{examples.dialogue.turns.map((turn,i)=>{const label=turn.ja.match(/^\s*([A-ZＡ-Ｚ])\s*[:：]\s*/u);return <div className="tutor-turn" key={i}><span className="tutor-speaker">{label?.[1]??(i%2?'B':'A')}</span><Quote ja={label?turn.ja.slice(label[0].length):turn.ja} translation={turn.translation}/></div>;})}</div><Note body={examples.dialogue.note}/></article>
  <article><header><span className="lesson-context-label">{t("Bacaan singkat","Short reading")}</span><h3>{prose(examples.reading.label)}</h3></header>{tutor.examples.readingContext&&<p className="tutor-example-context">{prose(tutor.examples.readingContext)}</p>}<Quote {...examples.reading}/><Note body={tutor.examples.readingNote}/></article>
 </div></>;
}
export function TutorUsage({data}:{data:TutorPages}){
 const {usage,tutor}=data;
 return <><Intro text={tutor.usage.intro}/><ol className="tutor-decisions">{usage.steps.map((step,i)=><li key={i}><div><h3>{prose(tutor.usage.titles[i])}</h3><p>{prose(step)}</p></div></li>)}</ol>
  {tutor.usage.examples.length>0&&<><h3 className="tutor-subheading">{prose(tutor.usage.examplesHeading)}</h3>{tutor.usage.context&&<p className="tutor-example-context">{prose(tutor.usage.context)}</p>}<div className="tutor-usage-pair" style={verbColumns(tutor.usage.examples.length,2)}>{tutor.usage.examples.map((example,i)=><article key={i}><h4>{prose(example.label)}</h4><Quote {...example}/></article>)}</div></>}
  <Note heading={usage.borderlineTitle} body={usage.borderline}/></>;
}
export function TutorComparison({data}:{data:TutorPages}){
 const {t}=useLanguage();
 const {comparison,tutor}=data;
 const closingExamples=tutor.comparison.closingExamples?.length?<div className="tutor-closing-examples">{tutor.comparison.closingExamples.map((example,i)=><Quote {...example} key={i}/>)}</div>:null;
 return <><Intro text={tutor.comparison.intro}/>{tutor.comparison.context&&<p className="tutor-comparison-context">{prose(tutor.comparison.context)}</p>}<table className="tutor-table tutor-comparison-table"><thead><tr><th scope="col">{t("Aspek","Aspect")}</th><th scope="col">{prose(comparison.leftLabel)}</th><th scope="col">{prose(comparison.rightLabel)}</th></tr></thead><tbody>{comparison.rows.map((row,i)=><tr key={i}><th scope="row">{prose(row.aspect)}</th><td>{prose(row.left)}</td><td>{prose(row.right)}</td></tr>)}</tbody></table>
  {comparison.note&&<p className="reference-comparison-note">{prose(comparison.note)}</p>}
  {comparison.mistakes.length>0&&<><h3 className="tutor-subheading">{prose(comparison.mistakesHeading)}</h3><div className="tutor-corrections">{comparison.mistakes.map((mistake,i)=><article key={i} data-correction-kind={mistake.kind}>{mistake.label&&<h4 className={mistake.kind==='context'||mistake.kind==='alternative'?'tutor-context-label':'lesson-context-label'}>{prose(mistake.label)}</h4>}{mistake.context&&<p className="tutor-example-context">{prose(mistake.context)}</p>}<div className="tutor-correction-pair"><p>{!mistake.label&&<span className="tutor-error-label">{mistake.kind==='alternative'?t("Kalimat awal","Original sentence"):mistake.kind==='context'?t("Tidak sesuai data","Inconsistent with the given facts"):t("Keliru","Incorrect")}</span>}{mistake.kind==='alternative'?<Japanese text={mistake.wrong}/>:<del><Japanese text={mistake.wrong}/></del>}</p><ArrowRight size={22} aria-label={t("menjadi","becomes")}/><p><span className="lesson-context-label">{mistake.kind==='alternative'?t("Sesuai konteks ini","Fits this context"):t("Perbaikan","Correction")}</span><Japanese text={mistake.right}/></p></div><p>{prose(mistake.reason)}</p></article>)}</div></>}
  {tutor.comparison.closingHeading&&tutor.comparison.closing?<Note heading={tutor.comparison.closingHeading} body={tutor.comparison.closing} tone="sand">{closingExamples}</Note>:<>{tutor.comparison.closing&&<p>{prose(tutor.comparison.closing)}</p>}{closingExamples}</>}</>;
}
export function TutorSummary({data,meaning,id,draft,onDraft,completed,questionCount,pairDialogue}:{data:TutorPages;meaning:Pick<VerbMeaningPage,'example'>;id:string;draft:string;onDraft:(value:string)=>void;completed:boolean;questionCount:number;pairDialogue?:boolean}){
 const {t}=useLanguage();
 const {summary,tutor}=data;
 return <><div className="tutor-summary-grid"><div className="tutor-summary-recap"><ReferenceNumbered items={summary.points} className="tutor-summary-points"/><Quote {...meaning.example} className="tutor-summary-reminder" pairDialogue={pairDialogue}/></div>
  <section className="tutor-production"><h3 className="tutor-subheading">{prose(summary.production.heading)}</h3><p>{prose(summary.production.prompt)}</p>{tutor.summary.given.length>0&&<><h4>{t("Unsur bantuan","Writing aids")}</h4><dl className="tutor-writing-aids">{tutor.summary.given.map((item,i)=><div key={i}><dt><Japanese text={item.ja}/></dt><dd>— {prose(item.translation)}</dd></div>)}</dl></>}
  <label className="lesson-writing-label" htmlFor={`lesson-writing-${id}`}>{t("Kalimatmu","Your sentence")}</label><textarea id={`lesson-writing-${id}`} lang="ja" value={draft} onChange={e=>onDraft(e.target.value)} placeholder={tutor.summary.writingHint} spellCheck={false}/><p className="lesson-explanation">{t("Latihan mandiri · tidak dinilai otomatis.","Self-guided writing practice.")}</p>
  <h4>{t("Periksa sendiri","Check your work")}</h4><ul className="tutor-rubric">{tutor.summary.rubric.map((item,i)=><li key={i}>{prose(item)}</li>)}</ul></section></div>
  <p className="tutor-completion" role="status">{completed?t("Seluruh soal Latihan sudah dijawab. Materi selesai.","Lesson complete. All practice questions answered."):t(`Jawab seluruh ${questionCount} soal di Latihan untuk menyelesaikan materi.`,`Answer all ${questionCount} practice questions to complete the lesson.`)}</p></>;
}
