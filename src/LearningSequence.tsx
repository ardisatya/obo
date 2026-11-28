import {useLanguage} from './language';
import {ArrowRight} from 'lucide-react';
import type {ReactNode} from 'react';
import type {LearnTeachingBase} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import {useFrameLayout} from './frame-layout';
import './sequence-layout.css';

export function SequenceViewport({children,scrollable,label}:{children:ReactNode;scrollable:boolean;label?:string}){
 const {t}=useLanguage();
 return <><div className="single-row-viewport" role={scrollable?'region':undefined} aria-label={scrollable?(label??t('Rangkaian pola','Pattern sequence')):undefined} tabIndex={scrollable?0:undefined}>{children}</div>{scrollable&&<p className="sequence-scroll-hint">{t("Geser mendatar untuk melihat seluruh pola.","Scroll horizontally to see the full pattern.")}</p>}</>;
}
export function LessonFormationSteps({steps,singleRow}:{steps:LearnTeachingBase['formation']['steps'];singleRow:boolean}){
 const {t}=useLanguage();
 const {columns:_,scrollable,...layout}=useFrameLayout<HTMLDivElement>(steps.length);
 const content=<div className={`lesson-formation-steps${singleRow?' single-row-track':''}`} {...(singleRow?layout:{})}>{steps.map((item,i)=><div className="lesson-formation-step" key={i}><div className={`lesson-transformation${singleRow?' lesson-ja':''}`}><Japanese text={item.from}/><ArrowRight size={20} aria-label={t("menjadi","becomes")}/><Japanese text={item.to}/></div><p className="lesson-explanation"><LessonText text={item.note}/></p></div>)}</div>;
 return singleRow?<SequenceViewport scrollable={scrollable} label={t("Langkah pembentukan","Formation steps")}>{content}</SequenceViewport>:content;
}
