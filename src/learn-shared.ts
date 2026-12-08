export type LearnLevel='N5'|'N4'|'N3'|'N2'|'N1';
export type LearnCourseId='jlpt-n5'|'jlpt-n4'|'jlpt-n3';
export const courseLevel=(courseId:LearnCourseId):'N5'|'N4'|'N3'=>courseId==='jlpt-n3'?'N3':courseId==='jlpt-n4'?'N4':'N5';
export type LearnLanguage='id'|'en';
export type LearnOption={id:string;text:string};
export type LearnQuestionKind='mcq'|'star-order'|'cloze'|'production';
export type StarOrderPublic={before:string;after:string;starSlot:0|1|2|3;translation?:string};
export type ClozeSegment=string|{blank:number};
export type ClozePassage={id:string;title?:string;segments:ClozeSegment[]};
export type ClozeQuestionPublic={passage:ClozePassage;blank:number};
export type ProductionMode='cued-completion'|'dialogue-response';
export type ProductionTemplatePart={before:string;after:string};
export type ProductionPublic={
 mode:ProductionMode;
 dialogue?:{speaker:string;text:string}[];
 template:ProductionTemplatePart[];
 cues:string[];
 hint?:string;
};
export type ProductionTrap={patterns:string[];feedback:string};
export type ProductionKey=ProductionPublic & {accepted:string[][];sample:string;traps?:ProductionTrap[]};
export type LearnQuestion={
 id:string;prompt:string;stem:string;options:LearnOption[];
 kind?:LearnQuestionKind;
 targetText?:string;
 starOrder?:StarOrderPublic;
 cloze?:ClozeQuestionPublic;
 production?:ProductionPublic;
 skill?:'form'|'meaning'|'application'|'context'|'nuance'|'correction'|'exam';
 hideFurigana?:boolean;promptLanguage?:LearnLanguage;contextScale?:ParallelScaleGuide;
};

