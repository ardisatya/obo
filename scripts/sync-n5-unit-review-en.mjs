import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { rawUnitReviews } from '../content/learn/grammar-v2/unit-reviews.mjs';

const grammarEnPath = 'content/learn/n5/en/grammar.json';
const digest = value => createHash('sha256').update(value).digest('hex');
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[ぁ-ゖァ-ヺー・\s]+\])?/gu;
const latin = /[a-z]{2}/i;
const formattingTokens = /\*\*|&(?:amp;)*(?:[a-z][a-z0-9]+|#\d+|#x[\da-f]+);|<\/?[a-z][^<>]*>/giu;
const strayCharacters = /[\u25aa\u25ef\u2581\u0561-\u058f]/gu;
const inlineBold = /(?<!\*)\*\*(?![\s*])(?:[^*]|\*(?!\*))+?(?<!\s)\*\*(?!\*)/gu;
const formatting = text => JSON.stringify([
  text.match(formattingTokens),
  text.match(strayCharacters),
  text.match(inlineBold)?.filter(pair => !/[\r\n]/u.test(pair)).length ?? 0,
  text.replace(/\r\n?/gu, '\n').match(/\n+/gu),
]);
const needsTranslation = text => typeof text === 'string' && latin.test(text.replace(japanese, ''));

function checkPair(idText, enText, label) {
  if (typeof idText !== 'string' || !idText.trim() || typeof enText !== 'string' || !enText.trim()) {
    throw new Error(`Missing ID/EN text at ${label}`);
  }
  if (/TODO|PLACEHOLDER|\uFFFD/u.test(idText) || /TODO|PLACEHOLDER|\uFFFD/u.test(enText)) {
    throw new Error(`Placeholder/corrupt text at ${label}`);
  }
  if (JSON.stringify(idText.match(japanese)) !== JSON.stringify(enText.match(japanese))) {
    throw new Error(`Japanese run mismatch at ${label}:\n  ID: ${JSON.stringify(idText.match(japanese))}\n  EN: ${JSON.stringify(enText.match(japanese))}`);
  }
  if (formatting(idText) !== formatting(enText)) {
    throw new Error(`Formatting mismatch at ${label}:\n  ID: ${formatting(idText)}\n  EN: ${formatting(enText)}`);
  }
}

export async function syncN5UnitReviewEnglish() {
  const existing = JSON.parse(await readFile(grammarEnPath, 'utf8'));
  let added = 0;
  let updated = 0;
  const register = (value, label) => {
    const idText = Array.isArray(value) ? value[0] : value;
    const enText = Array.isArray(value) ? value[1] : value;
    if (!needsTranslation(idText)) return;
    checkPair(idText, enText, label);
    const key = digest(idText);
    if (!(key in existing)) added += 1;
    else if (existing[key] !== enText) updated += 1;
    existing[key] = enText;
  };

  for (const review of rawUnitReviews) {
    register(review.title, `${review.id}.title`);
    for (const q of review.questions) {
      register(q.prompt, `${q.id}.prompt`);
      if (q.stem) register(q.stem, `${q.id}.stem`);
      q.options.forEach((opt, i) => register(opt, `${q.id}.options[${i}]`));
      q.feedback.forEach((fb, i) => register(fb, `${q.id}.feedback[${i}]`));
    }
  }

  await writeFile(grammarEnPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`Synced N5 unit-review English entries (${rawUnitReviews.length} units): +${added} added, ${updated} updated.`);
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await syncN5UnitReviewEnglish();
}
