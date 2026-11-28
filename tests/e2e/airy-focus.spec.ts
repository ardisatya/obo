import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app: ElectronApplication, page: Page, dataPath: string;
test.beforeAll(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-airy-'));
  app = await electron.launch({ executablePath: process.env.OBO_EXECUTABLE, args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'], env: { ...process.env, OBO_DATA_DIR: dataPath, OPENROUTER_API_KEY: 'test-only-no-network' } });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  const nativeWindow = await app.browserWindow(page);
  await nativeWindow.evaluate(win => win.setContentSize(1586, 992));
});
test.afterAll(async () => { await app?.close(); await rm(dataPath, { recursive: true, force: true }); });

test('floating navigation keeps contents collapsed and supports keyboard chapter selection', async () => {
  await expect(page.getByRole('navigation', { name: 'Navigasi aplikasi' })).toBeVisible({ timeout: 2500 });
  await page.getByRole('button', { name: 'Coba dengan bacaan pendek' }).click();
  const contents = page.getByRole('button', { name: 'Daftar isi', exact: true });
  const nav = page.getByRole('navigation', { name: 'Daftar isi' });
  await expect(contents).toHaveAttribute('aria-expanded', 'false');
  await contents.focus(); await page.keyboard.press('Enter');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).not.toBeVisible();
  await expect(contents).toBeFocused();
  await contents.click();
  await nav.getByRole('button', { name: '第2章 朝の窓' }).click();
  await expect(page.frameLocator('iframe').locator('h1')).toHaveText('第2章 朝の窓');
  await expect(nav).not.toBeVisible();
  await contents.click();
  await nav.getByRole('button', { name: '第1章 帰り道' }).click();
  await expect(page.frameLocator('iframe').locator('h1')).toHaveText('第1章 帰り道');
  await contents.click();
  await page.locator('.reader-footer').click({position:{x:15,y:10}});
  await expect(nav).not.toBeVisible();
});

test('Airy Focus remains readable across learning, settings, dark and compact layouts', async () => {
  await page.evaluate(async () => { await document.fonts.load('500 14px "Plus Jakarta Sans"'); });
  expect(await page.evaluate(() => document.fonts.check('500 14px "Plus Jakarta Sans"'))).toBe(true);
  const frame = page.frameLocator('iframe');
  await page.getByRole('button', { name: 'Buka panel penjelasan AI', exact: true }).click();
  // Replace only the external AI service. IPC validation, source selection and persistence are real.
  await app.evaluate(() => {
    globalThis.fetch = async () => new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: '## Terjemahan\nKarena hujan sudah reda, ia mulai berjalan perlahan.\n\n## Struktur kalimat\n**雨がやんだので** — Karena hujan sudah reda.\n\n**歩き始めた** — Mulai berjalan.\n\n## Pola tata bahasa\n**〜ので** menyatakan alasan atau sebab.\n\n## Nuansa\nゆっくりと menekankan gerakan yang perlahan.' } }] }), { headers: { 'Content-Type': 'application/json' } });
  });
  const paragraph = frame.locator('p').nth(1);
  await paragraph.evaluate(el => { const range = document.createRange(); range.selectNodeContents(el); const selection = window.getSelection()!; selection.removeAllRanges(); selection.addRange(range); el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: 200, clientY: 200 })); });
  await page.getByRole('button', { name: 'Jelaskan dengan AI', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Terjemahan', exact: true })).toBeVisible();
  await expect(page.getByText('Tersimpan di buku ini', { exact: true })).toBeVisible();
  await expect(page.locator('.save-state')).toHaveText('Posisi tersimpan');
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/desktop.png' });
  await page.getByRole('button', { name: /^Riwayat/ }).click();
  await expect(page.locator('.history-item')).toHaveCount(1);
  await page.locator('.history-item').click();
  await expect(page.getByRole('heading', { name: 'Terjemahan', exact: true })).toBeVisible();

  await app.evaluate(() => { globalThis.fetch = async () => new Response('', { status: 429 }); });
  await page.getByRole('button', { name: 'Buat ulang penjelasan', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Penjelasan belum tersedia' })).toBeVisible();
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/error.png' });
  // Retry can reopen the existing cached result without another external request.
  await page.getByRole('button', { name: 'Coba lagi', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Terjemahan', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Atur tipografi' }).click();
  await expect(page.getByRole('slider', { name: 'Ukuran teks' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Pengaturan', exact:true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Tutup pengaturan' })).toBeFocused();
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/settings.png' });
  await page.keyboard.press('Escape');

  const beforeTheme = await frame.locator('h1').evaluate(el => el.getBoundingClientRect().top);
  await page.getByRole('button', { name: 'Tema gelap' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => frame.locator('html').evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(35, 42, 50)');
  await expect.poll(async () => Math.abs(await frame.locator('h1').evaluate(el => el.getBoundingClientRect().top) - beforeTheme)).toBeLessThan(3);
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/dark.png' });
  await page.getByRole('button', { name: 'Tema terang' }).click();
  const nativeWindow = await app.browserWindow(page);
  await nativeWindow.evaluate(win => win.setContentSize(800, 700));
  await expect(page.getByRole('heading', { name: 'Terjemahan', exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/compact.png' });
  await page.getByRole('button', { name: 'Tutup panel penjelasan AI', exact: true }).first().click();
  await expect(frame.locator('h1')).toBeVisible();
  await nativeWindow.evaluate(win => win.setContentSize(1586, 992));
  await page.getByRole('button',{name:'Perpustakaan',exact:true}).click();
  await page.screenshot({ animations: 'disabled', path: '.impeccable/review/library.png' });
  await page.getByRole('textbox', { name: 'Cari buku' }).fill('tidak-ada');
  await expect(page.getByText('Tidak ada buku yang cocok', { exact: false })).toBeVisible();
  await page.getByRole('textbox', { name: 'Cari buku' }).fill('');
  await expect(page.getByRole('button', { name: 'Baca 森の帰り道' })).toBeVisible();
});
