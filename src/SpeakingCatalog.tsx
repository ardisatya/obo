import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  Headphones,
  History,
  LoaderCircle,
  MessageCircle,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import type { Book, BookDetail } from './shared';
import type {
  SpeakingCatalogResponse,
  SpeakingHafalanTarget,
  SpeakingPersona,
  SpeakingRegister,
  SpeakingScenario,
  SpeakingStage,
} from './speaking-shared';
import { useLanguage } from './language';
import { useSlidingIndicator } from './motion';

type CatalogTab = SpeakingStage | 'history';

type Props = {
  data: SpeakingCatalogResponse;
  books: Book[];
  hafalanCandidates: SpeakingHafalanTarget[];
  busy: boolean;
  aiConfigured: boolean;
  onStartScenario: (scenario: SpeakingScenario, hafalanCardIds: string[]) => Promise<void>;
  onStartWarmup: (scenario: SpeakingScenario, hafalanCardIds: string[]) => void;
  onStartBook: (input: { bookId: string; chapterPath: string; level: 'N4' | 'N4-N3'; register: 'polite' | 'casual'; hafalanCardIds: string[] }) => Promise<void>;
  onStartFreeTalk: (input: {
    persona: SpeakingPersona;
    register: SpeakingRegister;
    audioFirst: boolean;
    customTopic: string;
    customPartnerRole: string;
    hafalanCardIds: string[];
  }) => Promise<void>;
  onOpenSession: (sessionId: string) => Promise<void>;
  onDeleteSession: (sessionId: string) => Promise<void>;
  onOpenSettings: () => void;
};

