import { createHash } from 'node:crypto';
import { access, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse as parseEnv } from 'dotenv';

const plainJapanese = text =>
  String(text || '')
    .replace(/==|\*\*/gu, '')
    .replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1')
    .trim();

const DEFAULT_ELEVENLABS_VOICES = {
  narrator: { id: 'T7yYq3WpB94yAuOXraRi', label: 'Konoha - Professional JP Explainer' },
  male: { id: '3JDquces8E8bkmvbh6Bc', label: 'Otani - Japanese Male' },
  female: { id: 'Raa94hHxcH2itBN60mKp', label: 'Mei - Friendly Japanese Female' },
};

class FatalAudioError extends Error {
  constructor(message) {
    super(message);
    this.name = 'FatalAudioError';
  }
}

async function loadLocalEnv() {
  try {
    return parseEnv(await readFile(path.resolve('.env'), 'utf8'));
  } catch {
    return {};
  }
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function isValidMp3(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 256) return false;
  const hasId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
  const hasFrameSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
  return hasId3 || hasFrameSync;
}

async function writeAtomic(filePath, bytes) {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    await writeFile(tmpPath, bytes);
    await rename(tmpPath, filePath);
  } catch (err) {
    await rm(tmpPath, { force: true }).catch(() => {});
    throw err;
  }
}

function resolveVoice(role, env) {
  if (role === 'male') {
    const id = env.ELEVENLABS_VOICE_MALE || process.env.ELEVENLABS_VOICE_MALE || DEFAULT_ELEVENLABS_VOICES.male.id;
    return { id, label: id === DEFAULT_ELEVENLABS_VOICES.male.id ? DEFAULT_ELEVENLABS_VOICES.male.label : id };
  }
  if (role === 'female') {
    const id = env.ELEVENLABS_VOICE_FEMALE || process.env.ELEVENLABS_VOICE_FEMALE || DEFAULT_ELEVENLABS_VOICES.female.id;
    return { id, label: id === DEFAULT_ELEVENLABS_VOICES.female.id ? DEFAULT_ELEVENLABS_VOICES.female.label : id };
  }
  const id = env.ELEVENLABS_VOICE_NARRATOR || process.env.ELEVENLABS_VOICE_NARRATOR || env.ELEVENLABS_VOICE_ID || DEFAULT_ELEVENLABS_VOICES.narrator.id;
  return { id, label: id === DEFAULT_ELEVENLABS_VOICES.narrator.id ? DEFAULT_ELEVENLABS_VOICES.narrator.label : id };
}

