import type { AppLanguage } from '../shared';
import { courseLevel, type LearnCourseId } from '../learn-shared';
import type { ReadingGenre, ReadingPassageProgress } from '../reading-shared';
import type { ListeningMondai, ListeningSetProgress, ListeningSpeakerRole } from '../listening-shared';

export type ReadingGenreFilter = 'all' | ReadingGenre;
export type ListeningMondaiFilter = 'all' | ListeningMondai;

export const READING_GENRE_ORDER: ReadingGenre[] = ['short', 'medium', 'long', 'info'];
export const LISTENING_MONDAI_ORDER: ListeningMondai[] = ['task', 'point', 'gist', 'utterance', 'response'];

export function readingGenreLabel(genre: ReadingGenre, lang: AppLanguage): string {
  const map: Record<ReadingGenre, { id: string; en: string }> = {
    short: { id: 'Teks Pendek', en: 'Short Passage' },
    medium: { id: 'Teks Menengah', en: 'Medium Passage' },
    long: { id: 'Teks Panjang', en: 'Long Passage' },
    info: { id: 'Pencarian Informasi', en: 'Info Retrieval' },
  };
  return map[genre]?.[lang] ?? genre;
}

export function readingFormatLabel(format: string | undefined, lang: AppLanguage): string {
  if (!format) return '';
  const map: Record<string, { id: string; en: string }> = {
    email: { id: 'Email', en: 'Email' },
    notice: { id: 'Pengumuman', en: 'Notice' },
    memo: { id: 'Memo', en: 'Memo' },
    essay: { id: 'Esai', en: 'Essay' },
    article: { id: 'Artikel', en: 'Article' },
    story: { id: 'Cerita', en: 'Story' },
    flyer: { id: 'Pamflet', en: 'Flyer' },
    schedule: { id: 'Jadwal', en: 'Schedule' },
    guide: { id: 'Panduan', en: 'Guide' },
  };
  return map[format]?.[lang] ?? format;
}

export function listeningMondaiLabel(mondai: ListeningMondai, lang: AppLanguage, short = false): string {
  const full: Record<ListeningMondai, { id: string; en: string }> = {
    task: { id: 'Mondai 1 · Pemahaman Tugas', en: 'Mondai 1 · Task Comprehension' },
    point: { id: 'Mondai 2 · Poin Utama', en: 'Mondai 2 · Key Point' },
    gist: { id: 'Mondai 3 · Garis Besar', en: 'Mondai 3 · Summary / Gist' },
    utterance: { id: 'Mondai 4 · Ekspresi Tutur', en: 'Mondai 4 · Utterance Expressions' },
    response: { id: 'Mondai 5 · Respons Cepat', en: 'Mondai 5 · Quick Response' },
  };
  const compact: Record<ListeningMondai, { id: string; en: string }> = {
    task: { id: 'M1 Tugas', en: 'M1 Task' },
    point: { id: 'M2 Poin', en: 'M2 Key Point' },
    gist: { id: 'M3 Garis Besar', en: 'M3 Gist' },
    utterance: { id: 'M4 Tutur', en: 'M4 Utterance' },
    response: { id: 'M5 Respons', en: 'M5 Response' },
  };
  return (short ? compact : full)[mondai]?.[lang] ?? mondai;
}

export function listeningSpeakerLabel(role: ListeningSpeakerRole, lang: AppLanguage): string {
  const map: Record<ListeningSpeakerRole, { id: string; en: string }> = {
    narrator: { id: 'Narator', en: 'Narrator' },
    male: { id: 'Pria', en: 'Male' },
    female: { id: 'Wanita', en: 'Female' },
  };
  return map[role]?.[lang] ?? role;
}

export function stripFuriganaMarkup(text: string): string {
  return text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu, '$1').trim();
}

export function bestProgressScore(progress: ReadingPassageProgress | ListeningSetProgress | undefined): number | null {
  if (!progress) return null;
  const candidates = [progress.bestExamScore, progress.bestPracticeScore, progress.latestScore].filter(
    (v): v is number => typeof v === 'number'
  );
  if (!candidates.length) return null;
  return Math.max(...candidates);
}

export function formatOptionNumber(optionId: string, index: number): string {
  const numMap: Record<string, string> = { a: '1', b: '2', c: '3', d: '4' };
  return numMap[optionId.toLowerCase()] ?? String(index + 1);
}

export function findNextItemId<T extends { id: string }>(items: T[], currentId: string): string | null {
  const idx = items.findIndex((item) => item.id === currentId);
  if (idx < 0 || idx + 1 >= items.length) return null;
  return items[idx + 1].id;
}

export function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function glossaryDeckName(course: LearnCourseId, lang: AppLanguage): string {
  const level = courseLevel(course);
  return lang === 'en' ? `JLPT ${level} · Reading & Listening` : `JLPT ${level} · Membaca & Mendengarkan`;
}

export function isMatchingGlossaryDeck(deckName: string, course: LearnCourseId): boolean {
  const level = courseLevel(course);
  const normalized = deckName.trim().toLowerCase();
  return (
    normalized === `jlpt ${level} · membaca & mendengarkan`.toLowerCase() ||
    normalized === `jlpt ${level} · reading & listening`.toLowerCase()
  );
}

