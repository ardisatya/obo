import { BookOpen, Plus, Trash2 } from 'lucide-react';
import type { Book } from './shared';
import { useLanguage } from './language';

type Props = {
  books: Book[];
  importing: boolean;
  onImport: (path?: string) => void;
  onOpen: (id: string) => void;
  onRemoved: () => void;
};

export default function Library({ books, importing, onImport, onOpen, onRemoved }: Props) {
  const { t } = useLanguage();

  async function remove(id: string) {
    await window.obo.removeBook(id);
    onRemoved();
  }

  return (
    <section className="library-page">
      <div className="library-workspace">
        <header className="library-header">
          <div>
            <h1>{t('Perpustakaan', 'Library')}</h1>
            <p className="intro">
              {t(
                'Baca buku EPUB bahasa Jepang dengan kamus lokal dan catatan belajar yang tenang.',
                'Read Japanese EPUB books with a local dictionary and calm study notes.'
              )}
            </p>
          </div>
          <div className="collection-toolbar">
            <button
              type="button"
              className="primary-button library-destination"
              disabled={importing}
              onClick={() => onImport()}
            >
              <Plus size={16} aria-hidden="true" />
              <span>{t('Tambah EPUB', 'Import EPUB')}</span>
            </button>
          </div>
        </header>

        {books.length === 0 ? (
          <div className="empty-library">
            <BookOpen size={36} strokeWidth={1.4} aria-hidden="true" />
            <div className="empty-copy">
              <h2>{t('Belum ada buku di perpustakaan', 'No books in your library yet')}</h2>
              <p>
                {t(
                  'Impor file EPUB bahasa Jepang atau langsung jelajahi jalur Learn (N5–N3) di bilah atas.',
                  'Import a Japanese EPUB file or explore the JLPT N5–N3 Learn workspace from the top bar.'
                )}
              </p>
            </div>
            <div className="popup-actions">
              <button type="button" className="primary-button" disabled={importing} onClick={() => onImport()}>
                {t('Pilih File EPUB', 'Choose EPUB File')}
              </button>
            </div>
          </div>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <article key={book.id} className="book-item">
                <button type="button" className="book-cover generated-cover" onClick={() => onOpen(book.id)}>
                  {book.cover ? (
                    <img src={book.cover} alt={book.title} />
                  ) : (
                    <>
                      <strong lang="ja">{book.title}</strong>
                      {book.author && <span className="cover-author">{book.author}</span>}
                    </>
                  )}
                </button>
                <div className="book-meta">
                  <button type="button" className="text-button book-title" onClick={() => onOpen(book.id)}>
                    {book.title}
                  </button>
                  <p className="author">{book.author || t('Penulis tidak tercatat', 'Unknown author')}</p>
                  <div className="book-status">
                    <span>
                      {book.currentChapter ? `${book.currentChapter}/${book.chapterCount}` : `${book.chapterCount}`}{' '}
                      {t('bab', 'chapters')}
                    </span>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={t(`Hapus ${book.title}`, `Remove ${book.title}`)}
                      onClick={() => void remove(book.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
