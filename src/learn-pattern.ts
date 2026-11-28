/** Curated readings for canonical formula labels; source inventories stay untouched. */
const readings:Record<string,string>={
 時:'じ',分:'ふん',時点:'じてん',間接目的語:'かんせつもくてきご',頻度:'ひんど',何時:'なんじ',
 行:'い',来:'く',帰:'かえ',乗:'の',物:'もの',一緒:'いっしょ',起点:'きてん',到達点:'とうたつてん',主語:'しゅご',
 何人:'なんにん',人:'にん',形容詞:'けいようし',好:'す',嫌:'きら',選択:'せんたく',同意:'どうい',新情報:'しんじょうほう',
 一:'ひと',枚:'まい',本:'ほん',助数詞:'じょすうし',個:'こ',辞書形:'じしょけい',普通形:'ふつうけい',目的:'もくてき',
 前:'まえ',形:'けい',動詞:'どうし',上:'うえ',下:'した',中:'なか',後:'あと',右:'みぎ',左:'ひだり',隣:'となり',近:'ちか',場所:'ばしょ',
 進行:'しんこう',習慣:'しゅうかん',結果状態:'けっかじょうたい',理由:'りゆう',上手:'じょうず',下手:'へた',一番:'いちばん',推量:'すいりょう',
 逆接:'ぎゃくせつ',疑問文:'ぎもんぶん',全然:'ぜんぜん',何:'なに',誰:'だれ',否定:'ひてい',名前:'なまえ',
 始:'はじ',続:'つづ',終:'お',
};
export function grammarPatternWithReadings(pattern:string){
 return pattern.replace(/[\p{Script=Han}々]+/gu,(word:string,offset:number)=>{
  const following=pattern[offset+word.length];
  const reading=word==='後'&&following==='ろ'?'うし':word==='出'&&following==='す'?'だ':readings[word];
  return reading?`${word}[${reading}]`:word;
 });
}
