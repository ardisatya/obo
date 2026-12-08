export function useLearnTokenizerStatus(): { ready: boolean; loading: boolean; error: string } {
  return { ready: true, loading: false, error: '' };
}

export function retryLearnTokenizer(): void {
  // no-op fallback when client tokenizer runs synchronously
}

export function useLearnWords(text: string, enabled: boolean): { words: string[] | null; pending: boolean } {
  if (!enabled || !text) return { words: null, pending: false };
  return { words: null, pending: false };
}
