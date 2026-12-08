import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnCourseId } from '../src/learn-shared';
import type { MockCatalog } from '../src/mock-shared';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import type { Store } from './store';
import type { VoiceConfig } from './voice-service';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

function loadMockFile(resourcePath: string, courseId: LearnCourseId, lang: 'id' | 'en'): any | null {
  const suffix = lang === 'en' ? '-en' : '';
  const file = path.join(resourcePath, 'learn', `mock-${STEM[courseId]}${suffix}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

export function registerMock(
  register: Register,
  store: Store,
  resourcePath: string,
  _dataPath: string,
  _voiceConfig: () => Promise<VoiceConfig>,
  _fallbackResourcePaths?: string[]
) {
  const sessions = new Map<string, any>();

  register('mock:catalog', (course: unknown): MockCatalog | null => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadMockFile(resourcePath, courseId, lang) ?? loadMockFile(resourcePath, courseId, 'id');
    if (!data) return null;
    const exams: any[] = Array.isArray(data.exams) ? data.exams : data.id ? [data] : [];
    return {
      courseId,
      exams: exams.map((e) => ({
        id: String(e.id ?? 'mock-1'),
        title: String(e.title ?? 'Simulasi JLPT'),
        description: e.description ? String(e.description) : undefined,
        sections: Array.isArray(e.sections)
          ? e.sections.map((sec: any) => ({
              id: String(sec.id),
              title: String(sec.title ?? sec.id),
              minutes: Number(sec.minutes ?? 25),
              questionCount: Array.isArray(sec.questions) ? sec.questions.length : 0,
            }))
          : [],
      })),
    };
  });

  register('mock:history', () => []);
  register('mock:start', (input: any) => {
    const session = { id: randomUUID(), examId: String(input?.examId ?? 'mock-1'), startedAt: new Date().toISOString(), sectionIndex: 0 };
    sessions.set(session.id, session);
    return session;
  });
  register('mock:session', (sessionId: string) => sessions.get(sessionId) ?? null);
  register('mock:saveDraft', () => ({ ok: true }));
  register('mock:submitSection', (input: any) => sessions.get(String(input?.sessionId ?? '')) ?? { ok: true });
  register('mock:advanceBreak', (sessionId: string) => sessions.get(sessionId) ?? { ok: true });
  register('mock:audio', async () => ({ available: false, reason: 'Audio belum dikonfigurasi.', plainText: '', role: 'narrator' }));
}
