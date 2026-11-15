import {readFile,writeFile} from 'node:fs/promises';
import {loadAuthoredLessons} from './learn-sources.mjs';

// Display-only words/readings, never question keys or a generated lesson explanation.
// Run deliberately after checking new unannotated references; not part of publishing.
const lessons=await loadAuthoredLessons(),candidates=new Map();
const strings=value=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
const add=(word,reading)=>{const values=candidates.get(word)??new Set();values.add(reading);candidates.set(word,values);};
for(const lesson of lessons)for(const text of strings(lesson)){
 for(const match of text.matchAll(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu))add(match[1],match[2]);
 // Preserve inflection and katakana prefixes: 来ます vs 来ない, アメリカ人, etc.
 for(const match of text.matchAll(/([\p{Script=Katakana}ー]*)([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]([\p{Script=Hiragana}\p{Script=Katakana}ー]*)/gu)){
  if(match[1]||match[4])add(match[1]+match[2]+match[4],match[1]+match[3]+match[4]);
 }
}
const published=JSON.parse(await readFile('resources/learn/n5.json','utf8'));
for(const word of published.vocabulary)if(/\p{Script=Han}/u.test(word.term)&&!candidates.has(word.term))add(word.term,word.reading);
const readings=Object.fromEntries([...candidates].filter(([,values])=>values.size===1).map(([word,values])=>[word,[...values][0]]));
// Wrong-reading distractors can make a word's authored candidates ambiguous.
// The source vocabulary supplies its default for unannotated references only;
// explicit correct/incorrect annotations still win in displayLearnText.
for(const word of published.vocabulary)if(/\p{Script=Han}/u.test(word.term)&&!readings[word.term])readings[word.term]=word.reading;
// Explicit defaults/compounds for unannotated prose only. Inline annotations always win,
// including intentionally incorrect readings in answer options. Keep these contextual.
const contextReadings={
 人:'ひと',本:'ほん',母:'はは',分:'ふん',四時:'よじ',二人:'ふたり',
 今:'いま',語:'ご',子供:'こども',
 // Technical labels also occur unannotated inside authored explanation/feedback.
 // Prefer whole compounds so partial matches cannot turn 普通形 into mixed script.
 形:'けい',形容詞:'けいようし',辞書形:'じしょけい',普通形:'ふつうけい',名詞:'めいし',遅れました:'おくれました',
 選択:'せんたく',同意:'どうい',新情報:'しんじょうほう',助数詞:'じょすうし',
 目的:'もくてき',動詞:'どうし',進行:'しんこう',結果状態:'けっかじょうたい',
 推量:'すいりょう',逆接:'ぎゃくせつ',疑問文:'ぎもんぶん',否定:'ひてい',
 一:'いち',二:'に',三:'さん',四:'よん',後:'あと',来:'く',何:'なに',出:'で',
 間:'かん',回:'かい',乗:'の',東京:'とうきょう',博物館:'はくぶつかん',
 九日:'ここのか',二日:'ふつか',六日:'むいか',四枚:'よんまい',
 七時三十分:'しちじさんじゅっぷん',七時半:'しちじはん',午前七時半:'ごぜんしちじはん',
 九時一分:'くじいっぷん',一時九分:'いちじきゅうふん',九時間:'くじかん',
 三時間:'さんじかん',夜九時:'よるくじ',六回:'ろっかい',六日間:'むいかかん',
 十二時間:'じゅうにじかん',五時間:'ごじかん',五回:'ごかい',何時間:'なんじかん',
 分か:'わか',来ま:'きま',来な:'こな',来て:'きて',来た:'きた',来る:'くる',後ろ:'うしろ',
};
Object.assign(readings,contextReadings);
const escape=text=>text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const lookup=new RegExp(Object.keys(readings).sort((a,b)=>b.length-a.length).map(escape).join('|'),'gu');
const used=new Set(Object.keys(contextReadings));
for(const word of Object.keys(readings))if(/\p{Script=Katakana}/u.test(word))used.add(word);
const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
for(const text of strings([lessons,published.objectives,inventory.grammar])){
 const plain=text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,(_,base,reading)=>reading);
 for(const match of plain.matchAll(lookup))used.add(match[0]);
}
const result=Object.fromEntries(Object.entries(readings).filter(([word])=>used.has(word)).sort(([a],[b])=>a.localeCompare(b)));
await writeFile('src/learn-kana-readings.json',JSON.stringify(result,null,2)+'\n');
console.log(`Learn display readings: ${Object.keys(result).length} words/contextual forms; no answer keys.`);
