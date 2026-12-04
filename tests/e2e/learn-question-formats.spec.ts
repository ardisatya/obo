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
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-formats-e2e-'));
  await launch();
});

test.afterEach(async () => {
  await app?.close();
  await rm(dataPath, { recursive: true, force: true });
});

test('N4 U10 G063 renders clean MCQ dialogues, unified production card + integrated model answer across all 6 questions', async () => {
  await size(1280, 860);
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  await page.getByRole('button', { name: 'N4', exact: true }).click();

  // Select Unit 10 (Alasan dan tujuan) and open G063
  await page.getByRole('button', { name: /^Pilih Unit 10:/u }).click();
  await page.getByRole('button', { name: /^Lihat \d+ materi$/u }).click();
  await page.getByRole('button', { name: /^Pilih materi 1:/u }).click();
  await page.getByRole('button', { name: 'Buka materi', exact: true }).click();
  await expect(page.locator('.learn-breadcrumb')).toContainText('G063');

  // Go to Practice and start (grammar-v3)
  await page.getByRole('button', { name: /^Mulai Latihan/u }).click();

  // Q1: Structured MCQ Dialogue (A/B turns)
  await expect(page.locator('.learn-stem-dialogue')).toBeVisible();
  await expect(page.locator('.learn-stem-turn')).toHaveCount(2);
  if (process.env.OBO_SHOT_DIR) await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'mcq-dialogue.png') });
  await page.locator('.learn-options button[data-option-id="a"]').click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();

  // Q2: MCQ usage limit
  await page.locator('.learn-options button[data-option-id="c"]').click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();

  // Q3: Star-Order (★ 並び替え)
  await expect(page.locator('.star-order')).toBeVisible();
  for (const id of ['b', 'd', 'a', 'c']) {
    await page.locator(`.star-order-tray button[data-option-id="${id}"]`).click();
  }
  const starFrameOverflow = await page.locator('.star-order-frame').evaluate(el => el.scrollWidth > el.clientWidth + 1);
  expect(starFrameOverflow).toBe(false);
  await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
  await expect(page.locator('.star-order-solution')).toBeVisible();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();

  // Q4: Unified Production Card (sentence completion also hides Japanese cue behind Hint button) + Romaji toggle ON
  await expect(page.locator('.production-card')).toBeVisible();
  await expect(page.locator('.production-cue-strip')).toBeVisible();
  await expect(page.locator('.production-cues')).toHaveCount(0);
  const cue4Text = await page.locator('.production-cue-list').innerText();
  expect(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(cue4Text)).toBe(false);
  await expect(page.locator('.production-hint-reveal')).toHaveCount(0);
  await page.locator('.production-hint-toggle').click();
  await expect(page.locator('.production-hint-reveal')).toBeVisible();
  await expect(page.locator('.production-hint-chip').first()).toContainText('静か');
  const romajiToggle = page.locator('.production-controls .romaji-toggle');
  await expect(romajiToggle).toHaveAttribute('aria-checked', 'true');
  const input4 = page.locator('.production-input').first();
  await input4.click();
  await input4.pressSequentially('shizukananode');
  await expect(input4).toHaveValue('しずかなので');
  if (process.env.OBO_SHOT_DIR) await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'production-unified.png') });
  await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await expect(page.locator('.learn-feedback .learn-feedback-model')).toBeVisible();
  await expect(page.locator('.production-sample')).toHaveCount(0);
  await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();

  // Q5: Second Cued Completion (noun + なので)
  const input5 = page.locator('.production-input').first();
  await input5.click();
  await input5.pressSequentially('shukujitsunanode');
  await expect(input5).toHaveValue('しゅくじつなので');
  await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();

  // Q6: Dialogue Response hides Japanese in Situation and reveals it via Hint button
  await expect(page.locator('.production-dialogue')).toBeVisible();
  const cueText = await page.locator('.production-cue-list').innerText();
  expect(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(cueText)).toBe(false);
  await expect(page.locator('.production-hint-reveal')).toHaveCount(0);
  const hintToggle = page.locator('.production-hint-toggle');
  await expect(hintToggle).toBeVisible();
  await hintToggle.click();
  await expect(page.locator('.production-hint-reveal')).toBeVisible();
  await expect(page.locator('.production-hint-chip').first()).toContainText('電車が遅れる');
  const romajiToggle6 = page.locator('.production-controls .romaji-toggle');
  await romajiToggle6.click();
  await expect(romajiToggle6).toHaveAttribute('aria-checked', 'false');
  const input6 = page.locator('.production-input').first();
  await input6.fill('電車がおくれたので');
  await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
  await expect(page.locator('.learn-feedback')).toContainText('Tepat.');
  await expect(page.locator('.learn-feedback .learn-feedback-model')).toBeVisible();
  await page.waitForTimeout(220);
  if (process.env.OBO_SHOT_DIR) await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'dialogue-feedback-unified.png') });

  // Open Recap, return to Lesson, and verify Romaji toggle works on self-guided writing
  await page.getByRole('button', { name: 'Lihat rekapitulasi', exact: true }).click();
  await expect(page.locator('.learn-recap')).toContainText('100%');
  await page.getByRole('button', { name: 'Kembali ke Materi', exact: true }).click();
  await expect(page.locator('[data-lesson-panel="3"] .romaji-toggle').first()).toBeVisible();
});

