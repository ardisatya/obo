// Shared Japanese linguistic helpers for Vocabulary v2 authoring & compilation.
// Pure deterministic morphology + reading distractors + curated sensei grammar rules.

const GODAN_IRU_ERU = new Set([
  '帰る', '走る', '入る', '知る', '要る', '減る', '切る', '喋る', '滑る', '握る',
  '練る', '参る', '交じる', '混じる', '限る', '焦る', '蹴る', '散る', '照る',
  '湿る', '茂る', '嘲る', '遮る', '罵る', '捻る', '翻る', '蘇る', '裏切る',
]);

const ICHIDAN_VERBS = new Set([
  '起きる', '寝る', '食べる', '見る', '浴びる', '着る', '降りる', '出る', 'いる',
  '生まれる', '借りる', '疲れる', '出かける', '忘れる', '覚える', '調べる',
  '伝える', '教える', '開ける', '閉める', '捨てる', '付ける', '止める', '入れる',
  '集める', '続ける', '決める', '考える', 'できる', '答える', '気をつける', '助ける',
  '増える', '変える', '始める', '終える', '慣れる', '受ける', '届ける', '並べる',
  '見つける', '片付ける', '壊れる', '倒れる', '折れる', '割れる', '汚れる', '濡れる',
  '晴れる', '冷える', '温める', '冷める', '焼ける', '煮える', '売れる', '切れる',
  '抜ける', '外れる', '遅れる', '乗り換える', '乗り遅れる', '育てる', '褒める',
  '認める', '確かめる', 'まとめる', '諦める', 'あきらめる', '比べる', '数える',
  '備える', '支える', '迎える', '抱える', '押さえる', '抑える', '捕まえる', '間違える',
  '着替える', '取り替える', '差し上げる', '申し上げる', '立てる', '建てる', '投げる',
  '下げる', '上げる', '逃げる', '混ぜる', '載せる', '乗せる', '見せる', '痩せる',
  '合わせる', '知らせる', '任せる', '預ける', '届ける', '避ける', '分ける', '漬ける',
  '掛ける', 'かける', '届ける', '欠ける', '負ける', '抜ける', '溶ける', '解ける',
  '焼ける', '開ける', '広げる', '曲げる', 'げる', '調べる', '比べる', '並べる',
  '食べる', '述べる', '浮かべる', '調べる', '覚める', '冷める', '進める', '勧める',
  '務める', '勤める', '努める', '辞める', 'やめる', '染める', '締める', '閉める',
  '詰める', '埋める', '求める', '集める', '眺める', '褒める', '慰める', 'いじめる',
  '確かめる', '温める', '強める', '弱める', '深める', '高める', '広める', '早める',
  '遅める', 'まとめる', '含める', '定める', '認める', '勧める', '見つめる', '離れる',
  '流れる', '訪れる', '溢れる', '現れる', '生まれる', '倒れる', '壊れる', '別れる',
  '分かれる', '疲れる', '慣れる', '売れる', '取れる', '切れる', '折れる', '割れる',
  '破れる', '敗れる', '外れる', '離れる', '隠れる', '優れる', '遅れる', '逃れる',
  '晴れる', '濡れる', '揺れる', '触れる', '恐れる', '呆れる', '憧れる', '訪れる',
  '越える', '超える', '消える', '見える', '聞こえる', '覚える', '増える', '終える',
  '冷える', '燃える', '生える', '栄える', '耐える', '堪える', '絶える', '与える',
  '加える', '変える', '換える', '代える', '替える', '替える', '支える', '伝える',
  '答える', '応える', '訴える', '整える', '備える', '唱える', '捉える', '迎える',
  '抱える', '抑える', '押さえる', '捕まえる', '間違える', '考える', '数える', '教える',
  '植える', '飢える', '据える', '揃える', '控える', '仕える', '仕入れる', '受け入れる',
  '取り入れる', '申し入れる', '生きている', '似ている', '借りる', '足りる', '降りる',
  '落ちる', '閉じる', '信じる', '感じる', '応じる', '通じる', '演じる', '禁じる',
  '命じる', '生じる', '過ぎる', '起きる', '生きる', '出来る', '浴びる', '伸びる',
  '延びる', '帯びる', '錆びる', '滅びる', '詫びる', '似る', '煮る', '見る', '診る',
  '観る', '着る', '老いる', '悔いる', '報いる', '試みる', '顧みる', '率いる', '用いる',
  '引き受ける', '受け付ける', '片付ける', '見つける', '気をつける',
  '思い出せる', '見かける', '話しかける', '出かける', '追いかける', '問いかける',
  '立てる', '組み立てる', '引き立てる', '役立てる', '育てる', '捨てる', '当てる',
  '充てる', '企てる', '隔てる', '慌てる', '撫でる', '茹でる', '混ぜる', '乗せる',
  '載せる', '寄せる', '見せる', '知らせる', '合わせる', '任せる', '済ませる', '痩せる',
  '伏せる', '被せる', '驚かせる', '喜ばせる', '待たせる', '行かせる',
]);

