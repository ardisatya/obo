export type LearnMorphToken={surface_form:string;pos:string;pos_detail_1:string;basic_form:string};
export type LearnMorphTokenizer={tokenize:(source:string)=>LearnMorphToken[]};

/** Word boundaries from dictionary POS; source readings are never taken from the model. */
export function learnWordBoundaries(source:string,tokens:LearnMorphToken[]):Set<number>{
 const boundaries=new Set<number>();let cursor=0,previous:LearnMorphToken|undefined;
 for(const token of tokens){
  const start=source.indexOf(token.surface_form,cursor);if(start<0)throw Error('Pemisahan kata tidak cocok dengan teks sumber.');
  if(start>cursor){boundaries.add(cursor);boundaries.add(start);previous=undefined;}
  const verb=previous&&(previous.pos==='動詞'||previous.pos==='形容詞'||previous.pos==='助動詞');
  const aux=token.pos==='助動詞'&&!['です','だ','じゃ','や'].includes(token.basic_form)&&verb;
  const te=token.pos==='助詞'&&token.pos_detail_1==='接続助詞'&&['て','で'].includes(token.surface_form)&&verb;
  const progressive=token.pos==='動詞'&&token.pos_detail_1==='非自立'&&['いる','おる','ある'].includes(token.basic_form)&&previous&&['て','で'].includes(previous.surface_form);
  const suru=token.pos==='動詞'&&token.basic_form==='する'&&previous?.pos_detail_1==='サ変接続';
  const suffix=token.pos==='名詞'&&token.pos_detail_1==='接尾'&&previous?.pos==='名詞';
  const prefix=previous?.pos==='接頭詞';
  if(aux||te||progressive||suru||suffix||prefix)boundaries.delete(start);else boundaries.add(start);
  cursor=start+token.surface_form.length;boundaries.add(cursor);previous=token;
 }
 boundaries.add(source.length);return boundaries;
}