test('N4 U10-MR completes all 15 mixed questions (5 MCQ, 3 Star-Order, 4 Cloze, 3 Production) cleanly including compact 760x620 layout', async () => {
  await size(1280, 860);
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  await page.getByRole('button', { name: 'N4', exact: true }).click();
  await page.getByRole('button', { name: /^Pilih Unit 10:/u }).click();
  await page.getByRole('button', { name: /^Lihat \d+ materi$/u }).click();
  await page.locator('.unit-mini-review').getByRole('button', { name: /mini-review Unit 10/i }).click();

  await expect(page.locator('.learn-practice.is-review')).toBeVisible();
  await expect(page.locator('.learn-practice-header')).toContainText('0 / 15 dijawab');
  await expect(page.locator('.learn-progress-segment')).toHaveCount(15);

  let clozeCount = 0;
  let starCount = 0;
  let prodCount = 0;
  let mcqCount = 0;

  for (let i = 0; i < 15; i++) {
    if (await page.locator('.cloze-layout').isVisible()) {
      if (clozeCount === 0 && process.env.OBO_SHOT_DIR) {
        await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'cloze-4blanks.png') });
      }
      clozeCount += 1;
      await page.locator('.cloze-options button').first().click();
    } else if (await page.locator('.star-order').isVisible()) {
      starCount += 1;
      const chips = page.locator('.star-order-tray button');
      for (let c = 0; c < 4; c++) await chips.nth(c).click();
      if (starCount === 2 && process.env.OBO_SHOT_DIR) {
        await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'star-order-filled.png') });
      }
      await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
      await expect(page.locator('.learn-feedback')).toBeVisible();
      if (starCount === 2 && process.env.OBO_SHOT_DIR) {
        await page.waitForTimeout(220);
        await page.screenshot({ path: path.join(process.env.OBO_SHOT_DIR, 'mini-review-feedback-compact.png') });
      }
    } else if (await page.locator('.production-question').isVisible()) {
      prodCount += 1;
      await page.locator('.production-input').first().fill('やすみなので');
      await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click();
    } else {
      mcqCount += 1;
      await page.locator('.learn-options button').first().click();
    }
    await expect(page.locator('.learn-feedback')).toBeVisible();
    if (i < 14) {
      await page.getByRole('button', { name: 'Soal berikutnya', exact: true }).click();
    }
  }

  expect(mcqCount).toBe(5);
  expect(starCount).toBe(3);
  expect(clozeCount).toBe(4);
  expect(prodCount).toBe(3);

  await size(760, 620);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);
});