async function callElevenLabsOnce(base, apiKey, voiceId, modelId, text, speed) {
  const isV4 = /^eleven_v4/i.test(modelId);
  const voiceSettings = { stability: 0.5, similarity_boost: 0.75 };
  if (!isV4) voiceSettings.speed = speed;
  const payload = { text, model_id: modelId, voice_settings: voiceSettings };
  if (!isV4 && /flash|turbo/i.test(modelId)) payload.language_code = 'ja';
  return fetch(`${base}/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify(payload),
  });
}

async function synthElevenLabs(text, role, speed, env) {
  const apiKey = env.ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY || '';
  if (!apiKey) throw new FatalAudioError('ELEVENLABS_API_KEY tidak ditemukan di .env atau environment.');
  const base = (env.ELEVENLABS_BASE_URL || process.env.ELEVENLABS_BASE_URL || 'https://api.elevenlabs.io').replace(/\/+$/, '');
  const primaryModel = env.ELEVENLABS_MODEL || process.env.ELEVENLABS_MODEL || 'eleven_v4';
  const voice = resolveVoice(role, env);

  for (let attempt = 1; attempt <= 4; attempt++) {
    let usedModel = primaryModel;
    let res = await callElevenLabsOnce(base, apiKey, voice.id, usedModel, text, speed);
    if (!res.ok && /^eleven_v4/i.test(usedModel) && (res.status === 400 || res.status === 404 || res.status === 422)) {
      const detail = await res.text().catch(() => '');
      if (/model|invalid_model|not_found/i.test(detail)) {
        usedModel = 'eleven_v3';
        res = await callElevenLabsOnce(base, apiKey, voice.id, usedModel, text, speed);
      } else {
        throw new FatalAudioError(`ElevenLabs HTTP ${res.status} (${usedModel}): ${detail.slice(0, 180)}`);
      }
    }
    if (res.ok) {
      const bytes = Buffer.from(await res.arrayBuffer());
      if (!isValidMp3(bytes)) {
        throw Error(`Output audio tidak valid (${bytes.length} bytes) untuk "${text.slice(0, 24)}..."`);
      }
      return { bytes, model: usedModel, voiceLabel: voice.label };
    }
    const detail = await res.text().catch(() => '');
    if (res.status === 401 || res.status === 402 || /quota_exceeded|paid_plan_required|invalid_api_key/i.test(detail)) {
      throw new FatalAudioError(`ElevenLabs berhenti (HTTP ${res.status}): ${detail.slice(0, 180)}`);
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      await new Promise(r => setTimeout(r, 1500 * attempt));
      continue;
    }
    throw Error(`ElevenLabs HTTP ${res.status} untuk "${text.slice(0, 24)}...": ${detail.slice(0, 180)}`);
  }
  throw Error('ElevenLabs gagal setelah 4 percobaan.');
}

function parseArgs(argv) {
  const opts = {
    level: 'n4',
    units: null,
    objective: null,
    force: false,
    dryRun: false,
    includeLabs: false,
    onlyLabs: false,
    concurrency: 3,
    limit: Infinity,
    speed: 1.0,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--level' && argv[i + 1]) opts.level = argv[++i].toLowerCase();
    else if (arg === '--unit' && argv[i + 1]) {
      opts.units = new Set(argv[++i].toUpperCase().split(',').map(s => s.trim()).filter(Boolean));
    } else if (arg === '--objective' && argv[i + 1]) opts.objective = argv[++i].toUpperCase();
    else if (arg === '--force') opts.force = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--include-labs') opts.includeLabs = true;
    else if (arg === '--only-labs') {
      opts.onlyLabs = true;
      opts.includeLabs = true;
    } else if (arg === '--concurrency' && argv[i + 1]) {
      opts.concurrency = Math.max(1, Math.min(5, Number(argv[++i]) || 3));
    } else if (arg === '--limit' && argv[i + 1]) {
      opts.limit = Math.max(1, Number(argv[++i]) || Infinity);
    } else if (arg === '--speed' && argv[i + 1]) opts.speed = Number(argv[++i]) || 1.0;
  }
  return opts;
}

async function loadManifest(manifestPath) {
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch {
    return {};
  }
}

async function saveManifest(manifestPath, manifest) {
  await writeAtomic(manifestPath, Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, 'utf8'));
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const env = await loadLocalEnv();
  const levels = opts.level === 'all' ? ['n5', 'n4'] : [opts.level];
  const manifestPath = path.resolve('resources/learn/grammar/audio/manifest.json');
  const manifest = await loadManifest(manifestPath);

  const tasks = [];
  for (const level of levels) {
    const sourceFile = path.resolve(`.obo-preview/learn/${level}.json`);
    const course = JSON.parse(await readFile(sourceFile, 'utf8'));

    if (!opts.onlyLabs) {
      const objectives = course.objectives.filter(o => {
        if (opts.objective && o.id !== opts.objective) return false;
        if (opts.units && !opts.units.has(o.unitId)) return false;
        return Boolean(o.teaching?.guide);
      });
      for (const obj of objectives) {
        const guide = obj.teaching.guide;
        const items = [
          ...(guide.formation.qa || []).map((turn, idx) => ({
            slotId: `qa-${idx}`,
            role: turn.speaker === 'B' ? 'male' : 'female',
            text: turn.ja,
          })),
          { slotId: 'sentence', role: 'narrator', text: guide.examples.sentence.ja },
          ...guide.examples.dialogue.turns.map((turn, idx) => ({
            slotId: `dialogue-${idx}`,
            role: turn.speaker === 'B' ? 'male' : 'female',
            text: turn.ja,
          })),
          { slotId: 'reading', role: 'narrator', text: guide.examples.reading.ja },
          { slotId: 'reminder', role: 'narrator', text: guide.cheatSheet.reminder.ja },
        ];
        for (const item of items) {
          tasks.push({
            level,
            objectiveId: obj.id,
            slotId: item.slotId,
            role: item.role,
            plain: plainJapanese(item.text),
            outFile: path.resolve(`resources/learn/grammar/audio/${level}/${obj.id}/${item.slotId}.mp3`),
          });
        }
      }
    }

    if (opts.includeLabs) {
      const unitMap = new Map(course.units.map(u => [u.id, u]));
      for (const [unitId, deck] of Object.entries(course.shunkan || {})) {
        if (opts.units && !opts.units.has(unitId)) continue;
        for (const card of deck.cards || []) {
          if (opts.objective && card.objectiveId !== opts.objective) continue;
          const slotId = `shunkan-${card.id.toLowerCase()}`;
          tasks.push({
            level,
            objectiveId: card.objectiveId,
            slotId,
            role: 'narrator',
            plain: plainJapanese(card.answerJa),
            outFile: path.resolve(`resources/learn/grammar/audio/${level}/${card.objectiveId}/${slotId}.mp3`),
          });
        }
      }
      for (const [unitId, scenario] of Object.entries(course.scenarios || {})) {
        if (opts.units && !opts.units.has(unitId)) continue;
        const unit = unitMap.get(unitId);
        const firstObjectiveId = unit?.objectiveIds?.[0];
        if (!firstObjectiveId) continue;
        if (opts.objective && firstObjectiveId !== opts.objective) continue;
        const inSlot = `scenario-in-${unitId.toLowerCase()}`;
        const modelSlot = `scenario-model-${unitId.toLowerCase()}`;
        tasks.push({
          level,
          objectiveId: firstObjectiveId,
          slotId: inSlot,
          role: 'female',
          plain: plainJapanese(scenario.incoming.ja),
          outFile: path.resolve(`resources/learn/grammar/audio/${level}/${firstObjectiveId}/${inSlot}.mp3`),
        });
        tasks.push({
          level,
          objectiveId: firstObjectiveId,
          slotId: modelSlot,
          role: 'narrator',
          plain: plainJapanese(scenario.modelReply.ja),
          outFile: path.resolve(`resources/learn/grammar/audio/${level}/${firstObjectiveId}/${modelSlot}.mp3`),
        });
      }
    }
  }

  let skipped = 0;
  const pending = [];
  for (const task of tasks) {
    if (!opts.force && (await fileExists(task.outFile))) {
      skipped++;
    } else {
      pending.push(task);
    }
  }

  const capped = pending.slice(0, opts.limit);
  const totalChars = capped.reduce((sum, task) => sum + [...task.plain].length, 0);
  console.log(
    `Grammar audio (${levels.join('+')}${opts.includeLabs ? ' + labs' : ''}): ${tasks.length} total slots · ${skipped} existing · ${capped.length} to generate (~${totalChars} Japanese chars, concurrency=${opts.concurrency}).`
  );

  if (opts.dryRun) {
    for (const task of capped.slice(0, 30)) {
      console.log(`[dry-run] ${task.level}/${task.objectiveId}/${task.slotId}.mp3 (${task.role}): ${task.plain}`);
    }
    if (capped.length > 30) console.log(`... dan ${capped.length - 30} slot lainnya.`);
    console.log(`Selesai: 0 dibuat, ${skipped} dilewati.`);
    return;
  }

  let generated = 0;
  let failed = 0;
  let fatalError = null;
  let cursor = 0;

  async function worker() {
    while (!fatalError) {
      const idx = cursor++;
      if (idx >= capped.length) return;
      const task = capped[idx];
      try {
        const { bytes, model, voiceLabel } = await synthElevenLabs(task.plain, task.role, opts.speed, env);
        await writeAtomic(task.outFile, bytes);
        const key = `${task.level}/${task.objectiveId}/${task.slotId}`;
        manifest[key] = {
          source: 'elevenlabs-api',
          model,
          voice: `${model}:${voiceLabel}`,
          sha256: createHash('sha256').update(bytes).digest('hex'),
        };
        generated++;
        if (generated % 25 === 0 || generated === capped.length) {
          await saveManifest(manifestPath, manifest);
          console.log(`Generated ${generated}/${capped.length} (${key}.mp3 · ${model})`);
        }
      } catch (err) {
        if (err instanceof FatalAudioError) {
          fatalError = err;
          return;
        }
        failed++;
        console.error(`Gagal ${task.level}/${task.objectiveId}/${task.slotId}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(opts.concurrency, Math.max(1, capped.length)) }, () => worker()));
  if (generated > 0) await saveManifest(manifestPath, manifest);

  if (fatalError) {
    console.error(`Dihentikan lebih awal: ${fatalError.message}`);
    console.log(`Progres tersimpan: ${generated} dibuat, ${skipped} dilewati, ${failed} gagal.`);
    process.exit(1);
  }
  console.log(`Selesai: ${generated} dibuat, ${skipped} dilewati, ${failed} gagal.`);
  if (failed > 0) process.exit(1);
}

await main();
