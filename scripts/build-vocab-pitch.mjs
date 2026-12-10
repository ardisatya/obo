// Generates content/learn/vocabulary-v2/pitch-accent.json from Kanjium (CC BY-SA 4.0) + curated Tokyo pitch overrides.
// Once generated, pitch-accent.json is committed so runtime & builds stay 100% offline.
import fs from 'node:fs';
import { PITCH_MAP } from '../content/learn/vocabulary-v2/sensei-notes.mjs';

const SMALL_COMBINE = /^[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]$/u;
function splitMorae(text) {
  const morae = [];
  for (const ch of [...String(text || '')]) {
    if (SMALL_COMBINE.test(ch) && morae.length > 0) morae[morae.length - 1] += ch;
    else morae.push(ch);
  }
  return morae;
}

const toHira = s => String(s || '').replace(/[\u30A1-\u30F6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));

// Curated Tokyo standard (NHK/Shinmeikai) downstep indices for phrases, compounds, and kana headwords
// not matched unambiguously by Kanjium accents.txt.
const CURATED_TOKYO_DOWNSTEPS = {
  // Demonstratives & pronouns
  'この|この': 0,
  'その|その': 0,
  'どの|どの': 1,
  '誰の|だれの': 1,
  // Common adverbs & expressions
  'いつも|いつも': 1,
  'よく|よく': 1,
  'あまり|あまり': 0,
  'どうやって|どうやって': 1,
  'つまらない|つまらない': 3,
  'とても|とても': 0,
  'まずい|まずい': 2,
  'おかわり|おかわり': 2,
  'いくら|いくら': 1,
  'どうでしたか|どうでしたか': 1,
  'もちろん|もちろん': 2,
  'まだ|まだ': 1,
  'まず|まず': 1,
  '一緒に|いっしょに': 0,
  '別々に|べつべつに': 0,
  'それから|それから': 0,
  'そして|そして': 0,
  '静かに|しずかに': 1,
  'すぐ|すぐ': 1,
  'ちょっと|ちょっと': 1,
  'たいてい|たいてい': 0,
  'すごい|すごい': 2,
  'たくさん|たくさん': 3,
  'みんな|みんな': 3,
  'どうして|どうして': 1,
  'なぜ|なぜ': 1,
  'きっと|きっと': 0,
  'いつか|いつか': 1,
  'どちら|どちら': 1,
  'どっち|どっち': 1,
  'たぶん|たぶん': 1,
  'そのうち|そのうち': 0,
  'なるべく|なるべく': 0,
  'できるだけ|できるだけ': 0,
  'ぜひ|ぜひ': 1,
  'できれば|できれば': 2,
  'しばらく|しばらく': 2,
  'まもなく|まもなく': 2,
  'ついに|ついに': 1,
  'やがて|やがて': 0,
  'もうすぐ|もうすぐ': 3,
  'それまで|それまで': 0,
  'たびたび|たびたび': 0,
  'つまり|つまり': 1,
  'それで|それで': 0,
  'ところが|ところが': 3,
  'それでも|それでも': 3,
  'それに|それに': 0,
  'しかも|しかも': 2,
  'びっくり|びっくり': 3,
  'もしかすると|もしかすると': 1,
  'おそらく|おそらく': 2,
  '何度も|なんども': 1,
  '何回か|なんかいか': 3,
  // Foods, everyday nouns & katakana
  'スマートフォン|スマートフォン': 4,
  'りんご|りんご': 0,
  'みかん|みかん': 1,
  'うどん|うどん': 0,
  'そば|そば': 1,
  'ゴミ|ゴミ': 2,
  'ページ|ページ': 1,
  'くしゃみ|くしゃみ': 2,
  'はさみ|はさみ': 3,
  'おかげ|おかげ': 0,
  'せい|せい': 1,
  'わけ|わけ': 1,
  'しつけ|しつけ': 0,
  '十個|じゅっこ': 1,
  // Verbs, adjectives & set verbal phrases
  '持って行く|もっていく': 0,
  '絵を描く|えをかく': 1,
  'やりたい|やりたい': 3,
  'なりたい|なりたい': 3,
  'できる|できる': 2,
  '気をつける|きをつける': 4,
  '都合がつく|つごうがつく': 5,
  'やむ|やむ': 0,
  'なくす|なくす': 0,
  '仕方がない|しかたがない': 5,
  '役に立つ|やくにたつ': 4,
  'うれしい|うれしい': 3,
  '似ている|にている': 0,
  'らしい|らしい': 2,
  '変わった|かわった': 0,
  'さぼる|さぼる': 2,
  '世話をする|せわをする': 2,
  'いたす|いたす': 2,
  'いただく|いただく': 0,
  'くださる|くださる': 3,
  'なさる|なさる': 2,
  'ご覧になる|ごらんになる': 0,
  'お待ちする|おまちする': 0,
  'お越しになる|おこしになる': 0,
  // Compound nouns
  '写真撮影|しゃしんさつえい': 4,
  '入口付近|いりぐちふきん': 5,
  '写真集|しゃしんしゅう': 2,
  '勉強中|べんきょうちゅう': 0,
  '仕事中|しごとちゅう': 0,
  '練習問題|れんしゅうもんだい': 5,
  '白板|はくばん': 0,
  '休み時間|やすみじかん': 4,
  'お知らせ|おしらせ': 0,
  '集合場所|しゅうごうばしょ': 5,
  '担当者|たんとうしゃ': 3,
  '必要事項|ひつようじこう': 5,
  '注意事項|ちゅういじこう': 5,
  '営業時間|えいぎょうじかん': 5,
  '仮予約|かりよやく': 3,
  '予定通り|よていどおり': 4,
  '親切心|しんせつしん': 4,
  '受付係|うけつけがかり': 5,
  '禁煙席|きんえんせき': 3,
  '小銭入れ|こぜにいれ': 4,
  '気象情報|きしょうじょうほう': 4,
  '困りごと|こまりごと': 0,
  '連絡先|れんらくさき': 0,
  '往復券|おうふくけん': 3,
  '空港バス|くうこうバス': 5,
  '路線図|ろせんず': 2,
  '意見交換|いけんこうかん': 4,
  '法律違反|ほうりついはん': 5,
  '会議室|かいぎしつ': 3,
  '案内板|あんないばん': 0,
  '受付時間|うけつけじかん': 5,
  // Curated JLPT N3 Tokyo standard (NHK/Shinmeikai) downsteps
  'ゴミ出し|ごみだし': 0,
  '問題集|もんだいしゅう': 4,
  'だんだん|だんだん': 0,
  'ちょうど|ちょうど': 0,
  'まさか|まさか': 1,
  '目が覚める|めがさめる': 4,
  '横になる|よこになる': 4,
  '無理をする|むりをする': 1,
  '世界遺産|せかいいさん': 4,
  '窓側|まどがわ': 0,
  '通路側|つうろがわ': 0,
  '道に迷う|みちにまよう': 5,
  'お見舞い|おみまい': 0,
  '礼儀正しい|れいぎただしい': 6,
  '仲良く|なかよく': 1,
  '気を使う|きをつかう': 4,
  'おかげさまで|おかげさまで': 0,
  'やめる|やめる': 0,
  '絶対に|ぜったいに': 0,
  'むしろ|むしろ': 1,
  '無事に|ぶじに': 0,
  'たとえ|たとえ': 2,
  'あまりにも|あまりにも': 3,
  'その結果|そのけっか': 0,
  'というのは|というのは': 2,
  '反対側|はんたいがわ': 0,
  '相違点|そういてん': 3,
  '逆に|ぎゃくに': 0,
  '少子高齢化|しょうしこうれいか': 5,
  '公共交通機関|こうきょうこうつうきかん': 9,
  '次々に|つぎつぎに': 2,
  '詳しく|くわしく': 3,
  '依然として|いぜんとして': 0,
  'また|また': 0,
  '個人情報|こじんじょうほう': 4,
  'アプリ|アプリ': 1,
  'セキュリティ|セキュリティ': 2,
  'つなぐ|つなぐ': 0,
  '再生可能|さいせいかのう': 5,
  '再利用する|さいりようする': 3,
  'はまる|はまる': 0,
  '感動的|かんどうてき': 0,
  'しみじみ|しみじみ': 2,
  'お名前|おなまえ': 0,
  'お時間|おじかん': 2,
  'お会計|おかいけい': 0,
  'お手数|おてすう': 2,
  'ご連絡|ごれんらく': 0,
  'ご協力|ごきょうりょく': 0,
  'お返事|おへんじ': 2,
  'お詫び|おわび': 0,
  'お目にかかる|おめにかかる': 4,
  'かしこまりました|かしこまりました': 6,
  '具体例|ぐたいれい': 2,
  '小論文|しょうろんぶん': 3,
  '表現力|ひょうげんりょく': 4,
  '納得感|なっとくかん': 4,
  '不適切|ふてきせつ': 2,
  '確かに|たしかに': 1,
  '有効期限|ゆうこうきげん': 5,
  'さっき|さっき': 1,
  'ただいま|ただいま': 2,
  'あっという間に|あっというまに': 6,
  'からかう|からかう': 3,
  'ふざける|ふざける': 3,
  'いらいらする|いらいらする': 1,
  'とんでもない|とんでもない': 5,
  'しょうがない|しょうがない': 4,
  '解答用紙|かいとうようし': 5,
  '過去問|かこもん': 0,
  '達成感|たっせいかん': 4,
  'コツ|コツ': 0,
  '不正解|ふせいかい': 2,
};

