import { getBlocks } from './epub';
import type { Store } from './store';
import type { SaveVocabularyInput, VocabularySource } from '../src/study-shared';

export function canonicalVocabularySource(store: Pick<Store, 'book' | 'chapter'>, source: NonNullable<SaveVocabularyInput['source']>, surface: string): Omit<VocabularySource, 'id'> {
  const { start, end } = source.range;
  if (start.chapter !== end.chapter || start.block !== end.block) throw new Error('Pilih satu kosakata dalam satu bagian bacaan.');
  const chapter = store.chapter(source.bookId, start.chapter);
  const block = getBlocks(chapter.html).find(block => block.id === start.block);
  if (!block || start.offset < 0 || start.offset > block.text.length || end.offset < start.offset || end.offset > block.text.length) throw new Error('Lokasi sumber tidak valid. Pilih kata lagi.');
  const target = surface.trim();
  if (!target || target.length > 200 || /[\r\n]/.test(target)) throw new Error('Isi kata dalam bacaan dengan satu kosakata.');
  const positions: number[] = [];
  for (let index = block.text.indexOf(target); index !== -1; index = block.text.indexOf(target, index + 1)) positions.push(index);
  if (!positions.length) throw new Error('Kata tidak ditemukan di sumber bacaan. Periksa kolom kata dalam bacaan.');
  positions.sort((a, b) => {
    const distance = (n: number) => n <= start.offset && start.offset < n + target.length ? 0 : Math.abs(n - start.offset);
    return distance(a) - distance(b);
  });
  const offset = positions[0], finish = offset + target.length;
  let from = offset, to = finish;
  while (from > 0 && !/[。！？\n]/.test(block.text[from - 1])) from--;
  while (to < block.text.length && !/[。！？\n]/.test(block.text[to])) to++;
  if (to < block.text.length) to++;
  const context = block.text.slice(Math.max(from, offset - 1500), Math.min(to, finish + 1500));
  const location = { chapter: chapter.path, block: block.id, offset, quote: block.text.slice(offset, offset + 80) };
  return {
    bookId: source.bookId, bookTitle: store.book(source.bookId).title, chapterTitle: chapter.title,
    range: { start: location, end: { ...location, offset: finish, quote: block.text.slice(finish, finish + 80) }, text: target }, context,
  };
}
