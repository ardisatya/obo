import { test, expect, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let app: ElectronApplication, page: Page, dataPath: string;
test.skip(process.env.OBO_ENABLE_SPEAKING !== '1', 'Percakapan (Speaking) is pending behind OBO_ENABLE_SPEAKING=1.');

async function launch() {
  app = await electron.launch({
    executablePath: process.env.OBO_EXECUTABLE,
    args: process.env.OBO_EXECUTABLE ? [`--user-data-dir=${dataPath}`] : ['.'],
    env: { ...process.env, OBO_DATA_DIR: dataPath },
  });
  page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
}

async function size(width: number, height: number) {
  const win = await app.browserWindow(page);
  await win.evaluate((w, [ww, hh]) => w.setContentSize(ww, hh), [width, height]);
}

test.beforeAll(async () => {
  dataPath = await mkdtemp(path.join(os.tmpdir(), 'obo-speaking-e2e-'));
  await launch();
});

test.afterAll(async () => {
  await app?.close();
  await rm(dataPath, { recursive: true, force: true });
});

test('Speaking catalog stages, offline warmup, AI roleplay, calm review, Hafalan save and Task Repetition work across desktop and 760x620', async () => {
  await size(1460, 940);

  // Configure local test .env and mock OpenRouter responses in main process (zero live network)
  const envFile = path.join(dataPath, 'test.env');
  await writeFile(envFile, 'OPENROUTER_API_KEY=test-only\nOPENROUTER_MODEL=test/speaking-mock\n');
  await app.evaluate(
    ({ dialog }, file) => {
      (dialog as any).showOpenDialog = async () => ({ canceled: false, filePaths: [file] });
      globalThis.fetch = async (_url: any, init: any) => {
        const body = JSON.parse(String(init?.body || '{}'));
        const sys = String(body?.messages?.[0]?.content || '');
        const content = sys.includes('reviewing a completed conversation')
          ? JSON.stringify({
              canDo: {
                achieved: true,
                achievedCount: 2,
                totalMissions: 2,
                registerConsistent: true,
                registerNote: 'Gaya sopan です/ます konsisten sepanjang percakapan.',
                summary: 'Kamu berhasil memperkenalkan diri dengan sangat jelas.',
                strengths: ['Sapaan ramah dan sopan'],
              },
              items: [
                {
                  kind: 'naturalness',
                  original: 'はじめまして、リナです。インドネシア人です。',
                  improved: 'はじめまして、リナです。インドネシアから来ました。よろしくお願いします。',
                  improvedReading: 'はじめまして、リナ です。インドネシア から きました。よろしく おねがい します。',
                  explanation: 'Kalimatmu sudah benar! Menambahkan よろしくお願いします membuatnya terdengar lebih hangat.',
                  saveSuggestion: {
                    term: 'インドネシアから来ました',
                    reading: 'インドネシアからきました',
                    meaning: 'Saya datang dari Indonesia',
                  },
                },
              ],
              recurringNotes: ['Biasakan menutup perkenalan dengan よろしくお願いします'],
            })
          : JSON.stringify({
              replyJa: 'リナさんですね！インドネシアから来たんですね。よろしくお願いします！',
              replyKana: 'リナさん です ね！ インドネシア から きた んです ね。よろしく おねがい します！',
              translation: 'Rina ya! Dari Indonesia ternyata. Salam kenal ya!',
              completedMissionIds: ['m1', 'm2'],
              usedHafalanTerms: [],
              shouldWrapUp: true,
            });
        return new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content } }] }), { status: 200 });
      };
    },
    envFile
  );

  // Set .env via Settings & verify Voice & Speaking settings group exists
  await page.getByRole('button', { name: 'Pengaturan', exact: true }).click();
  const settings = page.getByRole('region', { name: 'Pengaturan', exact: true });
  await expect(settings.getByRole('heading', { name: 'Suara & Percakapan', exact: true })).toBeVisible();
  await settings.getByRole('button', { name: 'Pilih file .env', exact: true }).click();
  await expect(settings.getByText('Kunci tersedia', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');

  // Navigate to Percakapan from floating toolbar
  const speakNav = page.getByRole('button', { name: 'Percakapan', exact: true });
  await speakNav.click();
  await expect(speakNav).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('heading', { name: 'Percakapan Jepang', exact: true })).toBeVisible();

  // Verify 3 progressive tabs work
  await page.getByRole('tab', { name: 'Semi-Terbuka (N4–N3)' }).click();
  await expect(page.getByText('Diskusi Bab Buku yang Sedang Dibaca')).toBeVisible();
  await page.getByRole('tab', { name: 'Ngobrol Bebas (N3+)' }).click();
  await expect(page.getByText('Yuka (Teman Sebaya)').first()).toBeVisible();
  await page.getByRole('tab', { name: 'Terpandu (N5)' }).click();

  // Offline Quick Response Warmup → Start Roleplay
  await page.getByRole('button', { name: 'Pemanasan Respon Cepat' }).click();
  await expect(page.getByRole('heading', { name: /Pemanasan Respon Cepat/ })).toBeVisible();
  await page.getByRole('button', { name: 'Sudah kuucapkan — Lihat contoh natural' }).click();
  await page.getByRole('button', { name: 'Langsung ke Roleplay' }).click();

  // Active conversation turn + Finish & Review
  await expect(page.getByText('はじめまして！田中です。お名前は何ですか。')).toBeVisible();
  await page.getByRole('textbox', { name: 'Balasan bahasa Jepang' }).fill('はじめまして、リナです。インドネシア人です。');
  await page.getByRole('button', { name: 'Kirim', exact: true }).click();
  await expect(page.getByText('リナさんですね！インドネシアから来たんですね。よろしくお願いします！')).toBeVisible();

  await page.getByRole('button', { name: 'Selesai & Lihat Ulasan' }).click();
  await expect(page.getByRole('heading', { name: /Ulasan Sesi/ })).toBeVisible();
  await expect(page.getByText('Upgrade Naturalness', { exact: true })).toBeVisible();

  // Save phrase to Hafalan & verify it persists
  await page.getByRole('button', { name: /Simpan “インドネシアから来ました” ke Hafalan/ }).click();
  await expect(page.getByText(/Tersimpan: インドネシアから来ました/)).toBeVisible();

  // Task Repetition: Start Round 2
  await page.getByRole('button', { name: /Ulangi Skenario \(Putaran 2\)/ }).click();
  await expect(page.getByText('Putaran 2', { exact: true })).toBeVisible();

  // Check compact 760x620 layout has zero horizontal overflow
  await size(760, 620);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('button', { name: 'Hafalan', exact: true })).toBeInViewport();

  // Verify saved phrase appears in Hafalan
  await size(1460, 940);
  await page.getByRole('button', { name: 'Hafalan', exact: true }).click();
  await expect(page.getByText('インドネシアから来ました', { exact: true })).toBeVisible();
});