// Older snapshots identify pronunciation questions by their prompt.
const readingPrompts=[
 /\b(?:apa(?:kah)?|pilih(?:lah)?|tentukan|perbaiki(?:lah)?|tulis(?:lah|kan)?)\s+(?:bacaan|cara\s+baca|pelafalan|perbaikan\s+bacaan)/iu,
 /\bbagaimana\b[^.!?\n]*\b(?:membacanya|membaca|dibaca|cara\s+baca(?:nya)?)\b/iu,
 /\b(?:bacaan|pelafalan)\s+yang\s+(?:benar|tepat)\b/iu,
 /\b(?:what is|choose|select|which|correct)\s+(?:the\s+)?(?:correct\s+)?(?:reading|pronunciation)\b|\bhow\s+(?:is|are)\b[^.!?\n]*\b(?:read|pronounced)\b/iu,
];
export const isReadingPracticePrompt=(prompt:string)=>readingPrompts.some(pattern=>pattern.test(prompt));
/** Optional only for historical session snapshots authored before guided lessons. */
export type LearnQuestionKey=LearnQuestion & {
 correctOptionId:string;
 correctOrder?:string[];
 productionKey?:ProductionKey;
 explanation:string;
 optionFeedback?:Record<string,string>;
 objectiveId?:string;
};
export type LearnTeachingExample={kind:'sentence'|'dialogue'|'reading';context:string;ja:string;translation:string;note:string};
type TimeAspectPhase={ja:string;label:string;note:string};
export type TimeAspectGuide={
 heading:string;focus:number;phases:TimeAspectPhase[];
 meaningExample?:{ja:string;translation:string};
 comparison:{label:string;context?:string}[];comparisonFocus:0|1;
 change?:{worked:string;meaningNote:string;usageNote:string;usage:TimeAspectPhase[];forms:{base:string;formed:string;label:string;form:string;note:string}[]};
};
export type AbilityPlansGuide={
 meaningHeading:string;path:{label:string;text:string}[];meaningNote:string;
 formation:{lead:string;question:string;labels:string[];note:string};
 cases:{ja:string;label:string;translation:string}[];usageClue:string;
 comparison:{heading:string;lead:string;labels:[string,string]};
 summaryHeading:string;writingHeading:string;summaryCheck:string;
};
export type ParallelScaleGuide={title:string;unit:string;max:number;rows:{label:string;value:number;focus?:boolean}[]};
export type ComparisonQuantityGuide={
 scales:Record<string,ParallelScaleGuide>;mainScale:string;
 formationRows:{context:string;reference:string;subject:string;predicate:string;translation:string}[];
 uses:{heading:string;scale:string;ja:string;translation:string}[];
 practiceScales:Record<string,string>;
};
export type ClauseRoles={left:string;right:string};
export type ClausePair={left:string;right:string;translation?:string;roles?:ClauseRoles};
export type ClausePairGuide={
 headings:Record<'meaning'|'formation'|'examples'|'usage'|'practice'|'summary',string>;
 roles:ClauseRoles;meaning:ClausePair;
 forms:{label:string;base:string;past:string;result:string}[];
 examples:(ClausePair&{label:string})[];examplesNote:string;
 uses:(ClausePair&{label:string})[];comparison:(ClausePair&{label:string})[];writingHeading:string;
};
type WordChangeQuote={ja:string;translation:string};
export type WordChangeForm={label:string;base:string;stem:string;plain:string;polite:string;gloss:string};
export type WordChangeGuide={
 headings:Record<'meaning'|'formation'|'examples'|'usage'|'practice'|'summary',string>;
 meaning:WordChangeQuote;contextNote:string;
 highlights:{context:string[];focus:string[]};
 forms:WordChangeForm[];
 withObject:WordChangeQuote;withoutObject:WordChangeQuote;
 usageLabels?:[string,string];comparisonLabels?:[string,string];
 checklist:{label:string;note:string}[];summaryForm:number;
};
export type SourceTraceGuide={
 headings:Record<'meaning'|'formation'|'examples'|'usage'|'practice'|'summary',string>;
 marker:string;
 formLabels:string[];
 uses:{label:string;source:string;lead:string;clause:string;translation:string}[];
 practiceSources:Record<string,string>;
};
export type PolitenessExample={label:string;context:string;ja:string;translation:string};
export type PolitenessGuide={
 headings:Record<'meaning'|'formation'|'examples'|'usage'|'practice'|'summary',string>;
 tones:(PolitenessExample&{tone:'neutral'|'sky'|'mint';pattern:string;note:string})[];
 examples:PolitenessExample[];
 practiceCases:Record<string,{relationship:string;goal:string}>;
};
export type PassiveVoiceForm={group:string;base:string;plain:string;polite:string;past:string;meaning:string};
export type PassiveVoiceGuide={
 headings:Record<'meaning'|'formation'|'examples'|'usage'|'practice'|'summary',string>;
 forms:PassiveVoiceForm[];
 uses:{label:string;context:string;ja:string;translation:string}[];
 summaryForm:string;
};
export type GrammarGuideSlot={form:string;label:string;focus?:boolean};
export type GrammarGuideToken={ja:string;role:string;literal:string;focus?:boolean};
export type GrammarGuideTableRow={cells:string[];jaCols?:number[];badge?:{text:string;tone?:'neutral'|'sand'|'mint'}};
export type GrammarGuideTable={heading:string;headers:string[];rows:GrammarGuideTableRow[]};
export type GrammarGuideDialogueTurn={speaker:'A'|'B';ja:string;translation:string};
export type GrammarGuideTrap={kind:'error'|'boundary';badge:string;wrong:string;right?:string;reason:string;stacked?:boolean};
export type GrammarGuideClauseBridge={
 mode:'clause-bridge';
 leftLabel:string;
 leftJa:string;
 leftSub:string;
 bridgeJa:string;
 bridgeLabel:string;
 rightLabel:string;
 rightJa:string;
 rightSub:string;
};
export type GrammarGuidePerspective={
 mode:'perspective';
 actorRole:string;
 actorJa:string;
 actorSub:string;
 actionJa:string;
 actionLabel:string;
 targetRole:string;
 targetJa:string;
 targetSub:string;
};
export type GrammarGuideVisual=GrammarGuideClauseBridge|GrammarGuidePerspective;
export type GrammarGuideCompareColumn={label:string;tone?:'neutral'|'mint'|'sky'|'sand'};
export type GrammarGuideComparison=
 |{
   heading:string;
   leftLabel:string;
   rightLabel:string;
   rows:{aspect:string;left:string;right:string;ja?:boolean}[];
  }
 |{
   heading:string;
   columns:GrammarGuideCompareColumn[];
   rows:{aspect:string;cells:string[];ja?:boolean}[];
  };
