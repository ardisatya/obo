import readings from './learn-kana-readings.json';
export type LearnScript='kanji'|'kana';
const dictionary:Record<string,string>=readings;
const escape=(text:string)=>text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const words=new RegExp(Object.keys(dictionary).sort((a,b)=>b.length-a.length).map(escape).join('|'),'gu');
// Bare references in these objectives discuss a counter or the irregular negative stem.
// Longer contextual phrases and explicit source annotations still take precedence.
const objectiveReadings:Record<string,Record<string,string>>={
 G039:{人:'にん'},G056:{人:'にん'},G057:{人:'にん'},G058:{人:'にん'},
 G087:{来:'こ'},G088:{来:'こ'},
};

/** Literal offline display conversion. Authored readings outrank contextual fallback words. */
export function displayLearnText(text:string,script:LearnScript,objectiveId?:string):string{
 const plain=text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,(_,base:string,reading:string)=>script==='kana'?reading:base);
 return script==='kana'?plain.replace(words,word=>objectiveReadings[objectiveId??'']?.[word]??dictionary[word]):plain;
}

export type LearnDisplayPart={source:string;display:string;atomic:boolean};
/** Keep kana anchors visible so a contextual reading cannot swallow は/の/です. */
export function learnReadingParts(source:string,display:string):LearnDisplayPart[]{
 const chunks=source.match(/[\p{Script=Han}々〆ヵヶ]+|[^\p{Script=Han}々〆ヵヶ]+/gu)??[];
 const han=(value:string)=>/^[\p{Script=Han}々〆ヵヶ]+$/u.test(value);
 const matched=display.match(new RegExp('^'+chunks.map(chunk=>han(chunk)?'(.+?)':escape(chunk)).join('')+'$','u'));
 if(!matched)return [{source,display,atomic:true}];
 let index=1;return chunks.map(chunk=>({source:chunk,display:han(chunk)?matched[index++]:chunk,atomic:han(chunk)}));
}
/** Source-to-reading pieces let layout add breaks without splitting a reading. */
export function learnDisplayParts(text:string,objectiveId?:string):LearnDisplayPart[]{
 const parts:LearnDisplayPart[]=[];
 const plain=(value:string)=>{
  let at=0;
  for(const match of value.matchAll(words)){
   if(match.index!>at)parts.push({source:value.slice(at,match.index),display:value.slice(at,match.index),atomic:false});
   parts.push(...learnReadingParts(match[0],objectiveReadings[objectiveId??'']?.[match[0]]??dictionary[match[0]]));at=match.index!+match[0].length;
  }
  if(at<value.length)parts.push({source:value.slice(at),display:value.slice(at),atomic:false});
 };
 let at=0;
 for(const match of text.matchAll(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu)){
  plain(text.slice(at,match.index));parts.push({source:match[1],display:match[2],atomic:true});at=match.index!+match[0].length;
 }
 plain(text.slice(at));return parts;
}
