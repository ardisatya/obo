export const MONDAI_LABELS={
 kanjiReading:{id:'問題1 · Bacaan Kanji (漢字読み)',en:'Mondai 1 · Kanji Reading (漢字読み)'},
 orthography:{id:'問題2 · Penulisan Kanji/Katakana (表記)',en:'Mondai 2 · Orthography (表記)'},
 contextVocab:{id:'問題3 · Kosakata dalam Konteks (文脈規定)',en:'Mondai 3 · Context Vocabulary (文脈規定)'},
 paraphrase:{id:'問題4 · Persamaan Makna (言い換え類義)',en:'Mondai 4 · Paraphrase & Synonyms (言い換え類義)'},
 wordUsage:{id:'問題5 · Pemakaian Kata (用法)',en:'Mondai 5 · Word Usage (用法)'},
 grammarMcq:{id:'問題1 · Tata Bahasa Kalimat (文の文法1)',en:'Mondai 1 · Sentence Grammar (文の文法1)'},
 starOrder:{id:'問題2 · Susun Kalimat ★ (文の文法2)',en:'Mondai 2 · Sentence Assembly ★ (文の文法2)'},
 cloze:{id:'問題3 · Tata Bahasa Wacana (文章の文法)',en:'Mondai 3 · Passage Grammar / Cloze (文章の文法)'},
 readingShort:{id:'問題4 · Membaca Pendek (内容理解・短文)',en:'Mondai 4 · Short Reading (内容理解・短文)'},
 readingMedium:{id:'問題5 · Membaca Menengah (内容理解・中文)',en:'Mondai 5 · Medium Reading (内容理解・中文)'},
 readingInfo:{id:'問題6 · Pencarian Informasi (情報検索)',en:'Mondai 6 · Information Retrieval (情報検索)'},
 listeningTask:{id:'問題1 · Pemahaman Tugas (課題理解)',en:'Mondai 1 · Task-Based Listening (課題理解)'},
 listeningPoint:{id:'問題2 · Pemahaman Poin (ポイント理解)',en:'Mondai 2 · Point Comprehension (ポイント理解)'},
 listeningUtterance:{id:'問題3 · Ekspresi Ucapan (発話表現)',en:'Mondai 3 · Utterance Expressions (発話表現)'},
 listeningResponse:{id:'問題4 · Respons Cepat (即時応答)',en:'Mondai 4 · Quick Response (即時応答)'},
};

export function makeSections({mojiSec,bunpouSec,choukaiSec}){
 return [
  {
   code:'moji_goi',
   titleJa:'言語知識（文字・語彙）',
   title:{id:'Seksi 1 · Kanji & Kosakata',en:'Section 1 · Vocabulary & Kanji'},
   description:{id:'Bacaan kanji, penulisan kata, pemilihan kosakata dalam konteks, dan persamaan makna.',en:'Kanji readings, orthography, contextual vocabulary, and paraphrases.'},
   durationSec:mojiSec,
  },
  {
   code:'bunpou_dokkai',
   titleJa:'言語知識（文法）・読解',
   title:{id:'Seksi 2 · Tata Bahasa & Membaca',en:'Section 2 · Grammar & Reading'},
   description:{id:'Tata bahasa kalimat, susun kalimat ★, rumpang wacana, dan pemahaman bacaan autentik.',en:'Sentence grammar, ★ sentence assembly, cloze passage, and authentic reading passages.'},
   durationSec:bunpouSec,
  },
  {
   code:'choukai',
   titleJa:'聴解',
   title:{id:'Seksi 3 · Mendengarkan',en:'Section 3 · Listening'},
   description:{id:'Audio diputar 1× per soal pada kecepatan standar (1,0×) mencakup 4 Mondai resmi JLPT.',en:'Audio plays once per question at standard speed (1.0×) across all 4 official JLPT Mondai.'},
   durationSec:choukaiSec,
  },
 ];
}