const U_TO_I = { う: 'い', く: 'き', ぐ: 'ぎ', す: 'し', つ: 'ち', ぬ: 'に', ぶ: 'び', む: 'み', る: 'り' };
const U_TO_A = { う: 'わ', く: 'か', ぐ: 'が', す: 'さ', つ: 'た', ぬ: 'な', ぶ: 'ば', む: 'ま', る: 'ら' };

export const stripAnn = (text) => String(text || '').replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1');

export function detectVerbGroup(term) {
  if (term === 'する' || term.endsWith('する') || term === '来る' || term.endsWith('来る')) return 'verb-3';
  if (term.endsWith('ている') || term.endsWith('でいる')) return 'verb-2';
  if (GODAN_IRU_ERU.has(term)) return 'verb-1';
  if (ICHIDAN_VERBS.has(term)) return 'verb-2';
  // Compound verbs ending in ichidan stems
  if (/(?:ける|げる|せる|ぜる|てる|でる|ねる|べる|める|れる|える|きる|ぎる|じる|ちる|びる|みる|りる)$/u.test(term)) {
    if (/(?:帰る|走る|入る|知る|要る|減る|切る|滑る|握る|限る|焦る|蹴る|散る|照る|混じる|交じる)$/u.test(term)) return 'verb-1';
    return 'verb-2';
  }
  return 'verb-1';
}

export function conjugateAnnotatedVerb(annotatedTerm, pos) {
  const plain = stripAnn(annotatedTerm);
  if (plain === 'する') return { masu: 'します', te: 'して', nai: 'しない' };
  if (plain.endsWith('する')) {
    const stem = annotatedTerm.slice(0, -2);
    return { masu: `${stem}します`, te: `${stem}して`, nai: `${stem}しない` };
  }
  if (plain === '来る') {
    return { masu: '来[き]ます', te: '来[き]て', nai: '来[こ]ない' };
  }
  if (plain.endsWith('来る')) {
    const prefix = annotatedTerm.replace(/来(?:\[[^\]]+\])?る$/u, '');
    return { masu: `${prefix}来[き]ます`, te: `${prefix}来[き]て`, nai: `${prefix}来[こ]ない` };
  }
  if (plain === 'ある') return { masu: 'あります', te: 'あって', nai: 'ない' };
  if (plain === '行く' || plain.endsWith('行く')) {
    const stem = annotatedTerm.slice(0, -1);
    return { masu: `${stem}きます`, te: `${stem}って`, nai: `${stem}かない` };
  }
  if (/(?:いらっしゃる|くださる|おっしゃる|なさる)$/u.test(plain)) {
    const stem = annotatedTerm.slice(0, -1);
    return { masu: `${stem}います`, te: `${stem}って`, nai: `${stem}らない` };
  }
  if (pos === 'verb-2') {
    const stem = annotatedTerm.slice(0, -1);
    return { masu: `${stem}ます`, te: `${stem}て`, nai: `${stem}ない` };
  }
  // Group 1 (Godan)
  const last = annotatedTerm.slice(-1);
  const stem = annotatedTerm.slice(0, -1);
  const masu = `${stem}${U_TO_I[last] ?? 'り'}ます`;
  const nai = `${stem}${U_TO_A[last] ?? 'ら'}ない`;
  let te;
  if (last === 'う' || last === 'つ' || last === 'る') te = `${stem}って`;
  else if (last === 'む' || last === 'ぶ' || last === 'ぬ') te = `${stem}んで`;
  else if (last === 'く') te = `${stem}いて`;
  else if (last === 'ぐ') te = `${stem}いで`;
  else if (last === 'す') te = `${stem}して`;
  else te = `${stem}て`;
  return { masu, te, nai };
}

