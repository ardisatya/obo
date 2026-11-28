export type SpeakingStage = 'guided' | 'semi' | 'freetalk';
export type SpeakingLevel = 'N5' | 'N4' | 'N4-N3' | 'N3+';
export type SpeakingRegister = 'polite' | 'casual' | 'keigo';
export type TtsProvider = 'off' | 'voicevox' | 'elevenlabs' | 'openai';
export type SttProvider = 'off' | 'openai' | 'whisper-local';

export type SpeakingMission = {
  id: string;
  text: string;
  textEn: string;
};

export type SpeakingWarmupCard = {
  id: string;
  prompt: string;
  promptEn: string;
  patternHint: string;
  answerJa: string;
  answerKana: string;
  note: string;
  noteEn: string;
};

export type SpeakingScenario = {
  id: string;
  stage: SpeakingStage;
  level: SpeakingLevel;
  register: SpeakingRegister;
  title: string;
  titleEn: string;
  titleJa: string;
  summary: string;
  summaryEn: string;
  canDo: string;
  canDoEn: string;
  /** For guided N5: unit ID ('U01'..'U20') or cumulative review ('R01'..'R04'). */
  unitId?: string;
  objectiveIds?: string[];
  isCumulative?: boolean;
  /** For semi-open N4/N4-N3: theme identifier and label. */
  themeId?: string;
  themeTitle?: string;
  themeTitleEn?: string;
  /** Lawan bicara (partner persona details). */
  partnerName: string;
  partnerRole: string;
  partnerRoleEn: string;
  partnerVoiceStyle: string;
  opener: 'partner' | 'user';
  openingJa: string;
  openingKana: string;
  openingTranslation: string;
  openingTranslationEn: string;
  missions: SpeakingMission[];
  starterHints: { pattern: string; tip: string; tipEn: string }[];
  warmupCards: SpeakingWarmupCard[];
  audioFirstDefault: boolean;
  suggestedTurns: number;
};

export type SpeakingPersona = {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  register: SpeakingRegister;
  description: string;
  descriptionEn: string;
  voiceStyle: string;
  openingJa: string;
  openingKana: string;
  openingTranslation: string;
  openingTranslationEn: string;
  quickTopics: { id: string; title: string; titleEn: string; promptJa: string }[];
};

export type SpeakingThemeMeta = {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
};

export type SpeakingCatalog = {
  version: string;
  guided: SpeakingScenario[];
  themes: SpeakingThemeMeta[];
  semi: SpeakingScenario[];
  personas: SpeakingPersona[];
};

export type SpeakingHafalanTarget = {
  cardId: string;
  term: string;
  reading: string;
  meaning: string;
  deckId: string;
  deckName: string;
};

export type SpeakingBookContext = {
  bookId: string;
  bookTitle: string;
  chapterPath: string;
  chapterTitle: string;
  excerpt: string;
};

export type SpeakingSessionContext = {
  scenarioTitle: string;
  scenarioTitleEn: string;
  scenarioTitleJa: string;
  canDo: string;
  canDoEn: string;
  partnerName: string;
  partnerRole: string;
  partnerRoleEn: string;
  partnerVoiceStyle: string;
  missions: SpeakingMission[];
  completedMissionIds: string[];
  starterHints: { pattern: string; tip: string; tipEn: string }[];
  hafalanTargets: SpeakingHafalanTarget[];
  usedHafalanTerms: string[];
  bookContext?: SpeakingBookContext;
  customPrompt?: string;
  suggestedTurns: number;
  shouldWrapUp?: boolean;
};

export type SpeakingTurn = {
  id: string;
  sessionId: string;
  position: number;
  sender: 'partner' | 'user';
  text: string;
  reading: string;
  translation: string;
  inputMode: 'voice' | 'text' | 'system';
  usedTargets: string[];
  createdAt: string;
};

export type SpeakingReviewItem = {
  kind: 'correction' | 'naturalness' | 'praise';
  original: string;
  improved: string;
  improvedReading: string;
  explanation: string;
  saveSuggestion?: {
    term: string;
    reading: string;
    meaning: string;
  };
};

