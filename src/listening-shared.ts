import type {LearnCourseId,LearnLanguage} from './learn-shared';
import type {ReadingGlossaryEntry,ReadingGrammarLink,ReadingUnitRange} from './reading-shared';

export type ListeningMondai='task'|'point'|'gist'|'utterance'|'response';
export type ListeningDifficulty='foundation'|'intermediate'|'advanced';
export type ListeningSpeakerRole='narrator'|'male'|'female';
export type ListeningMode='practice'|'exam';
export type ListeningTurnSection='intro'|'dialogue'|'question'|'choice';

export type ListeningTurn={
 id:string;
 role:ListeningSpeakerRole;
 section:ListeningTurnSection;
 choiceOptionId?:string;
 text:string;
 translation?:string;
 pauseAfterMs?:number;
};

export type ListeningSituationCard={
 place:string;
 speakerRole:string;
 listenerRole:string;
 description:string;
 descriptionTranslation?:string;
 illustration?:string;
};

export type ListeningOptionPublic={
 id:string;
 text?:string;
 audioTurnId?:string;
 visualId?:string;
};

export type ListeningOptionKey={
 id:string;
 text:string;
 audioTurnId?:string;
 visualId?:string;
};

export type ListeningQuestionPublic={
 id:string;
 mondai:ListeningMondai;
 prompt:string;
 promptTranslation?:string;
 situation?:ListeningSituationCard;
 turns:ListeningTurn[];
 options:ListeningOptionPublic[];
 audioOnlyOptions:boolean;
};

export type ListeningQuestionKey=Omit<ListeningQuestionPublic,'options'> & {
 options:ListeningOptionKey[];
 correctOptionId:string;
 evidenceTurnIds:string[];
 explanation:string;
 optionFeedback:Record<string,string>;
};

export type ListeningSetAuthored={
 id:string;
 courseId:LearnCourseId;
 mondai:ListeningMondai;
 difficulty?:ListeningDifficulty;
 audioSpeed?:number;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 glossary:ReadingGlossaryEntry[];
 grammarLinks:ReadingGrammarLink[];
 questions:ListeningQuestionKey[];
};

export type ListeningResource={
 version:string;
 courseId:LearnCourseId;
 language:LearnLanguage;
 sets:ListeningSetAuthored[];
};

export type ListeningSetProgress={
 completed:boolean;
 attempts:number;
 latestScore:number|null;
 bestPracticeScore:number|null;
 bestExamScore:number|null;
 activePracticeSessionId:string|null;
 activeExamSessionId:string|null;
};

export type ListeningSetSummary={
 id:string;
 courseId:LearnCourseId;
 mondai:ListeningMondai;
 difficulty?:ListeningDifficulty;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 questionCount:number;
 progress:ListeningSetProgress;
};

export type ListeningCatalog={
 courseId:LearnCourseId;
 completed:number;
 total:number;
 sets:ListeningSetSummary[];
};

export type ListeningFeedback={
 questionId:string;
 optionId:string;
 correct:boolean;
 correctOptionId:string;
 explanation:string;
 optionFeedback?:Record<string,string>;
 evidenceTurnIds:string[];
 revealedOptionTexts?:Record<string,string>;
};

export type ListeningSession={
 id:string;
 courseId:LearnCourseId;
 setId:string;
 mode:ListeningMode;
 mondai:ListeningMondai;
 audioSpeed?:number;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 glossary:ReadingGlossaryEntry[];
 grammarLinks:ReadingGrammarLink[];
 questions:ListeningQuestionPublic[];
 answers:ListeningFeedback[];
 draftSelections?:Record<string,string>;
 completed:boolean;
 score:number|null;
};

export type ListeningAnswerInput={
 sessionId:string;
 courseId?:LearnCourseId;
 questionId:string;
 optionId:string;
 submissionId:string;
};

export type ListeningExamSubmitInput={
 sessionId:string;
 courseId?:LearnCourseId;
 answers:{questionId:string;optionId:string;submissionId:string}[];
};

export type ListeningAudioInput={
 sessionId:string;
 courseId?:LearnCourseId;
 questionId:string;
 turnId:string;
 speed?:number;
};

export type ListeningAudioResult=
 |{available:true;mimeType:string;dataBase64:string;source:'bundled'|'cache'|'voicevox'|'elevenlabs'|'openai'}
 |{available:false;reason:string;plainText:string;role:ListeningSpeakerRole};

export type ListeningApi={
 catalog(courseId?:LearnCourseId):Promise<ListeningCatalog>;
 start(courseId:LearnCourseId,setId:string,mode:ListeningMode,fresh?:boolean):Promise<ListeningSession>;
 session(sessionId:string,courseId?:LearnCourseId):Promise<ListeningSession>;
 answer(input:ListeningAnswerInput):Promise<ListeningSession>;
 submitExam(input:ListeningExamSubmitInput):Promise<ListeningSession>;
 audio(input:ListeningAudioInput):Promise<ListeningAudioResult>;
};
