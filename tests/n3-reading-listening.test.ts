import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Store } from '../electron/store';
import { registerReading } from '../electron/reading-service';
import { registerListening } from '../electron/listening-service';
import type { Register } from '../electron/learn-service';
import type { VoiceConfig } from '../electron/voice-service';
import {
  bestProgressScore,
  findNextItemId,
  formatCountdown,
  formatOptionNumber,
  glossaryDeckName,
  isMatchingGlossaryDeck,
  listeningMondaiLabel,
  readingGenreLabel,
  stripFuriganaMarkup,
} from '../src/reading/skill-helpers';
import {
  isKnownOptionVisualId,
  isKnownSituationIllustrationId,
} from '../src/listening/listening-visuals';
import { StudyStore } from '../electron/study-store';

const ROOT = process.cwd();
const RESOURCES = path.join(ROOT, 'resources');
const PREVIEW = path.join(ROOT, '.obo-preview');

function loadJson(filePath: string) {
  assert.ok(fs.existsSync(filePath), `Missing expected bundle: ${filePath}`);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function findUnannotatedKanji(text: string | undefined): string[] {
  if (!text) return [];
  const stripped = text.replace(/[\u4e00-\u9faf\u3400-\u4dbf\u3005ヶヵ々]+\[[^\[\]]+\]/g, '');
  return stripped.match(/[\u4e00-\u9faf\u3400-\u4dbf\u3005]/g) ?? [];
}

function countPureJpChars(text: string | undefined): number {
  if (!text) return 0;
  return text.replace(/\[[^\[\]]*\]/g, '').replace(/\s+/g, '').length;
}

function createHarness() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'obo-n3-skills-'));
  const store = new Store(path.join(tmpDir, 'obo.db'));
  const handlers = new Map<string, (...args: any[]) => any>();
  const register: Register = (channel, handler) => {
    handlers.set(channel, handler);
  };
  const offVoice = async (): Promise<VoiceConfig> => ({
    ttsProvider: 'off',
    sttProvider: 'off',
    voiceSpeed: 1,
    voicevoxSpeaker: 3,
    voicevoxUrl: '',
    elevenlabsApiKey: '',
    elevenlabsBaseUrl: '',
    ttsApiKey: '',
    ttsBaseUrl: '',
    ttsModel: '',
    ttsVoice: '',
    sttApiKey: '',
    sttBaseUrl: '',
    sttModel: '',
    whisperUrl: '',
  });
  registerReading(register, store, RESOURCES);
  registerListening(register, store, RESOURCES, tmpDir, offVoice);
  return {
    store,
    call: <T = any>(channel: string, ...args: any[]): T => {
      const fn = handlers.get(channel);
      assert.ok(fn, `Handler not registered: ${channel}`);
      return fn(...args);
    },
    cleanup: () => {
      store.db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('Compiled N3 Reading & Listening v2 bundles meet all P0-P2 quality, balance, length, furigana, grammar, and visual invariants', () => {
  const n3Course = loadJson(path.join(RESOURCES, 'learn', 'n3.json'));
  const validObjectiveIds = new Set<string>(
    (n3Course.objectives ?? []).map((o: any) => o.id)
  );
  assert.equal(validObjectiveIds.size, 140);

  const minReadingChars: Record<string, number> = { short: 180, medium: 300, long: 500, info: 310 };
  const minListeningChars: Record<string, number> = { task: 220, point: 210, gist: 300 };

  for (const base of [RESOURCES, PREVIEW]) {
    for (const suffix of ['', '-en']) {
      const reading = loadJson(path.join(base, 'learn', `reading-n3${suffix}.json`));
      assert.equal(reading.courseId, 'jlpt-n3');
      assert.equal(reading.version, '2.0.0');
      assert.equal(reading.passages.length, 16);

      const genreCounts: Record<string, number> = {};
      const readingAnswers: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
      const readingGrammarIds = new Set<string>();
      const readingSkillCounts: Record<string, number> = {};
      let readingQuestions = 0;

      for (const p of reading.passages) {
        genreCounts[p.genre] = (genreCounts[p.genre] ?? 0) + 1;
        assert.ok((p.glossary?.length ?? 0) >= 5, `${p.id} glossary must have >= 5 items`);

        let passageChars = 0;
        if (p.documentHeader) {
          for (const key of ['badge', 'title', 'from', 'to', 'date', 'subject']) {
            const val = p.documentHeader[key];
            if (val) {
              assert.deepEqual(findUnannotatedKanji(val), [], `Unannotated kanji in ${p.id}.documentHeader.${key}`);
              passageChars += countPureJpChars(val);
            }
          }
        }
        for (const block of p.blocks) {
          if (block.type === 'paragraph') {
            for (const sp of block.spans) {
              assert.deepEqual(findUnannotatedKanji(sp.text), [], `Unannotated kanji in ${p.id}.${block.id}`);
              passageChars += countPureJpChars(sp.text);
            }
          } else if (block.type === 'table') {
            if (block.caption) {
              assert.deepEqual(findUnannotatedKanji(block.caption), [], `Unannotated kanji in ${p.id}.${block.id}.caption`);
              passageChars += countPureJpChars(block.caption);
            }
            for (const h of block.headers ?? []) {
              assert.deepEqual(findUnannotatedKanji(h), [], `Unannotated kanji in ${p.id}.${block.id}.header`);
              passageChars += countPureJpChars(h);
            }
            for (const row of block.rows) {
              for (const cell of row.cells) {
                for (const sp of cell) {
                  assert.deepEqual(findUnannotatedKanji(sp.text), [], `Unannotated kanji in ${p.id}.${block.id}.${row.id}`);
                  passageChars += countPureJpChars(sp.text);
                }
              }
            }
          } else if (block.type === 'notes') {
            if (block.title) {
              assert.deepEqual(findUnannotatedKanji(block.title), [], `Unannotated kanji in ${p.id}.${block.id}.title`);
              passageChars += countPureJpChars(block.title);
            }
            for (const item of block.items) {
              for (const sp of item.spans) {
                assert.deepEqual(findUnannotatedKanji(sp.text), [], `Unannotated kanji in ${p.id}.${block.id}.${item.id}`);
                passageChars += countPureJpChars(sp.text);
              }
            }
          }
        }
        assert.ok(
          passageChars >= minReadingChars[p.genre],
          `${p.id} (${p.genre}) length ${passageChars} < ${minReadingChars[p.genre]}`
        );

        for (const q of p.questions) {
          readingQuestions += 1;
          readingAnswers[q.correctOptionId] = (readingAnswers[q.correctOptionId] ?? 0) + 1;
          readingSkillCounts[q.skill] = (readingSkillCounts[q.skill] ?? 0) + 1;
          assert.ok(q.promptTranslation && q.promptTranslation.length > 5, `Missing promptTranslation in ${q.id}`);
          assert.deepEqual(findUnannotatedKanji(q.prompt), [], `Unannotated kanji in ${q.id}.prompt`);
          if (q.skill === 'reference') {
            assert.ok((q.underlineSpanIds?.length ?? 0) > 0, `Reference question ${q.id} must declare underlineSpanIds`);
          }
          for (const opt of q.options) {
            assert.deepEqual(findUnannotatedKanji(opt.text), [], `Unannotated kanji in ${q.id}.option.${opt.id}`);
          }
        }
        for (const link of p.grammarLinks ?? []) {
          assert.ok(
            validObjectiveIds.has(link.objectiveId),
            `Invalid N3 grammar objectiveId ${link.objectiveId} in reading ${p.id}`
          );
          readingGrammarIds.add(link.objectiveId);
        }
      }
      assert.deepEqual(genreCounts, { short: 4, medium: 5, long: 3, info: 4 });
      assert.equal(readingQuestions, 47);
      assert.ok(readingGrammarIds.size >= 90, `Reading unique N3 grammar coverage ${readingGrammarIds.size} < 90`);
      assert.ok((readingSkillCounts.inference ?? 0) >= 6, `Reading inference count ${readingSkillCounts.inference ?? 0} < 6`);
      assert.ok((readingSkillCounts.reference ?? 0) >= 5, `Reading reference count ${readingSkillCounts.reference ?? 0} < 5`);
      for (const k of ['a', 'b', 'c', 'd']) {
        const share = readingAnswers[k] / readingQuestions;
        assert.ok(share >= 0.18 && share <= 0.32, `Reading answer key "${k}" unbalanced: ${readingAnswers[k]}/${readingQuestions}`);
      }

      const listening = loadJson(path.join(base, 'learn', `listening-n3${suffix}.json`));
      assert.equal(listening.courseId, 'jlpt-n3');
      assert.equal(listening.version, '2.0.0');
      assert.equal(listening.sets.length, 10);

      const mondaiCounts: Record<string, number> = {};
      const listening4: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
      const listening3: Record<string, number> = { a: 0, b: 0, c: 0 };
      const listeningGrammarIds = new Set<string>();
      let listeningQuestions = 0;
      let total4 = 0;
      let total3 = 0;

      for (const s of listening.sets) {
        mondaiCounts[s.mondai] = (mondaiCounts[s.mondai] ?? 0) + 1;
        assert.ok((s.glossary?.length ?? 0) >= 5, `${s.id} glossary must have >= 5 items`);

        for (const q of s.questions) {
          listeningQuestions += 1;
          assert.deepEqual(findUnannotatedKanji(q.prompt), [], `Unannotated kanji in ${q.id}.prompt`);
          if (q.options.length === 4) {
            listening4[q.correctOptionId] = (listening4[q.correctOptionId] ?? 0) + 1;
            total4 += 1;
          } else if (q.options.length === 3) {
            listening3[q.correctOptionId] = (listening3[q.correctOptionId] ?? 0) + 1;
            total3 += 1;
          }

          let spokenChars = 0;
          for (const tr of q.turns) {
            assert.deepEqual(findUnannotatedKanji(tr.text), [], `Unannotated kanji in ${q.id}.${tr.id}`);
            if (tr.section === 'intro' || tr.section === 'dialogue' || tr.section === 'question') {
              spokenChars += countPureJpChars(tr.text);
            }
          }
          if (minListeningChars[q.mondai]) {
            assert.ok(
              spokenChars >= minListeningChars[q.mondai],
              `${q.id} (${q.mondai}) spoken length ${spokenChars} < ${minListeningChars[q.mondai]}`
            );
          }

          for (const opt of q.options) {
            assert.deepEqual(findUnannotatedKanji(opt.text), [], `Unannotated kanji in ${q.id}.option.${opt.id}`);
            if (s.mondai === 'task') {
              assert.ok(
                isKnownOptionVisualId(opt.visualId),
                `Unknown or missing visualId "${opt.visualId}" on Mondai 1 option ${q.id}/${opt.id}`
              );
            }
          }

          if (s.mondai === 'gist' || s.mondai === 'utterance' || s.mondai === 'response') {
            assert.equal(q.audioOnlyOptions, true, `${q.id} should be audioOnlyOptions`);
          }
          if (s.mondai === 'utterance') {
            assert.ok(q.situation?.description, `${q.id} missing Mondai 4 situation card`);
            assert.ok(
              isKnownSituationIllustrationId(q.situation?.illustration),
              `Unknown or missing situation.illustration "${q.situation?.illustration}" on Mondai 4 ${q.id}`
            );
          }
        }
        for (const link of s.grammarLinks ?? []) {
          assert.ok(
            validObjectiveIds.has(link.objectiveId),
            `Invalid N3 grammar objectiveId ${link.objectiveId} in listening ${s.id}`
          );
          listeningGrammarIds.add(link.objectiveId);
        }
      }
      assert.deepEqual(mondaiCounts, { task: 2, point: 2, gist: 2, utterance: 2, response: 2 });
      assert.equal(listeningQuestions, 25);
      assert.ok(listeningGrammarIds.size >= 50, `Listening unique N3 grammar coverage ${listeningGrammarIds.size} < 50`);
      for (const k of ['a', 'b', 'c', 'd']) {
        const share = listening4[k] / total4;
        assert.ok(share >= 0.15 && share <= 0.35, `Listening 4-opt "${k}" unbalanced: ${listening4[k]}/${total4}`);
      }
      for (const k of ['a', 'b', 'c']) {
        const share = listening3[k] / total3;
        assert.ok(share >= 0.2 && share <= 0.45, `Listening 3-opt "${k}" unbalanced: ${listening3[k]}/${total3}`);
      }
    }
  }
});

test('Reading service masks keys before answer/submit, emits promptTranslation, and persists progress in SQLite', () => {
  const h = createHarness();
  try {
    const initialCatalog = h.call('reading:catalog', 'jlpt-n3');
    assert.equal(initialCatalog.total, 16);
    assert.equal(initialCatalog.completed, 0);

    // Practice flow
    const practice = h.call('reading:start', 'jlpt-n3', 'N3-R01', 'practice', true);
    assert.equal(practice.questions.length, 2);
    assert.ok(practice.questions[0].promptTranslation, 'Session should expose promptTranslation');
    assert.equal(practice.questions[0].correctOptionId, undefined);
    assert.equal(practice.questions[0].evidenceSpanIds, undefined);

    const afterQ1 = h.call('reading:answer', {
      sessionId: practice.id,
      questionId: practice.questions[0].id,
      optionId: 'a',
    });
    assert.ok(afterQ1.questions[0].correctOptionId, 'Practice should reveal key immediately after answering');
    assert.ok(afterQ1.questions[0].evidenceSpanIds.length > 0);
    assert.equal(afterQ1.questions[1].correctOptionId, undefined, 'Unanswered question must remain masked');
    assert.equal(afterQ1.completed, false);

    const afterQ2 = h.call('reading:answer', {
      sessionId: practice.id,
      questionId: practice.questions[1].id,
      optionId: 'b',
    });
    assert.equal(afterQ2.completed, true);
    assert.ok(afterQ2.score && typeof afterQ2.score.percent === 'number');

    const updatedCatalog = h.call('reading:catalog', 'jlpt-n3');
    assert.equal(updatedCatalog.completed, 1);
    const r01 = updatedCatalog.passages.find((p: any) => p.id === 'N3-R01');
    assert.equal(r01.progress.completed, true);
    assert.equal(r01.progress.attempts, 1);
    assert.equal(r01.progress.bestPracticeScore, afterQ2.score.percent);

    // Exam flow on info retrieval passage
    const exam = h.call('reading:start', 'jlpt-n3', 'N3-R13', 'exam', true);
    const afterExamPick = h.call('reading:answer', {
      sessionId: exam.id,
      questionId: exam.questions[0].id,
      optionId: 'c',
    });
    assert.equal(afterExamPick.questions[0].correctOptionId, undefined, 'Exam must hide keys before submitExam');
    const submitted = h.call('reading:submitExam', { sessionId: exam.id });
    assert.equal(submitted.submitted, true);
    assert.equal(submitted.completed, true);
    assert.ok(submitted.questions[0].correctOptionId);

    const finalCatalog = h.call('reading:catalog', 'jlpt-n3');
    assert.equal(finalCatalog.completed, 2);
  } finally {
    h.cleanup();
  }
});

test('Listening service preserves Mondai 1 visualId & Mondai 4 illustration, masks audioOnlyOptions, grades Practice & Exam, and falls back cleanly', async () => {
  const h = createHarness();
  try {
    const initialCatalog = h.call('listening:catalog', 'jlpt-n3');
    assert.equal(initialCatalog.total, 10);
    assert.equal(initialCatalog.completed, 0);

    // Mondai 1 visualId propagation
    const m1 = h.call('listening:start', 'jlpt-n3', 'N3-L01', 'practice', true);
    assert.equal(m1.questions[0].options[0].visualId, 'table-setup');

    // Practice flow on Mondai 3 (gist, audioOnlyOptions: true)
    const practice = h.call('listening:start', 'jlpt-n3', 'N3-L05', 'practice', true);
    assert.equal(practice.mondai, 'gist');
    assert.equal(practice.questions[0].audioOnlyOptions, true);
    assert.equal(practice.questions[0].options[0].text, undefined, 'audioOnlyOptions text must be masked before answering');

    // Audio resolver graceful fallback when TTS is off
    const audioRes = await h.call('listening:audio', {
      sessionId: practice.id,
      courseId: 'jlpt-n3',
      questionId: practice.questions[0].id,
      turnId: practice.questions[0].turns[0].id,
      speed: 1.0,
    });
    assert.equal(audioRes.available, false);
    assert.ok(audioRes.plainText.length > 0 && !audioRes.plainText.includes('['), 'plainText must strip furigana brackets');

    // Answer all questions in Practice
    let current = practice;
    for (const q of practice.questions) {
      current = h.call('listening:answer', {
        sessionId: practice.id,
        courseId: 'jlpt-n3',
        questionId: q.id,
        optionId: 'a',
        submissionId: `sub-${q.id}`,
      });
    }
    assert.equal(current.completed, true);
    assert.ok(typeof current.score === 'number');
    assert.ok(current.questions[0].options[0].text, 'audioOnlyOptions text must be revealed after answering');
    assert.ok(current.answers[0].revealedOptionTexts?.a);

    const catalogAfterPractice = h.call('listening:catalog', 'jlpt-n3');
    assert.equal(catalogAfterPractice.completed, 1);

    // Exam flow on Mondai 4 (utterance) with situation.illustration
    const exam = h.call('listening:start', 'jlpt-n3', 'N3-L07', 'exam', true);
    assert.ok(exam.questions[0].situation?.place);
    assert.equal(exam.questions[0].situation?.illustration, 'office-proposal-boss');
    const afterDraft = h.call('listening:answer', {
      sessionId: exam.id,
      courseId: 'jlpt-n3',
      questionId: exam.questions[0].id,
      optionId: 'b',
      submissionId: 'exam-draft-1',
    });
    assert.equal(afterDraft.answers.length, 0, 'Exam mode must not reveal answers before submitExam');
    assert.equal(afterDraft.questions[0].options[0].text, undefined);

    const submitted = h.call('listening:submitExam', {
      sessionId: exam.id,
      courseId: 'jlpt-n3',
      answers: exam.questions.map((q: any) => ({ questionId: q.id, optionId: 'a', submissionId: `ex-${q.id}` })),
    });
    assert.equal(submitted.completed, true);
    assert.equal(submitted.answers.length, exam.questions.length);
    assert.ok(submitted.questions[0].options[0].text, 'Exam submit must reveal audioOnlyOptions text');

    const finalCatalog = h.call('listening:catalog', 'jlpt-n3');
    assert.equal(finalCatalog.completed, 2);
  } finally {
    h.cleanup();
  }
});

test('Skill helper utilities & StudyStore glossary save work cleanly and deduplicate', () => {
  assert.equal(readingGenreLabel('info', 'id'), 'Pencarian Informasi');
  assert.equal(readingGenreLabel('info', 'en'), 'Info Retrieval');
  assert.equal(listeningMondaiLabel('gist', 'id', true), 'M3 Garis Besar');
  assert.equal(listeningMondaiLabel('gist', 'en', true), 'M3 Gist');
  assert.equal(stripFuriganaMarkup('図書館[としょかん]へ行[い]きます。'), '図書館へ行きます。');
  assert.equal(
    bestProgressScore({ completed: true, attempts: 2, latestScore: 50, bestPracticeScore: 75, bestExamScore: 100 }),
    100
  );
  assert.equal(formatOptionNumber('c', 2), '3');
  assert.equal(findNextItemId([{ id: 'A' }, { id: 'B' }], 'A'), 'B');
  assert.equal(findNextItemId([{ id: 'A' }, { id: 'B' }], 'B'), null);
  assert.equal(formatCountdown(185), '03:05');
  assert.equal(formatCountdown(59), '00:59');
  assert.equal(formatCountdown(-5), '00:00');
  assert.equal(glossaryDeckName('jlpt-n3', 'id'), 'JLPT N3 · Membaca & Mendengarkan');
  assert.equal(glossaryDeckName('jlpt-n3', 'en'), 'JLPT N3 · Reading & Listening');
  assert.equal(isMatchingGlossaryDeck('JLPT N3 · Membaca & Mendengarkan', 'jlpt-n3'), true);
  assert.equal(isMatchingGlossaryDeck('JLPT N3 · Reading & Listening', 'jlpt-n3'), true);
  assert.equal(isMatchingGlossaryDeck('JLPT N5 · Reading & Listening', 'jlpt-n3'), false);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'obo-glossary-fsrs-'));
  const store = new Store(path.join(tmpDir, 'obo.db'));
  try {
    const study = new StudyStore(store.db);
    const deck = study.createDeck(glossaryDeckName('jlpt-n3', 'id'));
    const first = study.saveVocabulary({
      deckId: deck.id,
      term: '余白',
      reading: 'よはく',
      meaning: 'ruang kosong; jeda leluasa',
      dictionary: 'JLPT N3 · Nilai Waktu Tanpa Jadwal',
    });
    assert.equal(first.duplicate, false);
    assert.equal(first.card.term, '余白');

    const second = study.saveVocabulary({
      deckId: deck.id,
      term: '余白',
      reading: 'よはく',
      meaning: 'ruang kosong; jeda leluasa',
      dictionary: 'JLPT N3 · Nilai Waktu Tanpa Jadwal',
    });
    assert.equal(second.duplicate, true);
    assert.equal(study.cards(deck.id).length, 1);
  } finally {
    store.db.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

