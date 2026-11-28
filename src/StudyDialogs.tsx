import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import type { StudyCard, VocabularySource, StudyDeck,CourseCardSource } from './study-shared';
import SourceList from './StudySources';
import StudyDialog from './StudyDialog';
import CourseSources from './CourseSources';
export { StudyDialog };
export { default as DeckSettings } from './DeckSettings';
import './study.css';

export function CardEditor({ card, decks, onClose, onSaved, onDelete, onSource,onCourse }: { card: StudyCard; decks: StudyDeck[]; onClose: () => void; onSaved: () => void; onDelete: () => void; onSource: (source: VocabularySource) => void;onCourse?:(source:CourseCardSource)=>void }) {
  const { t, language } = useLanguage();
  const [form, setForm] = useState({ term: card.term, reading: card.reading, meaning: card.meaning, deckId: card.deckId, suspended: card.suspended }), [busy, setBusy] = useState(false), [error, setError] = useState(''); const alive = useRef(true), lock = useRef(false);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  async function save(e: FormEvent) { e.preventDefault(); if (lock.current) return; lock.current = true; setBusy(true); setError(''); try { await window.obo.study.updateCard({ id: card.id, ...form, term: form.term.trim(), meaning: form.meaning.trim() }); if (alive.current) onSaved(); } catch (e) { if (alive.current) setError(readMessage(e)); } finally { lock.current = false; if (alive.current) setBusy(false); } }
  return <StudyDialog title={t('Edit kartu', 'Edit card')} onClose={() => !busy && onClose()} wide><form onSubmit={e => void save(e)}><div className="study-dialog-body"><div className="study-form-grid"><label className="study-field">{card.kind==='kanji'?'Kanji':t('Kosakata', 'Vocabulary')}<input lang="ja" readOnly={card.kind==='kanji'} required value={form.term} onChange={e => setForm({ ...form, term: e.target.value })}/></label><label className="study-field">{t('Bacaan', 'Reading')}<input lang="ja" readOnly={card.kind==='kanji'} value={form.reading} onChange={e => setForm({ ...form, reading: e.target.value })}/></label></div><label className="study-field">{t('Arti', 'Meaning')}<textarea aria-label={t('Arti', 'Meaning')} required rows={3} value={form.meaning} onChange={e => setForm({ ...form, meaning: e.target.value })}/></label><label className="study-field">{t('Dek', 'Deck')}<select value={form.deckId} onChange={e => setForm({ ...form, deckId: e.target.value })}>{decks.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label><label className="study-checkbox"><input type="checkbox" checked={form.suspended} onChange={e => setForm({ ...form, suspended: e.target.checked })}/>{t('Tangguhkan kartu dari hafalan', 'Suspend card from review')}</label><SourceList sources={card.sources} onSource={onSource}/><CourseSources sources={card.courseSources} onCourse={onCourse}/>{error && <p className="study-error" role="alert">{localizeMessage(error, language)}</p>}</div><footer><button className="text-button study-danger-text" type="button" disabled={busy} onClick={onDelete}><Trash2 size={14}/>{t('Hapus kartu', 'Delete card')}</button><span className="study-spacer"/><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>{t('Batal', 'Cancel')}</button><button className="primary-button" disabled={busy || !form.term.trim() || !form.meaning.trim()}>{busy ? t('Menyimpan…', 'Saving…') : t('Simpan perubahan', 'Save changes')}</button></footer></form></StudyDialog>;
}