export type GrammarGuideData={
 id:string;
 strandLabel:string;
 meaning:{
  heading:string;
  lead:string;
  paraphrase?:{
   label?:string;
   ja:string;
   translation:string;
  };
  beforeAfter?:{
   beforeLabel:string;
   beforeText:string;
   beforeIsJapanese?:boolean;
   beforeSub:string;
   afterLabel:string;
   afterJa:string;
   afterSub:string;
  };
  visual?:GrammarGuideVisual;
  breakdownTitle:string;
  tokens:GrammarGuideToken[];
  contextSignals?:string[];
 };
 formation:{
  heading:string;
  lead:string;
  chainTitle:string;
  chainKind:'transform'|'formula'|'compare';
  steps:GrammarGuideSlot[];
  workedParts?:string[];
  workedTranslation?:string;
  tables:GrammarGuideTable[];
  constraintNote?:string;
  qa?:GrammarGuideDialogueTurn[];
 };
 examples:{
  heading:string;
  lead:string;
  sentence:{label:string;ja:string;translation:string;note:string};
  dialogue:{label:string;turns:GrammarGuideDialogueTurn[];note:string};
  reading:{label:string;ja:string;translation:string;note:string};
  comparison:GrammarGuideComparison;
  traps:GrammarGuideTrap[];
 };
 writing:{
  heading:string;
  prompt:string;
  starter?:string;
  aids:{ja:string;meaning:string}[];
  placeholder:string;
  rubric:string[];
 };
 cheatSheet:{
  rules:{key:string;value:string;isJa?:boolean}[];
  exceptionTitle:string;
  exceptionBody:string;
  reminder:{ja:string;translation:string};
  relatedTitle:string;
  related:{ja:string;meaning:string;objectiveId?:string}[];
 };
 practiceLead:string;
};
export type LearnTeachingBase={
 goal:string;situation:string;meaning:string;
 guide?:GrammarGuideData;
 timeAspect?:TimeAspectGuide;
 abilityPlans?:AbilityPlansGuide;
 comparisonQuantity?:ComparisonQuantityGuide;
 clausePairs?:ClausePairGuide;
 wordChange?:WordChangeGuide;
 sourceTrace?:SourceTraceGuide;
 politeness?:PolitenessGuide;
 passiveVoice?:PassiveVoiceGuide;
 meaningSpotlight?:{heading:string;interpretation:string};
 formation:{steps:{from:string;to:string;note:string}[];rows:{base:string;formed:string;note:string}[];note:string};
 examples:LearnTeachingExample[];
 usage:{when:string;nuance:string};
 mistakes:{wrong:string;right:string;reason:string;kind?:'form'|'context'}[];
 contrast:{title:string;left:{ja:string;translation:string;note:string};right:{ja:string;translation:string;note:string};takeaway:string};
 summary:string[];production:{prompt:string;sample:string;translation:string;note:string};
};
export type GrammarVisual={kind:'position'|'focus'|'anatomy'|'formation'|'frame'|'timeline';caption:string;items:{label:string;form:string;description:string}[]};
export type DemonstrativePages={
 formation:{heading:string;pattern:string;rows:{use:string;ja:string;translation:string}[];explanation?:string;note:string};
 examples:{heading:string;sentence:{label:string;ja:string;translation:string};dialogue:{label:string;turns:{ja:string;translation:string}[];note:string};reading:{label:string;ja:string;translation:string}};
 usage:{heading:string;steps:string[];borderlineTitle:string;borderline:string};
 comparison:{heading:string;leftLabel:string;rightLabel:string;rows:{aspect:string;left:string;right:string}[];note?:string;mistakesHeading:string;mistakes:{wrong:string;right:string;reason:string;label?:string;context?:string;kind?:'form'|'context'|'alternative'}[]};
 practice:{heading:string;intro:string};
 summary:{heading:string;points:string[];production:{heading:string;prompt:string}};
};
export type ParticlePages=Omit<DemonstrativePages,'usage'> & {
 usage:{heading:string;steps:string[];borderlineTitle:string;cases:{ja:string;description:string}[];note:string};
 tutor?:ParticleTutor;
};
export type ParticleMeaningPage={layout:'particles';examples:{label:string;description:string;ja:string;translation:string}[];note:string};
export type VerbMeaningPage={layout:'verb-forms';parts:{form:string;label:string;note?:string}[];caption:string;example:{ja:string;translation:string}};
export type VerbFormationHeaders={verb:string;stem:string;result:string};
export type VerbPages=Omit<DemonstrativePages,'formation'> & {
 formation:{heading:string;pattern:string;headers?:VerbFormationHeaders;groups:{group:string;verb:string;stem:string;result:string}[];variants:{use:string;ja:string;translation:string}[];note:string};
 tutor?:VerbTutor;
};
/** Authored additions for the balanced tutor composition; old reference pages remain valid. */
export type BalancedTutor={
 meaning:{explanation:string;conclusion:string;note:{heading:string;body:string}};
 examples:{intro:string;sentenceNote:string;readingNote:string;sentenceContext?:string;dialogueContext?:string;readingContext?:string};
 usage:{intro:string;titles:string[];examplesHeading:string;context?:string;examples:{label:string;ja:string;translation:string}[]};
 comparison:{intro:string;closing?:string;context?:string;closingHeading?:string;closingExamples?:{ja:string;translation:string}[]};
 practice:{headings:{questionId:string;heading:string}[]};
 summary:{given:{ja:string;translation:string}[];rubric:string[];writingHint:string};
};
export type VerbTutor=BalancedTutor & {
 formation:{intro:string;worked:{form:string;label:string}[];translation:string;rowsHeading:string;headers?:VerbFormationHeaders;rows:{verb:string;stem:string;result:string}[];variantsHeading:string;noteHeading:string};
};
export type SentenceTutor=BalancedTutor & {
 formation:{intro:string;parts:{form:string;label:string}[];worked:{parts:string[];translation:string};rowsHeading:string;typeNote:string;questionHeading:string;turns:{label:string;ja:string;translation:string}[];noteHeading:string};
};
export type TutorFrameFormation=Omit<SentenceTutor['formation'],'typeNote'> & {typeNote?:string;answerNote?:string;questionContext?:string;typeHeading?:string;headers?:{type:string;example:string;translation:string}};
export type TutorFrameMeaning=BalancedTutor['meaning'] & {example:{ja:string;translation:string};contrast:{heading:string;body:string}};
export type ParticleTutor=Omit<BalancedTutor,'meaning'> & {
 meaning?:TutorFrameMeaning;
 formation?:TutorFrameFormation;
 summary:BalancedTutor['summary'] & {reminder:{ja:string;translation:string}};
};
export type SentencePages=DemonstrativePages & {tutor?:SentenceTutor};
export type FrameTutor=Omit<BalancedTutor,'meaning'> & {meaning:TutorFrameMeaning;formation:TutorFrameFormation};
export type AdjectivePages=DemonstrativePages & {tutor:FrameTutor};
export type DemonstrativeReferencePages=DemonstrativePages & {tutor?:FrameTutor};
export type TimeCounterTutor=Omit<BalancedTutor,'meaning'> & {
 meaning:TutorFrameMeaning & {timeline:{start:{ja:string;translation:string};duration:{ja:string;translation:string};end:{ja:string;translation:string}}};
 formation:{intro:string;frames:{heading:string;base:string;marker:string;example:{base:string;marker:string};translation:string}[];rowsHeading:string;headers:{type:string;example:string;translation:string};noteHeading:string;closing:string};
 summary:BalancedTutor['summary'] & {reminder:{ja:string;translation:string}};
};
export type TimeCounterPages=DemonstrativePages & {tutor:TimeCounterTutor};
export type LearnTeaching=LearnTeachingBase & ({version?:1}|{
 version:2;
 concept:{heading:string;definition:string;indonesianContrast:string;visual:GrammarVisual};
 meaningPage?:{layout:'demonstratives'|'sentence-patterns'|'adjectives'|'time-counters';example:{ja:string;translation:string}}|ParticleMeaningPage|VerbMeaningPage;
 demonstrativePages?:DemonstrativeReferencePages;
 particlePages?:ParticlePages;
 verbPages?:VerbPages;
 sentencePages?:SentencePages;
 adjectivePages?:AdjectivePages;
 timeCounterPages?:TimeCounterPages;
 decisions:{steps:string[];borderline:{situation:string;choice:string;reason:string}};
 comparison:{title:string;leftLabel:string;rightLabel:string;rows:{aspect:string;left:string;right:string}[]};
 production:LearnTeachingBase['production'] & {given:string[];rubric:string[]};
});
export type LearnObjective={id:string;unitId:string;pattern:string;objectiveEn:string;strand:string;track:'core'|'bridge';prerequisite:string;title:string;formation:string;explanation:string;pitfalls:string[];examples:{ja:string;translation:string}[];teaching:LearnTeaching;questions:LearnQuestionKey[]};
export type LearnWord={id:string;unitId:string;term:string;reading:string;meaningEn:string;readingPolicy:string;otherKanji:string};
export type LearnKanji={id:string;unitId:string;character:string;meaningEn:string;on:string;kun:string;example:string;reading:string;reference:string;note:string};
export type LearnUnit={id:string;titleJa:string;title:string;scenarioEn:string;grammarTarget:number;objectiveIds:string[];vocabularyIds:string[];kanjiIds:string[]};
export type LearnReview={id:string;title:string;unitIds:string[];questionIds:string[]};
export type LearnUnitReview={id:string;unitId:string;title:string;questions:LearnQuestionKey[]};
export type LearnUnitReviewSummary={id:string;unitId:string;title:string;questionCount:number};
export type ShunkanCard={
 id:string;
 objectiveId:string;
 pattern:string;
 context:string;
 prompt:string;
 wordHints:string[];
 answerJa:string;
 alternatives?:string[];
};
export type ShunkanDeck={
 unitId:string;
 title:string;
 subtitle:string;
 cards:ShunkanCard[];
};
export type MiniScenario={
 unitId:string;
 title:string;
 format:'chat'|'email'|'memo';
 partner:string;
 register:string;
 incoming:{speaker:string;ja:string;translation:string};
 missions:string[];
 starterFrame?:string;
 modelReply:{ja:string;translation:string;patternsUsed:string[]};
 rubric:string[];
};
export type LearnCourse={courseId:LearnCourseId;version:string;source:{file:string;sha256:string;note:string};editorial:{method:string;nativeHumanReviewed:boolean;status?:string;contentSha256?:string};units:LearnUnit[];objectives:LearnObjective[];vocabulary:LearnWord[];kanji:LearnKanji[];reviews:LearnReview[];unitReviews?:LearnUnitReview[];shunkan?:Record<string,ShunkanDeck>;scenarios?:Record<string,MiniScenario>;englishPracticePrompts?:Record<string,string>};
export type LearnPosition={unitId?:string;objectiveId?:string;reviewId?:string};
export type LearnScore={latest:number|null;best:number|null};
export type ObjectiveProgress=LearnScore & {read:boolean;completed:boolean};
export type LearnProgress={courseId:LearnCourseId;objectives:Record<string,ObjectiveProgress>;units:Record<string,{completed:number;total:number}>;reviews:Record<string,LearnScore & {completed:boolean}>;unitReviews?:Record<string,LearnScore & {completed:boolean}>;completed:number;total:number;complete:boolean;position:LearnPosition|null};
export type LearnCatalog={courseId:LearnCourseId;version:string;source:LearnCourse['source'];editorial:LearnCourse['editorial'];levels:{id:LearnLevel;available:boolean}[];units:LearnUnit[];reviews:LearnReview[];unitReviews?:LearnUnitReviewSummary[];progress:LearnProgress};
export type LearnUnitDetail={unit:LearnUnit;objectives:Pick<LearnObjective,'id'|'title'|'pattern'|'track'|'prerequisite'>[];vocabulary:LearnWord[];kanji:LearnKanji[];unitReview?:LearnUnitReviewSummary;shunkan?:ShunkanDeck;scenario?:MiniScenario};
export type LearnUnitPreview={unit:LearnUnit;current:Pick<LearnObjective,'id'|'title'|'pattern'|'explanation'> & {example:LearnObjective['examples'][number]|null;completed:boolean;read:boolean}};
export type LearnLesson=Omit<LearnObjective,'questions'> & {questionCount:number;previousId:string|null;nextId:string|null;unitReview?:LearnUnitReviewSummary};
export type ProductionDiffState='match'|'wrong'|'missing'|'extra';
export type ProductionDiffSegment={text:string;state:ProductionDiffState;expected?:string};
export type ProductionDiff={expectedPattern:string;expectedSurface:string;segments:ProductionDiffSegment[]};
export type LearnFeedback={
 questionId:string;optionId:string;correct:boolean;correctOptionId:string;explanation:string;
 objectiveId?:string;objectiveTitle?:string;
 orderedOptionIds?:string[];correctOrder?:string[];starOrderTranslation?:string;
 submittedInputs?:string[];sampleAnswer?:string;productionDiffs?:ProductionDiff[];acceptedPatterns?:string[][];
};
export type LearnPractice={id:string;contextId:string;title:string;questions:LearnQuestion[];answers:LearnFeedback[];completed:boolean;score:number|null;language?:LearnLanguage;retryLanguage?:LearnLanguage};
export type LearnAnswerPayload={optionId?:string;orderedOptionIds?:string[];inputs?:string[]};
export type LearnAnswerInput=LearnAnswerPayload & {sessionId:string;questionId:string;submissionId:string;courseId?:LearnCourseId};
export type GrammarExplanationInput={courseId:LearnCourseId;objectiveId:string};
export type GenerateGrammarExplanationInput=GrammarExplanationInput & {requestId:string};
type GrammarExplanationExample={ja:string;translation:string;note:string};
export type GrammarExplanationContent={
 usage:string;
 examples:[GrammarExplanationExample,GrammarExplanationExample];
 correction:{kind:'form'|'context';before:string;after:string;reason:string};
};
export type GrammarExplanation={content:GrammarExplanationContent;model:string;createdAt:string;stale:boolean};
export type CheckWritingInput={courseId:LearnCourseId;objectiveId:string;sentence:string;requestId:string};
export type WritingCheckVerdict='natural'|'close'|'needs-work';
export type WritingCheckResult={verdict:WritingCheckVerdict;naturalJa:string;feedback:string;model:string};
export type EvaluateScenarioInput={courseId:LearnCourseId;unitId:string;reply:string;requestId:string};
export type ScenarioEvalResult={
 missions:{mission:string;met:boolean}[];
 registerNote:string;
 patternsUsed:string[];
 naturalReplyJa:string;
 feedback:string;
 model:string;
};
export type GrammarAudioRole='narrator'|'male'|'female';
export type GrammarAudioInput={courseId:LearnCourseId;objectiveId:string;slotId:string;role:GrammarAudioRole;text:string;speed?:number};
export type GrammarAudioResult=
 |{available:true;mimeType:string;dataBase64:string;source:'bundled'|'cache'|'elevenlabs'|'voicevox'|'openai'}
 |{available:false;reason:string;plainText:string;role:GrammarAudioRole};
