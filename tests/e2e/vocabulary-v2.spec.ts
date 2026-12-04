import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

let app: ElectronApplication;
let page: Page;
let dataPath: string;

async function launch(seed?: () => Promise<void>) {
  app = await electron.launch({
    executablePath: process.env.OBO_EXECUTABLE,
    args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'],
    env: { ...process.env, OBO_DATA_DIR: dataPath, OBO_LEARN_PREVIEW: '1' },
  });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  if (seed) await seed();
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
}

async function size(width: number, height: number) {
  const win = await app.browserWindow(page);
  await win.evaluate(w => w.unmaximize());
  await expect.poll(() => win.evaluate(w => w.isMaximized())).toBe(false);
  await win.evaluate((w, [a, b]) => w.setContentSize(a, b), [width, height]);
  await expect.poll(() => page.evaluate(() => [innerWidth, innerHeight])).toEqual([width, height]);
}

test.beforeEach(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-vocab-v2-'));
});

test.afterEach(async () => {
  await app?.close();
  if (!path.resolve(dataPath).startsWith(path.join(os.tmpdir(), 'obo-vocab-v2-'))) {
    throw Error('Unexpected test profile');
  }
  await rm(dataPath, { recursive: true, force: true });
});

test('Word Spotlight v2 renders linguistic badges, audio button, kanji cross-link, and saves to Flashcards', async () => {
  await launch(async () => {
    await page.evaluate(async () => {
      await window.obo.lexicon.select('vocabulary');
      await window.obo.lexicon.position('vocabulary', {
        view: 'batch',
        unitId: 'U01',
        contextId: 'U01-B01',
        itemId: 'V005',
      });
    });
  });

  await size(1366, 900);
  await expect(page.locator('.word-spotlight')).toBeVisible();
  await expect(page.getByRole('heading', { name: '日本人', exact: true })).toBeVisible();
  await expect(page.locator('.spotlight-pos-pill')).toBeVisible();

  // Reveal reading to verify inline Tokyo pitch accent overline directly on the reading
  if (await page.getByRole('button', { name: 'Tampilkan bacaan', exact: true }).isVisible()) {
    await page.getByRole('button', { name: 'Tampilkan bacaan', exact: true }).click();
  }
  await expect(page.locator('.spotlight-reading')).toHaveText('にほんじん');
  await expect(page.locator('.spotlight-reading .pitch-reading')).toHaveAttribute('data-downstep', '4');
  await expect(page.locator('.spotlight-reading .pitch-mora.is-drop')).toHaveText('じ');
  await expect(page.locator('.spotlight-examples-panel')).toBeVisible();
  await expect(page.locator('.spotlight-example')).toHaveCount(2);
  await expect(page.locator('.spotlight-side-section').first()).toBeVisible();
  await expect(page.locator('.lexicon-audio-btn').first()).toBeVisible();
  await page.getByRole('region', { name: 'Learn Kosakata', exact: true }).evaluate(el => (el.scrollTop = 0));
  await page.screenshot({ path: '.impeccable/review/vocab-v2-spotlight-1366.png', animations: 'disabled' });

  // Save word to Flashcards and verify "Di Hafalan" chip appears
  await page.getByRole('button', { name: 'Tambah ke Hafalan', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Tambah ke Hafalan', exact: true });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: /^Tambahkan/i }).click();
  await expect(page.locator('.spotlight-saved-chip')).toBeVisible();

  // Click an interactive Kanji chip (日 -> K001) to jump directly into the Kanji track
  const kanjiChip = page.locator('.spotlight-kanji-chip.is-link').first();
  await expect(kanjiChip).toBeVisible();
  await kanjiChip.click();
  await expect(page.getByRole('tab', { name: 'Kanji', exact: true })).toHaveAttribute('aria-selected', 'true');

  // Verify compact viewport & Dark theme have zero horizontal overflow
  await page.getByRole('tab', { name: 'Kosakata', exact: true }).click();
  await size(760, 620);
  if ((await page.locator('html').getAttribute('data-theme')) !== 'dark') {
    await page.getByRole('button', { name: 'Tema gelap', exact: true }).click();
  }
  const region = page.getByRole('region', { name: 'Learn Kosakata', exact: true });
  expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});

test('Vocabulary Home cross-unit search, Unit Mini-Review production grading, and Weak-Word reinforcement', async () => {
  await launch(async () => {
    await page.evaluate(async () => {
      await window.obo.lexicon.select('vocabulary');
      await window.obo.lexicon.position('vocabulary', { view: 'unit', unitId: 'U01' });
    });
  });

  await size(1366, 900);
  // Cross-unit search finds V005 across the track
  const searchInput = page.getByRole('searchbox', { name: 'Cari kosakata lintas unit', exact: true });
  await expect(searchInput).toBeVisible();
  await searchInput.fill('にほんじん');
  const firstHit = page.locator('.vocabulary-search-row').first();
  await expect(firstHit).toContainText('日本人');
  await firstHit.click();
  await expect(page.getByRole('heading', { name: '日本人', exact: true })).toBeVisible();

  // Return to Vocabulary Home and open Unit Mini-Review (U01-VR)
  await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  const reviewBtn = page.getByRole('button', { name: 'Mulai mini-review', exact: true });
  await expect(reviewBtn).toBeVisible();
  await reviewBtn.click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15');
  // Segmented progress track renders cleanly for Mini-Review
  await expect(page.locator('.learn-progress-segments .learn-progress-segment')).toHaveCount(15);

  // Verify Weak-Word drill unlocks when a word is missed, shuffles batch questions, and renders recap cleanly
  const missedData = await page.evaluate(async () => {
    const batch = await window.obo.lexicon.start('vocabulary', 'U01-B01');
    const owners = batch.questions.map(q => q.id.split('-Q')[0]);
    const hasAdjacentSame = owners.some((o, i) => i > 0 && owners[i - 1] === o);
    await window.obo.lexicon.markRead('vocabulary', ['V001']);
    const qs = batch.questions.filter(q => q.id.startsWith('V001-'));
    for (const q of qs) {
      const wrong = q.options.find(o => o.text !== 'わたし' && !o.text.includes('私')) ?? q.options[0];
      await window.obo.lexicon.answer({
        sessionId: batch.id,
        questionId: q.id,
        optionId: wrong.id,
        submissionId: crypto.randomUUID(),
      });
    }
    const unit = await window.obo.lexicon.unit('vocabulary', 'U01');
    return { weakItemIds: unit.weakItemIds, progress: unit.progress.V001, hasAdjacentSame };
  });
  expect(missedData.hasAdjacentSame).toBe(false);
  expect((missedData.weakItemIds ?? []).length).toBeGreaterThanOrEqual(1);
  expect(missedData.progress.completed).toBe(true);
  expect(missedData.progress.needsReview).toBe(true);

  // Return to Vocabulary Home to inspect the redesigned full-width Mini-Review & Weak-Word strip
  await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  const weakBtn = page.getByRole('button', { name: /Latih 1 kata/i });
  await expect(weakBtn).toBeVisible();
  await weakBtn.scrollIntoViewIfNeeded();
  await page.screenshot({ path: '.impeccable/review/vocab-v2-home-review-1366.png', animations: 'disabled' });

  // Open and complete the Weak-Word drill to verify the centered Recap & 2-col diagnostics screen
  await weakBtn.click();
  const weakSession = await page.evaluate(() => window.obo.lexicon.start('vocabulary', 'U01-WEAK'));
  await expect(page.locator('.learn-progress-segments .learn-progress-segment')).toHaveCount(weakSession.questions.length);
  for (let i = 0; i < weakSession.questions.length; i++) {
    const q = weakSession.questions[i];
    if (q.kind === 'production') {
      await page.locator('.production-input').first().fill('わたし');
      await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
    } else {
      await page.locator('.learn-options button').first().click();
    }
    await expect(page.locator('.learn-feedback')).toBeVisible();
    if (i < weakSession.questions.length - 1) {
      await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();
    } else {
      await page.getByRole('button', { name: 'Lihat rekapitulasi', exact: true }).click();
    }
  }
  await expect(page.locator('.learn-recap')).toBeVisible();
  await expect(page.locator('.review-diagnostics')).toBeVisible();
  await page.screenshot({ path: '.impeccable/review/vocab-v2-drill-recap-1366.png', animations: 'disabled' });
});
