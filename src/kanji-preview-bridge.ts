async function invoke<T>(operation: string, args: unknown[] = []): Promise<T> {
  const res = await fetch(`/api/obo/${encodeURIComponent(operation)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ args }),
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload?.error || `Request failed (${res.status})`);
  }
  return payload.result as T;
}

export function installKanjiPreviewBridge(): void {
  if (typeof window === 'undefined') return;
  window.obo = {
    lexicon: {
      catalog: (track, courseId = 'jlpt-n5') => invoke('lexicon:catalog', [track, courseId]),
      unit: (track, unitId, courseId = 'jlpt-n5') => invoke('lexicon:unit', [track, unitId, courseId]),
      position: (track, pos, courseId = 'jlpt-n5') => invoke('lexicon:position', [track, pos, courseId]),
      markRead: (track, itemIds, courseId = 'jlpt-n5') => invoke('lexicon:markRead', [track, itemIds, courseId]),
      start: (track, contextId, fresh = false, courseId = 'jlpt-n5') =>
        invoke('lexicon:start', [track, contextId, fresh, courseId]),
      practice: (practiceId, courseId = 'jlpt-n5') => invoke('lexicon:practice', [practiceId, courseId]),
      answer: input => invoke('lexicon:answer', [input]),
      search: (track, query, courseId = 'jlpt-n5') => invoke('lexicon:search', [track, query, courseId]),
      importToFlashcards: (track, itemIds, deckName, courseId = 'jlpt-n5') =>
        invoke('lexicon:importToFlashcards', [track, itemIds, deckName, courseId]),
      flashcards: () => invoke('lexicon:flashcards', []),
      overview: (track, courseId = 'jlpt-n5') => invoke('lexicon:overview', [track, courseId]),
      itemsByIds: (track, ids, courseId = 'jlpt-n5') => invoke('lexicon:itemsByIds', [track, ids, courseId]),
    },
  };
}