export type LearnApi={
 courses():Promise<LearnCourseId[]>;
 catalog(courseId?:LearnCourseId):Promise<LearnCatalog>;
 unit(courseId:string|undefined,unitId:string):Promise<LearnUnitDetail>;
 previewUnit(courseId:string|undefined,unitId:string):Promise<LearnUnitPreview>;
 lesson(courseId:string|undefined,objectiveId:string):Promise<LearnLesson>;
 previewLesson(courseId:string|undefined,objectiveId:string):Promise<LearnLesson>;
 grammarExplanation(input:GrammarExplanationInput):Promise<GrammarExplanation|null>;
 generateGrammarExplanation(input:GenerateGrammarExplanationInput):Promise<GrammarExplanation>;
 checkWriting(input:CheckWritingInput):Promise<WritingCheckResult>;
 evaluateScenario(input:EvaluateScenarioInput):Promise<ScenarioEvalResult>;
 grammarAudio(input:GrammarAudioInput):Promise<GrammarAudioResult>;
 progress(courseId?:string):Promise<LearnProgress>;
 markRead(courseId:string|undefined,objectiveId:string):Promise<LearnProgress>;
 startPractice(courseId:string|undefined,contextId:string,fresh?:boolean):Promise<LearnPractice>;
 practice(sessionId:string,courseId?:LearnCourseId):Promise<LearnPractice>;
 answer(input:LearnAnswerInput):Promise<{practice:LearnPractice;progress:LearnProgress}>;
};
