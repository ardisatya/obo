import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnCourseId } from '../src/learn-shared';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import type { Store } from './store';
import type { VoiceConfig } from './voice-service';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

function loadListeningFile(resourcePath: string, courseId: LearnCourseId, lang: 'id' | 'en'): any | null {
  const suffix = lang === 'en' ? '-en' : '';
  const file = path.join(resourcePath, 'learn', `listening-${STEM[courseId]}${suffix}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

export function registerListening(
  register: Register,
  store: Store,
  resourcePath: string,
  _dataPath: string,
  _voiceConfig: () => Promise<VoiceConfig>,
  _fallbackResourcePaths?: string[]
) {
  const sessions = new Map<string, any>();

  register('listening:catalog', (course: unknown) => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadListeningFile(resourcePath, courseId, lang) ?? loadListeningFile(resourcePath, courseId, 'id');
    if (!data) return null;
    const sets = Array.isArray(data.sets) ? data.sets : [];
    return {
      courseId,
      sets: sets.map((s: any) => ({
        id: s.id,
        title: s.title ?? s.id,
        kind: s.kind ?? 'task',
        questionCount: Array.isArray(s.questions) ? s.questions.length : 0,
      })),
    };
  });

  register('listening:start', (course: unknown, setId: string, mode: 'practice' | 'exam' = 'practice') => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadListeningFile(resourcePath, courseId, lang) ?? loadListeningFile(resourcePath, courseId, 'id');
    const set = (data?.sets ?? []).find((s: any) => s.id === setId);
    if (!set) throw new Error('Sesi mendengarkan tidak ditemukan.');
    const session = { id: randomUUID(), setId, mode, title: set.title ?? setId, turns: set.turns ?? [], questions: set.questions ?? [], submitted: false };
    sessions.set(session.id, session);
    return session;
  });

  register('listening:session', (sessionId: string) => {
    const s = sessions.get(sessionId);
    if (!s) throw new Error('Sesi tidak ditemukan.');
    return s;
  });

  register('listening:answer', (input: any) => {
    const s = sessions.get(String(input?.sessionId ?? ''));
    if (!s) throw new Error('Sesi tidak ditemukan.');
    return s;
  });

  register('listening:submitExam', (input: any) => {
    const s = sessions.get(String(input?.sessionId ?? ''));
    if (!s) throw new Error('Sesi tidak ditemukan.');
    s.submitted = true;
    return s;
  });

  register('listening:audio', async () => ({ available: false, reason: 'Audio belum dikonfigurasi.', plainText: '', role: 'narrator' }));
}
