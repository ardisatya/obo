import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app: ElectronApplication, page: Page, dataPath: string;
async function launch() {
  app = await electron.launch({
    executablePath: process.env.OBO_EXECUTABLE,
    args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'],
    env: { ...process.env, OBO_DATA_DIR: dataPath, OBO_LEARN_PREVIEW: '1' },
  });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
}
async function size(w: number, h: number) {
  const win = await app.browserWindow(page);
  await win.evaluate((win, [w, h]) => win.setContentSize(w, h), [w, h]);
}

test.beforeEach(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-mini-review-e2e-'));
  await launch();
});
test.afterEach(async () => {
  await app?.close();
  await rm(dataPath, { recursive: true, force: true });
});

async function answerCurrentMiniReviewQuestion(p: Page) {
  if (await p.locator('.cloze-options button').count() > 0) {
    await p.locator('.cloze-options button').first().click();
  } else if (await p.locator('.star-order-tray button').count() > 0) {
    const chips = p.locator('.star-order-tray button');
    for (let c = 0; c < 4; c++) await chips.nth(c).click();
    await p.locator('.star-order .primary-button').click();
  } else if (await p.locator('.production-input').count() > 0) {
    await p.locator('.production-input').first().fill('にほんご');
    await p.locator('.production-question button[type="submit"]').click();
  } else {
    await p.locator('.learn-options button').first().click();
  }
}

test('N5 U01 mini-review hides lesson labels before submission, shows diagnostics after 15 answers, and links to lessons', async () => {
  await size(1280, 820);
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  // Cumulative review R01 in preview now shows 25 soal.
  await expect(page.locator('.curriculum-review')).toContainText('25 soal');

  // Open Unit 01 -> see compact Mini-review card -> start it.
  await page.getByRole('button', { name: 'Lihat 6 materi', exact: true }).click();
  const miniCard = page.locator('.unit-mini-review');
  await expect(miniCard).toBeVisible();
  await expect(miniCard).toContainText('15 soal campur');
  await miniCard.getByRole('button', { name: 'Mulai mini-review Unit 01', exact: true }).click();

  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15 dijawab');
  // Segmented progress bar shows 15 segments with Q1 active & unanswered.
  const segments = page.locator('.learn-progress-segment');
  await expect(segments).toHaveCount(15);
  await expect(segments.nth(0)).toHaveAttribute('data-current', 'true');
  await expect(segments.nth(0)).toHaveAttribute('data-state', 'unanswered');
  await expect(segments.nth(1)).toBeDisabled();
  await expect(page.locator('.learn-progress-meta')).toContainText('Posisi: Soal 1 dari 15');
  // Zero-spoiler before submission: no "Materi terkait" or "Tinjau materi" yet.
  await expect(page.locator('.learn-feedback-source')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Tinjau materi/i })).toHaveCount(0);

  // Answer first question -> related lesson & link appear, segment 0 reflects correct/incorrect.
  await answerCurrentMiniReviewQuestion(page);
  await expect(page.locator('.learn-feedback-source')).toBeVisible();
  await expect(page.locator('.learn-feedback-source')).toContainText(/G00[1-6]/);
  await expect(segments.nth(0)).toHaveAttribute('data-state', /^(correct|incorrect)$/);

  // Settings preserves the active mini-review attempt.
  await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.learn-practice-header')).toContainText('1 / 15 dijawab');

  // Complete remaining 14 questions; advancing moves active segment accurately.
  for (let i = 1; i < 15; i++) {
    await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();
    await expect(segments.nth(i)).toHaveAttribute('data-current', 'true');
    await answerCurrentMiniReviewQuestion(page);
    await expect(page.locator('.learn-feedback-source')).toBeVisible();
  }

  // On Q15 after submission, stay on Q15 without layout jump and enable "Lihat rekapitulasi".
  await expect(page.locator('.learn-recap')).toHaveCount(0);
  const recapButton = page.getByRole('button', { name: 'Lihat rekapitulasi', exact: true });
  await expect(recapButton).toBeEnabled();
  await recapButton.click();

  // Dedicated recapitulation screen with score, diagnostics, review-answers toggle, and back-to-unit button.
  const recap = page.locator('.learn-recap');
  await expect(recap).toBeVisible();
  await expect(recap.locator('.learn-recap-summary')).toContainText('Latihan selesai');
  const diagnostics = recap.locator('.review-diagnostics');
  await expect(diagnostics).toBeVisible();
  await expect(diagnostics.locator('li')).toHaveCount(6);
  await expect(recap.locator('.learn-recap-actions').getByRole('button', { name: 'Kembali ke unit', exact: true })).toBeVisible();

  // "Lihat pembahasan soal" jumps back into question review, and segment click works.
  await recap.getByRole('button', { name: 'Lihat pembahasan soal', exact: true }).click();
  await expect(page.locator('.learn-question')).toBeVisible();
  await segments.nth(0).click();
  await expect(segments.nth(0)).toHaveAttribute('data-current', 'true');
  await page.getByRole('button', { name: 'Lihat rekapitulasi', exact: true }).click();
  await expect(recap).toBeVisible();

  // Clicking "Kembali ke unit" inside recap returns to Unit 01 Workspace with updated score.
  await recap.locator('.learn-recap-actions').getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  await expect(page.locator('.unit-mini-review')).toContainText('Terakhir');

  // Reopening completed mini-review opens directly on recap, and "Tinjau materi" opens that exact grammar lesson.
  await page.locator('.unit-mini-review').getByRole('button', { name: 'Buka mini-review Unit 01', exact: true }).click();
  await expect(page.locator('.learn-recap')).toBeVisible();
  const firstRow = page.locator('.review-diagnostics li').first();
  const objectiveCode = (await firstRow.locator('strong').innerText()).match(/G\d{3}/)![0];
  await firstRow.getByRole('button', { name: /Tinjau materi/i }).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText(objectiveCode);

  // Last lesson (G006) Ringkasan offers quick CTA to Unit 01 mini-review.
  await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  await page.locator('.unit-objective').last().click();
  await page.getByRole('button', { name: 'Buka materi', exact: true }).click();
  await page.locator('[data-lesson-step="6"]').click();
  await expect(page.getByRole('button', { name: 'Mini-review Unit 01', exact: true })).toBeVisible();
});

