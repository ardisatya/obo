export const MONDAI_LABELS = {
  kanjiReading: { id: '問題1 · Bacaan Kanji (漢字読み)', en: 'Mondai 1 · Kanji Reading (漢字読み)' },
  orthography: { id: '問題2 · Penulisan Kanji/Katakana (表記)', en: 'Mondai 2 · Orthography (表記)' },
  contextVocab: { id: '問題3 · Kosakata dalam Konteks (文脈規定)', en: 'Mondai 3 · Context Vocabulary (文脈規定)' },
  paraphrase: { id: '問題4 · Persamaan Makna (言い換え類義)', en: 'Mondai 4 · Paraphrase & Synonyms (言い換え類義)' },
  wordUsage: { id: '問題5 · Pemakaian Kata (用法)', en: 'Mondai 5 · Word Usage (用法)' },
  grammarMcq: { id: '問題1 · Tata Bahasa Kalimat (文の文法1)', en: 'Mondai 1 · Sentence Grammar (文の文法1)' },
  starOrder: { id: '問題2 · Susun Kalimat ★ (文の文法2)', en: 'Mondai 2 · Sentence Assembly ★ (文の文法2)' },
  cloze: { id: '問題3 · Tata Bahasa Wacana (文章の文法)', en: 'Mondai 3 · Passage Grammar / Cloze (文章の文法)' },
  readingShort: { id: '問題4 · Membaca Pendek (内容理解・短文)', en: 'Mondai 4 · Short Reading (内容理解・短文)' },
  readingMedium: { id: '問題5 · Membaca Menengah (内容理解・中文)', en: 'Mondai 5 · Medium Reading (内容理解・中文)' },
  readingLong: { id: '問題6 · Membaca Panjang (内容理解・長文)', en: 'Mondai 6 · Long Reading (内容理解・長文)' },
  readingInfo: { id: '問題6 · Pencarian Informasi (情報検索)', en: 'Mondai 6 · Information Retrieval (情報検索)' },
  readingInfoN3: { id: '問題7 · Pencarian Informasi (情報検索)', en: 'Mondai 7 · Information Retrieval (情報検索)' },
  listeningTask: { id: '問題1 · Pemahaman Tugas (課題理解)', en: 'Mondai 1 · Task-Based Listening (課題理解)' },
  listeningPoint: { id: '問題2 · Pemahaman Poin (ポイント理解)', en: 'Mondai 2 · Point Comprehension (ポイント理解)' },
  listeningGist: { id: '問題3 · Pemahaman Intisari (概要理解)', en: 'Mondai 3 · Summary / Gist Comprehension (概要理解)' },
  listeningUtterance: { id: '問題3 · Ekspresi Ucapan (発話表現)', en: 'Mondai 3 · Utterance Expressions (発話表現)' },
  listeningUtteranceN3: { id: '問題4 · Ekspresi Ucapan (発話表現)', en: 'Mondai 4 · Utterance Expressions (発話表現)' },
  listeningResponse: { id: '問題4 · Respons Cepat (即時応答)', en: 'Mondai 4 · Quick Response (即時応答)' },
  listeningResponseN3: { id: '問題5 · Respons Cepat (即時応答)', en: 'Mondai 5 · Quick Response (即時応答)' },
};

export function makeSections({ mojiSec, bunpouSec, choukaiSec, level = 'N5' }) {
  const isN3 = level === 'N3';
  const isN4 = level === 'N4';
  return [
    {
      code: 'moji_goi',
      titleJa: '言語知識（文字・語彙）',
      title: { id: 'Seksi 1 · Kanji & Kosakata', en: 'Section 1 · Vocabulary & Kanji' },
      description: isN3 || isN4
        ? {
            id: '5 Mondai resmi: bacaan kanji, penulisan kata, kosakata konteks, persamaan makna, dan pemakaian kata (用法).',
            en: '5 official Mondai: kanji reading, orthography, contextual vocabulary, paraphrase, and word usage (用法).',
          }
        : {
            id: '4 Mondai resmi: bacaan kanji, penulisan kata, pemilihan kosakata dalam konteks, dan persamaan makna.',
            en: '4 official Mondai: kanji readings, orthography, contextual vocabulary, and paraphrases.',
          },
      durationSec: mojiSec,
    },
    {
      code: 'bunpou_dokkai',
      titleJa: '言語知識（文法）・読解',
      title: { id: 'Seksi 2 · Tata Bahasa & Membaca', en: 'Section 2 · Grammar & Reading' },
      description: isN3
        ? {
            id: '7 Mondai resmi: tata bahasa kalimat, susun ★, rumpang wacana, bacaan pendek, menengah, panjang (長文), dan pencarian informasi.',
            en: '7 official Mondai: sentence grammar, ★ assembly, cloze, short, medium, long reading (長文), and information retrieval.',
          }
        : {
            id: '6 Mondai resmi: tata bahasa kalimat, susun kalimat ★, rumpang wacana, dan pemahaman bacaan autentik.',
            en: '6 official Mondai: sentence grammar, ★ sentence assembly, cloze passage, and authentic reading passages.',
          },
      durationSec: bunpouSec,
    },
    {
      code: 'choukai',
      titleJa: '聴解',
      title: { id: 'Seksi 3 · Mendengarkan', en: 'Section 3 · Listening' },
      description: isN3
        ? {
            id: 'Audio diputar 1× per soal pada kecepatan standar (1,0×) mencakup 5 Mondai resmi JLPT N3 termasuk 概要理解.',
            en: 'Audio plays once per question at standard speed (1.0×) across all 5 official JLPT N3 Mondai including Gist Comprehension.',
          }
        : {
            id: 'Audio diputar 1× per soal pada kecepatan standar (1,0×) mencakup 4 Mondai resmi JLPT.',
            en: 'Audio plays once per question at standard speed (1.0×) across all 4 official JLPT Mondai.',
          },
      durationSec: choukaiSec,
    },
  ];
}
