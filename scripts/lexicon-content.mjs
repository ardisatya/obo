export const LEXICON_VERSION='1.1.0';
const required=(value,label)=>{if(typeof value!=='string'||!value.trim()||/\uFFFD|\?\?|TODO|PLACEHOLDER|<[^>]+>/u.test(value))throw Error('Materi tidak valid: '+label);};
/** Lexicon stays in literal Kanji mode; legacy reading annotations remain optional. */
function validateLexiconText(text,label){
 required(text,label);
 const plain=text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu,'');
 if(/[\[\]<>]/u.test(plain))throw Error('Anotasi lexicon tidak valid: '+label+' — '+text);
}
export function compileLexicon(inventory,authored){
 if(!Array.isArray(authored.readyUnits)||!authored.readyUnits.length||new Set(authored.readyUnits).size!==authored.readyUnits.length||authored.readyUnits.some(id=>!inventory.units.some(u=>u.id===id)))throw Error('Unit materi tidak valid');
 const items=[];
 for(const track of ['vocabulary','kanji']){
  const originals=inventory[track].filter(item=>authored.readyUnits.includes(item.unitId)),entries=authored[track];
  if(!Array.isArray(entries)||entries.length!==originals.length||new Set(entries.map(x=>x.id)).size!==entries.length)throw Error('Cakupan materi tidak lengkap: '+track);
  for(const original of originals){
   const entry=entries.find(x=>x.id===original.id);if(!entry)throw Error('Materi tidak ditemukan: '+original.id);
   required(entry.meaning,entry.id);validateLexiconText(entry.usage,entry.id+' usage');
   const count=track==='kanji'?2:1;if(entry.examples?.length!==count)throw Error('Contoh tidak lengkap: '+entry.id);
   for(const e of entry.examples){validateLexiconText(e.ja,entry.id+' example');required(e.translation,entry.id+' translation');if(track==='kanji'){required(e.word,entry.id+' word');required(e.reading,entry.id+' reading');if(!/^[\p{Script=Hiragana}\p{Script=Katakana}ー・\s]+$/u.test(e.reading))throw Error('Bacaan contoh tidak valid: '+entry.id);if(!e.word.includes(original.character))throw Error('Contoh bukan karakter sasaran');}}
   if(entry.questions?.length!==2)throw Error('Perlu dua soal: '+entry.id);
   const questions=entry.questions.map((q,i)=>{
    validateLexiconText(q.prompt,entry.id+' prompt');if(typeof q.stem!=='string')throw Error('Stem tidak valid');if(q.stem)validateLexiconText(q.stem,entry.id+' stem');
    if(q.options?.length!==4||new Set(q.options).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3||q.feedback?.length!==4||new Set(q.feedback).size!==4)throw Error('Pilihan/feedback tidak valid: '+entry.id);
    q.options.forEach(text=>validateLexiconText(text,entry.id+' option'));q.feedback.forEach(text=>validateLexiconText(text,entry.id+' feedback'));
    return {id:`${entry.id}-Q${i+1}`,prompt:q.prompt,stem:q.stem,skill:i===0?'meaning':'application',...(q.hideFurigana?{hideFurigana:true}:{}),options:q.options.map((text,n)=>({id:'abcd'[n],text})),correctOptionId:'abcd'[q.answer],explanation:q.feedback[q.answer],optionFeedback:Object.fromEntries(q.feedback.map((text,n)=>['abcd'[n],text]))};
   });
   items.push({id:entry.id,unitId:original.unitId,track,term:track==='kanji'?original.character:original.term,reading:track==='kanji'?'':original.reading,sourceMeaningEn:original.meaningEn,meaning:entry.meaning,usage:entry.usage,examples:entry.examples,...(track==='kanji'?{on:original.on,kun:original.kun}:{}),questions});
  }
 }
 return {version:LEXICON_VERSION,courseId:inventory.courseId,sourceSha256:inventory.source.sha256,readyUnits:authored.readyUnits,items};
}
