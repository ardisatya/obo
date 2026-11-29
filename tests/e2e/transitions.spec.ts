import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app: ElectronApplication, page: Page, dataPath: string;

test.beforeAll(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-transitions-'));
  app = await electron.launch({
    executablePath: process.env.OBO_EXECUTABLE,
    args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'],
    env: { ...process.env, OBO_DATA_DIR: dataPath },
  });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  const native = await app.browserWindow(page);
  await native.evaluate(win => win.setContentSize(1440, 920));
});

test.afterAll(async () => {
  await app?.close();
  await rm(dataPath, { recursive: true, force: true });
});

test('dark-mode EPUB chapter turns embed theme styles, apply directional attributes, and settle ready without white flash', async () => {
  await expect(page.locator('.launch-curtain')).toHaveCount(0);
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'library');
  await page.getByRole('button', { name: 'Tema gelap', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Coba dengan bacaan pendek' }).click();
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'reader');

  const iframe = page.locator('iframe[title="Teks EPUB"]');
  await expect(iframe).toHaveAttribute('data-ready', 'true');
  const srcDoc1 = await iframe.getAttribute('srcdoc');
  expect(srcDoc1).toContain('background:#232A32');
  expect(srcDoc1).toContain('id="reader-style"');
  expect(srcDoc1).toContain("script-src 'none'");

  // Forward chapter turn carries next direction and pre-styled dark background.
  await page.getByRole('button', { name: 'Bab berikutnya', exact: true }).click();
  await expect(page.frameLocator('iframe[title="Teks EPUB"]').locator('h1')).toHaveText('第2章 朝の窓');
  await expect(iframe).toHaveAttribute('data-direction', 'next');
  await expect(iframe).toHaveAttribute('data-ready', 'true');
  const srcDoc2 = await iframe.getAttribute('srcdoc');
  expect(srcDoc2).toContain('background:#232A32');
  await expect.poll(() => iframe.evaluate(el => getComputedStyle(el).opacity)).toBe('1');

  // Backward chapter turn carries prev direction.
  await page.getByRole('button', { name: 'Bab sebelumnya', exact: true }).click();
  await expect(page.frameLocator('iframe[title="Teks EPUB"]').locator('h1')).toHaveText('第1章 帰り道');
  await expect(iframe).toHaveAttribute('data-direction', 'prev');
  await expect(iframe).toHaveAttribute('data-ready', 'true');

  // Theme toggles update style live without regenerating srcDoc or losing chapter state.
  await page.getByRole('button', { name: 'Tema terang', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.frameLocator('iframe[title="Teks EPUB"]').locator('h1')).toHaveText('第1章 帰り道');
  await expect.poll(() => page.frameLocator('iframe[title="Teks EPUB"]').locator('html').evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 255, 255)');
});

test('directional glides, sliding pills, ambient scenes, Settings, AI panel, Learn, and Study transition smoothly', async () => {
  // Open and close AI panel with clip-path reveal and sliding panel tabs.
  await page.getByRole('button', { name: 'Buka panel penjelasan AI', exact: true }).click();
  const aiPanel = page.getByRole('complementary', { name: 'Panel penjelasan AI', exact: true });
  await expect(aiPanel).toBeVisible();
  expect(await aiPanel.evaluate(el => getComputedStyle(el).animationName)).toBe('obo-panel-reveal');
  await expect(page.locator('.panel-tabs > .sliding-pill')).toHaveCount(1);
  await page.getByRole('button', { name: /^Riwayat/ }).click();
  await page.getByRole('button', { name: 'Tutup panel penjelasan AI', exact: true }).first().click();
  await expect(aiPanel).toHaveCount(0);

  // Settings opens with upward glide + scene shift and closes immediately without blocking workspace.
  await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
  const settings = page.getByRole('region', { name: 'Pengaturan', exact: true });
  await expect(settings).toBeVisible();
  expect(await settings.evaluate(el => getComputedStyle(el).animationName)).toBe('obo-settings-in');
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'settings');
  await expect(settings.locator('.calm-theme > .sliding-pill')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(settings).toHaveCount(0);
  await expect.poll(() => page.locator('.workspace-screen').evaluate(el => getComputedStyle(el).opacity)).toBe('1');

  // Top toolbar has sliding pill and updates scene + direction per destination.
  await expect(page.locator('.focus-switch-tabs > .sliding-pill')).toHaveCount(1);
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'learn');
  await expect(page.locator('.workspace-screen')).toHaveAttribute('data-nav-dir', 'forward');
  await expect(page.getByRole('heading', { name: 'Grammar Jepang', exact: true })).toBeVisible();
  await expect(page.locator('.learn-track-tabs > .sliding-pill')).toHaveCount(1);

  // Track switching pre-mounts all tracks, avoids dimming tabs, shares one inline progress layout, and crossfades smoothly.
  const measureProgress = async (panel: string) => {
    const row = page.locator(`${panel} .learn-course-progress`);
    const label = row.locator('> p');
    const bar = row.locator('> progress');
    const subtitle = page.locator(`${panel} header p`).first();
    const [labelBox, barBox, fontSize, subtitleFontSize] = await Promise.all([
      label.boundingBox(),
      bar.boundingBox(),
      label.evaluate(el => getComputedStyle(el).fontSize),
      subtitle.evaluate(el => getComputedStyle(el).fontSize),
    ]);
    expect(labelBox).not.toBeNull();
    expect(barBox).not.toBeNull();
    expect(barBox!.x).toBeGreaterThan(labelBox!.x + labelBox!.width);
    expect(Math.abs((labelBox!.y + labelBox!.height / 2) - (barBox!.y + barBox!.height / 2))).toBeLessThan(2);
    expect(barBox!.height).toBeCloseTo(7, 0);
    return { fontSize, subtitleFontSize };
  };
  await expect(page.locator('.learn-track-stage > .learn-track-view')).toHaveCount(6);
  const grammarMetrics = await measureProgress('#track-panel-grammar');
  await expect(page.locator('#track-panel-grammar .learn-course-progress p')).not.toContainText(/review/i);
  await page.getByRole('tab', { name: 'Kosakata', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kosakata Jepang', exact: true })).toBeVisible();
  await expect(page.locator('#track-panel-vocabulary')).toHaveAttribute('data-dir', 'forward');
  expect(await measureProgress('#track-panel-vocabulary')).toEqual(grammarMetrics);
  await expect(page.locator('#track-panel-vocabulary .learn-course-progress p')).toHaveText(/^\d+ dari \d+ kata selesai$/);
  await page.getByRole('button', { name: 'Mulai Sesi 1', exact: true }).click();
  await expect(page.locator('.word-spotlight')).toBeVisible();
  expect(await page.locator('.spotlight-identity').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  await page.getByRole('button', { name: 'Materi berikutnya', exact: true }).click();
  await expect(page.locator('.spotlight-stage:not(.is-leaving)')).toHaveAttribute('data-dir', 'forward');
  await expect(page.locator('.spotlight-stage.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: 'Sebelumnya', exact: true }).click();
  await expect(page.locator('.spotlight-stage:not(.is-leaving)')).toHaveAttribute('data-dir', 'back');
  await expect(page.locator('.spotlight-stage.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kosakata Jepang', exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Kanji', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kanji Jepang', exact: true })).toBeVisible();
  await expect(page.locator('#track-panel-kanji')).toHaveAttribute('data-dir', 'forward');
  expect(await measureProgress('#track-panel-kanji')).toEqual(grammarMetrics);
  await expect(page.locator('#track-panel-kanji .learn-course-progress p')).toHaveText(/^\d+ dari \d+ kanji selesai$/);
  await page.getByRole('button', { name: 'Mulai Sesi 1', exact: true }).click();
  await expect(page.locator('.kanji-workspace')).toBeVisible();
  await page.getByRole('button', { name: 'Materi berikutnya', exact: true }).click();
  await expect(page.locator('.kanji-identity .kanji-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'forward');
  await expect(page.locator('.kanji-teaching .kanji-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'forward');
  await expect(page.locator('.kanji-pane.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: 'Sebelumnya', exact: true }).click();
  await expect(page.locator('.kanji-identity .kanji-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'back');
  await expect(page.locator('.kanji-pane.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kanji Jepang', exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Grammar', exact: true }).click();
  await expect(page.locator('#track-panel-grammar')).toHaveAttribute('data-dir', 'back');
  // Switching JLPT N5 <-> N4 keeps .learn-route-view at data-dir="fade" (no frame-2 animation restart) and preloads all tracks cleanly.
  if (await page.getByRole('button', { name: 'N4', exact: true }).count()) {
    await page.getByRole('button', { name: 'N4', exact: true }).click();
    await expect(page.locator('.learn-course-view')).toHaveAttribute('data-dir', 'forward');
    await expect(page.locator('#track-panel-grammar .learn-route-view')).toHaveAttribute('data-dir', 'fade');
    await expect(page.getByRole('button', { name: 'N4', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'N5', exact: true }).click();
    await expect(page.locator('.learn-course-view')).toHaveAttribute('data-dir', 'back');
    await expect(page.locator('#track-panel-grammar .learn-route-view')).toHaveAttribute('data-dir', 'fade');
    await expect(page.getByRole('button', { name: 'N5', exact: true })).toHaveAttribute('aria-pressed', 'true');
  }
  // Switching units in Unit overview crossfades smoothly with vertical direction and settles cleanly.
  await page.locator('.curriculum-unit').nth(1).click();
  await expect(page.locator('.curriculum-preview-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'forward');
  await expect(page.locator('.curriculum-preview-pane.is-leaving')).toHaveCount(0);
  await page.locator('.curriculum-unit').first().click();
  await expect(page.locator('.curriculum-preview-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'back');
  await expect(page.locator('.curriculum-preview-pane.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: /Lihat \d+ materi/ }).click();
  await expect(page.locator('.unit-workspace')).toBeVisible();
  await expect(page.locator('.learn-route-view')).toHaveAttribute('data-dir', 'forward');
  // Switching grammar lessons in Grammar overview crossfades smoothly with vertical direction and settles cleanly.
  await page.locator('.unit-objective').nth(1).click();
  await expect(page.locator('.unit-preview-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'forward');
  await expect(page.locator('.unit-preview-pane.is-leaving')).toHaveCount(0);
  await page.locator('.unit-objective').first().click();
  await expect(page.locator('.unit-preview-pane:not(.is-leaving)')).toHaveAttribute('data-dir', 'back');
  await expect(page.locator('.unit-preview-pane.is-leaving')).toHaveCount(0);
  await page.getByRole('button', { name: 'Buka materi', exact: true }).click();
  await expect(page.locator('.guided-lesson')).toBeVisible();
  await page.getByRole('button', { name: 'Pola', exact: true }).click();
  await expect(page.locator('[data-lesson-panel="1"]')).toHaveAttribute('data-dir', 'forward');
  await page.getByRole('button', { name: 'Makna', exact: true }).click();
  await expect(page.locator('[data-lesson-panel="0"]')).toHaveAttribute('data-dir', 'back');

  // Slow Learn IPC still shows the honest loading status after the anti-flash delay.
  await app.evaluate(({ ipcMain }) => {
    const handlers = (ipcMain as any)._invokeHandlers;
    const original = handlers.get('obo:learn:unit');
    (globalThis as any).__transitionLearnUnit = original;
    handlers.set('obo:learn:unit', async (event: any, course: string, id: string) => {
      await new Promise(resolve => setTimeout(resolve, 260));
      return original(event, course, id);
    });
  });
  try {
    await page.getByRole('button', { name: 'Kembali ke unit', exact: true }).first().click();
    await expect(page.locator('.learn-loading')).toBeVisible();
    await expect(page.locator('.unit-workspace')).toBeVisible();
    await expect(page.locator('.learn-route-view')).toHaveAttribute('data-dir', 'back');
  } finally {
    await app.evaluate(({ ipcMain }) => {
      (ipcMain as any)._invokeHandlers.set('obo:learn:unit', (globalThis as any).__transitionLearnUnit);
    });
  }

  // Study deck switching, dialog open/close, and directional SRS entry work smoothly.
  await page.evaluate(async () => {
    const d1 = await window.obo.study.createDeck('Dek A');
    const d2 = await window.obo.study.createDeck('Dek B');
    await window.obo.study.saveVocabulary({ deckId: d1.id, term: '猫', reading: 'ねこ', meaning: 'Kucing' });
    await window.obo.study.saveVocabulary({ deckId: d2.id, term: '犬', reading: 'いぬ', meaning: 'Anjing' });
  });
  await page.getByRole('button', { name: 'Hafalan', exact: true }).click();
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'study');
  await expect(page.getByRole('table', { name: 'Kosakata dek Dek A' })).toContainText('猫');
  await page.getByRole('button', { name: 'Pilih dek Dek B', exact: true }).click();
  await expect(page.getByRole('table', { name: 'Kosakata dek Dek B' })).toContainText('犬');
  await page.getByRole('button', { name: 'Buat dek', exact: true }).click();
  const createDialog = page.getByRole('dialog', { name: 'Buat dek', exact: true });
  await expect(createDialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(createDialog).toHaveCount(0);
  await page.getByRole('button', { name: 'Mulai hafalan', exact: true }).click();
  await expect(page.locator('.study-page')).toHaveAttribute('data-dir', 'forward');
  await page.getByRole('button', { name: /Tampilkan jawaban/ }).click();
  await expect(page.locator('.study-meaning')).toHaveText('Anjing');
  expect(await page.locator('.study-answer-reveal').evaluate(el => getComputedStyle(el).animationName)).toBe('obo-study-answer-in');
  expect(await page.locator('.study-context-pane').evaluate(el => getComputedStyle(el).animationName)).toBe('obo-study-context-in');
  expect(await page.locator('.study-ratings').evaluate(el => getComputedStyle(el).animationName)).toBe('obo-study-ratings-in');
});

test('prefers-reduced-motion disables animations and ambient transforms while preserving the 2s spinner', async () => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
    const settings = page.getByRole('region', { name: 'Pengaturan', exact: true });
    await expect(settings).toBeVisible();
    expect(await settings.evaluate(el => getComputedStyle(el).animationName)).toBe('none');
    const spinDuration = await page.evaluate(() => {
      const probe = document.createElement('span');
      probe.className = 'spin';
      document.body.append(probe);
      const duration = getComputedStyle(probe).animationDuration;
      probe.remove();
      return duration;
    });
    expect(spinDuration).toBe('2s');
    await page.keyboard.press('Escape');
  } finally {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});