export type SpeakingCanDoSummary = {
  achieved: boolean;
  achievedCount: number;
  totalMissions: number;
  registerConsistent: boolean;
  registerNote: string;
  summary: string;
  strengths: string[];
};

export type SpeakingReview = {
  sessionId: string;
  model: string;
  language: 'id' | 'en';
  canDo: SpeakingCanDoSummary;
  items: SpeakingReviewItem[];
  recurringNotes: string[];
  createdAt: string;
};

export type SpeakingSessionSummary = {
  id: string;
  stage: SpeakingStage;
  scenarioId: string;
  level: SpeakingLevel;
  register: SpeakingRegister;
  title: string;
  status: 'active' | 'reviewed';
  round: number;
  parentSessionId: string | null;
  audioFirst: boolean;
  hintsUsed: number;
  translationsPeeked: number;
  textPeeked: number;
  turnCount: number;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};

export type SpeakingSessionDetail = SpeakingSessionSummary & {
  context: SpeakingSessionContext;
  turns: SpeakingTurn[];
  review: SpeakingReview | null;
};

export type SpeakingProgressEntry = {
  scenarioId: string;
  attempts: number;
  bestIndependent: boolean;
  lastCompletedAt: string | null;
  lastSessionId: string | null;
};

export type SpeakingCatalogResponse = {
  catalog: SpeakingCatalog;
  progress: Record<string, SpeakingProgressEntry>;
  recurringNotes: string[];
  recentSessions: SpeakingSessionSummary[];
};

export type StartSpeakingInput = {
  stage: SpeakingStage;
  scenarioId: string;
  level?: SpeakingLevel;
  register?: SpeakingRegister;
  hafalanCardIds?: string[];
  audioFirst?: boolean;
  customTopic?: string;
  customPartnerRole?: string;
  parentSessionId?: string;
};

export type StartBookSpeakingInput = {
  requestId: string;
  bookId: string;
  chapterPath: string;
  level: 'N4' | 'N4-N3';
  register: 'polite' | 'casual';
  hafalanCardIds?: string[];
};

export type SendSpeakingTurnInput = {
  requestId: string;
  sessionId: string;
  text: string;
  inputMode: 'voice' | 'text';
};

export type SpeakingPeekKind = 'hint' | 'translation' | 'text';

export type SpeakingAudioResult = {
  mimeType: string;
  dataBase64: string;
  provider: Exclude<TtsProvider, 'off'>;
  cached: boolean;
};

export type SpeakingVoiceTestResult = {
  ok: boolean;
  provider: string;
  message: string;
  speakers?: { id: number; name: string }[];
};

export type SpeakingApi = {
  catalog(): Promise<SpeakingCatalogResponse>;
  sessions(limit?: number): Promise<SpeakingSessionSummary[]>;
  session(id: string): Promise<SpeakingSessionDetail>;
  start(input: StartSpeakingInput): Promise<SpeakingSessionDetail>;
  startBook(input: StartBookSpeakingInput): Promise<SpeakingSessionDetail>;
  reply(input: SendSpeakingTurnInput): Promise<SpeakingSessionDetail>;
  review(input: { requestId: string; sessionId: string }): Promise<SpeakingSessionDetail>;
  repeat(sessionId: string): Promise<SpeakingSessionDetail>;
  peek(sessionId: string, kind: SpeakingPeekKind): Promise<SpeakingSessionDetail>;
  setAudioFirst(sessionId: string, audioFirst: boolean): Promise<SpeakingSessionDetail>;
  deleteSession(sessionId: string): Promise<void>;
  cancel(requestId: string): Promise<void>;
  hafalanCandidates(limit?: number): Promise<SpeakingHafalanTarget[]>;
  savePhrase(input: { deckId?: string; term: string; reading: string; meaning: string }): Promise<{ deckName: string; duplicate: boolean }>;
  tts(input: { requestId: string; text: string; style?: string; speed?: number }): Promise<SpeakingAudioResult>;
  stt(input: { requestId: string; audio: Uint8Array; mimeType: string }): Promise<{ text: string; provider: Exclude<SttProvider, 'off'> }>;
  testVoice(kind: 'tts' | 'stt'): Promise<SpeakingVoiceTestResult>;
};
