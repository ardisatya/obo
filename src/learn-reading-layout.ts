import {displayLearnText,learnDisplayParts,type LearnScript} from './learn-script';
import {learnWordBoundaries,type LearnMorphToken} from './learn-morphology';
const japaneseWord=(text:string)=>/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々\d０-９]+$/u.test(text);

/** Dictionary word boundaries, with authored readings preserved exactly. */
export function readableLearnText(text:string,script:LearnScript,objectiveId?:string,words?:LearnMorphToken[]):string{
 const display=displayLearnText(text,script,objectiveId);if(script!=='kana'||!words)return display;
 const parts=learnDisplayParts(text,objectiveId),source=parts.map(part=>part.source).join('');
 if(parts.map(part=>part.display).join('')!==display)return display;
 const boundaries=learnWordBoundaries(source,words);let offset=0;
 // A source annotation is one authored reading, even if the model tokenizes
 // its kanji compound into several morphemes. Never split that reading.
 for(const part of parts){if(part.atomic)for(const boundary of boundaries)if(boundary>offset&&boundary<offset+part.source.length)boundaries.delete(boundary);offset+=part.source.length;}
 const tokens:{source:string;display:string}[]=[];let tokenSource='',tokenDisplay='',position=0;
 const flush=()=>{if(tokenSource){tokens.push({source:tokenSource,display:tokenDisplay});tokenSource='';tokenDisplay='';}};
 for(const part of parts){
  if(part.atomic){tokenSource+=part.source;tokenDisplay+=part.display;position+=part.source.length;if(boundaries.has(position))flush();}
  else for(const character of part.source){tokenSource+=character;tokenDisplay+=character;position+=character.length;if(boundaries.has(position))flush();}
 }
 flush();let result='',previous='';
 for(const token of tokens){if(japaneseWord(previous)&&japaneseWord(token.source))result+=' ';result+=token.display;previous=token.source;}
 return result;
}

export function learnTextLength(text:string):'short'|'long'|'very-long'{
 const longest=Math.max(0,...text.split(/\r?\n/u).map(line=>[...line.replace(/\s/gu,'')].length));
 return longest>=88?'very-long':longest>=40?'long':'short';
}
