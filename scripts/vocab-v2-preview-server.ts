import express from 'express';
import fsSync from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { designSystemCss } from '../src/design-system';

interface InventoryItem {
  id: string;
  unitId: string;
  term: string;
  reading: string;
}

interface CompiledWord {
  id: string;
  unitId: string;
  level: 'n5' | 'n4';
  term: string;
  reading: string;
  meaning: string;
  usage: string;
  guide: Record<string, any>;
  examples: Array<{ context?: string; ja: string; translation: string }>;
  questions: Array<{
    prompt: string;
    stem: string;
    options: string[];
    answer: number;
    feedback: string[];
    hideFurigana?: boolean;
    skill?: string;
  }>;
}

const N4_UNIT_TITLES: Record<string, [string, string]> = {
  U01: ['Perubahan Hidup & Rutinitas', 'Daily Life & Routines'],
  U02: ['Rencana, Janji & Pengaturan Waktu', 'Plans, Schedules & Arrangements'],
  U03: ['Persepsi, Ingatan & Kesalahan', 'Perception, Memory & Mistakes'],
  U04: ['Saling Menolong & Interaksi Sosial', 'Helping Others & Social Interaction'],
  U05: ['Aturan, Izin & Penggunaan', 'Rules, Permissions & Usage'],
  U06: ['Belanja, Harga & Pilihan', 'Shopping, Pricing & Choices'],
  U07: ['Cuaca, Kondisi & Kemungkinan', 'Weather, Conditions & Possibilities'],
  U08: ['Perasaan, Penyesalan & Waktu', 'Feelings, Regret & Timing'],
  U09: ['Waktu, Urutan & Frekuensi', 'Time, Sequence & Frequency'],
  U10: ['Sebab, Akibat & Evaluasi', 'Cause, Effect & Evaluation'],
  U11: ['Emosi, Keinginan & Harapan', 'Emotions, Wishes & Hopes'],
  U12: ['Komunikasi, Dugaan & Kemiripan', 'Communication, Conjecture & Resemblance'],
  U13: ['Kenangan, Perubahan & Kelulusan', 'Memories, Milestones & Graduation'],
  U14: ['Perjalanan, Transportasi & Rute', 'Travel, Transit & Routes'],
  U15: ['Rumah, Merapikan & Persiapan', 'Home, Tidying & Preparation'],
  U16: ['Pendapat, Diskusi & Persetujuan', 'Opinions, Discussion & Agreement'],
  U17: ['Kejadian, Masyarakat & Budaya', 'Society, Events & Culture'],
  U18: ['Keluarga, Pendidikan & Tempat Kerja', 'Family, Education & Workplace'],
  U19: ['Bisnis, Kantor & Keigo (敬語)', 'Business, Office & Keigo'],
  U20: ['Pengumuman, Fasilitas & Layanan', 'Notices, Public Facilities & Services'],
};

const N5_UNIT_TITLES: Record<string, [string, string]> = {
  U01: ['Perkenalan & Identitas', 'Introductions & Identity'],
  U02: ['Tempat, Arah & Fasilitas', 'Places, Directions & Facilities'],
  U03: ['Waktu, Hari & Jadwal', 'Time, Days & Schedules'],
  U04: ['Aktivitas Harian & Pergerakan', 'Daily Activities & Movement'],
  U05: ['Makanan, Minuman & Restoran', 'Food, Drinks & Dining'],
  U06: ['Keberadaan, Benda & Letak', 'Existence, Objects & Position'],
  U07: ['Sifat, Kualitas & Kesan', 'Adjectives, Quality & Impressions'],
  U08: ['Selera, Hobi & Penilaian', 'Tastes, Hobbies & Preferences'],
  U09: ['Angka, Satuan & Belanja', 'Numbers, Counters & Shopping'],
  U10: ['Memberi, Menerima & Pinjaman', 'Giving, Receiving & Borrowing'],
  U11: ['Permintaan, Kebutuhan & Bawaan', 'Requests, Needs & Carrying'],
  U12: ['Pengetahuan, Bahasa & Komunikasi', 'Knowledge, Language & Communication'],
  U13: ['Tindakan Fisik & Peralatan', 'Physical Actions & Tools'],
  U14: ['Rumah, Kamar & Lingkungan', 'Home, Rooms & Surroundings'],
  U15: ['Hobi, Seni & Aktivitas Waktu Luang', 'Hobbies, Arts & Leisure'],
  U16: ['Tujuan, Kemampuan & Rencana', 'Goals, Abilities & Plans'],
  U17: ['Belajar, Tulisan & Sekolah', 'Study, Writing & School'],
  U18: ['Alam, Musim, Warna & Cuaca', 'Nature, Seasons, Colors & Weather'],
  U19: ['Tubuh, Kesehatan & Pengobatan', 'Body, Health & Recovery'],
  U20: ['Formulir, Layanan & Penutup N5', 'Forms, Services & N5 Wrap-up'],
};

