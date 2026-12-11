import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  validateTranslatedBatch,
  type CheckpointRecord,
  type PendingTranslationItem,
} from './jmdict-id-core';

export type TranslatorProvider = 'auto' | 'gemini' | 'openrouter';

export type TranslateBatchOptions = {
  items: PendingTranslationItem[];
  provider?: TranslatorProvider;
  geminiApiKey?: string;
  openrouterApiKey?: string;
  openrouterModel?: string;
  signal?: AbortSignal;
};

export type TranslateBatchResult = {
  records: CheckpointRecord[];
  providerUsed: 'gemini' | 'openrouter';
  modelUsed: string;
};

const SYSTEM_INSTRUCTION = [
  'Anda adalah leksikograf profesional Jepang–Indonesia yang menerjemahkan entri kamus JMdict ke bahasa Indonesia yang akurat, ringkas, dan natural.',
  'Aturan ketat:',
  '1. Terjemahkan setiap entri menggunakan teks Jepang (kanji/kana), kelas kata (pos), dan arti Inggris (enGloss) sebagai konteks bersama.',
  '2. Kembalikan 1 sampai 5 definisi bahasa Indonesia yang ringkas per entri (seperti gaya kamus cetak/Yomitan), tanpa kalimat pengantar atau catatan tambahan.',
  '3. Pertahankan nuansa kelas kata: verba transitif/intransitif, kata sifat, onomatope, partikel, dan ragam formal/kiasan bila relevan (contoh: "(kiasan) ...", "(formal) ...").',
  '4. JANGAN menyalin definisi bahasa Inggris mentah-mentah. Seluruh definisi harus berbahasa Indonesia.',
].join('\n');

function buildPromptPayload(items: PendingTranslationItem[]): string {
  const compact = items.map((item) => ({
    id: item.id,
    ja: item.kanji[0] ?? item.kana[0] ?? '',
    kana: item.kana[0] ?? '',
    pos: item.pos.slice(0, 3),
    en: item.enGloss.slice(0, 5),
  }));
  return `Terjemahkan daftar entri JMdict berikut ke bahasa Indonesia dalam JSON array [{id, gloss}]:\n${JSON.stringify(compact)}`;
}

async function translateWithGemini(
  items: PendingTranslationItem[],
  apiKey: string
): Promise<TranslateBatchResult> {
  const model = 'gemini-4-hydrogen';
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const response = await ai.models.generateContent({
    model,
    contents: buildPromptPayload(items),
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING, description: 'Exact JMdict entry id from input' },
            gloss: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Concise natural Indonesian dictionary definitions',
            },
          },
          required: ['id', 'gloss'],
        },
      },
    },
  });

  const rawText = (response.text ?? '[]').trim();
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('Respons Gemini tidak berbentuk JSON array yang valid.');
  }
  const records = validateTranslatedBatch(items, parsed).map((r) => ({ ...r, model }));
  return { records, providerUsed: 'gemini', modelUsed: model };
}

async function translateWithOpenRouter(
  items: PendingTranslationItem[],
  apiKey: string,
  model: string,
  signal?: AbortSignal
): Promise<TranslateBatchResult> {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'X-Title': 'Obo JMdict-ID Builder',
    },
    body: JSON.stringify({
      model,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `${SYSTEM_INSTRUCTION}\nKembalikan objek JSON {"items":[{"id":"...","gloss":["..."]}]}.`,
        },
        { role: 'user', content: buildPromptPayload(items) },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`OpenRouter gagal (${res.status}): ${body.slice(0, 200)}`);
  }

  const data = (await res.json()) as any;
  const content = String(data?.choices?.[0]?.message?.content ?? '').trim();
  const parsed = JSON.parse(content);
  const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.items) ? parsed.items : [];
  const records = validateTranslatedBatch(items, arr).map((r) => ({ ...r, model }));
  return { records, providerUsed: 'openrouter', modelUsed: model };
}

export async function translateJmdictBatch(opts: TranslateBatchOptions): Promise<TranslateBatchResult> {
  if (opts.items.length === 0) {
    return { records: [], providerUsed: 'gemini', modelUsed: 'gemini-4-hydrogen' };
  }

  const geminiKey = (opts.geminiApiKey ?? process.env.GEMINI_API_KEY ?? '').trim();
  const openrouterKey = (opts.openrouterApiKey ?? process.env.OPENROUTER_API_KEY ?? '').trim();
  const openrouterModel = (opts.openrouterModel ?? process.env.OPENROUTER_MODEL ?? 'deepseek/deepseek-v4.1-flash').trim();
  const provider = opts.provider ?? 'auto';

  if (provider === 'gemini' || (provider === 'auto' && geminiKey)) {
    if (!geminiKey) {
      throw new Error(
        'GEMINI_API_KEY belum tersedia di server. Aktifkan kunci Gemini di Settings > Secrets atau gunakan OpenRouter.'
      );
    }
    return translateWithGemini(opts.items, geminiKey);
  }

  if (provider === 'openrouter' || (provider === 'auto' && openrouterKey)) {
    if (!openrouterKey) {
      throw new Error('OPENROUTER_API_KEY belum diatur di file .env server.');
    }
    return translateWithOpenRouter(opts.items, openrouterKey, openrouterModel, opts.signal);
  }

  throw new Error(
    'Belum ada kunci API penerjemah yang aktif (GEMINI_API_KEY atau OPENROUTER_API_KEY). Tambahkan kunci di lingkungan server untuk menjalankan batch terjemahan AI.'
  );
}

export function loadCheckpoints(checkpointFile: string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  if (!fs.existsSync(checkpointFile)) return map;
  const lines = fs.readFileSync(checkpointFile, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const rec = JSON.parse(trimmed) as CheckpointRecord;
      if (rec?.id && Array.isArray(rec.gloss) && rec.gloss.length > 0) {
        map.set(rec.id, rec.gloss);
      }
    } catch {
      // skip corrupted partial line safely
    }
  }
  return map;
}

export function appendCheckpoints(checkpointFile: string, records: CheckpointRecord[]): void {
  if (records.length === 0) return;
  fs.mkdirSync(path.dirname(checkpointFile), { recursive: true });
  const payload = records.map((r) => JSON.stringify(r)).join('\n') + '\n';
  fs.appendFileSync(checkpointFile, payload, 'utf8');
}
