const IDS = ['a', 'b', 'c', 'd'];

function rotateMcq(seed, opts, fbId, fbEn) {
  const shift = seed % 4;
  const outOpts = [];
  const outFbId = [];
  const outFbEn = [];
  for (let i = 0; i < 4; i++) {
    const src = (i - shift + 4) % 4;
    outOpts.push(opts[src]);
    outFbId.push(fbId[src]);
    outFbEn.push(fbEn[src]);
  }
  return { options: outOpts, fbId: outFbId, fbEn: outFbEn, correct: IDS[shift] };
}

const STAR_PERMS = [
  [2, 0, 3, 1],
  [1, 3, 0, 2],
  [3, 1, 2, 0],
  [2, 3, 1, 0],
  [1, 0, 3, 2],
];

function shuffleStar(seed, orderedChunks) {
  const perm = STAR_PERMS[seed % STAR_PERMS.length];
  // options[slot] = orderedChunks[perm[slot]]
  const options = perm.map((srcIdx) => orderedChunks[srcIdx]);
  // For each true sentence position p (0..3), find which option index holds p
  const order = [0, 1, 2, 3].map((pos) => IDS[perm.indexOf(pos)]);
  return { options, order };
}

export function n3Spec(cfg) {
  const num = Number(cfg.id.slice(1));
  const q1Rot = rotateMcq(num, cfg.q1[1], cfg.q1[2], cfg.q1[3]);
  const q2Rot = rotateMcq(num + 2, cfg.q2[1], cfg.q2[2], cfg.q2[3]);
  const q3Shuf = shuffleStar(num, cfg.q3[2]);

  return {
    id: cfg.id,
    title: { id: cfg.title[0], en: cfg.title[1] },
    meaning: {
      headingId: cfg.meaning[0],
      headingEn: cfg.meaning[1],
      leadId: cfg.meaning[2],
      leadEn: cfg.meaning[3],
    },
    paraphrase: { ja: cfg.paraphrase[0], id: cfg.paraphrase[1], en: cfg.paraphrase[2] },
    beforeAfter: {
      beforeJa: cfg.beforeAfter[0],
      afterJa: cfg.beforeAfter[1],
      beforeId: cfg.beforeAfter[2],
      beforeEn: cfg.beforeAfter[3],
      afterId: cfg.beforeAfter[4],
      afterEn: cfg.beforeAfter[5],
    },
    tokens: cfg.tokens,
    formation: {
      sampleBase: cfg.formation[0],
      sampleFormed: cfg.formation[1],
      noteId: cfg.formation[2],
      noteEn: cfg.formation[3],
      constraintEn: cfg.formation[4],
      ...(cfg.formation[5] ? { secondRow: cfg.formation[5] } : {}),
    },
    sentence: {
      ja: cfg.sentence[0],
      id: cfg.sentence[1],
      en: cfg.sentence[2],
      noteId: cfg.sentence[3],
      noteEn: cfg.sentence[4],
      ...(cfg.sentence[5] ? { labelId: cfg.sentence[5] } : {}),
      ...(cfg.sentence[6] ? { labelEn: cfg.sentence[6] } : {}),
    },
    dialogue: {
      aJa: cfg.dialogue[0],
      aId: cfg.dialogue[1],
      aEn: cfg.dialogue[2],
      bJa: cfg.dialogue[3],
      bId: cfg.dialogue[4],
      bEn: cfg.dialogue[5],
      noteId: cfg.dialogue[6],
      noteEn: cfg.dialogue[7],
      ...(cfg.dialogue[8] ? { labelId: cfg.dialogue[8] } : {}),
      ...(cfg.dialogue[9] ? { labelEn: cfg.dialogue[9] } : {}),
    },
    reading: {
      ja: cfg.reading[0],
      id: cfg.reading[1],
      en: cfg.reading[2],
      noteId: cfg.reading[3],
      noteEn: cfg.reading[4],
      ...(cfg.reading[5] ? { labelId: cfg.reading[5] } : {}),
      ...(cfg.reading[6] ? { labelEn: cfg.reading[6] } : {}),
    },
    contrast: {
      ja: cfg.contrast[0],
      id: cfg.contrast[1],
      en: cfg.contrast[2],
      rightNoteId: cfg.contrast[3],
      rightNoteEn: cfg.contrast[4],
      takeawayId: cfg.contrast[5],
      takeawayEn: cfg.contrast[6],
      ...(cfg.contrast[7] ? { shortMeaningId: cfg.contrast[7] } : {}),
      ...(cfg.contrast[8] ? { shortMeaningEn: cfg.contrast[8] } : {}),
    },
    trap: {
      wrong: cfg.trap[0],
      right: cfg.trap[1],
      reasonId: cfg.trap[2],
      reasonEn: cfg.trap[3],
    },
    reminder: { ja: cfg.reminder[0], id: cfg.reminder[1], en: cfg.reminder[2] },
    q1: {
      stem: cfg.q1[0],
      options: q1Rot.options,
      correct: q1Rot.correct,
      fbId: q1Rot.fbId,
      fbEn: q1Rot.fbEn,
      expId: cfg.q1[4],
      expEn: cfg.q1[5],
    },
    q2: {
      stem: cfg.q2[0],
      options: q2Rot.options,
      correct: q2Rot.correct,
      fbId: q2Rot.fbId,
      fbEn: q2Rot.fbEn,
      expId: cfg.q2[4],
      expEn: cfg.q2[5],
    },
    q3: {
      before: cfg.q3[0],
      after: cfg.q3[1],
      options: q3Shuf.options,
      order: q3Shuf.order,
      starSlot: 2,
      transId: cfg.q3[3],
      transEn: cfg.q3[4],
      expId: cfg.q3[5],
      expEn: cfg.q3[6],
    },
    q4: {
      promptId: cfg.q4[0],
      promptEn: cfg.q4[1],
      before: cfg.q4[2],
      after: cfg.q4[3],
      cues: cfg.q4[4],
      accepted: cfg.q4[5],
      trap: cfg.q4[6]
        ? { wrong: cfg.q4[6], fbId: cfg.q4[7], fbEn: cfg.q4[8] }
        : null,
      expId: cfg.q4[9],
      expEn: cfg.q4[10],
    },
  };
}