export default function SpeakingCatalog({
  data,
  books,
  hafalanCandidates,
  busy,
  aiConfigured,
  onStartScenario,
  onStartWarmup,
  onStartBook,
  onStartFreeTalk,
  onOpenSession,
  onDeleteSession,
  onOpenSettings,
}: Props) {
  const { language, locale, t } = useLanguage();
  const [tab, setTab] = useState<CatalogTab>('guided');
  const [selectedGuidedId, setSelectedGuidedId] = useState(data.catalog.guided[0]?.id ?? '');
  const [semiTheme, setSemiTheme] = useState<string>('all');
  const [semiLevel, setSemiLevel] = useState<'all' | 'N4' | 'N4-N3'>('all');
  const [selectedSemiId, setSelectedSemiId] = useState<string>(data.catalog.semi[0]?.id ?? 'book-discussion');
  const [selectedPersonaId, setSelectedPersonaId] = useState(data.catalog.personas[0]?.id ?? '');
  const [selectedHafalanIds, setSelectedHafalanIds] = useState<string[]>([]);

  // Book discussion controls
  const [bookId, setBookId] = useState<string>(books[0]?.id ?? '');
  const [bookDetail, setBookDetail] = useState<BookDetail | null>(null);
  const [chapterPath, setChapterPath] = useState('');
  const [bookLevel, setBookLevel] = useState<'N4' | 'N4-N3'>('N4');
  const [bookRegister, setBookRegister] = useState<'polite' | 'casual'>('casual');

  // Free talk controls
  const [freeRegister, setFreeRegister] = useState<SpeakingRegister>('casual');
  const [freeAudioFirst, setFreeAudioFirst] = useState(true);
  const [customTopic, setCustomTopic] = useState('');
  const [customPartnerRole, setCustomPartnerRole] = useState('');

  const tabsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(tabsRef, pillRef, tab);

  useEffect(() => {
    if (!bookId && books[0]?.id) setBookId(books[0].id);
  }, [books, bookId]);

  useEffect(() => {
    let alive = true;
    if (!bookId) {
      setBookDetail(null);
      setChapterPath('');
      return;
    }
    window.obo
      .book(bookId)
      .then((detail) => {
        if (!alive) return;
        setBookDetail(detail);
        setChapterPath(detail.progress?.chapter ?? detail.chapters[0]?.path ?? '');
      })
      .catch(() => {
        if (alive) setBookDetail(null);
      });
    return () => {
      alive = false;
    };
  }, [bookId]);

  const selectedGuided = data.catalog.guided.find((s) => s.id === selectedGuidedId) ?? data.catalog.guided[0];
  const filteredSemi = data.catalog.semi.filter(
    (s) => (semiTheme === 'all' || s.themeId === semiTheme) && (semiLevel === 'all' || s.level === semiLevel)
  );
  const isBookMode = selectedSemiId === 'book-discussion';
  const selectedSemi = filteredSemi.find((s) => s.id === selectedSemiId) ?? filteredSemi[0];
  const selectedPersona = data.catalog.personas.find((p) => p.id === selectedPersonaId) ?? data.catalog.personas[0];

  useEffect(() => {
    if (selectedPersona) setFreeRegister(selectedPersona.register);
  }, [selectedPersona?.id]);

  function toggleHafalan(cardId: string) {
    setSelectedHafalanIds((prev) => {
      if (prev.includes(cardId)) return prev.filter((id) => id !== cardId);
      if (prev.length >= 3) return [...prev.slice(1), cardId];
      return [...prev, cardId];
    });
  }

  function renderHafalanPicker() {
    if (!hafalanCandidates.length) return null;
    return (
      <div className="speaking-box">
        <span className="speaking-box-label">
          {t('Bawa Kata dari Hafalan (Opsional, maks. 3)', 'Bring Words from Study (Optional, up to 3)')}
        </span>
        <div className="speaking-hafalan-picker">
          {hafalanCandidates.slice(0, 10).map((card) => {
            const active = selectedHafalanIds.includes(card.cardId);
            return (
              <button
                key={card.cardId}
                type="button"
                className={`speaking-hafalan-chip ${active ? 'active' : ''}`}
                onClick={() => toggleHafalan(card.cardId)}
              >
                {active && <Check size={13} />}
                <span lang="ja">{card.term}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const guidedDoneCount = data.catalog.guided.filter((s) => (data.progress[s.id]?.attempts ?? 0) > 0).length;
  const semiDoneCount = data.catalog.semi.filter((s) => (data.progress[s.id]?.attempts ?? 0) > 0).length;

  return (
    <div className="speaking-shell">
      {/* Header + 3-Stage Progressive Tabs */}
      <section className="speaking-card">
        <div className="speaking-header">
          <div>
            <h1>{t('Percakapan Jepang', 'Japanese Speaking')}</h1>
            <p className="speaking-subtitle">
              {t(
                'Latihan bicara bertahap dari skenario terpandu (N5), tema nyata & diskusi buku EPUB (N4–N3), hingga ngobrol bebas Audio-First.',
                'Staged speaking practice from guided N5 scenarios and N4–N3 real-life & EPUB discussions to Audio-First free talk.'
              )}
            </p>
          </div>
          <div ref={tabsRef} className="speaking-stage-tabs" role="tablist" aria-label={t('Tahap percakapan', 'Speaking stages')}>
            <span ref={pillRef} className="sliding-pill" aria-hidden="true" />
            <button role="tab" aria-selected={tab === 'guided'} className={tab === 'guided' ? 'active' : ''} onClick={() => setTab('guided')}>
              <Compass size={16} /> {t('Terpandu (N5)', 'Guided (N5)')}
            </button>
            <button role="tab" aria-selected={tab === 'semi'} className={tab === 'semi' ? 'active' : ''} onClick={() => setTab('semi')}>
              <MessageCircle size={16} /> {t('Semi-Terbuka (N4–N3)', 'Semi-Open (N4–N3)')}
            </button>
            <button role="tab" aria-selected={tab === 'freetalk'} className={tab === 'freetalk' ? 'active' : ''} onClick={() => setTab('freetalk')}>
              <Headphones size={16} /> {t('Ngobrol Bebas (N3+)', 'Free Talk (N3+)')}
            </button>
            <button role="tab" aria-selected={tab === 'history'} className={tab === 'history' ? 'active' : ''} onClick={() => setTab('history')}>
              <History size={16} /> {t('Riwayat', 'History')}
              {data.recentSessions.length > 0 && <span className="speaking-badge">{data.recentSessions.length}</span>}
            </button>
          </div>
        </div>

        {data.recurringNotes.length > 0 && (
          <div className="speaking-reminders" style={{ marginTop: 'var(--space-4)' }}>
            <strong>{t('Pengingat dari sesi sebelumnya:', 'Reminders from recent sessions:')}</strong>
            <span>{data.recurringNotes.slice(0, 2).join(' · ')}</span>
          </div>
        )}
      </section>

      {/* TAB 1: GUIDED N5 (20 Units + 4 Cumulative) */}
      {tab === 'guided' && selectedGuided && (
        <div className="speaking-catalog-grid">
          <section className="speaking-list-panel" aria-label={t('Daftar skenario terpandu N5', 'Guided N5 scenario list')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
              <strong>{t('20 Unit N5 + 4 Ujian Situasi', '20 N5 Units + 4 Cumulative Scenarios')}</strong>
              <span className="speaking-badge mint">
                {guidedDoneCount}/{data.catalog.guided.length} {t('dicoba', 'tried')}
              </span>
            </div>
            <div className="speaking-list">
              {data.catalog.guided.map((item) => {
                const prog = data.progress[item.id];
                const selected = item.id === selectedGuided.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`speaking-row ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedGuidedId(item.id)}
                  >
                    <div className="speaking-row-main">
                      <div className="speaking-row-meta">
                        <span>{item.isCumulative ? t(`Gabungan ${item.unitId}`, `Review ${item.unitId}`) : `Unit ${item.unitId}`}</span>
                        <span>·</span>
                        <span>{item.register === 'polite' ? 'です/ます' : item.register}</span>
                      </div>
                      <div className="speaking-row-title">{language === 'en' ? item.titleEn : item.title}</div>
                      <div className="speaking-row-ja" lang="ja">{item.titleJa}</div>
                    </div>
                    <div className="speaking-row-badges">
                      {prog?.bestIndependent ? (
                        <span className="speaking-badge mint">
                          <Check size={12} /> {t('Mandiri', 'Independent')}
                        </span>
                      ) : prog?.attempts ? (
                        <span className="speaking-badge sky">{prog.attempts}×</span>
                      ) : item.isCumulative ? (
                        <span className="speaking-badge sand">{t('Gabungan', 'Cumulative')}</span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <aside className="speaking-inspector" aria-label={t('Detail skenario terpandu', 'Guided scenario detail')}>
            <div>
              <div className="speaking-row-meta">
                <span className="speaking-badge sky">
                  {selectedGuided.isCumulative ? t(`Gabungan ${selectedGuided.unitId}`, `Cumulative ${selectedGuided.unitId}`) : `Learn ${selectedGuided.unitId}`}
                </span>
                <span className="speaking-badge">{selectedGuided.level}</span>
                <span className="speaking-badge">{t('Sopan (です/ます)', 'Polite (です/ます)')}</span>
              </div>
              <h2 style={{ marginTop: 8 }}>{language === 'en' ? selectedGuided.titleEn : selectedGuided.title}</h2>
              <div className="speaking-inspector-ja" lang="ja">{selectedGuided.titleJa}</div>
              <p className="speaking-subtitle" style={{ marginTop: 8 }}>
                {language === 'en' ? selectedGuided.summaryEn : selectedGuided.summary}
              </p>
            </div>

            <div className="speaking-box sky">
              <span className="speaking-box-label">{t('Tujuan Can-Do', 'Can-Do Goal')}</span>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                {language === 'en' ? selectedGuided.canDoEn : selectedGuided.canDo}
              </p>
            </div>

            <div className="speaking-box">
              <span className="speaking-box-label">{t('Misi Percakapan', 'Conversation Goals')}</span>
              <ul className="speaking-mission-list">
                {selectedGuided.missions.map((m) => (
                  <li key={m.id}>
                    <span className="speaking-mission-dot" />
                    <span>{language === 'en' ? m.textEn : m.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {renderHafalanPicker()}

            <div className="speaking-actions-row">
              {selectedGuided.warmupCards.length > 0 && (
                <button
                  type="button"
                  className="secondary-button"
                  disabled={busy}
                  onClick={() => onStartWarmup(selectedGuided, selectedHafalanIds)}
                >
                  <Zap size={16} /> {t('Pemanasan Respon Cepat', 'Quick Warmup')}
                </button>
              )}
              <button
                type="button"
                className="primary-button"
                disabled={busy}
                onClick={() => void onStartScenario(selectedGuided, selectedHafalanIds)}
              >
                {busy ? <LoaderCircle size={16} className="spin" /> : <MessageCircle size={16} />}
                {t('Mulai Percakapan', 'Start Conversation')}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: SEMI-OPEN N4 & N4-N3 (6 Themes × 4 = 24 + EPUB Book Discussion) */}
      {tab === 'semi' && (
        <div className="speaking-catalog-grid">
          <section className="speaking-list-panel" aria-label={t('Daftar skenario semi-terbuka', 'Semi-open scenario list')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
              <strong>{t('6 Tema Nyata (24 Skenario) + Diskusi Buku', '6 Real-Life Themes (24) + Book Discussion')}</strong>
              <span className="speaking-badge mint">
                {semiDoneCount}/{data.catalog.semi.length} {t('dicoba', 'tried')}
              </span>
            </div>

            <div className="speaking-filters">
              {(['all', 'N4', 'N4-N3'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`speaking-chip ${semiLevel === lvl ? 'active' : ''}`}
                  onClick={() => setSemiLevel(lvl)}
                >
                  {lvl === 'all' ? t('Semua level', 'All levels') : lvl}
                </button>
              ))}
            </div>
            <div className="speaking-filters">
              <button type="button" className={`speaking-chip ${semiTheme === 'all' ? 'active' : ''}`} onClick={() => setSemiTheme('all')}>
                {t('Semua tema', 'All themes')}
              </button>
              {data.catalog.themes.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  className={`speaking-chip ${semiTheme === th.id ? 'active' : ''}`}
                  onClick={() => setSemiTheme(th.id)}
                >
                  {language === 'en' ? th.titleEn : th.title}
                </button>
              ))}
            </div>

            <div className="speaking-list">
              {/* Dedicated EPUB Book Discussion entry */}
              <button
                type="button"
                className={`speaking-row ${isBookMode ? 'selected' : ''}`}
                onClick={() => setSelectedSemiId('book-discussion')}
              >
                <div className="speaking-row-main">
                  <div className="speaking-row-meta">
                    <BookOpen size={13} />
                    <span>{t('Dinamis dari Perpustakaan EPUB', 'Dynamic from EPUB Library')}</span>
                  </div>
                  <div className="speaking-row-title">{t('Diskusi Bab Buku yang Sedang Dibaca', 'Discuss a Chapter from Your Book')}</div>
                  <div className="speaking-row-ja" lang="ja">本の感想を話そう</div>
                </div>
                <div className="speaking-row-badges">
                  <span className="speaking-badge sand">N4 / N4-N3</span>
                </div>
              </button>

              {filteredSemi.map((item) => {
                const prog = data.progress[item.id];
                const selected = !isBookMode && selectedSemi?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`speaking-row ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedSemiId(item.id)}
                  >
                    <div className="speaking-row-main">
                      <div className="speaking-row-meta">
                        <span>{language === 'en' ? item.themeTitleEn : item.themeTitle}</span>
                        <span>·</span>
                        <span>{item.register === 'casual' ? 'Tameguchi' : item.register === 'keigo' ? 'Keigo' : 'です/ます'}</span>
                      </div>
                      <div className="speaking-row-title">{language === 'en' ? item.titleEn : item.title}</div>
                      <div className="speaking-row-ja" lang="ja">{item.titleJa}</div>
                    </div>
                    <div className="speaking-row-badges">
                      <span className={`speaking-badge ${item.level === 'N4-N3' ? 'sand' : 'sky'}`}>{item.level}</span>
                      {prog?.bestIndependent ? (
                        <span className="speaking-badge mint">
                          <Check size={12} /> {t('Mandiri', 'Independent')}
                        </span>
                      ) : prog?.attempts ? (
                        <span className="speaking-badge">{prog.attempts}×</span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <aside className="speaking-inspector" aria-label={t('Detail skenario semi-terbuka', 'Semi-open scenario detail')}>
            {isBookMode ? (
              <>
                <div>
                  <span className="speaking-badge sand">{t('Perpustakaan → Percakapan', 'Library → Speaking')}</span>
                  <h2 style={{ marginTop: 8 }}>{t('Diskusi Buku EPUB', 'EPUB Book Discussion')}</h2>
                  <p className="speaking-subtitle" style={{ marginTop: 6 }}>
                    {t(
                      'Pilih satu bab dari buku yang ada di Perpustakaanmu. AI akan membuat sesi obrolan bebas spoiler dari kutipan bab tersebut.',
                      'Choose a chapter from your Library. AI will create a spoiler-free discussion session from that excerpt.'
                    )}
                  </p>
                </div>

                {!books.length ? (
                  <div className="speaking-box sand">
                    <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                      {t(
                        'Belum ada buku EPUB di Perpustakaan. Impor EPUB atau buka bacaan contoh terlebih dahulu di tab Perpustakaan.',
                        'No EPUB books in your Library yet. Import an EPUB or open the sample book from the Library tab first.'
                      )}
                    </p>
                  </div>
                ) : (
                  <>
                    <label className="speaking-field">
                      <span>{t('Pilih Buku', 'Choose Book')}</span>
                      <select value={bookId} onChange={(e) => setBookId(e.target.value)}>
                        {books.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    {bookDetail && (
                      <label className="speaking-field">
                        <span>{t('Pilih Bab', 'Choose Chapter')}</span>
                        <select value={chapterPath} onChange={(e) => setChapterPath(e.target.value)}>
                          {bookDetail.chapters.map((ch) => (
                            <option key={ch.path} value={ch.path}>
                              {ch.title}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <label className="speaking-field">
                        <span>{t('Level Bahasa', 'Target Level')}</span>
                        <select value={bookLevel} onChange={(e) => setBookLevel(e.target.value as 'N4' | 'N4-N3')}>
                          <option value="N4">N4</option>
                          <option value="N4-N3">N4–N3</option>
                        </select>
                      </label>
                      <label className="speaking-field">
                        <span>{t('Gaya Bicara', 'Register')}</span>
                        <select value={bookRegister} onChange={(e) => setBookRegister(e.target.value as 'polite' | 'casual')}>
                          <option value="casual">{t('Kasual (Teman)', 'Casual (Friend)')}</option>
                          <option value="polite">{t('Sopan (です/ます)', 'Polite (です/ます)')}</option>
                        </select>
                      </label>
                    </div>

                    {renderHafalanPicker()}

                    {!aiConfigured && (
                      <button type="button" className="text-button" onClick={onOpenSettings}>
                        {t('Konfigurasi .env OpenRouter di Pengaturan untuk membuat diskusi buku', 'Configure OpenRouter .env in Settings to generate book discussions')}
                      </button>
                    )}

                    <div className="speaking-actions-row">
                      <button
                        type="button"
                        className="primary-button"
                        disabled={busy || !bookId || !chapterPath}
                        onClick={() =>
                          void onStartBook({
                            bookId,
                            chapterPath,
                            level: bookLevel,
                            register: bookRegister,
                            hafalanCardIds: selectedHafalanIds,
                          })
                        }
                      >
                        {busy ? <LoaderCircle size={16} className="spin" /> : <Sparkles size={16} />}
                        {t('Buat & Mulai Diskusi Buku', 'Create & Start Book Discussion')}
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : selectedSemi ? (
              <>
                <div>
                  <div className="speaking-row-meta">
                    <span className="speaking-badge sky">{selectedSemi.level}</span>
                    <span className="speaking-badge">{language === 'en' ? selectedSemi.themeTitleEn : selectedSemi.themeTitle}</span>
                    <span className="speaking-badge">{language === 'en' ? selectedSemi.partnerRoleEn : selectedSemi.partnerRole}</span>
                  </div>
                  <h2 style={{ marginTop: 8 }}>{language === 'en' ? selectedSemi.titleEn : selectedSemi.title}</h2>
                  <div className="speaking-inspector-ja" lang="ja">{selectedSemi.titleJa}</div>
                  <p className="speaking-subtitle" style={{ marginTop: 8 }}>
                    {language === 'en' ? selectedSemi.summaryEn : selectedSemi.summary}
                  </p>
                </div>

                <div className="speaking-box sky">
                  <span className="speaking-box-label">{t('Tujuan Can-Do', 'Can-Do Goal')}</span>
                  <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                    {language === 'en' ? selectedSemi.canDoEn : selectedSemi.canDo}
                  </p>
                </div>

                <div className="speaking-box">
                  <span className="speaking-box-label">{t('Fokus Obrolan', 'Discussion Focus')}</span>
                  <ul className="speaking-mission-list">
                    {selectedSemi.missions.map((m) => (
                      <li key={m.id}>
                        <span className="speaking-mission-dot" />
                        <span>{language === 'en' ? m.textEn : m.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {renderHafalanPicker()}

                <div className="speaking-actions-row">
                  <button
                    type="button"
                    className="primary-button"
                    disabled={busy}
                    onClick={() => void onStartScenario(selectedSemi, selectedHafalanIds)}
                  >
                    {busy ? <LoaderCircle size={16} className="spin" /> : <MessageCircle size={16} />}
                    {t('Mulai Percakapan', 'Start Conversation')}
                  </button>
                </div>
              </>
            ) : null}
          </aside>
        </div>
      )}

      {/* TAB 3: FREE TALK (N3+ · Audio-First · Personas + Custom Case Study) */}
      {tab === 'freetalk' && selectedPersona && (
        <div className="speaking-catalog-grid">
          <section className="speaking-list-panel" aria-label={t('Pilih persona ngobrol bebas', 'Free talk persona list')}>
            <strong style={{ display: 'block', marginBottom: 'var(--space-3)' }}>
              {t('Pilih Lawan Bicara (Persona & Register)', 'Choose Conversation Partner (Persona & Register)')}
            </strong>
            <div className="speaking-list">
              {data.catalog.personas.map((persona) => {
                const selected = persona.id === selectedPersona.id;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    className={`speaking-row ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedPersonaId(persona.id)}
                  >
                    <div className="speaking-row-main">
                      <div className="speaking-row-meta">
                        <span>{language === 'en' ? persona.roleEn : persona.role}</span>
                      </div>
                      <div className="speaking-row-title">{persona.name}</div>
                      <p style={{ fontSize: 'var(--text-xs)', color: selected ? 'var(--mint-ink)' : 'var(--muted)', marginTop: 4, lineHeight: 1.55 }}>
                        {language === 'en' ? persona.descriptionEn : persona.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <aside className="speaking-inspector" aria-label={t('Pengaturan ngobrol bebas', 'Free talk setup')}>
            <div>
              <span className="speaking-badge mint">N3+ · Audio-First</span>
              <h2 style={{ marginTop: 8 }}>{selectedPersona.name}</h2>
              <p className="speaking-subtitle" style={{ marginTop: 6 }}>
                {language === 'en' ? selectedPersona.descriptionEn : selectedPersona.description}
              </p>
            </div>

            <div className="speaking-box">
              <span className="speaking-box-label">{t('Pemicu Topik Cepat', 'Quick Topic Starters')}</span>
              <div className="speaking-filters" style={{ marginBottom: 0 }}>
                {selectedPersona.quickTopics.map((qt) => {
                  const label = language === 'en' ? qt.titleEn : qt.title;
                  return (
                    <button
                      key={qt.id}
                      type="button"
                      className={`speaking-chip ${customTopic === label ? 'active' : ''}`}
                      onClick={() => setCustomTopic(customTopic === label ? '' : label)}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="speaking-field">
              <span>{t('Atau tulis Case Study / Topik Kustom sendiri (Opsional)', 'Or write your own Custom Case Study / Topic (Optional)')}</span>
              <textarea
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder={t(
                  'Misal: Minggu depan aku mau wawancara kerja part-time kafe di Osaka, tolong latih aku…',
                  'e.g. Next week I have a cafe part-time job interview in Osaka, please practice with me…'
                )}
              />
            </label>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label className="speaking-field">
                <span>{t('Gaya Bicara', 'Speech Register')}</span>
                <select value={freeRegister} onChange={(e) => setFreeRegister(e.target.value as SpeakingRegister)}>
                  <option value="casual">{t('Kasual (Tameguchi)', 'Casual (Tameguchi)')}</option>
                  <option value="polite">{t('Sopan (です/ます)', 'Polite (です/ます)')}</option>
                  <option value="keigo">{t('Formal / Keigo', 'Formal / Keigo')}</option>
                </select>
              </label>
              <label className="speaking-field">
                <span>{t('Peran Lawan Bicara (Opsional)', 'Partner Role (Optional)')}</span>
                <input
                  value={customPartnerRole}
                  onChange={(e) => setCustomPartnerRole(e.target.value)}
                  placeholder={selectedPersona.name}
                />
              </label>
            </div>

            <label className="calm-dictionary">
              <input
                type="checkbox"
                checked={freeAudioFirst}
                onChange={(e) => setFreeAudioFirst(e.target.checked)}
              />
              <span>
                <strong>{t('Mulai dalam mode Audio-First', 'Start in Audio-First mode')}</strong>
                <small>
                  {t(
                    'Teks balasan lawan bicara disembunyikan secara default agar telinga terlatih merespons spontan.',
                    'Hide partner text by default to train spontaneous listening.'
                  )}
                </small>
              </span>
            </label>

            {renderHafalanPicker()}

            <div className="speaking-actions-row">
              <button
                type="button"
                className="primary-button"
                disabled={busy}
                onClick={() =>
                  void onStartFreeTalk({
                    persona: selectedPersona,
                    register: freeRegister,
                    audioFirst: freeAudioFirst,
                    customTopic,
                    customPartnerRole,
                    hafalanCardIds: selectedHafalanIds,
                  })
                }
              >
                {busy ? <LoaderCircle size={16} className="spin" /> : <Headphones size={16} />}
                {t('Mulai Ngobrol Bebas', 'Start Free Talk')}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 4: LOCAL HISTORY */}
      {tab === 'history' && (
        <section className="speaking-card" aria-label={t('Riwayat percakapan', 'Conversation history')}>
          <h2 style={{ marginBottom: 'var(--space-4)' }}>{t('Riwayat Sesi Lokal', 'Local Session History')}</h2>
          {!data.recentSessions.length ? (
            <p className="speaking-subtitle">
              {t(
                'Belum ada sesi percakapan tersimpan. Mulai dari tab Terpandu, Semi-Terbuka, atau Ngobrol Bebas.',
                'No saved speaking sessions yet. Start from Guided, Semi-Open, or Free Talk.'
              )}
            </p>
          ) : (
            <div className="speaking-list">
              {data.recentSessions.map((sess) => (
                <div key={sess.id} className="speaking-row" style={{ alignItems: 'center' }}>
                  <button
                    type="button"
                    className="speaking-row-main"
                    style={{ textAlign: 'left', background: 'transparent' }}
                    onClick={() => void onOpenSession(sess.id)}
                  >
                    <div className="speaking-row-meta">
                      <span className="speaking-badge sky">{sess.level}</span>
                      <span className={`speaking-badge ${sess.status === 'reviewed' ? 'mint' : 'sand'}`}>
                        {sess.status === 'reviewed' ? t('Sudah diulas', 'Reviewed') : t('Aktif', 'Active')}
                      </span>
                      {sess.round > 1 && <span className="speaking-badge">{t(`Putaran ${sess.round}`, `Round ${sess.round}`)}</span>}
                      <span>{new Date(sess.updatedAt).toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="speaking-row-title">{sess.title}</div>
                  </button>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={t('Hapus sesi', 'Delete session')}
                    onClick={() => void onDeleteSession(sess.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
