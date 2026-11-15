export const BOOK_NAME_LIMIT = 200;
export function displayName(value: string): string {
  if (typeof value !== 'string') throw new Error('Nama tampilan tidak valid.');
  const name = value.trim();
  if (!name) throw new Error('Isi nama tampilan buku.');
  if (/[\u0000-\u001f\u007f-\u009f]/u.test(name)) throw new Error('Nama tampilan harus dalam satu baris tanpa karakter kontrol.');
  if ([...name].length > BOOK_NAME_LIMIT) throw new Error(`Nama tampilan maksimal ${BOOK_NAME_LIMIT} karakter.`);
  return name;
}
export function suggestedBookName(title: string, filename: string): string {
  return [...(title.replace(/[\u0000-\u001f\u007f-\u009f]/gu, ' ').trim() || filename.replace(/\.epub$/i, '') || 'Buku tanpa judul')].slice(0, BOOK_NAME_LIMIT).join('');
}
