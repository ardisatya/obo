import {useLanguage} from './language';
import {Plus} from 'lucide-react';
import type {TimeCounterPages,TimeCounterTutor} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {Intro,Note,Quote} from './TutorPanels';
import {verbSequence} from './verb-layout';
import './time-counter-tutor.css';

/** Clock endpoints and the intervening duration are separate semantic roles. */
export function TimeCounterMeaning({data}:{data:TimeCounterTutor['meaning']}){
 const {t}=useLanguage();
 return <><Quote {...data.example} className="lesson-meaning-example"/>
  <div className="tutor-note"><p><LessonText text={data.explanation}/></p></div>
  <figure className="time-tutor-timeline" aria-label={t("Skema waktu","Time diagram")}>
   <dl>{(['start','duration','end'] as const).map(role=><div key={role} data-time-role={role}>
    <dt><span className="sentence-tutor-sr-only">{role==='start'?t("Titik mulai: ","Start: "):role==='duration'?t("Rentang durasi: ","Duration: "):t("Titik akhir: ","End: ")}</span><Japanese text={data.timeline[role].ja}/></dt>
    <dd><LessonText text={data.timeline[role].translation}/></dd>
   </div>)}</dl><figcaption><LessonText text={data.conclusion}/></figcaption>
  </figure>
  <Note {...data.note}/><section className="particle-tutor-contrast"><h3 className="tutor-subheading"><LessonText text={data.contrast.heading}/></h3><p><LessonText text={data.contrast.body}/></p></section></>;
}
export function TimeCounterFormation({data}:{data:TimeCounterPages}){
 const {t}=useLanguage();
 const form=data.tutor.formation;
 return <><Intro text={form.intro}/>{form.frames.map((frame,i)=><section className="time-tutor-frame" key={i}>
  <h3 className="tutor-subheading"><LessonText text={frame.heading}/></h3>
  <ol className="sentence-tutor-formula" {...verbSequence(2)}>
   <li><div><p className="time-tutor-base"><LessonText text={frame.base}/></p></div></li>
   <li><Plus size={20} aria-label={t("ditambah","plus")}/><div><p className="lesson-ja"><Japanese text={frame.marker}/></p></div></li>
  </ol>
  <div className="sentence-tutor-worked" {...verbSequence(2)}><p className="lesson-ja"><span><Japanese text={frame.example.base}/></span><span><Japanese text={frame.example.marker}/></span></p><p><LessonText text={frame.translation}/></p></div>
 </section>)}
 <h3 className="tutor-subheading"><LessonText text={form.rowsHeading}/></h3>
 <table className="tutor-table time-tutor-formation-table"><thead><tr>{[form.headers.type,form.headers.example,form.headers.translation].map((text,i)=><th scope="col" key={i}><LessonText text={text}/></th>)}</tr></thead><tbody>{data.formation.rows.map((row,i)=><tr key={i}><th scope="row"><LessonText text={row.use}/></th><td><Japanese text={row.ja}/></td><td><LessonText text={row.translation}/></td></tr>)}</tbody></table>
 <Note heading={form.noteHeading} body={data.formation.note}/><p className="time-tutor-formation-closing"><LessonText text={form.closing}/></p></>;
}
