export function displayName(raw: string): string {
  const cleaned = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) throw new Error('Nama buku tidak boleh kosong.');
  return cleaned.slice(0, 300);
}

export function suggestedBookName(title: string | undefined, filename: string): string {
  const cleanTitle = String(title ?? '').replace(/\s+/g, ' ').trim();
  if (cleanTitle) return cleanTitle.slice(0, 200);
  const base = filename.replace(/\.epub$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return base || 'Buku Tanpa Judul';
}
