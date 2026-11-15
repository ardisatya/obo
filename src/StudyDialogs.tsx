import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import type { StudyCard, VocabularySource, StudyDeck,CourseCardSource } from './study-shared';
import SourceList from './StudySources';
import StudyDialog from './StudyDialog';
import CourseSources from './CourseSources';
export { StudyDialog };
export { default as DeckSettings } from './DeckSettings';
import './study.css';

const message = (e: unknown) => e instanceof Error ? e.message : String(e);
export function CardEditor({ card, decks, onClose, onSaved, onDelete, onSource,onCourse }: { card: StudyCard; decks: StudyDeck[]; onClose: () => void; onSaved: () => void; onDelete: () => void; onSource: (source: VocabularySource) => void;onCourse?:(source:CourseCardSource)=>void }) {
  const [form, setForm] = useState({ term: card.term, reading: card.reading, meaning: card.meaning, deckId: card.deckId, suspended: card.suspended }), [busy, setBusy] = useState(false), [error, setError] = useState(''); const alive = useRef(true), lock = useRef(false);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  async function save(e: FormEvent) { e.preventDefault(); if (lock.current) return; lock.current = true; setBusy(true); setError(''); try { await window.obo.study.updateCard({ id: card.id, ...form, term: form.term.trim(), meaning: form.meaning.trim() }); if (alive.current) onSaved(); } catch (e) { if (alive.current) setError(message(e)); } finally { lock.current = false; if (alive.current) setBusy(false); } }
  return <StudyDialog title="Edit kartu" onClose={() => !busy && onClose()} wide><form onSubmit={e => void save(e)}><div className="study-dialog-body"><div className="study-form-grid"><label className="study-field">{card.kind==='kanji'?'Kanji':'Kosakata'}<input lang="ja" readOnly={card.kind==='kanji'} required value={form.term} onChange={e => setForm({ ...form, term: e.target.value })}/></label><label className="study-field">Bacaan<input lang="ja" readOnly={card.kind==='kanji'} value={form.reading} onChange={e => setForm({ ...form, reading: e.target.value })}/></label></div><label className="study-field">Arti<textarea aria-label="Arti" required rows={3} value={form.meaning} onChange={e => setForm({ ...form, meaning: e.target.value })}/></label><label className="study-field">Dek<select value={form.deckId} onChange={e => setForm({ ...form, deckId: e.target.value })}>{decks.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label><label className="study-checkbox"><input type="checkbox" checked={form.suspended} onChange={e => setForm({ ...form, suspended: e.target.checked })}/>Tangguhkan kartu dari hafalan</label><SourceList sources={card.sources} onSource={onSource}/><CourseSources sources={card.courseSources} onCourse={onCourse}/>{error && <p className="study-error" role="alert">{error}</p>}</div><footer><button className="text-button study-danger-text" type="button" disabled={busy} onClick={onDelete}><Trash2 size={14}/>Hapus kartu</button><span className="study-spacer"/><button className="secondary-button" type="button" disabled={busy} onClick={onClose}>Batal</button><button className="primary-button" disabled={busy || !form.term.trim() || !form.meaning.trim()}>{busy ? 'Menyimpan…' : 'Simpan perubahan'}</button></footer></form></StudyDialog>;
}

