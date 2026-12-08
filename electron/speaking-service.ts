import type { Register } from './learn-service';
import type { Store } from './store';
import type { VoiceConfig } from './voice-service';

export type SpeakingCredentials = {
  key: string;
  model: string;
  voice: VoiceConfig;
};

export function registerSpeaking(
  _register: Register,
  _store: Store,
  _resourcePath: string,
  _deps: {
    credentials: () => Promise<SpeakingCredentials>;
    controllers: Map<string, AbortController>;
  }
) {
  return {
    cancelPending() {
      // no-op
    },
    cancelAll() {
      // no-op
    },
  };
}
