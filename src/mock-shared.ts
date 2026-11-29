import type {LearnCourseId,LearnLanguage} from './learn-shared';
import type {ReadingGlossaryEntry} from './reading-shared';
import type {ListeningAudioResult,ListeningMondai,ListeningSituationCard,ListeningTurn} from './listening-shared';

export type MockExamFormat='mini'|'full';
export type MockTimerMode='strict'|'pauseable';
export type MockSessionStatus='section_1'|'break_1'|'section_2'|'break_2'|'section_3'|'completed';

export type MockSubSkill=
 |'kanji-reading'
 |'orthography'
 |'context-vocab'
 |'paraphrase'
 |'word-usage'
 |'grammar-mcq'
 |'star-order'
 |'cloze'
 |'reading-short'
 |'reading-medium'
 |'reading-info'
 |'listening-task'
 |'listening-point'
 |'listening-utterance'
 |'listening-response';

export type MockQuestionKind='mcq'|'star-order'|'cloze'|'reading'|'listening';

export type MockOption={
 id:string;
 text:string;
 visualId?:string;
};

export type MockReadingSentence={id:string;ja:string;translation:string};
export type MockReadingBlock=
 |{type:'paragraph'|'bullet-list'|'notice-box';heading?:string;sentences:MockReadingSentence[]}
 |{type:'table';caption?:string;headers:string[];rows:{id:string;cells:string[];translation:string}[]};

export type MockReadingPassage={
 id:string;
 kind:'short'|'medium'|'info';
 title:string;
 documentLabel:string;
 header?:{from?:string;to?:string;date?:string;subject?:string};
 blocks:MockReadingBlock[];
 glossary:ReadingGlossaryEntry[];
 fullTranslation:string;
};

export type MockClozePassage={
 id:string;
 title:string;
 intro?:string;
 /** Uses 【1】..【4】 markers inline with Japanese text. */
 paragraphs:string[];
 fullTranslation:string;
};

export type MockStarOrderSpec={
 before:string;
 after:string;
 /** 0..3 index of the ★ position tested by JLPT. */
 starSlot:0|1|2|3;
};

export type MockQuestionBase={
 id:string;
 sectionIndex:0|1|2;
 kind:MockQuestionKind;
 subSkill:MockSubSkill;
 /** Section-internal display order (1-based). */
 number:number;
 /** Japanese prompt (can contain furigana annotations unless noFurigana is true). */
 prompt:string;
 /** Optional short instruction header shown above a Mondai group. */
 mondaiLabel?:string;
 /** Optional underlined target snippet inside prompt for kanji/vocab items. */
 underlinedTarget?:string;
 /** Forces kanji-only rendering without furigana (essential for kanji reading items). */
 noFurigana?:boolean;
 options:MockOption[];
 grammarObjectiveId?:string;
 /** Star-order payload when kind === 'star-order'. */
 starOrder?:MockStarOrderSpec;
 /** Cloze linkage when kind === 'cloze'. */
 clozePassageId?:string;
 blankNumber?:number;
 /** Reading linkage when kind === 'reading'. */
 readingPassageId?:string;
 /** Listening payload when kind === 'listening'. */
 listening?:{
  mondai:ListeningMondai;
  audioOnlyOptions?:boolean;
  situationCard?:ListeningSituationCard;
  turns:ListeningTurn[];
  glossary:ReadingGlossaryEntry[];
 };
};

export type MockQuestionKey=MockQuestionBase & {
 answerId:string;
 /** Exact 4-option ID sequence for star-order review display. */
 correctOrder?:string[];
 explanation:string;
 evidenceSentenceIds?:string[];
 evidenceTurnIds?:string[];
};

export type MockSectionMeta={
 index:0|1|2;
 code:'moji_goi'|'bunpou_dokkai'|'choukai';
 titleJa:string;
 title:string;
 description:string;
 durationSec:number;
 questionCount:number;
};

export type MockExamPack={
 id:string;
 courseId:LearnCourseId;
 format:MockExamFormat;
 title:string;
 subtitle:string;
 summary:string;
 totalDurationSec:number;
 passThreshold:number;
 langReadThreshold:number;
 listeningThreshold:number;
 sections:MockSectionMeta[];
 clozePassages:MockClozePassage[];
 readingPassages:MockReadingPassage[];
 questions:MockQuestionKey[];
};

export type MockResource={
 version:string;
 courseId:LearnCourseId;
 language:LearnLanguage;
 exams:MockExamPack[];
};

export type MockDraftEntry={
 optionId:string;
 orderedOptionIds?:string[];
};

