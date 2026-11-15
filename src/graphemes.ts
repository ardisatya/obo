const japaneseGraphemes=new Intl.Segmenter('ja',{granularity:'grapheme'});
export const graphemes=(text:string)=>japaneseGraphemes.segment(text);
/** Canonical offsets remain UTF-16, including supplementary and combining characters. */
export function graphemeAt(text:string,offset:number){
  if(offset<0 || offset>=text.length)return null;
  for(const part of graphemes(text))if(part.index<=offset && offset<part.index+part.segment.length)return part;
  return null;
}
