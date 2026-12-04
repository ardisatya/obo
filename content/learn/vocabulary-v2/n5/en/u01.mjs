// Obo Vocabulary v2 • JLPT N5 • Unit 01 (English)
const q = (prompt, stem, options, answer, feedback, extra = {}) => ({ prompt, stem, options, answer, feedback, ...extra });

export default [
  {
    id: 'V001',
    meaning: 'I; me',
    usage: 'Neutral first-person pronoun safe in both polite and everyday speech. In natural Japanese, 私[わたし] is frequently omitted once the speaker is clear from context.',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'わたし', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '私[わたし]は〜です', translation: 'I am ~' },
        { ja: '私[わたし]の名前[なまえ]', translation: 'my name' },
      ],
      trap: {
        wrong: '私[わたし]はリナです。私[わたし]は学生[がくせい]です。',
        right: '私[わたし]はリナです。学生[がくせい]です。',
        note: 'Repeating 私[わたし]は in every sentence sounds stiff. Establish the topic once, then drop it.',
      },
    },
    examples: [
      { context: 'Introduction', ja: '私[わたし]はリナです。よろしくお願[ねが]いします。', translation: 'I am Rina. Nice to meet you.' },
      { context: 'Possession', ja: 'これは私[わたし]の辞書[じしょ]です。', translation: 'This is my dictionary.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '私[わたし]', ['わたし', 'あなた', 'かれ', 'ひと'], 0,
        ['Correct! 私 is read わたし (or わたくし in very formal speech).', 'あなた refers to the listener.', 'かれ means "he" (彼).', 'ひと is the reading of 人 (person).'],
        { hideFurigana: true, skill: 'form' }),
      q('Complete the sentence showing that the book belongs to the speaker.', 'あの本[ほん]は（　）のです。', ['あなた', '私[わたし]', 'あの人[ひと]', '誰[だれ]'], 1,
        ['あなた would mean "yours", not the speaker’s.', 'Correct! 私[わたし]の means "mine".', 'あの人[ひと] refers to a third person.', '誰[だれ] asks "who".'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V002',
    meaning: 'you',
    usage: 'Second-person pronoun referring to the listener. In Japan, calling someone あなた once you know their name can sound distant or blunt — use (Name)+さん instead.',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'あな↓た', downstep: 2, label: 'Nakadaka [2]' },
      collocations: [
        { ja: 'あなたの名前[なまえ]', translation: 'your name' },
        { ja: 'あなたは〜ですか', translation: 'are you ~?' },
      ],
      trap: {
        wrong: '田中[たなか]さん、あなたは学生[がくせい]ですか。',
        right: '田中[たなか]さんは学生[がくせい]ですか。',
        note: 'Once you know the listener’s name (e.g., 田中[たなか]さん), use their name instead of あなた.',
      },
    },
    examples: [
      { context: 'General question', ja: 'あなたは学生[がくせい]ですか。', translation: 'Are you a student?' },
      { context: 'Questionnaire / form', ja: 'あなたの国[くに]はどちらですか。', translation: 'Which country are you from?' },
    ],
    questions: [
      q('Who does this pronoun refer to?', 'あなた', ['the speaker', 'the listener', 'a distant third person', 'a family member'], 1,
        ['The speaker is 私[わたし].', 'Correct! あなた refers to the person being spoken to.', 'A distant third person is あの人[ひと].', 'It is not restricted to family members.'],
        { skill: 'meaning' }),
      q('Choose the most natural way to ask Tanaka if they are a company employee.', '（　）は会社員[かいしゃいん]ですか。', ['あなた', '田中[たなか]さん', '私[わたし]', '誰[だれ]'], 1,
        ['Using あなた when you already know their name sounds unnatural in Japanese.', 'Correct! Using their name + さん is polite and natural.', '私[わたし] refers to yourself.', '誰[だれ] asks "who", which does not fit this question.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V003',
    meaning: 'that person',
    usage: 'Points to a third person away from both speakers, or a specific person both know. The politer counterpart is あの方[かた].',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'あのひと', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'あの人[ひと]は誰[だれ]ですか', translation: 'who is that person?' },
        { ja: 'あの人[ひと]は〜さんです', translation: 'that person is ~' },
      ],
      nuance: [
        { compareTerm: 'あの方[かた]', compareReading: 'あのかた', diff: 'Politer, more respectful form of あの人[ひと] used for teachers, superiors, or guests.' },
      ],
    },
    examples: [
      { context: 'Conversation', ja: 'あの人[ひと]は日本語[にほんご]の先生[せんせい]です。', translation: 'That person is a Japanese teacher.' },
      { context: 'Asking identity', ja: 'すみません、あの人[ひと]は誰[だれ]ですか。', translation: 'Excuse me, who is that person?' },
    ],
    questions: [
      q('Choose the correct reading for this expression.', 'あの人[ひと]', ['あのじん', 'あのひと', 'あのにん', 'あのかた'], 1,
        ['じん is used for nationality suffixes like 日本人[にほんじん].', 'Correct! 人 by itself is read ひと.', 'にん is used in counters and certain compounds.', 'かた is the reading of 方, not 人.'],
        { hideFurigana: true, skill: 'form' }),
      q('You point to a guest across the lobby. Complete the introduction.', '（　）はイギリスから来[き]ました。', ['名前[なまえ]', '仕事[しごと]', 'あの人[ひと]', '学校[がっこう]'], 2,
        ['名前[なまえ] means name, not a person.', '仕事[しごと] means work.', 'Correct! あの人[ひと] refers to the person across the room.', '学校[がっこう] means school.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V004',
    meaning: 'Japan',
    usage: 'The name of Japan. Everyday speech usually uses にほん; にっぽん is also used, especially in formal announcements, sports, or for emphasis.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'にほ↓ん', downstep: 2, label: 'Odaka [2]' },
      collocations: [
        { ja: '日本[にほん]から来[き]ました', translation: 'came from Japan' },
        { ja: '日本[にほん]の大学[だいがく]', translation: 'university in Japan' },
      ],
      nuance: [
        { compareTerm: '日本語[にほんご]', compareReading: 'にほんご', diff: 'Add 語[ご] for the Japanese language.' },
        { compareTerm: '日本人[にほんじん]', compareReading: 'にほんじん', diff: 'Add 人[じん] for a Japanese person.' },
      ],
    },
    examples: [
      { context: 'Origin', ja: '私[わたし]は日本[にほん]から来[き]ました。', translation: 'I came from Japan.' },
      { context: 'Location', ja: '兄[あに]は日本[にほん]で働[はたら]いています。', translation: 'My older brother works in Japan.' },
    ],
    questions: [
      q('Choose the standard everyday reading for this country name.', '日本[にほん]', ['にちほん', 'にほん', 'ひもと', 'にほんじん'], 1,
        ['にちほん is not a reading of Japan.', 'Correct! 日本 is read にほん (or にっぽん).', 'Reading each character separately produces the wrong reading.', 'にほんじん means a Japanese person (日本人).'],
        { hideFurigana: true, skill: 'form' }),
      q('Complete the sentence about living in Japan next year.', '来年[らいねん]、（　）に住[す]みます。', ['中国[ちゅうごく]', '韓国[かんこく]', '日本[にほん]', 'アメリカ'], 2,
        ['中国[ちゅうごく] means China.', '韓国[かんこく] means South Korea.', 'Correct! 日本[にほん] means Japan.', 'アメリカ means the United States.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V005',
    meaning: 'Japanese person',
    usage: 'The pattern (Country) + 人[じん] expresses nationality. Here 人 is always read じん, never ひと.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'にほんじ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '日本人[にほんじん]の友達[ともだち]', translation: 'a Japanese friend' },
        { ja: '日本人[にほんじん]です', translation: 'is Japanese' },
      ],
      trap: {
        wrong: 'にほんひと',
        right: 'にほんじん',
        note: 'The nationality suffix 人 is always read じん (e.g., インドネシア人[じん], アメリカ人[じん]), not ひと.',
      },
    },
    examples: [
      { context: 'Identity', ja: '田中[たなか]さんは日本人[にほんじん]です。', translation: 'Tanaka is Japanese.' },
      { context: 'Conversation', ja: '日本人[にほんじん]の友達[ともだち]がたくさんいます。', translation: 'I have many Japanese friends.' },
    ],
    questions: [
      q('How is the word for "Japanese person" read?', '日本人[にほんじん]', ['にほんひと', 'にほんにん', 'にほんじん', 'にちほんじん'], 2,
        ['The nationality suffix uses じん, not ひと.', 'にん is not used for nationalities.', 'Correct! 日本人 is read にほんじん.', '日本 is read にほん, not にちほん.'],
        { hideFurigana: true, skill: 'form' }),
      q('Teacher Sato is Japanese. Complete the sentence.', '佐藤[さとう]先生[せんせい]は（　）です。', ['日本[にほん]', '外国人[がいこくじん]', '国[くに]', '日本人[にほんじん]'], 3,
        ['日本[にほん] is the country, not a person.', '外国人[がいこくじん] means foreigner in general.', '国[くに] means country.', 'Correct! 日本人[にほんじん] states Japanese nationality.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V006',
    meaning: 'foreigner',
    usage: 'A person from another country relative to the country being discussed (in Japan, a non-Japanese national). Does not name a specific nationality.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がいこくじ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '外国人[がいこくじん]の学生[がくせい]', translation: 'foreign student' },
        { ja: '外国人[がいこくじん]旅行者[りょこうしゃ]', translation: 'foreign traveler' },
      ],
    },
    examples: [
      { context: 'Campus', ja: 'この大学[だいがく]には外国人[がいこくじん]の学生[がくせい]が多[おお]いです。', translation: 'There are many foreign students at this university.' },
      { context: 'City', ja: '駅[えき]で外国人[がいこくじん]に道[みち]を聞[き]かれました。', translation: 'A foreigner asked me for directions at the station.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '外国人[がいこくじん]', ['そとくにひと', 'がいこくひと', 'がいこくじん', 'かいこくじん'], 2,
        ['This compound uses the on-readings がい・こく・じん.', 'The nationality suffix 人 is read じん.', 'Correct! 外国人 is read がいこくじん.', '外 starts with the voiced syllable がい, not かい.'],
        { hideFurigana: true, skill: 'form' }),
      q('Choose the phrase meaning "a foreign teacher".', '', ['外国人[がいこくじん]の先生[せんせい]', '日本[にほん]の学校[がっこう]', '先生[せんせい]の名前[なまえ]', '国[くに]の仕事[しごと]'], 0,
        ['Correct! 外国人[がいこくじん]の先生[せんせい] means a foreign teacher.', 'This means a school in Japan.', 'This means the teacher’s name.', 'This means a country’s job.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V007',
    meaning: 'United States',
    usage: 'Katakana name commonly used for the United States in everyday Japanese. Add 人[じん] for an American person: アメリカ人[じん].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'アメリカ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'アメリカから来[き]ました', translation: 'came from the United States' },
        { ja: 'アメリカ人[じん]', translation: 'American person' },
      ],
    },
    examples: [
      { context: 'Introduction', ja: 'マイクさんはアメリカから来[き]ました。', translation: 'Mike came from the United States.' },
      { context: 'Plans', ja: '来年[らいねん]、アメリカへ留学[りゅうがく]します。', translation: 'Next year I will study abroad in the United States.' },
    ],
    questions: [
      q('Which country does this katakana word refer to?', 'アメリカ', ['United Kingdom', 'Indonesia', 'United States', 'South Korea'], 2,
        ['The United Kingdom is イギリス.', 'Indonesia is インドネシア.', 'Correct! アメリカ normally refers to the United States.', 'South Korea is 韓国[かんこく].'],
        { skill: 'meaning' }),
      q('John is American. Complete the sentence.', 'ジョンさんは（　）人[じん]です。', ['イギリス', 'インドネシア', 'アメリカ', '日本[にほん]'], 2,
        ['イギリス means the UK.', 'インドネシア means Indonesia.', 'Correct! アメリカ人[じん] means an American.', '日本[にほん] means Japan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V008',
    meaning: 'United Kingdom; Britain',
    usage: 'Common katakana name for the UK (originally from Portuguese "Inglês"). Note that the English language is 英語[えいご], not イギリス語.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'イギリス', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'イギリスから来[き]ました', translation: 'came from the UK' },
        { ja: 'イギリス人[じん]', translation: 'British person' },
      ],
      trap: {
        wrong: 'イギリス語[ご]',
        right: '英語[えいご]',
        note: 'The country is イギリス, but the English language is always 英語[えいご].',
      },
    },
    examples: [
      { context: 'Origin', ja: 'エマさんはイギリスから来[き]ました。', translation: 'Emma came from the UK.' },
      { context: 'Travel', ja: '夏休[なつやす]みにイギリスへ行[い]きたいです。', translation: 'I want to go to the UK during summer vacation.' },
    ],
    questions: [
      q('What does this word mean?', 'イギリス', ['United Kingdom', 'United States', 'China', 'Indonesia'], 0,
        ['Correct! イギリス means the United Kingdom.', 'The United States is アメリカ.', 'China is 中国[ちゅうごく].', 'Indonesia is インドネシア.'],
        { skill: 'meaning' }),
      q('Choose the sentence stating someone is from the UK.', '', ['アメリカ出身[しゅっしん]です。', 'イギリス出身[しゅっしん]です。', '韓国[かんこく]出身[しゅっしん]です。', '中国[ちゅうごく]出身[しゅっしん]です。'], 1,
        ['This states the United States.', 'Correct! This states origin from the UK.', 'This states South Korea.', 'This states China.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V009',
    meaning: 'China',
    usage: 'Country name for China, read ちゅうごく. Watch the long vowel ちゅう and the voiced reading ごく.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'ちゅ↓うごく', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '中国[ちゅうごく]語[ご]', translation: 'Chinese language' },
        { ja: '中国[ちゅうごく]料理[りょうり]', translation: 'Chinese cuisine' },
      ],
      trap: {
        wrong: 'ちゅごく / ちゅうこく',
        right: 'ちゅうごく',
        note: 'Keep the long vowel ちゅう and remember 国 voices to ごく here.',
      },
    },
    examples: [
      { context: 'Origin', ja: 'ワンさんは中国[ちゅうごく]から来[き]ました。', translation: 'Wang came from China.' },
      { context: 'Food', ja: '私[わたし]は中国[ちゅうごく]料理[りょうり]が好[す]きです。', translation: 'I like Chinese food.' },
    ],
    questions: [
      q('Choose the correct reading for this country name.', '中国[ちゅうごく]', ['ちゅごく', 'ちゅうこく', 'ちゅうごく', 'なかぐに'], 2,
        ['The first syllable has a long vowel ちゅう.', '国 is voiced as ごく in this word.', 'Correct! 中国 is read ちゅうごく.', 'This country name uses on-readings, not kun-readings.'],
        { hideFurigana: true, skill: 'form' }),
      q('Complete the sentence about studying Chinese at university.', '大学[だいがく]で（　）語[ご]を勉強[べんきょう]しています。', ['日本[にほん]', '韓国[かんこく]', '中国[ちゅうごく]', 'インドネシア'], 2,
        ['日本語[にほんご] is Japanese.', '韓国語[かんこくご] is Korean.', 'Correct! 中国語[ちゅうごくご] is Chinese.', 'インドネシア語[ご] is Indonesian.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V010',
    meaning: 'South Korea',
    usage: 'Country name for South Korea, read かんこく. Unlike 中国[ちゅうごく], 国 stays unvoiced as こく.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'か↓んこく', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '韓国[かんこく]語[ご]', translation: 'Korean language' },
        { ja: '韓国[かんこく]の音楽[おんがく]', translation: 'Korean music' },
      ],
    },
    examples: [
      { context: 'Origin', ja: 'キムさんは韓国[かんこく]から来[き]ました。', translation: 'Kim came from South Korea.' },
      { context: 'Hobbies', ja: '妹[いもうと]は韓国[かんこく]のドラマをよく見[み]ます。', translation: 'My younger sister often watches Korean dramas.' },
    ],
    questions: [
      q('Choose the correct reading for this country name.', '韓国[かんこく]', ['かんごく', 'かんこく', 'からくに', 'ちゅうごく'], 1,
        ['In 韓国, 国 remains unvoiced as こく.', 'Correct! 韓国 is read かんこく.', 'This is not the modern name of South Korea.', 'ちゅうごく is China (中国).'],
        { hideFurigana: true, skill: 'form' }),
      q('Your friend is South Korean. Complete the sentence.', '友達[ともだち]は（　）人[じん]です。', ['韓国[かんこく]', '中国[ちゅうごく]', '日本[にほん]', 'アメリカ'], 0,
        ['Correct! 韓国人[かんこくじん] means a South Korean person.', '中国人[ちゅうごくじん] means a Chinese person.', '日本人[にほんじん] means a Japanese person.', 'アメリカ人[じん] means an American.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V011',
    meaning: 'Indonesia',
    usage: 'Country name written in katakana. Add 人[じん] for an Indonesian person and 語[ご] for the Indonesian language.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'インドネ↓シア', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'インドネシア人[じん]', translation: 'Indonesian person' },
        { ja: 'インドネシア語[ご]', translation: 'Indonesian language' },
      ],
    },
    examples: [
      { context: 'Introduction', ja: '私[わたし]はインドネシアから来[き]ました。', translation: 'I came from Indonesia.' },
      { context: 'Language', ja: 'インドネシア語[ご]と日本語[にほんご]を話[はな]せます。', translation: 'I can speak Indonesian and Japanese.' },
    ],
    questions: [
      q('What does this katakana name mean?', 'インドネシア', ['United States', 'United Kingdom', 'Indonesia', 'South Korea'], 2,
        ['The United States is アメリカ.', 'The United Kingdom is イギリス.', 'Correct! インドネシア means Indonesia.', 'South Korea is 韓国[かんこく].'],
        { skill: 'meaning' }),
      q('Choose the phrase meaning "Indonesian food".', '', ['日本[にほん]の料理[りょうり]', '韓国[かんこく]の料理[りょうり]', '中国[ちゅうごく]の料理[りょうり]', 'インドネシアの料理[りょうり]'], 3,
        ['This means Japanese cuisine.', 'This means Korean cuisine.', 'This means Chinese cuisine.', 'Correct! インドネシアの料理[りょうり] means Indonesian food.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V012',
    meaning: 'name',
    usage: 'Refers to the name of a person, place, or thing. Add the polite prefix お when asking someone else’s name (お名前[なまえ]), but do not add お to your own name.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'なまえ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お名前[なまえ]は何[なん]ですか', translation: 'what is your name?' },
        { ja: '名前[なまえ]を書[か]く', translation: 'to write a name' },
      ],
      trap: {
        wrong: '私[わたし]のお名前[なまえ]はリナです。',
        right: '私[わたし]の名前[なまえ]はリナです。',
        note: 'The honorific お in お名前[なまえ] belongs to someone else’s name, not your own.',
      },
    },
    examples: [
      { context: 'Polite question', ja: 'すみません、お名前[なまえ]は何[なん]ですか。', translation: 'Excuse me, what is your name?' },
      { context: 'Forms', ja: 'ここに名前[なまえ]を書[か]いてください。', translation: 'Please write your name here.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '名前[なまえ]', ['めいぜん', 'なまえ', 'なめい', 'なぜん'], 1,
        ['名前 does not use the on-reading めいぜん.', 'Correct! 名前 is read なまえ.', '前 is read まえ in this word.', 'ぜん is not the reading of 前 here.'],
        { hideFurigana: true, skill: 'form' }),
      q('The teacher asks students to write their names on the test sheet. Complete the sentence.', '紙[かみ]の上[うえ]に（　）を書[か]きます。', ['国[くに]', '名前[なまえ]', '仕事[しごと]', '学校[がっこう]'], 1,
        ['国[くに] means country.', 'Correct! 名前[なまえ]を書[か]く means to write one’s name.', '仕事[しごと] means work.', '学校[がっこう] means school.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V013',
    meaning: 'family name; surname',
    usage: 'Refers to the family name, commonly seen on official forms paired with 名[めい] (given name). In everyday conversation, 名字[みょうじ] is also very common.',
    guide: {
      pos: 'noun',
      register: 'formal',
      pitch: { pattern: 'せ↓い', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '姓[せい]と名[めい]', translation: 'surname and given name' },
        { ja: '私[わたし]の姓[せい]', translation: 'my family name' },
      ],
      nuance: [
        { compareTerm: '名字[みょうじ]', compareReading: 'みょうじ', diff: 'More common in casual conversation, whereas 姓[せい] is formal and used on forms.' },
      ],
    },
    examples: [
      { context: 'Identity', ja: '私[わたし]の姓[せい]は田中[たなか]です。', translation: 'My family name is Tanaka.' },
      { context: 'Official form', ja: '左[ひだり]に姓[せい]、右[みぎ]に名[めい]を書[か]いてください。', translation: 'Please write your family name on the left and given name on the right.' },
    ],
    questions: [
      q('Choose the correct reading for this kanji.', '姓[せい]', ['な', 'せい', 'めい', 'しょう'], 1,
        ['な is a reading of 名.', 'Correct! 姓 is read せい.', 'めい is the reading of 名 on forms.', 'しょう is not the standard reading here.'],
        { hideFurigana: true, skill: 'form' }),
      q('On a registration form, you fill in the surname field. Choose the matching label.', '（　）の欄[らん]に「佐藤[さとう]」と書[か]きました。', ['国[くに]', '学校[がっこう]', '姓[せい]', '仕事[しごと]'], 2,
        ['国[くに] means country.', '学校[がっこう] means school.', 'Correct! 佐藤 is a family name (姓[せい]).', '仕事[しごと] means job.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V014',
    meaning: 'student',
    usage: 'General word for a student, especially a university or secondary-school student. Specific levels include 小学生[しょうがくせい], 中学生[ちゅうがくせい], 高校生[こうこうせい], and 大学生[だいがくせい].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がくせい', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '学生[がくせい]証[しょう]', translation: 'student ID card' },
        { ja: '大学[だいがく]の学生[がくせい]', translation: 'university student' },
      ],
    },
    examples: [
      { context: 'Introduction', ja: '私[わたし]は東京[とうきょう]の学生[がくせい]です。', translation: 'I am a student in Tokyo.' },
      { context: 'Conversation', ja: '学生[がくせい]の時[とき]、アルバイトをしていました。', translation: 'When I was a student, I worked a part-time job.' },
    ],
    questions: [
      q('How is this word read?', '学生[がくせい]', ['がっせい', 'まなせい', 'がくせい', 'がくしょう'], 2,
        ['There is no double consonant; がく is pronounced in full.', '学 takes the on-reading がく here.', 'Correct! 学生 is read がくせい.', '生 is read せい here.'],
        { hideFurigana: true, skill: 'form' }),
      q('Kenji shows his student ID at the museum. Complete the word.', '博物館[はくぶつかん]で（　）証[しょう]を見[み]せました。', ['医者[いしゃ]', '学生[がくせい]', '会社員[かいしゃいん]', '教師[きょうし]'], 1,
        ['医者[いしゃ] means doctor.', 'Correct! 学生証[がくせいしょう] means student ID card.', '会社員[かいしゃいん] means company employee.', '教師[きょうし] means teacher.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V015',
    meaning: 'international student; exchange student',
    usage: 'A student studying in another country (留 stay + 学 study + 生 student). Does not specify a particular nationality.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'りゅうが↓くせい', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '日本[にほん]への留学生[りゅうがくせい]', translation: 'international student in Japan' },
        { ja: '留学生[りゅうがくせい]の寮[りょう]', translation: 'international student dormitory' },
      ],
    },
    examples: [
      { context: 'Introduction', ja: '私[わたし]はインドネシアからの留学生[りゅうがくせい]です。', translation: 'I am an international student from Indonesia.' },
      { context: 'Campus', ja: 'クラスに留学生[りゅうがくせい]が五人[ごにん]います。', translation: 'There are five international students in the class.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '留学生[りゅうがくせい]', ['るがくせい', 'りゅがくせい', 'りゅうがくせい', 'りゅうまなせい'], 2,
        ['留 has the long reading りゅう here.', 'Keep the long vowel りゅう rather than shortening it.', 'Correct! 留学生 is read りゅうがくせい.', '学 is read がく in this compound.'],
        { hideFurigana: true, skill: 'form' }),
      q('Budi lives in a dorm for international students in Osaka. Complete the sentence.', 'ブディさんは（　）の寮[りょう]に住[す]んでいます。', ['医者[いしゃ]', '会社員[かいしゃいん]', '留学生[りゅうがくせい]', 'エンジニア'], 2,
        ['医者[いしゃ] means doctor.', '会社員[かいしゃいん] means company employee.', 'Correct! 留学生[りゅうがくせい] refers to an international student.', 'エンジニア means engineer.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V016',
    meaning: 'teacher; honorific title for teachers/doctors',
    usage: 'Used to address or refer respectfully to a teacher (as well as doctors and lawyers). Because it carries respect, avoid calling yourself 先生[せんせい] when stating your own occupation.',
    guide: {
      pos: 'noun',
      register: 'polite',
      pitch: { pattern: 'せんせ↓い', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '田中[たなか]先生[せんせい]', translation: 'Teacher / Doctor Tanaka' },
        { ja: '先生[せんせい]に質問[しつもん]する', translation: 'to ask a teacher a question' },
      ],
      trap: {
        wrong: '私[わたし]は先生[せんせい]です。（when stating your own job formally）',
        right: '私[わたし]は教師[きょうし]です。',
        note: 'Use the neutral job title 教師[きょうし] when describing your own occupation as a teacher.',
      },
      nuance: [
        { compareTerm: '教師[きょうし]', compareReading: 'きょうし', diff: '教師[きょうし] is the neutral occupation term (for yourself), while 先生[せんせい] is a respectful title.' },
      ],
    },
    examples: [
      { context: 'Greeting', ja: '田中[たなか]先生[せんせい]、おはようございます。', translation: 'Good morning, Teacher Tanaka.' },
      { context: 'Classroom', ja: 'わからない時[とき]は先生[せんせい]に聞[き]きます。', translation: 'When I do not understand, I ask the teacher.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '先生[せんせい]', ['さきせい', 'せんしょう', 'せんせい', 'まえせい'], 2,
        ['先 takes the on-reading せん in this compound.', '生 is read せい here.', 'Correct! 先生 is read せんせい.', 'まえ is the reading of 前, not 先.'],
        { hideFurigana: true, skill: 'form' }),
      q('You greet Ms. Suzuki, who teaches your Japanese class. Complete the greeting.', '鈴木[すずき]（　）、今日[きょう]もよろしくお願[ねが]いします。', ['教師[きょうし]', '先生[せんせい]', '学生[がくせい]', '仕事[しごと]'], 1,
        ['教師[きょうし] is an occupation term, not a title of address.', 'Correct! (Name)+先生[せんせい] is the respectful title for a teacher.', '学生[がくせい] means student.', '仕事[しごと] means job.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V017',
    meaning: 'teacher; instructor (occupation)',
    usage: 'Neutral, modest term for the teaching profession. This is the right word to use when introducing your own job as a teacher.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'きょ↓うし', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '日本語[にほんご]の教師[きょうし]', translation: 'Japanese language instructor' },
        { ja: '高校[こうこう]の教師[きょうし]', translation: 'high school teacher' },
      ],
      nuance: [
        { compareTerm: '先生[せんせい]', compareReading: 'せんせい', diff: 'Use 先生[せんせい] to address teachers, and 教師[きょうし] to describe your own profession.' },
      ],
    },
    examples: [
      { context: 'Job introduction', ja: '私[わたし]は日本語[にほんご]の教師[きょうし]です。', translation: 'I work as a Japanese language teacher.' },
      { context: 'Goal', ja: '将来[しょうらい]、小学校[しょうがっこう]の教師[きょうし]になりたいです。', translation: 'In the future, I want to become an elementary school teacher.' },
    ],
    questions: [
      q('How is this occupation term read?', '教師[きょうし]', ['きょし', 'きょうし', 'おしえし', 'せんせい'], 1,
        ['教 has the long vowel きょう.', 'Correct! 教師 is read きょうし.', 'This word uses the on-readings きょう・し.', 'せんせい is the reading of 先生.'],
        { hideFurigana: true, skill: 'form' }),
      q('In a job interview, you state that you work as a high school teacher. Choose the best word.', '高校[こうこう]の（　）をしています。', ['先生[せんせい]', '学生[がくせい]', '教師[きょうし]', '留学生[りゅうがくせい]'], 2,
        ['Calling yourself 先生[せんせい] sounds immodest in a formal context.', '学生[がくせい] means student.', 'Correct! 教師[きょうし] is the neutral, modest word for the teaching profession.', '留学生[りゅうがくせい] means international student.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V018',
    meaning: 'company employee',
    usage: 'States employment at a company in general without naming the employer or role. If you name the company, use (Company)の社員[しゃいん] instead.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'かいしゃ↓いん', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '会社員[かいしゃいん]として働[はたら]く', translation: 'to work as a company employee' },
        { ja: '父[ちち]は会社員[かいしゃいん]です', translation: 'my father is a company employee' },
      ],
      trap: {
        wrong: 'IMCの会社員[かいしゃいん]です。',
        right: 'IMCの社員[しゃいん]です。',
        note: 'When you specify the company name, use 社員[しゃいん] instead of 会社員[かいしゃいん].',
      },
    },
    examples: [
      { context: 'Family', ja: '父[ちち]は東京[とうきょう]の会社員[かいしゃいん]です。', translation: 'My father is a company employee in Tokyo.' },
      { context: 'Introduction', ja: '大学[だいがく]を出[で]てから、会社員[かいしゃいん]になりました。', translation: 'After graduating from university, I became a company employee.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '会社員[かいしゃいん]', ['かいさいん', 'かいしゃいん', 'かいしゃにん', 'しゃかいいん'], 1,
        ['社 is read しゃ, not さ.', 'Correct! 会社員 is read かいしゃいん.', '員 is read いん, not にん.', 'The character order is 会-社-員 (かいしゃいん).'],
        { hideFurigana: true, skill: 'form' }),
      q('Your older brother works as an office employee in Osaka. Complete the sentence.', '兄[あに]は大阪[おおさか]で（　）をしています。', ['会社員[かいしゃいん]', '大学[だいがく]', '学校[がっこう]', '名前[なまえ]'], 0,
        ['Correct! 会社員[かいしゃいん] means company employee.', '大学[だいがく] means university.', '学校[がっこう] means school.', '名前[なまえ] means name.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V019',
    meaning: 'doctor',
    usage: 'Term for the medical doctor profession. Politely referring to a doctor often uses お医者[いしゃ]さん, and addressing a doctor directly uses 先生[せんせい].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'いしゃ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お医者[いしゃ]さんに見[み]てもらう', translation: 'to be examined by a doctor' },
        { ja: '歯医者[はいしゃ]', translation: 'dentist' },
      ],
    },
    examples: [
      { context: 'Profession', ja: '母[はは]は病院[びょういん]の医者[いしゃ]です。', translation: 'My mother is a doctor at a hospital.' },
      { context: 'Health', ja: '熱[ねつ]があるので、お医者[いしゃ]さんに行[い]きます。', translation: 'I have a fever, so I am going to see a doctor.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '医者[いしゃ]', ['いもの', 'いしゃ', 'いさ', 'いいしゃ'], 1,
        ['者 is read しゃ in this profession term, not もの.', 'Correct! 医者 is read いしゃ.', 'しゃ is a combined glide sound, not さ.', '医 is read short as い.'],
        { hideFurigana: true, skill: 'form' }),
      q('Your younger brother wants to examine patients at a hospital like his mother. Complete the sentence.', '弟[おとうと]は将来[しょうらい]（　）になりたいです。', ['エンジニア', '医者[いしゃ]', '学生[がくせい]', '会社員[かいしゃいん]'], 1,
        ['エンジニア means engineer.', 'Correct! 医者[いしゃ] means doctor.', '学生[がくせい] means student.', '会社員[かいしゃいん] means company employee.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V020',
    meaning: 'nurse',
    usage: 'Modern gender-neutral term for a nurse, used for both women and men in the nursing profession.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'かんご↓し', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '病院[びょういん]の看護師[かんごし]', translation: 'hospital nurse' },
        { ja: '看護師[かんごし]になる', translation: 'to become a nurse' },
      ],
    },
    examples: [
      { context: 'Profession', ja: '姉[あね]は大[おお]きい病院[びょういん]の看護師[かんごし]です。', translation: 'My older sister is a nurse at a large hospital.' },
      { context: 'Conversation', ja: '看護師[かんごし]さんがとても親切[しんせつ]でした。', translation: 'The nurse was very kind.' },
    ],
    questions: [
      q('How is the word for nurse read?', '看護師[かんごし]', ['かんこし', 'かんごし', 'みごし', 'かんごせん'], 1,
        ['護 is voiced as ご.', 'Correct! 看護師 is read かんごし.', '看 takes the on-reading かん in this compound.', '師 is read し.'],
        { hideFurigana: true, skill: 'form' }),
      q('Yuki cares for patients alongside doctors at a clinic. Choose her profession.', 'ゆきさんはクリニックの（　）です。', ['教師[きょうし]', 'エンジニア', '看護師[かんごし]', '留学生[りゅうがくせい]'], 2,
        ['教師[きょうし] means teacher.', 'エンジニア means engineer.', 'Correct! 看護師[かんごし] means nurse.', '留学生[りゅうがくせい] means international student.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V021',
    meaning: 'engineer',
    usage: 'Katakana loanword from English "engineer". Frequently used for software/IT engineers (ITエンジニア) as well as mechanical or electrical engineers.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'エンジ↓ニア', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: 'ITエンジニア', translation: 'IT engineer' },
        { ja: 'エンジニアとして働[はたら]く', translation: 'to work as an engineer' },
      ],
    },
    examples: [
      { context: 'Profession', ja: '兄[あに]はIT会社[がいしゃ]のエンジニアです。', translation: 'My older brother is an engineer at an IT company.' },
      { context: 'Introduction', ja: 'ジャカルタでエンジニアをしています。', translation: 'I work as an engineer in Jakarta.' },
    ],
    questions: [
      q('Which profession does this katakana word name?', 'エンジニア', ['nurse', 'engineer', 'doctor', 'instructor'], 1,
        ['Nurse is 看護師[かんごし].', 'Correct! エンジニア means engineer.', 'Doctor is 医者[いしゃ].', 'Instructor is 教師[きょうし].'],
        { skill: 'meaning' }),
      q('Raka builds software at a tech company. Choose his profession.', 'ラカさんは（　）として働[はたら]いています。', ['医者[いしゃ]', '看護師[かんごし]', 'エンジニア', '学生[がくせい]'], 2,
        ['医者[いしゃ] means doctor.', '看護師[かんごし] means nurse.', 'Correct! エンジニア fits a software builder.', '学生[がくせい] means student.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V022',
    meaning: 'university',
    usage: 'Higher-education institution (大 big + 学 learning). Add 生[せい] for 大学生[だいがくせい] (university student). Use particle で for studying at a university.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'だいがく', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '大学[だいがく]で勉強[べんきょう]する', translation: 'to study at university' },
        { ja: '大学[だいがく]に入[はい]る', translation: 'to enter university' },
      ],
    },
    examples: [
      { context: 'Studies', ja: '日本[にほん]の大学[だいがく]で経済[けいざい]を勉強[べんきょう]しています。', translation: 'I am studying economics at a university in Japan.' },
      { context: 'Location', ja: '駅[えき]から大学[だいがく]までバスで十分[じゅっぷん]です。', translation: 'It is ten minutes by bus from the station to the university.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '大学[だいがく]', ['おおがく', 'だいがく', 'たいがく', 'だいがっこう'], 1,
        ['大 is read だい in this compound.', 'Correct! 大学 is read だいがく.', 'たいがく is the reading of 退学 (dropping out).', 'This word does not include っこう.'],
        { hideFurigana: true, skill: 'form' }),
      q('Sari started college in Kyoto this spring. Complete the sentence.', 'この春[はる]、京都[きょうと]の（　）に入[はい]りました。', ['名前[なまえ]', '仕事[しごと]', '大学[だいがく]', '姓[せい]'], 2,
        ['名前[なまえ] means name.', '仕事[しごと] means job.', 'Correct! 大学[だいがく]に入[はい]る means to enter university.', '姓[せい] means surname.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V023',
    meaning: 'school',
    usage: 'General term for school (including language schools like 日本語学校[にほんごがっこう]). Notice both the double consonant っ and the long vowel う in がっこう.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がっこう', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '学校[がっこう]に行[い]く', translation: 'to go to school' },
        { ja: '日本語[にほんご]学校[がっこう]', translation: 'Japanese language school' },
      ],
      trap: {
        wrong: 'がくこう / がっこ',
        right: 'がっこう',
        note: 'がく+こう merges into a double consonant がっ plus a long vowel こう.',
      },
    },
    examples: [
      { context: 'Routine', ja: '毎日[まいにち]、自転車[じてんしゃ]で学校[がっこう]に行[い]きます。', translation: 'Every day I go to school by bicycle.' },
      { context: 'Schedule', ja: '学校[がっこう]は朝[あさ]八時[はちじ]半[はん]から始[はじ]まります。', translation: 'School starts at 8:30 in the morning.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '学校[がっこう]', ['がくこう', 'がっこ', 'がっこう', 'がくごう'], 2,
        ['がく+こう contracts to がっこう.', 'Keep the final long vowel こう.', 'Correct! 学校 is read がっこう.', '校 is unvoiced こう.'],
        { hideFurigana: true, skill: 'form' }),
      q('My younger sister attends a Japanese language school. Complete the sentence.', '妹[いもうと]は日本語[にほんご]の（　）に通[かよ]っています。', ['国[くに]', '学校[がっこう]', '名前[なまえ]', '仕事[しごと]'], 1,
        ['国[くに] means country.', 'Correct! 日本語[にほんご]の学校[がっこう] means a Japanese language school.', '名前[なまえ] means name.', '仕事[しごと] means job.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V024',
    meaning: 'country; home country',
    usage: 'Refers to a country or one’s homeland. When politely asking someone’s home country, add お: お国[くに]はどちらですか.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'くに', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お国[くに]はどちらですか', translation: 'which country are you from?' },
        { ja: '国[くに]へ帰[かえ]る', translation: 'to return to one’s home country' },
      ],
    },
    examples: [
      { context: 'Polite question', ja: 'お国[くに]はどちらですか。', translation: 'Which country are you from?' },
      { context: 'Conversation', ja: '夏休[なつやす]みに国[くに]へ帰[かえ]ります。', translation: 'I will go back to my home country during summer vacation.' },
    ],
    questions: [
      q('How is this kanji read when it stands alone?', '国[くに]', ['こく', 'ごく', 'くに', 'ぐに'], 2,
        ['こく is the on-reading in compounds such as 外国.', 'ごく is the voiced reading in 中国.', 'Correct! Standalone 国 is read くに.', 'ぐに appears only in specific compounds.'],
        { hideFurigana: true, skill: 'form' }),
      q('You want to try dishes from many different countries. Complete the sentence.', 'いろいろな（　）の料理[りょうり]を食[た]べてみたいです。', ['学校[がっこう]', '国[くに]', '姓[せい]', '大学[だいがく]'], 1,
        ['学校[がっこう] means school.', 'Correct! いろいろな国[くに]の料理[りょうり] means dishes from various countries.', '姓[せい] means surname.', '大学[だいがく] means university.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V025',
    meaning: 'work; job',
    usage: 'Refers to an occupation or tasks at work. Combines with する as 仕事[しごと]をする (to work). Add お when asking politely about someone else’s job: お仕事[しごと].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'しごと', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お仕事[しごと]は何[なん]ですか', translation: 'what is your job?' },
        { ja: '仕事[しごと]が忙[いそが]しい', translation: 'work is busy' },
      ],
    },
    examples: [
      { context: 'Asking occupation', ja: 'お仕事[しごと]は何[なん]ですか。', translation: 'What do you do for a living?' },
      { context: 'Daily life', ja: '今日[きょう]は仕事[しごと]が五時[ごじ]に終[お]わります。', translation: 'Work finishes at five today.' },
    ],
    questions: [
      q('Choose the correct reading for this word.', '仕事[しごと]', ['しこと', 'しごと', 'じごと', 'つこと'], 1,
        ['事 voices to ごと here.', 'Correct! 仕事 is read しごと.', '仕 stays unvoiced し.', 'That is not the reading of 仕事.'],
        { hideFurigana: true, skill: 'form' }),
      q('Your friend looks tired because they have a lot of work this week. Complete the sentence.', '今週[こんしゅう]は（　）がたくさんあります。', ['名前[なまえ]', '国[くに]', '仕事[しごと]', '姓[せい]'], 2,
        ['名前[なまえ] means name.', '国[くに] means country.', 'Correct! 仕事[しごと]がたくさんあります means there is a lot of work.', '姓[せい] means surname.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V026',
    meaning: 'hello; good afternoon',
    usage: 'Daytime greeting used from late morning through afternoon. Written with は at the end (originally from 今日[きょう]は…), but always pronounced わ.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'こんにち↓は', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '田中[たなか]さん、こんにちは', translation: 'Hello, Tanaka' },
      ],
      trap: {
        wrong: 'こんにちわ（standard spelling）',
        right: 'こんにちは',
        note: 'Even though it is pronounced "konnichiwa", standard spelling always uses は at the end, not わ.',
      },
    },
    examples: [
      { context: 'Daytime', ja: '田中[たなか]さん、こんにちは。いい天気[てんき]ですね。', translation: 'Hello, Tanaka. Nice weather, isn’t it?' },
      { context: 'Entering a shop', ja: 'こんにちは。予約[よやく]したリナです。', translation: 'Hello. I am Rina, I have a reservation.' },
    ],
    questions: [
      q('When is this greeting most appropriate?', 'こんにちは', ['at 7 a.m.', 'meeting someone during the day', 'at 9 p.m.', 'when parting ways'], 1,
        ['Morning uses おはようございます.', 'Correct! こんにちは is the daytime greeting.', 'Evening uses こんばんは.', 'Parting uses さようなら or またね.'],
        { skill: 'meaning' }),
      q('Choose the standard hiragana spelling for the daytime greeting.', '', ['こんにちわ', 'こんにちは', 'こんばんわ', 'さようなら'], 1,
        ['Although pronounced "wa", standard spelling uses は.', 'Correct! こんにちは ends with は.', 'こんばんわ is misspelled and is for evening.', 'さようなら means goodbye.'],
        { skill: 'form' }),
    ],
  },
  {
    id: 'V027',
    meaning: 'good morning (polite)',
    usage: 'Polite morning greeting for teachers, superiors, or acquaintances. With close friends or family, shorten it to おはよう.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'おはようございま↓す', downstep: 7, label: 'Nakadaka [7]' },
      collocations: [
        { ja: '先生[せんせい]、おはようございます', translation: 'Good morning, Teacher' },
      ],
      nuance: [
        { compareTerm: 'おはよう', compareReading: 'おはよう', diff: 'Casual version for family, close friends, or juniors.' },
      ],
    },
    examples: [
      { context: 'At school', ja: '先生[せんせい]、おはようございます。', translation: 'Good morning, Teacher.' },
      { context: 'At the office', ja: 'おはようございます。今日[きょう]もよろしくお願[ねが]いします。', translation: 'Good morning. Let’s have a good day at work today too.' },
    ],
    questions: [
      q('What register and time of day does this greeting fit?', 'おはようございます', ['polite morning greeting', 'casual afternoon greeting', 'polite evening greeting', 'morning thank-you'], 0,
        ['Correct! おはようございます is the polite morning greeting.', 'Afternoon uses こんにちは.', 'Evening uses こんばんは.', 'Thank you is ありがとうございます.'],
        { skill: 'meaning' }),
      q('You meet your department manager in the office elevator at 8 a.m. Choose the best greeting.', '', ['こんばんは。', 'おはよう。', 'おはようございます。', 'どういたしまして。'], 2,
        ['こんばんは is for evening.', 'おはよう is too casual for a workplace superior.', 'Correct! おはようございます is polite and appropriate.', 'どういたしまして means "you are welcome".'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V028',
    meaning: 'good evening',
    usage: 'Greeting when meeting someone in the evening. Distinct from おやすみなさい, which is used before going to sleep. Final は is pronounced わ.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'こんばん↓は', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'リナさん、こんばんは', translation: 'Good evening, Rina' },
      ],
      trap: {
        wrong: 'Using こんばんは before going to bed',
        right: 'おやすみなさい（good night before sleep）',
        note: 'こんばんは is only for greeting someone you meet in the evening, not for saying good night before bed.',
      },
    },
    examples: [
      { context: 'Evening meeting', ja: 'リナさん、こんばんは。お仕事[しごと]の帰[かえ]りですか。', translation: 'Good evening, Rina. Heading home from work?' },
      { context: 'Evening class', ja: 'みなさん、こんばんは。今日[きょう]の授業[じゅぎょう]を始[はじ]めます。', translation: 'Good evening everyone. Let’s begin today’s class.' },
    ],
    questions: [
      q('When is this expression used?', 'こんばんは', ['right before going to sleep', 'meeting someone in the evening', 'waking up in the morning', 'thanking someone'], 1,
        ['Before sleep uses おやすみなさい.', 'Correct! こんばんは greets someone you meet in the evening.', 'Morning uses おはようございます.', 'Thanking uses ありがとうございます.'],
        { skill: 'meaning' }),
      q('You run into your neighbor outside your apartment at 8 p.m. Choose the right greeting.', '', ['おはようございます。', 'はじめまして。', 'こんばんは。', 'どういたしまして。'], 2,
        ['This is a morning greeting.', 'This is for a first-time introduction.', 'Correct! こんばんは fits an evening encounter.', 'This answers a thank-you.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V029',
    meaning: 'goodbye',
    usage: 'Formal parting phrase (often used by students leaving a teacher, or for a longer farewell). With friends you will see again soon, また明日[あした] or じゃあね feels warmer.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'さような↓ら', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '先生[せんせい]、さようなら', translation: 'Goodbye, Teacher' },
      ],
      nuance: [
        { compareTerm: 'また明日[あした]', compareReading: 'またあした', diff: 'Warmer everyday farewell when you will see a friend or colleague tomorrow.' },
      ],
    },
    examples: [
      { context: 'After class', ja: '先生[せんせい]、さようなら。また来週[らいしゅう]。', translation: 'Goodbye, Teacher. See you next week.' },
      { context: 'Long farewell', ja: '元気[げんき]でね。さようなら。', translation: 'Take care. Goodbye.' },
    ],
    questions: [
      q('What is the function of this expression?', 'さようなら', ['saying goodbye', 'starting a first introduction', 'apologizing', 'replying to thanks'], 0,
        ['Correct! さようなら is a parting expression.', 'First introductions start with はじめまして.', 'Apologies use すみません.', 'Replying to thanks uses どういたしまして.'],
        { skill: 'meaning' }),
      q('Japanese class has ended and students bid farewell to their teacher. Choose the phrase.', '', ['はじめまして。', 'さようなら。', 'おはようございます。', 'すみません。'], 1,
        ['This is for meeting for the first time.', 'Correct! さようなら fits students taking leave of their teacher.', 'This is a morning greeting.', 'This means excuse me or sorry.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V030',
    meaning: 'nice to meet you (first meeting)',
    usage: 'Said only when meeting someone for the very first time, usually as the opening line before stating your name.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'はじめま↓して', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'はじめまして。〜です', translation: 'Nice to meet you. I am ~' },
      ],
      trap: {
        wrong: 'Saying はじめまして to someone you have already met before',
        right: 'こんにちは / おひさしぶりです',
        note: 'はじめまして literally means "for the first time", so use it only on the very first meeting.',
      },
    },
    examples: [
      { context: 'First meeting', ja: 'はじめまして。リナです。', translation: 'Nice to meet you. I am Rina.' },
      { context: 'New class', ja: 'みなさん、はじめまして。インドネシアから来[き]ました。', translation: 'Nice to meet you everyone. I came from Indonesia.' },
    ],
    questions: [
      q('In what situation is this phrase used?', 'はじめまして', ['seeing an old friend', 'meeting someone for the first time', 'thanking someone', 'saying goodbye'], 1,
        ['Old friends do not use はじめまして.', 'Correct! It is reserved for first-time introductions.', 'Thanks use ありがとうございます.', 'Farewells use さようなら.'],
        { skill: 'meaning' }),
      q('You meet a new colleague at the office for the first time. Choose your opening line.', '', ['どういたしまして。', 'さようなら。', 'はじめまして。', 'そうですか。'], 2,
        ['This replies to thanks.', 'This says goodbye.', 'Correct! はじめまして opens a first introduction.', 'This means "I see".'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V031',
    meaning: 'pleased to meet you; thank you in advance',
    usage: 'Versatile phrase expressing goodwill, cooperation, or a polite request. In self-introductions, it closes the greeting right after you give your name.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'よろしくおねがいしま↓す', downstep: 9, label: 'Nakadaka [9]' },
      collocations: [
        { ja: 'どうぞよろしくお願[ねが]いします', translation: 'very pleased to meet you / please treat me well' },
        { ja: '今日[きょう]もよろしくお願[ねが]いします', translation: 'looking forward to working together today too' },
      ],
    },
    examples: [
      { context: 'Closing an introduction', ja: 'リナです。よろしくお願[ねが]いします。', translation: 'I am Rina. Pleased to meet you.' },
      { context: 'Cooperation', ja: '明日[あした]の会議[かいぎ]、よろしくお願[ねが]いします。', translation: 'Thank you in advance for tomorrow’s meeting.' },
    ],
    questions: [
      q('Choose the correct reading for the kanji portion of this phrase.', 'よろしくお願[ねが]いします', ['おねがいします', 'おがんいします', 'おねいします', 'おもいします'], 0,
        ['Correct! お願いします is read おねがいします.', '願 uses the kun-reading ねが here, not がん.', 'Do not drop the syllable が.', 'おもい is the reading of 思, not 願.'],
        { hideFurigana: true, skill: 'form' }),
      q('You finish stating your name and country in front of your new class. Choose the polite closing.', '', ['さようなら。', 'いいえ。', 'よろしくお願[ねが]いします。', 'どういたしまして。'], 2,
        ['This says goodbye.', 'This is a negative answer.', 'Correct! よろしくお願[ねが]いします politely closes a self-introduction.', 'This replies to thanks.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V032',
    meaning: 'thank you (polite)',
    usage: 'Polite expression of gratitude. For something already completed (e.g., after an event or a meal), the past form ありがとうございました is commonly used. With close friends, use ありがとう.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'あり↓がとうございま↓す', downstep: 8, label: 'Nakadaka [8]' },
      collocations: [
        { ja: 'どうもありがとうございます', translation: 'thank you very much' },
        { ja: 'ありがとうございました', translation: 'thank you (for what was done)' },
      ],
    },
    examples: [
      { context: 'Receiving help', ja: 'ありがとうございます。とても助[たす]かりました。', translation: 'Thank you. That helped a lot.' },
      { context: 'Receiving a gift', ja: 'プレゼントをありがとうございます。', translation: 'Thank you for the gift.' },
    ],
    questions: [
      q('What does this expression convey?', 'ありがとうございます', ['an apology', 'polite gratitude', 'a refusal', 'a name inquiry'], 1,
        ['Apologies use すみません.', 'Correct! This expresses polite thanks.', 'It does not refuse an offer.', 'Asking a name uses お名前は何ですか.'],
        { skill: 'meaning' }),
      q('A station attendant shows you the right train platform. Choose the polite reply.', '', ['はじめまして。', 'ありがとうございます。', 'いいえ。', 'さようなら。'], 1,
        ['This is for a first meeting.', 'Correct! ありがとうございます thanks them politely for helping.', 'This is a negative answer.', 'This says goodbye.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V033',
    meaning: 'you are welcome',
    usage: 'Standard polite reply to thanks. In relaxed everyday conversation, people also frequently respond with いえいえ or いいえ、とんでもないです.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'ど↓ういたしまして', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'いいえ、どういたしまして', translation: 'not at all, you are welcome' },
      ],
      nuance: [
        { compareTerm: 'いえいえ', compareReading: 'いえいえ', diff: 'Lighter, very common response to thanks in everyday speech.' },
      ],
    },
    examples: [
      { context: 'Dialogue', ja: 'A：ありがとうございました。\nB：いいえ、どういたしまして。', translation: 'A: Thank you very much.\nB: Not at all, you are welcome.' },
      { context: 'Helping a friend', ja: 'どういたしまして。また困[こま]ったら言[い]ってくださいね。', translation: 'You are welcome. Let me know if you need help again.' },
    ],
    questions: [
      q('What does this expression respond to?', 'どういたしまして', ['a morning greeting', 'an expression of thanks', 'a question about a name', 'a farewell'], 1,
        ['Morning greetings are returned with a morning greeting.', 'Correct! どういたしまして responds to thanks.', 'A name question is answered with a name.', 'It is not a reply to a farewell.'],
        { skill: 'meaning' }),
      q('Someone thanks you for picking up their dropped umbrella. Choose your reply.', 'ありがとうございます。', ['はじめまして。', 'どういたしまして。', 'さようなら。', 'おはようございます。'], 1,
        ['This is for first introductions.', 'Correct! どういたしまして means "you are welcome".', 'This says goodbye.', 'This is a morning greeting.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V034',
    meaning: 'excuse me; sorry; thank you (for your trouble)',
    usage: 'Essential everyday phrase with three core uses: (1) getting attention ("excuse me"), (2) light apology ("sorry"), and (3) thanking someone who went out of their way for you.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'すみませ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'すみません、ちょっといいですか', translation: 'excuse me, do you have a moment?' },
        { ja: '遅[おく]れてすみません', translation: 'sorry for being late' },
      ],
    },
    examples: [
      { context: 'Getting attention', ja: 'すみません、駅[えき]はどこですか。', translation: 'Excuse me, where is the station?' },
      { context: 'Apology', ja: 'すみません、少[すこ]し遅[おく]れました。', translation: 'Sorry, I am a little late.' },
    ],
    questions: [
      q('Which situation does NOT fit すみません?', 'すみません', ['calling a waiter at a restaurant', 'apologizing after bumping into someone', 'saying goodbye', 'thanking someone who went to trouble for you'], 2,
        ['すみません is standard for getting a waiter’s attention.', 'すみません is standard for a polite apology.', 'Correct! Saying goodbye uses さようなら, not すみません.', 'すみません can also express appreciative apology.'],
        { skill: 'nuance' }),
      q('You want to get a shop clerk’s attention to ask the price of an item. Choose the opener.', '（　）、これはいくらですか。', ['さようなら', 'すみません', 'どういたしまして', 'はじめまして'], 1,
        ['This says goodbye.', 'Correct! すみません politely gets the clerk’s attention.', 'This replies to thanks.', 'This is for first introductions.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V035',
    meaning: 'yes',
    usage: 'Polite affirmative reply, backchannel showing you are listening, or response when your name is called. Watch negative questions: はい confirms the negative premise ("yes, that’s right, I don’t...").',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'は↓い', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'はい、そうです', translation: 'yes, that is right' },
        { ja: 'はい、わかりました', translation: 'yes, I understand' },
      ],
      trap: {
        wrong: 'Assuming はい always translates as an affirmative English "yes" to negative questions',
        right: 'Check whether the question is positive or negative',
        note: 'To a negative question, はい agrees with the negative statement ("correct, it is not...").',
      },
    },
    examples: [
      { context: 'Confirmation', ja: 'A：学生[がくせい]ですか。\nB：はい、学生[がくせい]です。', translation: 'A: Are you a student?\nB: Yes, I am a student.' },
      { context: 'Answering a call', ja: 'A：リナさん。\nB：はい、何[なん]ですか。', translation: 'A: Rina.\nB: Yes, what is it?' },
    ],
    questions: [
      q('What does はい do when a teacher calls your name in class?', 'はい', ['denies a statement', 'politely answers the call', 'apologizes', 'says goodbye'], 1,
        ['Denial uses いいえ.', 'Correct! はい politely acknowledges your name being called.', 'Apologizing uses すみません.', 'Parting uses さようなら.'],
        { skill: 'meaning' }),
      q('You understood the teacher’s explanation. Complete your polite reply.', 'わかりましたか。 — （　）、わかりました。', ['いいえ', 'はい', '誰[だれ]', 'さようなら'], 1,
        ['いいえ contradicts saying you understood.', 'Correct! はい、わかりました means "Yes, I understand".', '誰[だれ] means who.', 'さようなら means goodbye.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V036',
    meaning: 'no',
    usage: 'Polite negative reply or denial. Also commonly used to deflect a compliment modestly ("No, not at all").',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'いいえ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'いいえ、ちがいます', translation: 'no, that is not right' },
        { ja: 'いいえ、どういたしまして', translation: 'no, you are welcome' },
      ],
    },
    examples: [
      { context: 'Denial', ja: 'A：医者[いしゃ]ですか。\nB：いいえ、医者[いしゃ]ではありません。', translation: 'A: Are you a doctor?\nB: No, I am not a doctor.' },
      { context: 'Modesty', ja: 'A：日本語[にほんご]が上手[じょうず]ですね。\nB：いいえ、まだまだです。', translation: 'A: Your Japanese is so good.\nB: No, I still have a long way to go.' },
    ],
    questions: [
      q('Besides saying "no" to a question, when is いいえ commonly used?', 'いいえ', ['modestly deflecting praise or thanks', 'greeting in the morning', 'introducing yourself for the first time', 'asking someone’s name'], 0,
        ['Correct! いいえ is often used modestly (e.g., いいえ、まだまだです or いいえ、どういたしまして).', 'Morning greetings use おはようございます.', 'First introductions use はじめまして.', 'Asking a name uses お名前は何ですか.'],
        { skill: 'nuance' }),
      q('Someone thinks you are a company employee, but you are a student. Complete your reply.', '会社員[かいしゃいん]ですか。 — （　）、学生[がくせい]です。', ['はい', 'いいえ', 'こんにちは', 'そうです'], 1,
        ['はい would confirm that you are a company employee.', 'Correct! いいえ negates the assumption before giving the true answer.', 'こんにちは is a daytime greeting.', 'そうです means "that is right".'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V037',
    meaning: 'that is right; correct',
    usage: 'Confirms that the listener’s statement or assumption is accurate. The negative counterpart is そうではありません or ちがいます.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'そ↓うです', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'はい、そうです', translation: 'yes, that is right' },
        { ja: 'そうではありません', translation: 'that is not right' },
      ],
    },
    examples: [
      { context: 'Confirming identity', ja: 'A：田中[たなか]さんですか。\nB：はい、そうです。', translation: 'A: Are you Tanaka?\nB: Yes, that is right.' },
      { context: 'Confirming a fact', ja: 'A：このかばんはリナさんのですか。\nB：はい、そうです。', translation: 'A: Is this bag Rina’s?\nB: Yes, it is.' },
    ],
    questions: [
      q('What does this reply express?', 'はい、そうです。', ['I do not know', 'yes, that is right', 'excuse me a moment', 'oh, really?'], 1,
        ['This confirms a point rather than expressing uncertainty.', 'Correct! はい、そうです confirms the listener’s assumption.', 'Excuse me is すみません.', '"Oh, I see" is そうですか (with か).'],
        { skill: 'meaning' }),
      q('The receptionist confirms you came from Indonesia. Complete your confirmation.', 'インドネシアから来[き]ましたか。 — はい、（　）。', ['そうですか', 'すみません', 'そうです', 'さようなら'], 2,
        ['そうですか reacts to new information rather than confirming about yourself.', 'すみません means excuse me/sorry.', 'Correct! はい、そうです confirms the question.', 'さようなら means goodbye.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V038',
    meaning: 'I see; is that so?',
    usage: 'Response upon receiving new information. With falling intonation (そうですか↘) it means "I see", while rising intonation (そうですか↗) means "Oh, really?" (mild surprise).',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'そ↓うですか', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'あ、そうですか', translation: 'oh, I see' },
      ],
      nuance: [
        { compareTerm: 'そうです', compareReading: 'そうです', diff: 'Without か it confirms ("that’s right"); with か it acknowledges new info ("I see").' },
      ],
    },
    examples: [
      { context: 'Receiving new info', ja: 'A：私[わたし]は医者[いしゃ]です。\nB：そうですか。すごいですね。', translation: 'A: I am a doctor.\nB: Oh, I see. That’s impressive.' },
      { context: 'Conversation', ja: 'A：今日[きょう]は学校[がっこう]が休[やす]みです。\nB：そうですか。知[し]りませんでした。', translation: 'A: School is closed today.\nB: Oh, is that so? I didn’t know.' },
    ],
    questions: [
      q('How does そうですか differ from そうです?', 'そうですか', ['そうですか reacts to new information ("I see")', 'そうですか means "I disagree"', 'そうですか is a morning greeting', 'both always have the exact same function'], 0,
        ['Correct! Adding か turns it into an acknowledgment of new information.', 'It does not express disagreement.', 'Morning greetings use おはようございます.', 'The final か changes its conversational role.'],
        { skill: 'nuance' }),
      q('A new acquaintance tells you their older brother is an engineer. Choose a natural reaction.', '兄[あに]はエンジニアです。', ['おはようございます。', 'はじめまして。', 'そうですか。', 'さようなら。'], 2,
        ['This is a morning greeting.', 'This is for a first introduction.', 'Correct! そうですか naturally acknowledges new information.', 'This says goodbye.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V039',
    meaning: 'what',
    usage: 'Interrogative word for things or details. Its reading depends on what follows: なん before d/t/n sounds or counters (何[なん]ですか, 何人[なんにん]), and なに before particles like を/が (何[なに]を食[た]べますか).',
    guide: {
      pos: 'pronoun',
      pitch: { pattern: 'な↓ん / な↓に', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '何[なん]ですか', translation: 'what is it?' },
        { ja: '何[なに]を飲[の]みますか', translation: 'what will you drink?' },
      ],
      trap: {
        wrong: 'なにですか',
        right: 'なんですか',
        note: 'Before です, の, or counters (時, 人, 歳), 何 is always read なん — never なに.',
      },
    },
    examples: [
      { context: 'Reading なん', ja: 'これは何[なん]ですか。', translation: 'What is this?' },
      { context: 'Reading なに', ja: '朝[あさ]ごはんは何[なに]を食[た]べましたか。', translation: 'What did you eat for breakfast?' },
    ],
    questions: [
      q('Choose the correct reading of 何 in this sentence.', 'これは何[なん]ですか。', ['なに', 'なん', 'だれ', 'いつ'], 1,
        ['Before です, 何 changes to なん.', 'Correct! 何ですか is read なんですか.', 'だれ is the reading of 誰 (who).', 'いつ means when.'],
        { hideFurigana: true, skill: 'form' }),
      q('You ask a friend what they are studying at university. Complete the question.', '大学[だいがく]で（　）を勉強[べんきょう]していますか。', ['誰[だれ]', '何[なに]', '私[わたし]', '国[くに]'], 1,
        ['誰[だれ] asks about a person (who).', 'Correct! 何[なに]を asks what subject is being studied.', '私[わたし] means I/me.', '国[くに] means country.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V040',
    meaning: 'who',
    usage: 'Interrogative word asking a person’s identity. The politer counterpart is どなた, used for teachers, guests, or elders.',
    guide: {
      pos: 'pronoun',
      pitch: { pattern: 'だ↓れ', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '誰[だれ]ですか', translation: 'who is it?' },
        { ja: '誰[だれ]の本[ほん]', translation: 'whose book?' },
      ],
      nuance: [
        { compareTerm: 'どなた', compareReading: 'どなた', diff: 'Polite equivalent of 誰[だれ], naturally paired with あの方[かた].' },
      ],
    },
    examples: [
      { context: 'Asking identity', ja: 'あの人[ひと]は誰[だれ]ですか。', translation: 'Who is that person?' },
      { context: 'Ownership', ja: 'この傘[かさ]は誰[だれ]のですか。', translation: 'Whose umbrella is this?' },
    ],
    questions: [
      q('Choose the correct reading for this kanji.', '誰[だれ]', ['なに', 'なん', 'だれ', 'どなた'], 2,
        ['なに is a reading of 何.', 'なん is the reading of 何 before です/counters.', 'Correct! 誰 is read だれ.', 'どなた is the polite equivalent, not the reading of 誰.'],
        { hideFurigana: true, skill: 'form' }),
      q('You find a wallet in the classroom and ask whose it is. Complete the question.', 'この財布[さいふ]は（　）のですか。', ['何[なん]', '誰[だれ]', '国[くに]', '名前[なまえ]'], 1,
        ['何[なん] asks "what", not whose.', 'Correct! 誰[だれ]の asks whose it is.', '国[くに] means country.', '名前[なまえ] means name.'],
        { skill: 'context' }),
    ],
  },
];
