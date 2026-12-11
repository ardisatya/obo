import { SHORT_PASSAGES } from './part1-short.mjs';
import { MEDIUM_PASSAGES } from './part2-medium.mjs';
import { LONG_PASSAGES } from './part3-long.mjs';
import { INFO_PASSAGES } from './part4-info.mjs';

const VERSION = '2.0.0';

export const ALL_N3_READING_SPECS = [
  ...SHORT_PASSAGES,
  ...MEDIUM_PASSAGES,
  ...LONG_PASSAGES,
  ...INFO_PASSAGES,
];

const MIN_GENRE_CHARS = {
  short: 180,
  medium: 300,
  long: 500,
  info: 310,
};

function findUnannotatedKanji(text) {
  if (!text || typeof text !== 'string') return [];
  const stripped = text.replace(/[\u4e00-\u9faf\u3400-\u4dbf\u3005ヶヵ々]+\[[^\[\]]+\]/g, '');
  const matches = stripped.match(/[\u4e00-\u9faf\u3400-\u4dbf\u3005]/g);
  return matches ?? [];
}

function assertAnnotated(text, context, errors) {
  const missing = findUnannotatedKanji(text);
  if (missing.length > 0) {
    errors.push(`Unannotated kanji [${[...new Set(missing)].join('')}] in ${context}: "${text.slice(0, 80)}"`);
  }
}

function countPureJpChars(text) {
  if (!text || typeof text !== 'string') return 0;
  return text.replace(/\[[^\[\]]*\]/g, '').replace(/\s+/g, '').length;
}

function countPassageChars(spec) {
  let total = 0;
  if (spec.documentHeader) {
    for (const key of ['badge', 'title', 'from', 'to', 'date', 'subject']) {
      if (spec.documentHeader[key]) total += countPureJpChars(spec.documentHeader[key]);
    }
  }
  for (const block of spec.blocks) {
    if (block.type === 'paragraph') {
      for (const span of block.spans) total += countPureJpChars(span.text);
    } else if (block.type === 'table') {
      if (block.caption) total += countPureJpChars(block.caption);
      for (const h of block.headers ?? []) total += countPureJpChars(h);
      for (const row of block.rows) {
        for (const cell of row.cells) {
          for (const span of cell) total += countPureJpChars(span.text);
        }
      }
    } else if (block.type === 'notes') {
      if (block.title) total += countPureJpChars(block.title);
      for (const item of block.items) {
        for (const span of item.spans) total += countPureJpChars(span.text);
      }
    }
  }
  return total;
}

function unitRangeLabel(range, lang) {
  const fromNum = range.from.replace(/^U/, '');
  const toNum = range.to.replace(/^U/, '');
  return lang === 'en' ? `Units ${fromNum}–${toNum}` : `Unit ${fromNum}–${toNum}`;
}

function collectSpanIds(blocks) {
  const ids = new Set();
  for (const block of blocks) {
    if (block.type === 'paragraph') {
      for (const span of block.spans) {
        if (span.id) ids.add(span.id);
      }
    } else if (block.type === 'table') {
      for (const row of block.rows) {
        for (const cell of row.cells) {
          for (const span of cell) {
            if (span.id) ids.add(span.id);
          }
        }
      }
    } else if (block.type === 'notes') {
      for (const item of block.items) {
        for (const span of item.spans) {
          if (span.id) ids.add(span.id);
        }
      }
    }
  }
  return ids;
}

function localizeBlock(block, lang) {
  if (block.type === 'paragraph') {
    return {
      type: 'paragraph',
      id: block.id,
      spans: block.spans,
      translation: block.translation[lang],
    };
  }
  if (block.type === 'table') {
    return {
      type: 'table',
      id: block.id,
      caption: block.caption,
      headers: block.headers,
      rows: block.rows.map((row) => ({
        id: row.id,
        cells: row.cells,
        translation: row.translation[lang],
      })),
    };
  }
  if (block.type === 'notes') {
    return {
      type: 'notes',
      id: block.id,
      title: block.title,
      items: block.items.map((item) => ({
        id: item.id,
        spans: item.spans,
        translation: item.translation[lang],
      })),
    };
  }
  throw new Error(`Unsupported reading block type: ${block.type}`);
}