test('N4 U01 mini-review works in Indonesian, English, dark mode and compact window, and N5 R01 opens with 25 questions', async () => {
  await size(1280, 820);
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  // Verify N5 R01 opens with 25 dense progress segments.
  await page.locator('.curriculum-review').getByRole('button').click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 25 dijawab');
  await expect(page.locator('.learn-progress-segment')).toHaveCount(25);
  await page.getByRole('button', { name: 'Semua unit', exact: true }).click();

  // Switch to N4 -> verify cumulative review R01 card and open it before Unit 01 mini-review.
  await page.getByRole('button', { name: 'N4', exact: true }).click();
  await expect(page.locator('.curriculum-review')).toHaveAttribute('data-review-id', 'R01');
  await expect(page.locator('.curriculum-review')).toContainText('Unit 01–05 · 25 soal');
  await page.locator('.curriculum-review').getByRole('button').click();
  await expect(page.locator('.learn-detail-heading h1')).toHaveText('Review 1 · Unit 01–05');
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 25 dijawab');
  await expect(page.locator('.learn-progress-segment')).toHaveCount(25);
  await page.getByRole('button', { name: 'Semua unit', exact: true }).click();
  await page.locator('.curriculum-unit').first().click();

  await page.getByRole('button', { name: 'Lihat 6 materi', exact: true }).click();
  await expect(page.locator('.unit-mini-review')).toContainText('15 soal campur');
  await page.locator('.unit-mini-review').getByRole('button').click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15 dijawab');
  await answerCurrentMiniReviewQuestion(page);
  await expect(page.locator('.learn-feedback-source')).toBeVisible();

  // Switch to English mid-session -> preserves progress & translates labels.
  await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
  await page.getByRole('button', { name: 'English', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.learn-practice-header')).toContainText('1 / 15 answered');
  await expect(page.locator('.learn-feedback-source')).toContainText('Related lesson');

  // Compact dark check.
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  await size(760, 620);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // Verify later units (N4 U20 & N5 U20) expose 15-question mini-reviews and clean English R04 titles.
  await size(1280, 820);
  await page.getByRole('button', { name: 'Back to unit', exact: true }).click();
  await page.getByRole('button', { name: 'All units', exact: true }).click();
  await page.locator('.curriculum-unit').last().click();
  await expect(page.locator('.curriculum-review')).toHaveAttribute('data-review-id', 'R04');
  await expect(page.locator('.curriculum-review')).toContainText('Unit 01–20 · 25 questions');
  await page.getByRole('button', { name: 'View 7 lessons', exact: true }).click();
  await expect(page.locator('.unit-mini-review')).toContainText('Unit 20 mini-review');
  await page.locator('.unit-mini-review').getByRole('button').click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15 answered');

  await page.getByRole('button', { name: 'N5', exact: true }).click();
  await page.locator('.curriculum-unit').last().click();
  await expect(page.locator('.curriculum-review')).toHaveAttribute('data-review-id', 'R04');
  await page.locator('.curriculum-review').getByRole('button').click();
  await expect(page.locator('.learn-detail-heading h1')).toHaveText('Review 4 · Unit 01–20');
  await expect(page.locator('.learn-progress-segment')).toHaveCount(25);
  await page.getByRole('button', { name: 'All units', exact: true }).click();
  await page.locator('.curriculum-unit').last().click();
  await page.getByRole('button', { name: 'View 6 lessons', exact: true }).click();
  await expect(page.locator('.unit-mini-review')).toContainText('Unit 20 mini-review');
  await page.locator('.unit-mini-review').getByRole('button').click();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15 answered');
});
