import type {LearnCourseId,LearnLanguage,LearnOption} from './learn-shared';

export type ReadingGenre='short'|'medium'|'info';
export type ReadingFormat='memo'|'email'|'notice'|'essay'|'story'|'flyer'|'schedule'|'article'|'column'|'letter'|'chat'|'guide';
export type ReadingMode='practice'|'exam';
export type ReadingQuestionSkill='detail'|'reference'|'inference'|'match'|'info-search';

export type ReadingSpan={id?:string;text:string};

export type ReadingParagraphBlock={
 type:'paragraph';
 id:string;
 spans:ReadingSpan[];
 translation?:string;
};

export type ReadingTableRow={
 id:string;
 cells:ReadingSpan[][];
 translation?:string;
};

export type ReadingTableBlock={
 type:'table';
 id:string;
 caption?:string;
 headers:string[];
 rows:ReadingTableRow[];
};

export type ReadingNoteItem={
 id:string;
 spans:ReadingSpan[];
 translation?:string;
};

export type ReadingNotesBlock={
 type:'notes';
 id:string;
 title?:string;
 items:ReadingNoteItem[];
};

export type ReadingBlock=ReadingParagraphBlock|ReadingTableBlock|ReadingNotesBlock;

export type ReadingDocumentHeader={
 badge?:string;
 title?:string;
 from?:string;
 to?:string;
 date?:string;
 subject?:string;
};

export type ReadingGlossaryEntry={term:string;reading:string;meaning:string};
export type ReadingGrammarLink={objectiveId:string;pattern:string;note:string};

export type ReadingQuestionPublic={
 id:string;
 skill:ReadingQuestionSkill;
 prompt:string;
 promptTranslation?:string;
 stem?:string;
 options:LearnOption[];
 underlineSpanIds?:string[];
};

export type ReadingQuestionKey=ReadingQuestionPublic & {
 correctOptionId:string;
 evidenceSpanIds:string[];
 explanation:string;
 optionFeedback:Record<string,string>;
};

export type ReadingUnitRange={from:string;to:string;label:string};

export type ReadingPassageAuthored={
 id:string;
 courseId:LearnCourseId;
 genre:ReadingGenre;
 format:ReadingFormat;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 documentHeader?:ReadingDocumentHeader;
 blocks:ReadingBlock[];
 glossary:ReadingGlossaryEntry[];
 grammarLinks:ReadingGrammarLink[];
 questions:ReadingQuestionKey[];
};

export type ReadingResource={
 version:string;
 courseId:LearnCourseId;
 language:LearnLanguage;
 passages:ReadingPassageAuthored[];
};

export type ReadingPassageProgress={
 completed:boolean;
 attempts:number;
 latestScore:number|null;
 bestPracticeScore:number|null;
 bestExamScore:number|null;
 activePracticeSessionId:string|null;
 activeExamSessionId:string|null;
};

export type ReadingPassageSummary={
 id:string;
 courseId:LearnCourseId;
 genre:ReadingGenre;
 format:ReadingFormat;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 questionCount:number;
 progress:ReadingPassageProgress;
};

export type ReadingCatalog={
 courseId:LearnCourseId;
 completed:number;
 total:number;
 passages:ReadingPassageSummary[];
};

export type ReadingFeedback={
 questionId:string;
 optionId:string;
 correct:boolean;
 correctOptionId:string;
 explanation:string;
 evidenceSpanIds:string[];
};

export type ReadingSession={
 id:string;
 courseId:LearnCourseId;
 passageId:string;
 mode:ReadingMode;
 genre:ReadingGenre;
 format:ReadingFormat;
 unitRange:ReadingUnitRange;
 title:string;
 subtitle:string;
 estimatedMinutes:number;
 documentHeader?:ReadingDocumentHeader;
 blocks:ReadingBlock[];
 glossary:ReadingGlossaryEntry[];
 grammarLinks:ReadingGrammarLink[];
 questions:ReadingQuestionPublic[];
 answers:ReadingFeedback[];
 completed:boolean;
 score:number|null;
};

export type ReadingAnswerInput={
 sessionId:string;
 courseId?:LearnCourseId;
 questionId:string;
 optionId:string;
 submissionId:string;
};

export type ReadingExamSubmitInput={
 sessionId:string;
 courseId?:LearnCourseId;
 answers:{questionId:string;optionId:string;submissionId:string}[];
};

export type ReadingApi={
 catalog(courseId?:LearnCourseId):Promise<ReadingCatalog>;
 start(courseId:LearnCourseId,passageId:string,mode:ReadingMode,fresh?:boolean):Promise<ReadingSession>;
 session(sessionId:string,courseId?:LearnCourseId):Promise<ReadingSession>;
 answer(input:ReadingAnswerInput):Promise<ReadingSession>;
 submitExam(input:ReadingExamSubmitInput):Promise<ReadingSession>;
};
