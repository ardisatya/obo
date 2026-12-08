import type { AppLanguage } from './shared';

const PAIRS: Array<[string, string]> = [
  ['Data permintaan tidak valid.', 'Invalid request data.'],
  ['Operasi gagal.', 'The operation failed.'],
  ['Materi Learn tidak lengkap. Instal ulang aplikasi.', 'Learn materials are incomplete. Reinstall the app.'],
  ['Sesi tidak ditemukan.', 'Session not found.'],
  ['Buku tidak ditemukan.', 'Book not found.'],
  ['Bab tidak ditemukan.', 'Chapter not found.'],
  ['Dek tidak ditemukan.', 'Deck not found.'],
  ['Kartu tidak ditemukan.', 'Card not found.'],
  ['File kosong.', 'File is empty.'],
];

export function localizeMessage(message: string, language: AppLanguage = 'id'): string {
  const clean = message.replace(/^Error invoking remote method '[^']+': Error: /, '').trim();
  for (const [id, en] of PAIRS) {
    if (language === 'en' && clean === id) return en;
    if (language === 'id' && clean === en) return id;
  }
  return clean;
}

export function readMessage(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error ?? '');
  return raw.replace(/^Error invoking remote method '[^']+': Error: /, '').trim() || 'Operasi gagal.';
}