export type MockSessionState={
 sectionRemainingSec:[number,number,number];
 sectionElapsedSec:[number,number,number];
 drafts:Record<string,MockDraftEntry>;
 flaggedIds:string[];
 listeningPlays:Record<string,number>;
 paused:boolean;
};

export type MockAnswerFeedback={
 questionId:string;
 sectionIndex:0|1|2;
 optionId:string;
 orderedOptionIds?:string[];
 correct:boolean;
 correctOptionId:string;
 correctOrder?:string[];
 explanation:string;
 evidenceSentenceIds?:string[];
 evidenceTurnIds?:string[];
 grammarObjectiveId?:string;
};

export type MockScoreReport={
 totalScore:number;
 passThreshold:number;
 langReadScore:number;
 langReadThreshold:number;
 listeningScore:number;
 listeningThreshold:number;
 passed:boolean;
 failReasons:('total'|'lang-read'|'listening')[];
 sectionStats:{sectionIndex:0|1|2;correct:number;total:number;timeUsedSec:number}[];
 subSkillStats:{skill:MockSubSkill;correct:number;total:number}[];
 weakGrammarIds:string[];
};

export type MockCatalogEntry={
 id:string;
 courseId:LearnCourseId;
 format:MockExamFormat;
 title:string;
 subtitle:string;
 summary:string;
 totalDurationSec:number;
 totalQuestions:number;
 passThreshold:number;
 langReadThreshold:number;
 listeningThreshold:number;
 sections:MockSectionMeta[];
 activeSessionId:string|null;
 activeStatus:MockSessionStatus|null;
 activeTimerMode:MockTimerMode|null;
 attempts:number;
 bestScore:number|null;
 latestScore:number|null;
 latestPassed:boolean|null;
 latestCompletedSessionId:string|null;
 latestCompletedAt:string|null;
};

export type MockCatalog={
 courseId:LearnCourseId;
 exams:MockCatalogEntry[];
};

export type MockHistoryItem={
 sessionId:string;
 examId:string;
 format:MockExamFormat;
 timerMode:MockTimerMode;
 totalScore:number;
 langReadScore:number;
 listeningScore:number;
 passed:boolean;
 completedAt:string;
};

/** Safe session payload sent to renderer: answer keys stay hidden until status === 'completed'. */
export type MockSession={
 id:string;
 courseId:LearnCourseId;
 examId:string;
 format:MockExamFormat;
 timerMode:MockTimerMode;
 status:MockSessionStatus;
 title:string;
 subtitle:string;
 passThreshold:number;
 langReadThreshold:number;
 listeningThreshold:number;
 sections:MockSectionMeta[];
 clozePassages:MockClozePassage[];
 readingPassages:MockReadingPassage[];
 questions:MockQuestionBase[];
 state:MockSessionState;
 /** Populated only when status === 'completed'. */
 answers:MockAnswerFeedback[];
 /** Populated only when status === 'completed'. */
 result:MockScoreReport|null;
 createdAt:string;
 updatedAt:string;
 completedAt:string|null;
};

export type MockSaveDraftInput={
 sessionId:string;
 courseId?:LearnCourseId;
 sectionIndex:0|1|2;
 remainingSec:number;
 elapsedSec:number;
 drafts:Record<string,MockDraftEntry>;
 flaggedIds:string[];
 listeningPlays:Record<string,number>;
 paused:boolean;
};

export type MockSubmitSectionInput={
 sessionId:string;
 courseId?:LearnCourseId;
 sectionIndex:0|1|2;
 remainingSec:number;
 elapsedSec:number;
 drafts:Record<string,MockDraftEntry>;
 listeningPlays?:Record<string,number>;
};

export type MockAudioInput={
 sessionId:string;
 courseId?:LearnCourseId;
 questionId:string;
 turnId:string;
 speed?:number;
};

export type MockApi={
 catalog(courseId?:LearnCourseId):Promise<MockCatalog>;
 start(input:{courseId?:LearnCourseId;examId:string;timerMode:MockTimerMode;fresh?:boolean}):Promise<MockSession>;
 session(sessionId:string,courseId?:LearnCourseId):Promise<MockSession>;
 history(examId:string,courseId?:LearnCourseId):Promise<MockHistoryItem[]>;
 saveDraft(input:MockSaveDraftInput):Promise<void>;
 submitSection(input:MockSubmitSectionInput):Promise<MockSession>;
 advanceBreak(sessionId:string,courseId?:LearnCourseId):Promise<MockSession>;
 audio(input:MockAudioInput):Promise<ListeningAudioResult>;
};