export function compileN3Reading(lang = 'id', validObjectiveIds = null) {
  if (lang !== 'id' && lang !== 'en') {
    throw new Error(`Unsupported locale: ${lang}`);
  }
  const seenIds = new Set();
  const validationErrors = [];
  const answerCounts = { a: 0, b: 0, c: 0, d: 0 };
  let totalQuestions = 0;

  const passages = ALL_N3_READING_SPECS.map((spec) => {
    if (seenIds.has(spec.id)) throw new Error(`Duplicate reading passage id: ${spec.id}`);
    seenIds.add(spec.id);

    const charCount = countPassageChars(spec);
    const minChars = MIN_GENRE_CHARS[spec.genre] ?? 180;
    if (charCount < minChars) {
      validationErrors.push(`${spec.id} (${spec.genre}) too short: ${charCount} chars < ${minChars}`);
    }

    if ((spec.glossary?.length ?? 0) < 5) {
      validationErrors.push(`${spec.id} glossary count ${spec.glossary?.length ?? 0} < 5`);
    }

    if (spec.documentHeader) {
      for (const key of ['badge', 'title', 'from', 'to', 'date', 'subject']) {
        if (spec.documentHeader[key]) {
          assertAnnotated(spec.documentHeader[key], `${spec.id}.documentHeader.${key}`, validationErrors);
        }
      }
    }

    for (const block of spec.blocks) {
      if (block.type === 'paragraph') {
        for (const span of block.spans) {
          assertAnnotated(span.text, `${spec.id}.${block.id}`, validationErrors);
        }
      } else if (block.type === 'table') {
        if (block.caption) assertAnnotated(block.caption, `${spec.id}.${block.id}.caption`, validationErrors);
        for (const h of block.headers ?? []) {
          assertAnnotated(h, `${spec.id}.${block.id}.header`, validationErrors);
        }
        for (const row of block.rows) {
          for (const cell of row.cells) {
            for (const span of cell) {
              assertAnnotated(span.text, `${spec.id}.${block.id}.${row.id}`, validationErrors);
            }
          }
        }
      } else if (block.type === 'notes') {
        if (block.title) assertAnnotated(block.title, `${spec.id}.${block.id}.title`, validationErrors);
        for (const item of block.items) {
          for (const span of item.spans) {
            assertAnnotated(span.text, `${spec.id}.${block.id}.${item.id}`, validationErrors);
          }
        }
      }
    }

    const spanIds = collectSpanIds(spec.blocks);
    for (const link of spec.grammarLinks) {
      if (validObjectiveIds && !validObjectiveIds.has(link.objectiveId)) {
        throw new Error(`Invalid N3 grammar objectiveId ${link.objectiveId} in ${spec.id}`);
      }
    }

    const questions = spec.questions.map((q) => {
      assertAnnotated(q.prompt, `${q.id}.prompt`, validationErrors);
      const promptTranslation = q.promptTranslation?.[lang];
      if (!promptTranslation) {
        validationErrors.push(`Missing promptTranslation.${lang} in ${q.id}`);
      }
      for (const evId of q.evidenceSpanIds ?? []) {
        if (!spanIds.has(evId)) {
          throw new Error(`Unknown evidenceSpanId "${evId}" in ${q.id}`);
        }
      }
      for (const ulId of q.underlineSpanIds ?? []) {
        if (!spanIds.has(ulId)) {
          throw new Error(`Unknown underlineSpanId "${ulId}" in ${q.id}`);
        }
      }
      const optionIds = new Set(q.options.map((o) => o.id));
      if (!optionIds.has(q.correctOptionId)) {
        throw new Error(`Invalid correctOptionId "${q.correctOptionId}" in ${q.id}`);
      }
      if (answerCounts[q.correctOptionId] != null) {
        answerCounts[q.correctOptionId] += 1;
      }
      totalQuestions += 1;

      const optionFeedback = {};
      for (const opt of q.options) {
        assertAnnotated(opt.text, `${q.id}.option.${opt.id}`, validationErrors);
        const fb = q.optionFeedback?.[opt.id]?.[lang];
        if (!fb) throw new Error(`Missing optionFeedback for ${q.id}/${opt.id}/${lang}`);
        optionFeedback[opt.id] = fb;
      }
      return {
        id: q.id,
        skill: q.skill,
        prompt: q.prompt,
        promptTranslation,
        options: q.options,
        ...(q.underlineSpanIds ? { underlineSpanIds: q.underlineSpanIds } : {}),
        correctOptionId: q.correctOptionId,
        evidenceSpanIds: q.evidenceSpanIds,
        explanation: q.explanation[lang],
        optionFeedback,
      };
    });

    return {
      id: spec.id,
      courseId: 'jlpt-n3',
      genre: spec.genre,
      format: spec.format,
      unitRange: {
        from: spec.unitRange.from,
        to: spec.unitRange.to,
        label: unitRangeLabel(spec.unitRange, lang),
      },
      title: spec.title[lang],
      subtitle: spec.subtitle[lang],
      estimatedMinutes: spec.estimatedMinutes,
      documentHeader: spec.documentHeader,
      blocks: spec.blocks.map((b) => localizeBlock(b, lang)),
      glossary: spec.glossary.map((g) => ({
        term: g.term,
        reading: g.reading,
        meaning: g.meaning[lang],
      })),
      grammarLinks: spec.grammarLinks.map((g) => ({
        objectiveId: g.objectiveId,
        pattern: g.pattern,
        note: g.note[lang],
      })),
      questions,
    };
  });

  if (totalQuestions > 0) {
    for (const key of ['a', 'b', 'c', 'd']) {
      const share = answerCounts[key] / totalQuestions;
      if (share < 0.18 || share > 0.32) {
        validationErrors.push(
          `Reading answer distribution skewed for "${key}": ${answerCounts[key]}/${totalQuestions} (${Math.round(share * 100)}%)`,
        );
      }
    }
  }

  if (validationErrors.length > 0) {
    throw new Error(`N3 Reading validation failed (${validationErrors.length} issues):\n- ${validationErrors.join('\n- ')}`);
  }

  return {
    version: VERSION,
    courseId: 'jlpt-n3',
    language: lang,
    passages,
  };
}