function extractReading(furi: string): string {
  return furi.replace(/([^\[\]\u3040-\u309F\u30A0-\u30FF\u30FC]+)\[([^\]]+)\]/g, '$2');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function startVocabV2PreviewServer(rootDir: string, port: number) {
  const { compileBilingualUnit } = await import(
    pathToFileURL(path.join(rootDir, 'content/learn/vocabulary-v2/bilingual-unit.mjs')).href
  );
  const { getVocabV2RolloutStatus } = await import(
    pathToFileURL(path.join(rootDir, 'content/learn/vocabulary-v2/index.mjs')).href
  );

  // Build reliable in-memory inventories for N5 (from inventory.json) and N4 (from lexicon/vocabulary/u02..u20 + pitch-accent for U01)
  const n5Raw = JSON.parse(fsSync.readFileSync(path.join(rootDir, 'content/learn/n5/inventory.json'), 'utf8'));
  const n5Inventory: InventoryItem[] = (n5Raw.vocabulary || []).map((v: any) => ({
    id: v.id,
    unitId: v.unitId,
    term: v.term,
    reading: v.reading || v.term,
  }));

  const pitchData = JSON.parse(
    fsSync.readFileSync(path.join(rootDir, 'content/learn/vocabulary-v2/pitch-accent.json'), 'utf8')
  );
  const pitchEntries: Record<string, any> = pitchData.entries || {};
  const termsByReading = new Map<string, string[]>();
  for (const key of Object.keys(pitchEntries)) {
    const [term, reading] = key.split('|');
    if (!termsByReading.has(reading)) termsByReading.set(reading, []);
    termsByReading.get(reading)!.push(term);
  }

  const n4U01IdMod = (
    await import(pathToFileURL(path.join(rootDir, 'content/learn/vocabulary-v2/n4/id/u01.mjs')).href)
  ).default as any[];
  const n4Inventory: InventoryItem[] = [];
  for (const entry of n4U01IdMod) {
    const reading = String(entry.guide?.pitch?.pattern || '').replace(/↓/g, '');
    const candidates = termsByReading.get(reading) || [];
    const textPool = [
      entry.usage || '',
      ...(entry.examples || []).map((e: any) => e.ja || ''),
      ...(entry.questions || []).map((q: any) => `${q.stem || ''} ${(q.options || []).join(' ')}`),
    ]
      .join(' ')
      .replace(/\[[^\]]+\]/g, '');
    const term = candidates.find((c) => textPool.includes(c)) || candidates[0] || reading;
    n4Inventory.push({ id: entry.id, unitId: 'U01', term, reading });
  }

  for (let u = 2; u <= 20; u++) {
    const slug = String(u).padStart(2, '0');
    const unitId = `U${slug}`;
    const lex = (
      await import(pathToFileURL(path.join(rootDir, `content/learn/n4/lexicon/vocabulary/u${slug}.mjs`)).href)
    ).default as any[][];
    const startId = (u - 1) * 35 + 1;
    lex.forEach((row, idx) => {
      n4Inventory.push({
        id: `V${String(startId + idx).padStart(3, '0')}`,
        unitId,
        term: row[0],
        reading: extractReading(row[3]),
      });
    });
  }

  const unitCache = new Map<string, CompiledWord[]>();

  async function loadUnit(level: 'n5' | 'n4', unitId: string, locale: 'id' | 'en'): Promise<CompiledWord[]> {
    const upper = unitId.toUpperCase();
    const key = `${level}:${upper}:${locale}`;
    if (unitCache.has(key)) return unitCache.get(key)!;

    const slug = upper.toLowerCase();
    const inv = (level === 'n5' ? n5Inventory : n4Inventory).filter((v) => v.unitId === upper);
    const byId = new Map(inv.map((i) => [i.id, i]));
    const bilingualPath = path.join(rootDir, `content/learn/vocabulary-v2/${level}/${slug}.mjs`);
    let compiled: any[];

    if (fsSync.existsSync(bilingualPath)) {
      const mod = await import(pathToFileURL(bilingualPath).href);
      compiled = compileBilingualUnit(mod.default, { unitId: upper, locale, inventoryItems: inv });
    } else {
      const splitPath = path.join(rootDir, `content/learn/vocabulary-v2/${level}/${locale}/${slug}.mjs`);
      const mod = await import(pathToFileURL(splitPath).href);
      compiled = mod.default;
    }

    const words: CompiledWord[] = compiled.map((entry: any) => {
      const meta = byId.get(entry.id);
      return {
        id: entry.id,
        unitId: upper,
        level,
        term: meta?.term || entry.id,
        reading: meta?.reading || String(entry.guide?.pitch?.pattern || '').replace(/↓/g, ''),
        meaning: entry.meaning,
        usage: entry.usage,
        guide: entry.guide || {},
        examples: entry.examples || [],
        questions: entry.questions || [],
      };
    });

    unitCache.set(key, words);
    return words;
  }

  async function loadAllForSearch(levelFilter: 'all' | 'n5' | 'n4', locale: 'id' | 'en') {
    const levels: Array<'n5' | 'n4'> = levelFilter === 'all' ? ['n5', 'n4'] : [levelFilter];
    const results: CompiledWord[] = [];
    for (const lv of levels) {
      for (let i = 1; i <= 20; i++) {
        const unitId = `U${String(i).padStart(2, '0')}`;
        const words = await loadUnit(lv, unitId, locale);
        results.push(...words);
      }
    }
    return results;
  }

  const app = express();
  app.use(express.json());

  // Serve bundled offline fonts directly from node_modules/@fontsource
  app.use(
    '/fonts/jakarta',
    express.static(path.join(rootDir, 'node_modules/@fontsource/plus-jakarta-sans'))
  );
  app.use(
    '/fonts/noto-serif-jp',
    express.static(path.join(rootDir, 'node_modules/@fontsource/noto-serif-jp'))
  );

  app.get('/api/vocab-v2/status', (_req, res) => {
    const rollout = getVocabV2RolloutStatus();
    res.json({
      mode: 'vocab-v2-preview',
      rollout,
      totalWords: n5Inventory.length + n4Inventory.length,
      units: {
        n5: Array.from({ length: 20 }, (_, i) => {
          const unitId = `U${String(i + 1).padStart(2, '0')}`;
          return {
            unitId,
            count: n5Inventory.filter((v) => v.unitId === unitId).length,
            title: N5_UNIT_TITLES[unitId] || [unitId, unitId],
          };
        }),
        n4: Array.from({ length: 20 }, (_, i) => {
          const unitId = `U${String(i + 1).padStart(2, '0')}`;
          return {
            unitId,
            count: n4Inventory.filter((v) => v.unitId === unitId).length,
            title: N4_UNIT_TITLES[unitId] || [unitId, unitId],
          };
        }),
      },
    });
  });

  app.get('/api/vocab-v2/units/:level/:unit', async (req, res) => {
    try {
      const level = req.params.level === 'n4' ? 'n4' : 'n5';
      const unitId = String(req.params.unit || 'U01').toUpperCase();
      const locale = req.query.locale === 'en' ? 'en' : 'id';
      if (!/^U(0[1-9]|1\d|20)$/.test(unitId)) {
        res.status(400).json({ error: 'Invalid unit id' });
        return;
      }
      const words = await loadUnit(level, unitId, locale);
      const titles = level === 'n4' ? N4_UNIT_TITLES : N5_UNIT_TITLES;
      res.json({
        level,
        unitId,
        locale,
        title: (titles[unitId] || [unitId, unitId])[locale === 'en' ? 1 : 0],
        words,
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load unit' });
    }
  });

  app.get('/api/vocab-v2/search', async (req, res) => {
    try {
      const q = String(req.query.q || '').trim().toLowerCase();
      const level = req.query.level === 'n5' || req.query.level === 'n4' ? req.query.level : 'all';
      const locale = req.query.locale === 'en' ? 'en' : 'id';
      if (!q) {
        res.json({ items: [] });
        return;
      }
      const all = await loadAllForSearch(level, locale);
      const items = all
        .filter(
          (w) =>
            w.term.toLowerCase().includes(q) ||
            w.reading.toLowerCase().includes(q) ||
            w.meaning.toLowerCase().includes(q) ||
            w.id.toLowerCase() === q
        )
        .slice(0, 60);
      res.json({ items });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Search failed' });
    }
  });

  app.get('/{*splat}', (_req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(renderAiryFocusHtml(designSystemCss));
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(
      `Obo Vocabulary v2 preview server listening on http://0.0.0.0:${port} (40/40 units · 1,500 words ready; full EPUB/Electron core awaits missing snapshot files)`
    );
  });
}

function renderAiryFocusHtml(tokensCss: string): string {
  return `<!doctype html>
<html lang="id" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Obo · Vocabulary v2 (JLPT N5 &amp; N4)</title>
  <link rel="stylesheet" href="/fonts/jakarta/latin-400.css" />
  <link rel="stylesheet" href="/fonts/jakarta/latin-500.css" />
  <link rel="stylesheet" href="/fonts/jakarta/latin-600.css" />
  <link rel="stylesheet" href="/fonts/jakarta/latin-700.css" />
  <link rel="stylesheet" href="/fonts/noto-serif-jp/400.css" />
  <link rel="stylesheet" href="/fonts/noto-serif-jp/500.css" />
  <style>
    ${tokensCss}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--canvas);
      color: var(--ink);
      font-family: var(--font-ui);
      font-size: var(--text-base);
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    .ja { font-family: var(--font-japanese); }
    ruby rt { font-size: 0.56em; color: var(--muted); font-weight: 400; }
    body.hide-furigana ruby rt { display: none; }

    .topbar-wrap {
      position: sticky;
      top: 0;
      z-index: 30;
      padding: 16px 20px 10px;
      background: linear-gradient(to bottom, var(--canvas) 75%, transparent);
    }
    .toolbar {
      max-width: 1200px;
      margin: 0 auto;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-toolbar);
      box-shadow: var(--shadow-surface);
      padding: 10px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      justify-content: space-between;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 16px;
      letter-spacing: -0.02em;
    }
    .brand-dot {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      background: var(--action);
      color: var(--action-ink);
      display: grid;
      place-items: center;
      font-family: var(--font-japanese);
      font-size: 15px;
      font-weight: 500;
    }
    .brand-sub {
      font-size: 12px;
      color: var(--muted);
      font-weight: 500;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .seg {
      display: inline-flex;
      background: var(--surface-subtle);
      border-radius: var(--radius-control);
      padding: 3px;
      gap: 2px;
      border: 1px solid var(--border);
    }
    .seg button, .btn {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 13px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 10px;
      cursor: pointer;
      transition: background 180ms, color 180ms;
    }
    .seg button.active {
      background: var(--action);
      color: var(--action-ink);
    }
    .btn {
      background: var(--surface-subtle);
      color: var(--ink);
      border: 1px solid var(--border);
      border-radius: var(--radius-control);
    }
    .btn:hover { background: var(--sky); }
    .search-input {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      color: var(--ink);
      border-radius: var(--radius-control);
      padding: 7px 12px;
      font-family: var(--font-ui);
      font-size: 13px;
      width: 220px;
      outline: none;
    }
    .search-input:focus { border-color: var(--focus); background: var(--surface); }

    .notice {
      max-width: 1200px;
      margin: 6px auto 0;
      padding: 10px 16px;
      background: var(--sky);
      color: var(--ink);
      border-radius: var(--radius-control);
      font-size: 13px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .notice strong { font-weight: 700; }

    .layout {
      max-width: 1200px;
      margin: 14px auto 48px;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 270px 1fr;
      gap: 20px;
      align-items: start;
    }
    @media (max-width: 860px) {
      .layout { grid-template-columns: 1fr; }
    }

    .sidebar {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-panel);
      box-shadow: var(--shadow-surface);
      padding: 16px;
      position: sticky;
      top: 96px;
      max-height: calc(100vh - 116px);
      overflow-y: auto;
    }
    .sidebar-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin: 0 0 10px 4px;
    }
    .unit-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .unit-btn {
      width: 100%;
      text-align: left;
      border: 1px solid transparent;
      background: transparent;
      color: var(--ink);
      padding: 9px 12px;
      border-radius: var(--radius-control);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-family: var(--font-ui);
      transition: background 160ms, border-color 160ms;
    }
    .unit-btn:hover { background: var(--surface-subtle); }
    .unit-btn.active {
      background: var(--mint);
      color: var(--mint-ink);
      border-color: transparent;
      font-weight: 600;
    }
    .unit-id { font-weight: 700; font-size: 12px; min-width: 32px; }
    .unit-label { font-size: 13px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .unit-count { font-size: 11px; opacity: 0.72; }

    .main-col { display: flex; flex-direction: column; gap: 16px; }
    .unit-header {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-panel);
      box-shadow: var(--shadow-surface);
      padding: 22px 26px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .unit-header h1 {
      margin: 0;
      font-size: var(--text-title);
      letter-spacing: -0.02em;
    }
    .unit-meta { font-size: 13px; color: var(--muted); margin-top: 4px; }

    .word-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .word-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-popover);
      padding: 16px;
      cursor: pointer;
      transition: transform 160ms, border-color 160ms, box-shadow 160ms;
      text-align: left;
      color: var(--ink);
      font-family: var(--font-ui);
    }
    .word-card:hover {
      transform: translateY(-1px);
      border-color: var(--focus);
      box-shadow: var(--shadow-surface);
    }
    .word-card.active {
      border-color: var(--focus);
      background: var(--mint);
    }
    .word-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .word-id { font-size: 11px; color: var(--muted); font-weight: 600; }
    .word-term { font-family: var(--font-japanese); font-size: 22px; font-weight: 500; margin-top: 4px; }
    .word-reading { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .word-meaning { font-size: 13px; margin-top: 8px; font-weight: 500; }

    .detail-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-panel);
      box-shadow: var(--shadow-surface);
      padding: 26px;
    }
    .detail-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 16px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
    }
    .detail-term {
      font-family: var(--font-japanese);
      font-size: 36px;
      font-weight: 500;
      line-height: 1.2;
    }
    .detail-meaning {
      font-size: 18px;
      font-weight: 600;
      margin-top: 6px;
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
      font-size: 12px;
      color: var(--muted);
    }
    .meta-tag {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 3px 9px;
      color: var(--ink);
      font-weight: 600;
    }
    .pitch-box {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-control);
      padding: 10px 14px;
      min-width: 170px;
    }
    .pitch-label { font-size: 11px; color: var(--muted); font-weight: 600; margin-bottom: 6px; }
    .mora-row { display: inline-flex; align-items: flex-end; gap: 2px; font-family: var(--font-japanese); font-size: 16px; }
    .mora {
      padding: 2px 3px 1px;
      border-top: 2px solid transparent;
      border-right: 2px solid transparent;
      line-height: 1.2;
    }
    .mora.high { border-top-color: var(--focus); color: var(--focus); font-weight: 600; }
    .mora.drop { border-right-color: var(--focus); padding-right: 5px; }

    .section { margin-top: 20px; }
    .section h3 {
      margin: 0 0 8px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
    }
    .box {
      background: var(--surface-subtle);
      border-radius: var(--radius-control);
      padding: 13px 16px;
      margin-bottom: 8px;
    }
    .trap-box {
      background: var(--danger-soft);
      border: 1px solid var(--border);
      border-radius: var(--radius-control);
      padding: 14px 16px;
    }
    .trap-wrong { color: var(--danger); font-weight: 600; }
    .trap-right { color: var(--mint-ink); font-weight: 600; }
    .nuance-box {
      background: var(--sky);
      border-radius: var(--radius-control);
      padding: 13px 16px;
      margin-bottom: 8px;
    }
    .conj-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 8px;
    }
    .quiz-card {
      background: var(--surface-subtle);
      border-radius: var(--radius-popover);
      padding: 16px;
      margin-bottom: 12px;
    }
    .quiz-stem {
      font-family: var(--font-japanese);
      font-size: 18px;
      margin: 8px 0 12px;
      background: var(--surface);
      padding: 10px 14px;
      border-radius: var(--radius-control);
      border: 1px solid var(--border);
    }
    .quiz-opts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 8px;
    }
    .opt-btn {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      border-radius: var(--radius-control);
      padding: 10px 12px;
      text-align: left;
      cursor: pointer;
      font-family: var(--font-ui);
      font-size: 14px;
      transition: border-color 140ms, background 140ms;
    }
    .opt-btn:hover { border-color: var(--focus); }
    .opt-btn.correct { background: var(--mint); color: var(--mint-ink); border-color: var(--focus); font-weight: 600; }
    .opt-btn.wrong { background: var(--danger-soft); color: var(--danger); border-color: var(--danger); }
    .quiz-fb { margin-top: 10px; font-size: 13px; font-weight: 500; }
    .detail-nav { display: flex; gap: 8px; }
  </style>
</head>
<body>
  <div class="topbar-wrap">
    <div class="toolbar">
      <div class="brand">
        <div class="brand-dot">覚</div>
        <div>
          <div>Obo · Vocabulary v2</div>
          <div class="brand-sub" id="statusSub">JLPT N5 + N4 · 40 Unit · 1.500 Kosakata</div>
        </div>
      </div>
      <div class="controls">
        <div class="seg" id="levelSeg">
          <button data-level="n5">JLPT N5 (800)</button>
          <button data-level="n4" class="active">JLPT N4 (700)</button>
        </div>
        <div class="seg" id="localeSeg">
          <button data-locale="id" class="active">ID</button>
          <button data-locale="en">EN</button>
        </div>
        <button class="btn" id="furiBtn">Furigana: ON</button>
        <button class="btn" id="themeBtn">Tema Gelap</button>
        <input class="search-input" id="searchInput" type="search" placeholder="Cari kanji / kana / arti..." />
      </div>
    </div>
    <div class="notice">
      <span id="noticeText"><strong>Mode Preview Vocabulary v2:</strong> Seluruh 40 unit (1.500 kosakata N5 &amp; N4) aktif penuh. Modul EPUB Reader / Electron inti menunggu pemulihan berkas snapshot proyek.</span>
    </div>
  </div>

  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar-title" id="sidebarTitle">JLPT N4 · 20 UNIT AUTHORED</div>
      <div class="unit-list" id="unitList"></div>
    </aside>
    <main class="main-col">
      <div class="unit-header">
        <div>
          <h1 id="unitHeading">Memuat...</h1>
          <div class="unit-meta" id="unitMeta"></div>
        </div>
        <div class="detail-nav">
          <button class="btn" id="prevWordBtn">← Sebelumnya</button>
          <button class="btn" id="nextWordBtn">Berikutnya →</button>
        </div>
      </div>
      <div class="detail-panel" id="detailPanel"></div>
      <div class="word-grid" id="wordGrid"></div>
    </main>
  </div>

  <script>
    const state = {
      level: 'n4',
      unitId: 'U18',
      locale: 'id',
      furigana: true,
      theme: 'light',
      status: null,
      words: [],
      selectedIndex: 0,
      searchQuery: '',
      searchResults: null,
    };

    const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    function renderRuby(text, hideFuri = false) {
      const safe = esc(text || '');
      if (hideFuri) return safe.replace(/([^\\[\\]\\u3040-\\u309F\\u30A0-\\u30FF\\u30FC\\s「」『』（）・、。！？：；～〜]+)\\[([^\\]]+)\\]/g, '$1');
      return safe.replace(/([^\\[\\]\\u3040-\\u309F\\u30A0-\\u30FF\\u30FC\\s「」『』（）・、。！？：；～〜]+)\\[([^\\]]+)\\]/g, '<ruby>$1<rt>$2</rt></ruby>');
    }
    function splitMorae(reading) {
      const small = new Set('ゃゅょぁぃぅぇぉャュョァィゥェォ'.split(''));
      const out = [];
      for (const ch of reading) {
        if (small.has(ch) && out.length) out[out.length - 1] += ch;
        else out.push(ch);
      }
      return out;
    }
    function renderPitch(reading, pitch) {
      if (!pitch || !reading) return '';
      const morae = splitMorae(reading);
      const d = Number(pitch.downstep || 0);
      const spans = morae.map((m, idx) => {
        const pos = idx + 1;
        const high = d === 0 ? pos > 1 : d === 1 ? pos === 1 : pos > 1 && pos <= d;
        const drop = d > 0 && pos === d;
        return '<span class="mora' + (high ? ' high' : '') + (drop ? ' drop' : '') + '">' + esc(m) + '</span>';
      }).join('');
      return '<div class="pitch-box"><div class="pitch-label">' + esc(pitch.label || ('Downstep ' + d)) + '</div><div class="mora-row">' + spans + '</div></div>';
    }

    async function fetchStatus() {
      const res = await fetch('/api/vocab-v2/status');
      state.status = await res.json();
      renderSidebar();
      await loadUnit();
    }

    async function loadUnit() {
      state.searchResults = null;
      const res = await fetch('/api/vocab-v2/units/' + state.level + '/' + state.unitId + '?locale=' + state.locale);
      const data = await res.json();
      state.words = data.words || [];
      state.selectedIndex = 0;
      document.getElementById('unitHeading').textContent = state.level.toUpperCase() + ' ' + data.unitId + ' · ' + data.title;
      document.getElementById('unitMeta').textContent =
        state.words.length + (state.locale === 'en' ? ' authored words · 100% Tokyo pitch accent · interactive quizzes' : ' kosakata authored · 100% aksen nada Tokyo · kuis interaktif');
      renderSidebar();
      renderGrid();
      renderDetail();
    }

    function renderSidebar() {
      if (!state.status) return;
      const units = state.status.units[state.level] || [];
      document.getElementById('sidebarTitle').textContent =
        'JLPT ' + state.level.toUpperCase() + ' · ' + units.length + ' UNIT AUTHORED';
      const listEl = document.getElementById('unitList');
      listEl.innerHTML = units.map((u) => {
        const title = u.title[state.locale === 'en' ? 1 : 0];
        const active = !state.searchResults && u.unitId === state.unitId ? ' active' : '';
        return '<button class="unit-btn' + active + '" data-unit="' + u.unitId + '">' +
          '<span class="unit-id">' + u.unitId + '</span>' +
          '<span class="unit-label">' + esc(title) + '</span>' +
          '<span class="unit-count">' + u.count + '</span></button>';
      }).join('');
      listEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.unitId = btn.dataset.unit;
          document.getElementById('searchInput').value = '';
          loadUnit();
        });
      });
    }

    function renderGrid() {
      const list = state.searchResults ?? state.words;
      const grid = document.getElementById('wordGrid');
      if (!list.length) {
        grid.innerHTML = '<div class="box">' + (state.locale === 'en' ? 'No matching words.' : 'Tidak ada kosakata yang cocok.') + '</div>';
        return;
      }
      grid.innerHTML = list.map((w, idx) => {
        const active = idx === state.selectedIndex ? ' active' : '';
        return '<button class="word-card' + active + '" data-idx="' + idx + '">' +
          '<div class="word-top"><span class="word-id">' + esc(w.level.toUpperCase() + ' · ' + w.unitId + ' · ' + w.id) + '</span>' +
          '<span class="word-id">' + esc(w.guide?.pos || '') + '</span></div>' +
          '<div class="word-term">' + esc(w.term) + '</div>' +
          '<div class="word-reading">' + esc(w.reading) + '</div>' +
          '<div class="word-meaning">' + esc(w.meaning) + '</div></button>';
      }).join('');
      grid.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedIndex = Number(btn.dataset.idx);
          renderGrid();
          renderDetail();
          document.getElementById('detailPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }

    function renderDetail() {
      const list = state.searchResults ?? state.words;
      const w = list[state.selectedIndex];
      const panel = document.getElementById('detailPanel');
      if (!w) { panel.innerHTML = ''; return; }
      const g = w.guide || {};
      const en = state.locale === 'en';

      const tags = [
        w.level.toUpperCase() + ' · ' + w.unitId + ' · ' + w.id,
        g.pos,
        g.register,
        g.transitivity,
      ].filter(Boolean).map((t) => '<span class="meta-tag">' + esc(t) + '</span>').join('');

      const conjHtml = g.conjugations ? (
        '<div class="section"><h3>' + (en ? 'Conjugations' : 'Konjugasi') + '</h3><div class="conj-grid">' +
        Object.entries(g.conjugations).map(([k, v]) =>
          '<div class="box"><div class="word-id">' + esc(k) + '</div><div class="ja" style="font-size:17px">' + renderRuby(v) + '</div></div>'
        ).join('') + '</div></div>'
      ) : '';

      const pairHtml = g.pair ? (
        '<div class="section"><h3>' + (en ? 'Transitivity Pair' : 'Pasangan Transitif / Intransitif') + '</h3><div class="box">' +
        '<strong class="ja" style="font-size:17px">' + esc(g.pair.term) + '</strong> (' + esc(g.pair.reading) + ') · ' + esc(g.pair.role) +
        (g.pair.note ? '<div style="margin-top:4px">' + renderRuby(g.pair.note) + '</div>' : '') + '</div></div>'
      ) : '';

      const collocHtml = (g.collocations || []).length ? (
        '<div class="section"><h3>' + (en ? 'Collocations' : 'Kolokasi Alami') + '</h3>' +
        g.collocations.map((c) => '<div class="box"><div class="ja" style="font-size:16px">' + renderRuby(c.ja) + '</div><div style="color:var(--muted);margin-top:2px">' + esc(c.translation) + '</div></div>').join('') + '</div>'
      ) : '';

      const trapHtml = g.trap ? (
        '<div class="section"><h3>' + (en ? 'Common Trap' : 'Jebakan Umum') + '</h3><div class="trap-box">' +
        (g.trap.wrong ? '<div class="trap-wrong">✕ ' + renderRuby(g.trap.wrong) + '</div>' : '') +
        (g.trap.right ? '<div class="trap-right">✓ ' + renderRuby(g.trap.right) + '</div>' : '') +
        '<div style="margin-top:6px">' + renderRuby(g.trap.note) + '</div></div></div>'
      ) : '';

      const nuanceHtml = (g.nuance || []).length ? (
        '<div class="section"><h3>' + (en ? 'Nuance Comparison' : 'Perbandingan Nuansa') + '</h3>' +
        g.nuance.map((n) => '<div class="nuance-box"><strong>vs. <span class="ja">' + renderRuby(n.compareTerm) + '</span>' + (n.compareReading ? ' (' + esc(n.compareReading) + ')' : '') + '</strong><div style="margin-top:4px">' + renderRuby(n.diff) + '</div></div>').join('') + '</div>'
      ) : '';

      const exHtml = (w.examples || []).length ? (
        '<div class="section"><h3>' + (en ? 'Examples' : 'Contoh Kalimat') + '</h3>' +
        w.examples.map((ex) => '<div class="box">' + (ex.context ? '<div class="word-id">' + esc(ex.context) + '</div>' : '') +
          '<div class="ja" style="font-size:17px;margin-top:3px">' + renderRuby(ex.ja) + '</div>' +
          '<div style="color:var(--muted);margin-top:4px">' + esc(ex.translation) + '</div></div>').join('') + '</div>'
      ) : '';

      const quizHtml = (w.questions || []).length ? (
        '<div class="section"><h3>' + (en ? 'Practice Quiz' : 'Latihan Kuis') + '</h3>' +
        w.questions.map((q, qi) =>
          '<div class="quiz-card" data-qi="' + qi + '">' +
          '<div><strong>Q' + (qi + 1) + '.</strong> ' + renderRuby(q.prompt, q.hideFurigana) + '</div>' +
          '<div class="quiz-stem">' + renderRuby(q.stem, q.hideFurigana) + '</div>' +
          '<div class="quiz-opts">' +
          q.options.map((opt, oi) => '<button class="opt-btn" data-oi="' + oi + '">' + renderRuby(opt, q.hideFurigana) + '</button>').join('') +
          '</div><div class="quiz-fb"></div></div>'
        ).join('') + '</div>'
      ) : '';

      panel.innerHTML =
        '<div class="detail-head">' +
          '<div><div class="detail-term">' + esc(w.term) + '</div>' +
          '<div style="color:var(--muted);font-size:15px;margin-top:2px">' + esc(w.reading) + '</div>' +
          '<div class="detail-meaning">' + esc(w.meaning) + '</div>' +
          '<div class="meta-row">' + tags + '</div></div>' +
          renderPitch(w.reading, g.pitch) +
        '</div>' +
        '<div class="section"><h3>' + (en ? 'Usage Note' : 'Catatan Pemakaian') + '</h3><div>' + renderRuby(w.usage) + '</div></div>' +
        conjHtml + pairHtml + collocHtml + trapHtml + nuanceHtml + exHtml + quizHtml;

      panel.querySelectorAll('.quiz-card').forEach((card) => {
        const qi = Number(card.dataset.qi);
        const q = w.questions[qi];
        const fbEl = card.querySelector('.quiz-fb');
        card.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const oi = Number(btn.dataset.oi);
            card.querySelectorAll('.opt-btn').forEach((b, idx) => {
              b.classList.remove('correct', 'wrong');
              if (idx === q.answer) b.classList.add('correct');
              else if (idx === oi) b.classList.add('wrong');
            });
            fbEl.innerHTML = renderRuby(q.feedback?.[oi] || '');
          });
        });
      });
    }

    document.getElementById('levelSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-level]');
      if (!btn) return;
      state.level = btn.dataset.level;
      state.unitId = state.level === 'n4' ? 'U18' : 'U01';
      document.querySelectorAll('#levelSeg button').forEach((b) => b.classList.toggle('active', b === btn));
      loadUnit();
    });
    document.getElementById('localeSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-locale]');
      if (!btn) return;
      state.locale = btn.dataset.locale;
      document.documentElement.lang = state.locale;
      document.querySelectorAll('#localeSeg button').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('noticeText').innerHTML = state.locale === 'en'
        ? '<strong>Vocabulary v2 Live Preview:</strong> All 40 authored units (1,500 JLPT N5 &amp; N4 words) are live. Full EPUB Reader / Electron modules await restoring the missing snapshot files.'
        : '<strong>Mode Preview Vocabulary v2:</strong> Seluruh 40 unit (1.500 kosakata N5 &amp; N4) aktif penuh. Modul EPUB Reader / Electron inti menunggu pemulihan berkas snapshot proyek.';
      loadUnit();
    });
    document.getElementById('furiBtn').addEventListener('click', (e) => {
      state.furigana = !state.furigana;
      document.body.classList.toggle('hide-furigana', !state.furigana);
      e.target.textContent = 'Furigana: ' + (state.furigana ? 'ON' : 'OFF');
    });
    document.getElementById('themeBtn').addEventListener('click', (e) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = state.theme;
      e.target.textContent = state.theme === 'dark' ? 'Tema Terang' : 'Tema Gelap';
    });
    document.getElementById('prevWordBtn').addEventListener('click', () => {
      const list = state.searchResults ?? state.words;
      if (!list.length) return;
      state.selectedIndex = (state.selectedIndex - 1 + list.length) % list.length;
      renderGrid(); renderDetail();
    });
    document.getElementById('nextWordBtn').addEventListener('click', () => {
      const list = state.searchResults ?? state.words;
      if (!list.length) return;
      state.selectedIndex = (state.selectedIndex + 1) % list.length;
      renderGrid(); renderDetail();
    });

    let searchTimer;
    document.getElementById('searchInput').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const q = e.target.value.trim();
      if (!q) {
        loadUnit();
        return;
      }
      searchTimer = setTimeout(async () => {
        const res = await fetch('/api/vocab-v2/search?q=' + encodeURIComponent(q) + '&level=all&locale=' + state.locale);
        const data = await res.json();
        state.searchResults = data.items || [];
        state.selectedIndex = 0;
        document.getElementById('unitHeading').textContent =
          (state.locale === 'en' ? 'Search Results: “' : 'Hasil Pencarian: “') + q + '”';
        document.getElementById('unitMeta').textContent =
          state.searchResults.length + (state.locale === 'en' ? ' matching entries across N5 & N4' : ' kosakata ditemukan di N5 & N4');
        renderSidebar();
        renderGrid();
        renderDetail();
      }, 220);
    });

    fetchStatus();
  </script>
</body>
</html>`;
}
