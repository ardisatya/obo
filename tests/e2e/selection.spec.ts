import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { epub } from '../fixture';

let app: ElectronApplication, page: Page, dataPath: string;
test.beforeAll(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-selection-'));
  const filename = path.join(dataPath, 'selection.epub');
  await writeFile(filename, epub('<h1>選択</h1><p>知らないベルの音だ。</p><p>猫が静かに歩いていた。</p>'));
  app = await electron.launch({ executablePath: process.env.OBO_EXECUTABLE, args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'], env: { ...process.env, OBO_DATA_DIR: dataPath } });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  await page.evaluate(file => window.obo.importBook(file), filename);
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.getByRole('button', { name: 'Baca 森の帰り道' }).click();
  await expect(page.frameLocator('iframe').locator('h1')).toHaveText('選択');
});
test.afterAll(async () => { await app?.close(); await rm(dataPath, { recursive: true, force: true }); });

for (const selection of [
  { name: 'short sentence without its final punctuation', start: 0, end: 9, endParagraph: 0 },
  { name: 'same sentence including its final punctuation', start: 0, end: 10, endParagraph: 0 },
  { name: 'short word selected by dragging', start: 0, end: 4, endParagraph: 0 },
  { name: 'selection spanning two paragraphs', start: 0, end: 12, endParagraph: 1 },
]) {
  test(`${selection.name} shows only the compact AI action`, async () => {
    const frame = page.frameLocator('iframe');
    await frame.locator('body').evaluate((body, selection) => {
      const paragraphs = body.querySelectorAll('p');
      const start = paragraphs[0].firstChild!;
      const end = paragraphs[selection.endParagraph].firstChild!;
      const range = document.createRange();
      range.setStart(start, selection.start);
      range.setEnd(end, Math.min(selection.end, end.textContent!.length));
      const selected = window.getSelection()!;
      selected.removeAllRanges(); selected.addRange(range);
      body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: 150, clientY: 180 }));
    }, selection);
    const action = page.getByRole('button', { name: 'Jelaskan dengan AI', exact: true });
    await expect(action).toBeVisible({ timeout: 3000 });
    await expect(page.getByRole('dialog', { name: 'Kamus kosakata' })).toHaveCount(0);
    await expect(page.locator('.floating-action')).toHaveCount(1);
    await expect(page.locator('.selection-action button')).toHaveCount(1);
    const box = await page.locator('.selection-action').boundingBox();
    expect(box!.width).toBeLessThanOrEqual(250);
    expect(box!.height).toBeLessThanOrEqual(56);
    if (selection.endParagraph === 0 && selection.end === 9) await page.screenshot({ animations: 'disabled', path: 'test-results/selection-compact.png' });
    await page.keyboard.press('Escape');
  });
}
