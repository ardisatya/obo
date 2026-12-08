import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { LearnCourseId } from '../src/learn-shared';
import type { ReadingCatalog, ReadingSession } from '../src/reading-shared';
import { defaultCourseId, preferredLanguage, type Register } from './learn-service';
import type { Store } from './store';

const STEM: Record<LearnCourseId, string> = { 'jlpt-n5': 'n5', 'jlpt-n4': 'n4', 'jlpt-n3': 'n3' };

function loadReadingFile(resourcePath: string, courseId: LearnCourseId, lang: 'id' | 'en'): any | null {
  const suffix = lang === 'en' ? '-en' : '';
  const file = path.join(resourcePath, 'learn', `reading-${STEM[courseId]}${suffix}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

export function registerReading(register: Register, store: Store, resourcePath: string) {
  const sessions = new Map<string, ReadingSession>();

  register('reading:catalog', (course: unknown): ReadingCatalog | null => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadReadingFile(resourcePath, courseId, lang) ?? loadReadingFile(resourcePath, courseId, 'id');
    if (!data) return null;
    const rawPassages: any[] = Array.isArray(data.passages) ? data.passages : [];
    return {
      courseId,
      passages: rawPassages.map((p) => ({
        id: String(p.id),
        title: String(p.title ?? p.id),
        titleJa: p.titleJa ? String(p.titleJa) : undefined,
        kind: p.kind ? String(p.kind) : undefined,
        unitRange: p.unitRange,
        questionCount: Array.isArray(p.questions) ? p.questions.length : 0,
      })),
    };
  });

  register('reading:start', (course: unknown, passageId: string, mode: 'practice' | 'exam' = 'practice'): ReadingSession => {
    const courseId = defaultCourseId.parse(course);
    const lang = preferredLanguage(store);
    const data = loadReadingFile(resourcePath, courseId, lang) ?? loadReadingFile(resourcePath, courseId, 'id');
    const passage = (data?.passages ?? []).find((p: any) => p.id === passageId);
    if (!passage) throw new Error('Bacaan tidak ditemukan.');
    const session: ReadingSession = {
      id: randomUUID(),
      passageId: passage.id,
      title: passage.title ?? passage.id,
      mode,
      body: passage.body ?? passage.text ?? '',
      glossary: passage.glossary ?? [],
      grammarLinks: passage.grammarLinks ?? [],
      questions: (passage.questions ?? []).map((q: any) => ({
        id: q.id,
        prompt: q.prompt,
        options: q.options ?? [],
        correctOptionId: q.correctOptionId,
        explanation: q.explanation,
      })),
      submitted: false,
    };
    sessions.set(session.id, session);
    return session;
  });

  register('reading:session', (sessionId: string) => {
    const s = sessions.get(sessionId);
    if (!s) throw new Error('Sesi tidak ditemukan.');
    return s;
  });

  register('reading:answer', (input: any) => {
    const s = sessions.get(String(input?.sessionId ?? ''));
    if (!s) throw new Error('Sesi tidak ditemukan.');
    const q = s.questions.find((item) => item.id === input?.questionId);
    if (q && input?.optionId) q.selectedOptionId = input.optionId;
    return s;
  });

  register('reading:submitExam', (input: any) => {
    const s = sessions.get(String(input?.sessionId ?? ''));
    if (!s) throw new Error('Sesi tidak ditemukan.');
    s.submitted = true;
    const correct = s.questions.filter((q) => q.selectedOptionId && q.selectedOptionId === q.correctOptionId).length;
    s.score = { correct, total: s.questions.length };
    return s;
  });
}
