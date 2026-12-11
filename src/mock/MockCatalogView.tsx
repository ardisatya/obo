import { BookOpen, CheckCircle2, Clock, History, Play, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { courseLevel, type LearnCourseId } from '../learn-shared';
import type { MockExamSummary, MockHistoryItem, MockMode } from '../mock-shared';
import { useLanguage } from '../language';

type Props = {
  course: LearnCourseId;
  onCourseChange: (course: LearnCourseId) => void;
  mode: MockMode;
  onModeChange: (mode: MockMode) => void;
  exams: MockExamSummary[];
  history: MockHistoryItem[];
  loading: boolean;
  startingExamId: string | null;
  onStartExam: (exam: MockExamSummary, opts: { resume: boolean; fresh: boolean }) => void;
  onOpenHistory: (item: MockHistoryItem) => void;
};

const LEVELS: LearnCourseId[] = ['jlpt-n5', 'jlpt-n4', 'jlpt-n3'];

function formatMinutes(sec: number, t: (id: string, en: string) => string): string {
  const m = Math.round(sec / 60);
  return t(`${m} mnt`, `${m} min`);
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function MockCatalogView({
  course,
  onCourseChange,
  mode,
  onModeChange,
  exams,
  history,
  loading,
  startingExamId,
  onStartExam,
  onOpenHistory,
}: Props) {
  const { t } = useLanguage();
  const miniExams = exams.filter((e) => e.format === 'mini');
  const fullExams = exams.filter((e) => e.format === 'full');
  const levelLabel = courseLevel(course);

  function renderCard(exam: MockExamSummary) {
    const busy = startingExamId === exam.id;
    const isThreeBucket = exam.scoringModel === 'three-bucket';
    const hasResume = Boolean(exam.activeSessionId && exam.activeSessionMode === mode);
    const totalMin = Math.round(exam.totalDurationSec / 60);

    return (
      <article key={exam.id} className="mock-exam-card" data-exam-id={exam.id}>
        <div className="mock-card-top">
          <div className="mock-card-meta">
            {exam.format === 'full' ? t('Paket Penuh Resmi', 'Official Full Mock') : t('Mini Simulasi', 'Mini Mock')}
            {' · '}
            {totalMin} {t('menit', 'min')}
            {' · '}
            {exam.questionCount} {t('soal', 'questions')}
            {' · '}
            {t(`Lulus ≥ ${exam.passThreshold}/180`, `Pass ≥ ${exam.passThreshold}/180`)}
          </div>
          <h3 className="mock-card-title">{exam.title}</h3>
          {(exam.subtitle || exam.summary) && <p className="mock-card-sub">{exam.subtitle ?? exam.summary}</p>}
        </div>

        <div className="mock-card-sections">
          {exam.sections.map((sec) => (
            <div key={sec.index} className="mock-card-sec">
              <span className="mock-card-sec-name">
                {sec.index === 0
                  ? t('Kanji & Kosakata', 'Vocab & Kanji')
                  : sec.index === 1
                    ? t('Grammar & Baca', 'Grammar & Read')
                    : t('Mendengarkan', 'Listening')}
              </span>
              <span className="mock-card-sec-info">
                {formatMinutes(sec.durationSec, t)} · {sec.questionCount} {t('soal', 'Q')}
              </span>
            </div>
          ))}
        </div>

        <div className="mock-card-stats">
          <span>
            {isThreeBucket
              ? t('3 komponen · batas 19/60 tiap seksi', '3 components · 19/60 cutoff each')
              : t('2 komponen · batas 38/120 & 19/60', '2 components · 38/120 & 19/60 cutoffs')}
          </span>
          {exam.bestScore !== null ? (
            <span className={`mock-card-best${exam.bestPassed ? ' is-pass' : ''}`}>
              {exam.bestPassed ? <CheckCircle2 size={14} aria-hidden="true" /> : <XCircle size={14} aria-hidden="true" />}
              {exam.bestScore}/180 ({exam.attemptCount}×)
            </span>
          ) : (
            <span>{t('Belum dicoba', 'Not attempted')}</span>
          )}
        </div>

        <div className="mock-card-actions">
          {hasResume && (
            <button
              type="button"
              className="primary-button"
              disabled={busy}
              onClick={() => onStartExam(exam, { resume: true, fresh: false })}
            >
              <Play size={15} aria-hidden="true" />
              {t('Lanjutkan Sesi', 'Resume Session')}
            </button>
          )}
          <button
            type="button"
            className={hasResume ? 'secondary-button' : 'primary-button'}
            disabled={busy}
            onClick={() => onStartExam(exam, { resume: false, fresh: true })}
          >
            {hasResume ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {hasResume
              ? t('Mulai Baru', 'Start Fresh')
              : mode === 'exam'
                ? t('Mulai Ujian', 'Start Exam')
                : t('Mulai Latihan', 'Start Practice')}
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="mock-shell">
      <header className="mock-hero">
        <div>
          <h1>{t(`Simulasi Ujian JLPT ${levelLabel}`, `JLPT ${levelLabel} Mock Exams`)}</h1>
          <p>
            {course === 'jlpt-n3'
              ? t(
                  'Format autentik JLPT N3 dengan 3 komponen skor (Bahasa 60 · Membaca 60 · Mendengarkan 60), batas kelulusan 95/180, dan ambang minimal 19 per komponen.',
                  'Authentic JLPT N3 format with 3 score components (Language 60 · Reading 60 · Listening 60), 95/180 pass mark, and 19 minimum per component.'
                )
              : course === 'jlpt-n4'
                ? t(
                    'Format autentik JLPT N4 dengan 2 komponen skor (Bahasa & Membaca 120 · Mendengarkan 60), batas kelulusan 90/180, serta soal Pemakaian Kata (用法).',
                    'Authentic JLPT N4 format with 2 score components (Language & Reading 120 · Listening 60), 90/180 pass mark, and Word Usage (用法) items.'
                  )
                : t(
                    'Format autentik JLPT N5 dengan 2 komponen skor (Bahasa & Membaca 120 · Mendengarkan 60), batas kelulusan 80/180, dan timer resmi per seksi.',
                    'Authentic JLPT N5 format with 2 score components (Language & Reading 120 · Listening 60), 80/180 pass mark, and official section timers.'
                  )}
          </p>
        </div>

        <div className="mock-level-switcher" role="group" aria-label={t('Pilih level Simulasi', 'Choose Mock level')}>
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              className="mock-level-btn"
              aria-pressed={course === lvl}
              onClick={() => onCourseChange(lvl)}
            >
              {courseLevel(lvl)}
            </button>
          ))}
        </div>
      </header>

      <section className="mock-mode-card" aria-label={t('Mode pengerjaan', 'Test mode')}>
        <div className="mock-mode-tabs" role="group" aria-label={t('Pilih mode', 'Select mode')}>
          <button
            type="button"
            className="mock-mode-tab"
            aria-pressed={mode === 'exam'}
            onClick={() => onModeChange('exam')}
          >
            <ShieldCheck size={15} aria-hidden="true" />
            {t('Mode Ujian Ketat', 'Strict Exam Mode')}
          </button>
          <button
            type="button"
            className="mock-mode-tab"
            aria-pressed={mode === 'practice'}
            onClick={() => onModeChange('practice')}
          >
            <BookOpen size={15} aria-hidden="true" />
            {t('Mode Latihan', 'Practice Mode')}
          </button>
        </div>
        <p className="mock-mode-note">
          {mode === 'exam' ? (
            <>
              <strong>{t('Standar JLPT:', 'JLPT Standard:')}</strong>{' '}
              {t(
                'Timer hitung mundur per seksi, jeda antarseksi, furigana terkunci, audio 1× putar, serta teks soal M3/M5 disembunyikan hingga selesai.',
                'Per-section countdown timer, inter-section breaks, locked furigana, 1× audio playback, and hidden M3/M5 audio-only text until finished.'
              )}
            </>
          ) : (
            <>
              <strong>{t('Belajar Fleksibel:', 'Flexible Study:')}</strong>{' '}
              {t(
                'Periksa jawaban langsung per soal dengan penjelasan dwibahasa, putar ulang audio, atur kecepatan, dan buka transkrip kapan saja.',
                'Check answers immediately per question with bilingual explanations, replay audio, adjust playback speed, and inspect transcripts anytime.'
              )}
            </>
          )}
        </p>
      </section>

      {loading && exams.length === 0 ? (
        <p role="status">{t('Memuat katalog simulasi…', 'Loading mock exam catalog…')}</p>
      ) : (
        <>
          {miniExams.length > 0 && (
            <>
              <div className="mock-section-heading">
                <h2>{t('Simulasi Mini (Pemanasan & Diagnostik)', 'Mini Mock Tests (Warm-up & Diagnostic)')}</h2>
                <span>
                  <Clock size={13} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  {t('25–45 menit · seluruh Mondai terwakili', '25–45 min · all official Mondai represented')}
                </span>
              </div>
              <div className="mock-catalog-grid">{miniExams.map(renderCard)}</div>
            </>
          )}

          {fullExams.length > 0 && (
            <>
              <div className="mock-section-heading">
                <h2>{t('Simulasi Penuh Resmi', 'Official Full-Length Mock Exams')}</h2>
                <span>
                  {t('Struktur & durasi lengkap ujian JLPT', 'Complete JLPT section structure & timing')}
                </span>
              </div>
              <div className="mock-catalog-grid">{fullExams.map(renderCard)}</div>
            </>
          )}
        </>
      )}

      {history.length > 0 && (
        <>
          <div className="mock-section-heading">
            <h2>
              <History size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 6 }} />
              {t(`Riwayat Percobaan ${levelLabel}`, `${levelLabel} Attempt History`)}
            </h2>
            <span>{t(`${history.length} sesi tersimpan`, `${history.length} saved sessions`)}</span>
          </div>
          <div className="mock-history-panel">
            {history.slice(0, 10).map((item) => (
              <div key={item.id} className="mock-history-row">
                <div className="mock-history-title">
                  <strong>{item.examTitle}</strong>
                  <span>
                    {formatDate(item.completedAt ?? item.startedAt)} ·{' '}
                    {item.mode === 'exam' ? t('Mode Ujian', 'Exam Mode') : t('Mode Latihan', 'Practice Mode')}
                  </span>
                </div>
                <div className="mock-history-score">
                  {item.status === 'completed' && item.totalScore !== null
                    ? `${item.totalScore} / ${item.maxScore}`
                    : t('Berlangsung', 'In progress')}
                </div>
                <div
                  className={`mock-history-verdict${
                    item.passed === true ? ' is-pass' : item.passed === false ? ' is-fail' : ''
                  }`}
                >
                  {item.status === 'completed' ? (
                    item.passed ? (
                      <>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {t('Lulus', 'Pass')}
                      </>
                    ) : (
                      <>
                        <XCircle size={14} aria-hidden="true" />
                        {t('Belum Lulus', 'Not Passed')}
                      </>
                    )
                  ) : (
                    t('Belum selesai', 'Unfinished')
                  )}
                </div>
                <button type="button" className="secondary-button" onClick={() => onOpenHistory(item)}>
                  {item.status === 'completed' ? t('Lihat Laporan', 'View Report') : t('Lanjutkan', 'Resume')}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
