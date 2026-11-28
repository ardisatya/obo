import { useLanguage } from './language';
import type {CourseCardSource} from './study-shared';
export default function CourseSources({sources,onCourse}:{sources:CourseCardSource[];onCourse?:(source:CourseCardSource)=>void}){
  const { t } = useLanguage();
 return <div className="study-course-sources">{sources.map(source=><section key={`${source.courseId}:${source.track}:${source.itemId}`}><h3>{source.track==='kanji'?'Kanji':t('Kosakata', 'Vocabulary')} {source.courseId==='jlpt-n4'?'N4':'N5'} · Unit {source.unitId.slice(1)}</h3>{source.examples.map((example,n)=><div key={n}><p lang="ja">{example.text}{example.reading&&<> · {example.reading}</>}</p>{example.sentence&&example.sentence!==example.text&&<p lang="ja">{example.sentence}</p>}<p>{example.translation}</p></div>)}{source.track==='kanji'&&<p lang="ja">On: {source.on||'—'} · Kun: {source.kun||'—'}</p>}{onCourse&&<button type="button" className="text-button" aria-label={t(`Buka materi ${source.title}`, `Open lesson ${source.title}`)} onClick={()=>onCourse(source)}>{t(`Buka materi ${source.title}`, `Open lesson ${source.title}`)}</button>}</section>)}</div>;
}