/** Annotate a headword term with its canonical reading cleanly (kanji[reading] or stem+okurigana). */
export function annotateTerm(term, reading) {
  if (!/\p{Script=Han}/u.test(term) || !reading) return term;
  // Strip matching kana prefix and suffix so okurigana stays outside brackets
  const tChars = [...term];
  const rChars = [...reading];
  let pre = 0;
  while (pre < tChars.length && pre < rChars.length && tChars[pre] === rChars[pre] && !/\p{Script=Han}/u.test(tChars[pre])) {
    pre++;
  }
  let tEnd = tChars.length;
  let rEnd = rChars.length;
  while (tEnd > pre && rEnd > pre && tChars[tEnd - 1] === rChars[rEnd - 1] && !/\p{Script=Han}/u.test(tChars[tEnd - 1])) {
    tEnd--;
    rEnd--;
  }
  const midTerm = tChars.slice(pre, tEnd).join('');
  const midRead = rChars.slice(pre, rEnd).join('');
  const prefix = tChars.slice(0, pre).join('');
  const suffix = tChars.slice(tEnd).join('');
  // If midTerm contains internal kana (e.g. 消しゴム, 持って行く, 絵を描く, 受け取る, 気をつける), handle carefully
  if (!/^[\p{Script=Han}々〆ヵヶ]+$/u.test(midTerm)) {
    // Split midTerm by kana runs and match against midRead
    const parts = midTerm.split(/([^\p{Script=Han}々〆ヵヶ]+)/u).filter(Boolean);
    let cursor = 0;
    let out = prefix;
    let ok = true;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!/\p{Script=Han}/u.test(part)) {
        const found = midRead.indexOf(part, cursor);
        if (found < 0) { ok = false; break; }
        cursor = found + part.length;
        out += part;
      } else {
        const nextKana = parts[i + 1];
        if (nextKana) {
          const nextIdx = midRead.indexOf(nextKana, cursor + 1);
          if (nextIdx < 0) { ok = false; break; }
          const chunk = midRead.slice(cursor, nextIdx);
          out += `${part}[${chunk}]`;
          cursor = nextIdx;
        } else {
          const chunk = midRead.slice(cursor);
          if (!chunk) { ok = false; break; }
          out += `${part}[${chunk}]`;
          cursor = midRead.length;
        }
      }
    }
    if (ok && cursor === midRead.length) return out + suffix;
    return term; // safe literal fallback
  }
  if (!midRead) return term;
  return `${prefix}${midTerm}[${midRead}]${suffix}`;
}

/** Generate 3 phonetically plausible Japanese reading distractors for a kanji word. */
export function buildReadingDistractors(reading, unitReadings) {
  const candidates = new Set();
  const add = (r) => {
    if (r && r !== reading && /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(r)) {
      candidates.add(r);
    }
  };

  // 1. Long-vowel & sokuon confusions (classic JLPT traps)
  if (reading.includes('う')) add(reading.replace('う', ''));
  if (reading.includes('い') && reading.length >= 3) add(reading.replace(/([えけせねめれ])い/u, '$1'));
  if (reading.includes('っ')) add(reading.replace('っ', ''));
  else if (reading.length >= 3 && /[かきくけこさしすせそたちつてと]/u.test(reading[1])) {
    add(reading[0] + 'っ' + reading.slice(1));
  }
  if (/([おこそとのほもよろごぞどぼ])(?!う)/u.test(reading)) {
    add(reading.replace(/([おこそとのほもよろごぞどぼ])(?!う)/u, '$1う'));
  }

  // 2. Dakuten / rendaku flips
  const voicePairs = [
    ['か', 'が'], ['き', 'ぎ'], ['く', 'ぐ'], ['け', 'げ'], ['こ', 'ご'],
    ['さ', 'ざ'], ['し', 'じ'], ['す', 'ず'], ['せ', 'ぜ'], ['そ', 'ぞ'],
    ['た', 'だ'], ['ち', 'ぢ'], ['つ', 'づ'], ['て', 'で'], ['と', 'ど'],
    ['は', 'ば'], ['ひ', 'び'], ['ふ', 'ぶ'], ['へ', 'べ'], ['ほ', 'ぼ'],
    ['は', 'ぱ'], ['ふ', 'ぷ'], ['ほ', 'ぽ'],
  ];
  for (const [a, b] of voicePairs) {
    if (reading.includes(a)) add(reading.replace(a, b));
    if (reading.includes(b)) add(reading.replace(b, a));
  }

  // 3. Same-unit readings of similar length
  for (const r of unitReadings) {
    if (r && r !== reading && Math.abs(r.length - reading.length) <= 2) add(r);
  }
  for (const r of unitReadings) {
    if (r && r !== reading) add(r);
  }

  // Filter & return top 3
  return [...candidates].slice(0, 3);
}
