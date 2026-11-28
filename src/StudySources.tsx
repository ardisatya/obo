import { useLanguage } from './language';
import { Fragment } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { VocabularySource } from './study-shared';

export default function SourceList({ sources, onSource, highlight = false }: { sources: VocabularySource[]; onSource: (source: VocabularySource) => void; highlight?: boolean }) {
  const { t } = useLanguage();
  return <div className="study-sources">{sources.map(source => {
    const text=source.context||source.range.text, surface=highlight?source.range.text:'';
    const parts=surface?text.split(surface):[text];
    return <section key={source.id}>
      <blockquote lang="ja">{parts.map((part,index)=><Fragment key={index}>{index>0&&<mark>{surface}</mark>}{part}</Fragment>)}</blockquote>
      <div><span>{source.bookTitle} · {source.chapterTitle}</span>{source.bookId ? <button type="button" className="text-button" onClick={()=>onSource(source)}><BookOpen size={14}/>{t('Kembali ke bacaan', 'Return to book')}<ArrowRight size={14}/></button> : <span className="study-muted">{t('Buku sudah dihapus · konteks tetap tersimpan', 'Book deleted · excerpt still saved')}</span>}</div>
    </section>;
  })}</div>;
}
