import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useRef, useState } from 'react';
import { Info, Layers, LoaderCircle, Plus, Sparkles } from 'lucide-react';
import type { SaveVocabularyResult, StudyDeck, VocabularyDraft } from './study-shared';
import StudyDialog from './StudyDialog';
import { savedSourcePreview } from './vocabulary-preview';
import './study.css';
import './save-vocabulary.css';

const lastDeckKey = 'obo.study.lastDeckId';
export default function SaveVocabularyDialog({ draft, onClose, onSaved }: { draft: VocabularyDraft; onClose: () => void; onSaved: (result: SaveVocabularyResult) => void }) {
  const { t, language } = useLanguage();
  const [decks, setDecks] = useState<StudyDeck[]>([]), [deckId, setDeckId] = useState(''), [loading, setLoading] = useState(true);
  const [term, setTerm] = useState(draft.term), [reading, setReading] = useState(draft.reading), [meaning, setMeaning] = useState(draft.meaning), [surface, setSurface] = useState(draft.surface ?? draft.source?.range.text ?? draft.term);
  const [newDeck, setNewDeck] = useState(false), [name, setName] = useState(''), [busy, setBusy] = useState(false), [translating, setTranslating] = useState(false), [error, setError] = useState('');
  const alive = useRef(true), request = useRef<string | null>(null), lock = useRef(false), createDeckSection = useRef<HTMLDivElement>(null);
  useEffect(() => {
    alive.current = true;
    window.obo.study.decks().then(result => { if (!alive.current) return; setDecks(result); let previous = ''; try { previous = localStorage.getItem(lastDeckKey) ?? ''; } catch {} setDeckId(result.find(d => d.id === previous)?.id ?? result[0]?.id ?? ''); if (!result.length) setNewDeck(true); }).catch(e => { if (alive.current) setError(readMessage(e)); }).finally(() => { if (alive.current) setLoading(false); });
    return () => { alive.current = false; if (request.current) { void window.obo.cancel(request.current).catch(() => {}); request.current = null; } };
  }, []);
  useEffect(() => {
    if (!loading && !decks.length && newDeck) {
      createDeckSection.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [loading, decks.length, newDeck]);
  function close() { if (busy) return; if (request.current) { void window.obo.cancel(request.current).catch(() => {}); request.current = null; } onClose(); }
  async function createDeck() { if (lock.current || translating || !name.trim()) return; lock.current = true; setBusy(true); setError(''); try { const result = await window.obo.study.createDeck(name.trim()); if (alive.current) { setDecks(all => [...all, result]); setDeckId(result.id); setName(''); setNewDeck(false); } } catch (e) { if (alive.current) setError(readMessage(e)); } finally { lock.current = false; if (alive.current) setBusy(false); } }
  async function translate() { if (request.current || lock.current || !term.trim()) return; const id = crypto.randomUUID(); request.current = id; setTranslating(true); setError(''); try { const result = await window.obo.study.translate({ requestId: id, term: term.trim(), reading: reading.trim() }); if (alive.current && request.current === id) setMeaning(result); } catch (e) { if (alive.current && request.current === id) setError(readMessage(e)); } finally { if (request.current === id) { request.current = null; if (alive.current) setTranslating(false); } } }
  async function save() { if (lock.current || translating || !deckId || !term.trim() || !meaning.trim()) return; lock.current = true; setBusy(true); setError(''); try { const result = await window.obo.study.saveVocabulary({ deckId, term: term.trim(), reading: reading.trim(), meaning: meaning.trim(), dictionary: draft.dictionary, source: draft.source, surface: surface.trim() }); try { localStorage.setItem(lastDeckKey, deckId); } catch {} if (alive.current) onSaved(result); } catch (e) { if (alive.current) setError(readMessage(e)); } finally { lock.current = false; if (alive.current) setBusy(false); } }
  const quote=draft.source?savedSourcePreview(draft.context??draft.source.range.text,surface,draft.context?draft.source.range.start.offset:0):null;
  return <StudyDialog title={t('Simpan kosakata', 'Save vocabulary')} className="focused-save" onClose={close} wide>
    <form onSubmit={event=>{event.preventDefault();void save();}}>
      <div className="study-dialog-body focused-save-body">
        <p className="save-intro">{t('Periksa kata dan artinya, lalu pilih dek.', 'Check the word and its meaning, then choose a deck.')}</p>
        <fieldset className="study-settings-fields" disabled={busy||translating}>
          <div className="study-form-grid save-word-fields">
            <label className="study-field">{t('Kosakata', 'Vocabulary')}<input aria-label={t('Kosakata', 'Vocabulary')} lang="ja" required maxLength={200} value={term} onChange={event=>setTerm(event.target.value)}/></label>
            <label className="study-field">{t('Bacaan', 'Reading')}<input aria-label={t('Bacaan', 'Reading')} lang="ja" maxLength={200} value={reading} onChange={event=>setReading(event.target.value)} placeholder={t('Boleh kosong', 'Optional')}/></label>
          </div>
          {quote&&<div className="save-source">
            <label className="study-field">{t('Kata dalam bacaan', 'Word in the excerpt')}<input aria-label={t('Kata dalam bacaan', 'Word in the excerpt')} lang="ja" required maxLength={200} value={surface} onChange={event=>setSurface(event.target.value)}/><small>{t('Gunakan bentuk yang muncul dalam kutipan.', 'Use the form that appears in the excerpt.')}</small></label>
            <span className="save-source-label">{t('Dari bacaan', 'From the book')}</span><blockquote className="save-source-quote" lang="ja">{quote.before}{quote.match&&<mark>{quote.match}</mark>}{quote.after}</blockquote>
          </div>}
          <label className="study-field save-meaning">{t('Arti', 'Meaning')}<textarea aria-label={t('Arti', 'Meaning')} required rows={2} value={meaning} onChange={event=>setMeaning(event.target.value)} placeholder={t('Tulis atau sesuaikan arti kata', 'Enter or edit the word’s meaning')}/></label>
          {draft.dictionary&&<p className="save-attribution">{t(`Arti awal dari ${draft.dictionary}. Bisa kamu edit.`, `The initial meaning comes from ${draft.dictionary}. You can edit it.`)}</p>}
        </fieldset>
        <div className="save-ai-row">
          <button className="secondary-button" type="button" disabled={busy||translating||!term.trim()} onClick={()=>void translate()}>{translating?<LoaderCircle size={15} className="spin"/>:<Sparkles size={15}/>}{t('Buat arti Indonesia', 'Generate English meaning')}</button>
          {translating?<button className="text-button" type="button" onClick={()=>{const id=request.current;request.current=null;setTranslating(false);if(id)void window.obo.cancel(id).catch(()=>{});}}>{t('Batalkan AI', 'Cancel AI request')}</button>:<small>{t('AI hanya menerjemahkan kosakata, bukan kalimat sumber.', 'AI translates the selected word only.')}</small>}
        </div>
        <div className="save-deck-heading"><label htmlFor="save-deck">{t('Dek', 'Deck')}</label>{!newDeck&&<button type="button" className="text-button" disabled={busy||loading||translating} onClick={()=>setNewDeck(true)}><Plus size={16}/>{t('Buat dek baru', 'Create a new deck')}</button>}</div>
        <div className="save-deck-selector"><Layers size={18}/><select id="save-deck" aria-label={t('Dek', 'Deck')} disabled={busy||loading||translating||!decks.length} required value={deckId} onChange={event=>setDeckId(event.target.value)}>{!decks.length&&<option value="">{loading?t('Memuat dek…', 'Loading decks…'):t('Buat dek terlebih dahulu', 'Create a deck first')}</option>}{decks.map(deck=><option value={deck.id} key={deck.id}>{deck.name}</option>)}</select></div>
        {newDeck&&<div ref={createDeckSection} className="study-inline-create save-inline-create"><label className="study-field">{t('Nama dek baru', 'New deck name')}<input maxLength={120} disabled={busy||translating} value={name} onChange={event=>setName(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'){event.preventDefault();void createDeck();}}}/></label><button type="button" className="secondary-button" disabled={busy||translating||!name.trim()} onClick={()=>void createDeck()}>{t('Buat dek', 'Create deck')}</button>{decks.length>0&&<button type="button" className="text-button" disabled={busy||translating} onClick={()=>setNewDeck(false)}>{t('Batal', 'Cancel')}</button>}</div>}
        {error&&<p className="study-error" role="alert">{localizeMessage(error, language)}</p>}
        <p className="save-duplicate-note"><Info size={16}/><span>{t('Kata dan bacaan yang sama di dek ini menambahkan konteks; arti yang sudah diedit dan progres tetap tersimpan.', 'Saving the same word and reading in this deck adds context and keeps your edited meaning and progress.')}</span></p>
      </div>
      <footer>{!loading&&!deckId&&<span className="save-footer-hint">{t('Buat dek terlebih dahulu untuk menyimpan.', 'Create a deck first to save.')}</span>}<div className="save-footer-actions"><button type="button" className="secondary-button" disabled={busy} onClick={close}>{t('Batal', 'Cancel')}</button><button className="primary-button" disabled={busy||loading||translating||!deckId||!term.trim()||!meaning.trim()|| (!!draft.source&&!surface.trim())}>{busy?<><LoaderCircle size={16} className="spin"/>{t('Menyimpan…', 'Saving…')}</>:t('Simpan kartu', 'Save card')}</button></div></footer>
    </form>
  </StudyDialog>;
}
