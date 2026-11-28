import {createContext,Fragment,useContext,useMemo} from 'react';
import {displayLearnText,learnFuriganaParts,type LearnScript} from './learn-script';
import {readableLearnText,learnTextLength} from './learn-reading-layout';
import {useLearnWords} from './learn-tokenizer';
export const LearnScriptContext=createContext<LearnScript>('kanji');
export const LearnObjectiveContext=createContext<string|undefined>(undefined);
/** Render the literal text and optional authored readings as React nodes. */
export function Japanese({text,objectiveId,reading}:{text:string;objectiveId?:string;reading?:string}){
 const script=useContext(LearnScriptContext);
 const contextId=useContext(LearnObjectiveContext);
 const {words,pending}=useLearnWords(displayLearnText(text,'kanji',objectiveId??contextId),script==='kana');
 const display=useMemo(()=>readableLearnText(text,script,objectiveId??contextId,words),[text,script,objectiveId,contextId,words]);
 const content=script==='furigana'?learnFuriganaParts(text,reading).map((part,index)=>part.reading
  ?<ruby key={index}>{part.base}<rt>{part.reading}</rt></ruby>
  :part.base):display;
 return <span lang="ja" className="learn-japanese" data-script={script} data-reading-length={learnTextLength(display)} aria-busy={pending||undefined}>{content}</span>;
}
/** Keep Indonesian prose in the UI font while rendering literal Japanese reading groups offline. */
function lessonRuns(text:string,objectiveId?:string){
 const runs=text.split(/((?:[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〆ヵヶ]+(?:\[[^\]]+\])?)+)/u);
 return <>{runs.map((run,index)=>index%2?<Japanese key={index} text={run} objectiveId={objectiveId}/>:run)}</>;
}
/** Only paired inline **bold** is interpreted; all other content remains text. */
export function LessonText({text,objectiveId}:{text:string;objectiveId?:string}){
 // Exact double-star pairs hug non-whitespace content; single stars stay text.
 // Consume multiline pairs whole, without borrowing later valid delimiters.
 const parts=text.split(/((?<!\*)\*\*(?![\s*])(?:[^*]|\*(?!\*))+?(?<!\s)\*\*(?!\*))/u);
 return <>{parts.map((part,index)=>index%2&&!/[\r\n]/u.test(part)&&part.slice(2,-2).trim()
  ?<strong className="learn-inline-strong" key={index}>{lessonRuns(part.slice(2,-2),objectiveId)}</strong>
  :<Fragment key={index}>{lessonRuns(part,objectiveId)}</Fragment>)}</>;
}
