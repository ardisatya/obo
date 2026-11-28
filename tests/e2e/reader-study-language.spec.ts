import { test, expect, _electron as electron } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';

test('English localizes the library, reader and review without changing saved vocabulary', async () => {
  const dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-reader-study-language-'));
  const file = path.join(dataPath, 'reading.epub');
  await writeFile(file, epub('<h1>物語</h1><p>猫が歩いた。</p>'));
  const app = await electron.launch({
    executablePath: process.env.OBO_EXECUTABLE,
    args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'],
    env: { ...process.env, OBO_DATA_DIR: dataPath },
  });
  try {
    const page = await app.firstWindow();
    await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
    await page.getByRole('button', { name: 'English', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByRole('button', { name: 'Close settings' }).click();
    await expect(page.getByRole('heading', { name: 'Start with one page.' })).toBeVisible();

    await app.evaluate(({ dialog }, filename) => {
      dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [filename] });
    }, file);
    await page.getByRole('button', { name: 'Choose an EPUB file' }).click();
    const importDialog = page.getByRole('dialog', { name: 'Open EPUB' });
    const displayName = importDialog.getByRole('textbox', { name: 'Display name' });
    await displayName.fill('');
    await expect(importDialog.getByText('Enter a display name for the book.')).toBeVisible();
    await expect(importDialog.getByRole('button', { name: 'Save & open' })).toBeDisabled();
    await displayName.fill('私の本');
    await importDialog.getByRole('button', { name: 'Save & open' }).click();
    await expect(page.getByText('Chapter 1 of 1', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Table of contents', exact: true }).click();
    await page.getByRole('button', { name: 'Close table of contents' }).click();

    const frame = page.frameLocator('iframe[title="EPUB text"]');
    await frame.locator('p').evaluate(async paragraph => { await paragraph.ownerDocument.fonts.ready; });
    const word = await frame.locator('p').evaluate(paragraph => {
      const range = paragraph.ownerDocument.createRange();
      range.setStart(paragraph.firstChild!, 0);
      range.setEnd(paragraph.firstChild!, 1);
      const rect = range.getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    });
    const origin = (await page.locator('iframe').boundingBox())!;
    await page.mouse.click(origin.x + word.x, origin.y + word.y);
    const dictionary = page.getByRole('dialog', { name: 'Word dictionary' });
    await dictionary.getByRole('button', { name: 'Save 猫 to a deck' }).click();

    const saveDialog = page.getByRole('dialog', { name: 'Save vocabulary' });
    await saveDialog.getByRole('textbox', { name: 'New deck name' }).fill('読書');
    await saveDialog.getByRole('button', { name: 'Create deck', exact: true }).click();
    const meaning = saveDialog.getByRole('textbox', { name: 'Meaning' });
    const surface = saveDialog.getByRole('textbox', { name: 'Word in the excerpt' });
    await meaning.fill('A cat');
    await surface.fill('犬');
    await saveDialog.getByRole('button', { name: 'Save card' }).click();
    await expect(saveDialog.getByRole('alert')).toContainText('The word was not found in the excerpt.');
    await expect(meaning).toHaveValue('A cat');
    await surface.fill('猫');
    await saveDialog.getByRole('button', { name: 'Save card' }).click();
    await expect(saveDialog).toHaveCount(0);

    await page.getByRole('button', { name: 'Study', exact: true }).click();
    const vocabulary = page.getByRole('table', { name: 'Vocabulary in 読書' });
    await expect(vocabulary).toContainText('A cat');
    await expect(vocabulary.getByText('New', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Start review' }).click();
    await page.getByRole('button', { name: 'Show answer' }).click();
    await expect(page.getByRole('button', { name: /Again.*minute/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Return to book' })).toBeVisible();

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('button', { name: 'Bahasa Indonesia' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'id');
    await page.getByRole('button', { name: 'Tutup pengaturan' }).click();
    await expect(page.getByRole('button', { name: /Ulangi.*menit/ })).toBeVisible();
    await expect(page.locator('.study-meaning')).toHaveText('A cat');
  } finally {
    await app.close();
    await rm(dataPath, { recursive: true, force: true });
  }
});