async function main() {
  const accentsPath = process.argv[2] || '/tmp/kanjium-accents.txt';
  if (!fs.existsSync(accentsPath)) {
    throw Error(`Kanjium accents file not found at ${accentsPath}`);
  }

  const lines = fs.readFileSync(accentsPath, 'utf8').split(/\r?\n/).filter(Boolean);
  const byTermRead = new Map();
  const byRead = new Map();
  for (const line of lines) {
    const [term, reading, accRaw] = line.split('\t');
    if (!term || !accRaw) continue;
    const cleaned = accRaw.replace(/\([^)]*\)/g, '').split(',')[0].trim();
    if (!/^\d+$/.test(cleaned)) continue;
    const ds = Number(cleaned);
    const hira = toHira(reading || term);
    const key = `${term}|${hira}`;
    if (!byTermRead.has(key)) byTermRead.set(key, ds);
    if (!byRead.has(hira)) byRead.set(hira, new Set());
    byRead.get(hira).add(ds);
  }

  const existingPitch = fs.existsSync('content/learn/vocabulary-v2/pitch-accent.json')
    ? JSON.parse(fs.readFileSync('content/learn/vocabulary-v2/pitch-accent.json', 'utf8')).entries ?? {}
    : {};
  const n5 = JSON.parse(fs.readFileSync('content/learn/n5/inventory.json', 'utf8')).vocabulary;
  const n4Path = fs.existsSync('.obo-preview/learn/n4.json') ? '.obo-preview/learn/n4.json' : 'resources/learn/n4.json';
  const n4 = fs.existsSync(n4Path) ? JSON.parse(fs.readFileSync(n4Path, 'utf8')).vocabulary : [];
  const n3Path = fs.existsSync('.obo-preview/learn/n3.json') ? '.obo-preview/learn/n3.json' : 'resources/learn/n3.json';
  const n3 = fs.existsSync(n3Path) ? JSON.parse(fs.readFileSync(n3Path, 'utf8')).vocabulary : [];

  // Include U01 curated downsteps so dataset covers 100% of all N5+N4+N3 items
  const u01n5 = (await import('../content/learn/vocabulary-v2/n5/id/u01.mjs')).default;
  const u01n4 = (await import('../content/learn/vocabulary-v2/n4/id/u01.mjs')).default;
  const n5ById = new Map(n5.map(v => [v.id, v]));
  const n4ById = new Map(n4.map(v => [v.id, v]));
  const u01Downsteps = new Map();
  for (const e of u01n5) {
    const orig = n5ById.get(e.id);
    if (orig && e.guide?.pitch && Number.isInteger(e.guide.pitch.downstep)) {
      u01Downsteps.set(`${orig.term}|${orig.reading || orig.term}`, e.guide.pitch.downstep);
    }
  }
  for (const e of u01n4) {
    const orig = n4ById.get(e.id);
    if (orig && e.guide?.pitch && Number.isInteger(e.guide.pitch.downstep)) {
      u01Downsteps.set(`${orig.term}|${orig.reading || orig.term}`, e.guide.pitch.downstep);
    }
  }

  const entries = { ...existingPitch };
  const missing = [];
  const outOfRange = [];

  for (const v of [...n5, ...n4, ...n3]) {
    const reading = v.reading || v.term;
    const key = `${v.term}|${reading}`;
    if (key in entries) continue;
    const moraCount = splitMorae(reading).length;
    const rHira = toHira(reading);

    let ds;
    if (key in CURATED_TOKYO_DOWNSTEPS) {
      ds = CURATED_TOKYO_DOWNSTEPS[key];
    } else if (u01Downsteps.has(key)) {
      ds = u01Downsteps.get(key);
    } else if (PITCH_MAP[v.term] && Number.isInteger(PITCH_MAP[v.term].downstep)) {
      ds = PITCH_MAP[v.term].downstep;
    } else if (byTermRead.has(`${v.term}|${rHira}`)) {
      ds = byTermRead.get(`${v.term}|${rHira}`);
    } else if (v.term.endsWith('する') && byTermRead.has(`${v.term.slice(0, -2)}|${rHira.slice(0, -2)}`)) {
      ds = byTermRead.get(`${v.term.slice(0, -2)}|${rHira.slice(0, -2)}`);
    } else if (v.term.endsWith('な') && byTermRead.has(`${v.term.slice(0, -1)}|${rHira.slice(0, -1)}`)) {
      ds = byTermRead.get(`${v.term.slice(0, -1)}|${rHira.slice(0, -1)}`);
    } else if (byRead.has(rHira) && byRead.get(rHira).size === 1) {
      ds = [...byRead.get(rHira)][0];
    }

    if (ds === undefined) {
      missing.push(key);
      continue;
    }
    if (ds < 0 || ds > moraCount) {
      outOfRange.push(`${key} (downstep=${ds}, morae=${moraCount})`);
      continue;
    }
    entries[key] = ds;
  }

  if (missing.length) {
    throw Error(`Missing pitch accent for ${missing.length} items:\n${missing.join('\n')}`);
  }
  if (outOfRange.length) {
    throw Error(`Out-of-range pitch downsteps:\n${outOfRange.join('\n')}`);
  }

  const sortedEntries = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b, 'ja')));
  const out = {
    source: {
      project: 'Kanjium (Tokyo pitch accent database) + Obo curated N5/N4/N3 entries',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      url: 'https://github.com/mifunetoshiro/kanjium',
    },
    entries: sortedEntries,
  };

  fs.writeFileSync('content/learn/vocabulary-v2/pitch-accent.json', JSON.stringify(out, null, 2) + '\n');
  console.log(`Built pitch-accent.json: ${Object.keys(sortedEntries).length} unique N5+N4+N3 vocabulary entries (100% coverage, 0 out-of-range).`);
}

main();
