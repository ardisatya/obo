export type LearnLevel='N5'|'N4'|'N3'|'N2'|'N1';
export type LearnOption={id:string;text:string};
export type LearnQuestion={id:string;prompt:string;stem:string;options:LearnOption[];skill?:'form'|'meaning'|'application'|'context'|'nuance'|'correction'|'exam'};
/** Optional only for historical session snapshots authored before guided lessons. */
export type LearnQuestionKey=LearnQuestion & {correctOptionId:string;explanation:string;optionFeedback?:Record<string,string>};
export type LearnTeachingExample={kind:'sentence'|'dialogue'|'reading';context:string;ja:string;translation:string;note:string};
export type LearnTeachingBase={
 goal:string;situation:string;meaning:string;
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
 comparison:{heading:string;leftLabel:string;rightLabel:string;rows:{aspect:string;left:string;right:string}[];note?:string;mistakesHeading:string;mistakes:{wrong:string;right:string;reason:string}[]};
 practice:{heading:string;intro:string};
 summary:{heading:string;points:string[];production:{heading:string;prompt:string}};
};
export type ParticlePages=Omit<DemonstrativePages,'usage'> & {
 usage:{heading:string;steps:string[];borderlineTitle:string;cases:{ja:string;description:string}[];note:string};
};
export type ParticleMeaningPage={layout:'particles';examples:{label:string;description:string;ja:string;translation:string}[];note:string};
export type VerbMeaningPage={layout:'verb-forms';parts:{form:string;label:string;note?:string}[];caption:string;example:{ja:string;translation:string}};
export type VerbPages=Omit<DemonstrativePages,'formation'> & {
 formation:{heading:string;pattern:string;groups:{group:string;verb:string;stem:string;result:string}[];variants:{use:string;ja:string;translation:string}[];note:string};
};
export type LearnTeaching=LearnTeachingBase & ({version?:1}|{
 version:2;
 concept:{heading:string;definition:string;indonesianContrast:string;visual:GrammarVisual};
 meaningPage?:{layout:'demonstratives'|'sentence-patterns';example:{ja:string;translation:string}}|ParticleMeaningPage|VerbMeaningPage;
 demonstrativePages?:DemonstrativePages;
 particlePages?:ParticlePages;
 verbPages?:VerbPages;
 sentencePages?:DemonstrativePages;
 decisions:{steps:string[];borderline:{situation:string;choice:string;reason:string}};
 comparison:{title:string;leftLabel:string;rightLabel:string;rows:{aspect:string;left:string;right:string}[]};
 production:LearnTeachingBase['production'] & {given:string[];rubric:string[]};
});
export type LearnObjective={id:string;unitId:string;pattern:string;objectiveEn:string;strand:string;track:'core'|'bridge';prerequisite:string;title:string;formation:string;explanation:string;pitfalls:string[];examples:{ja:string;translation:string}[];teaching:LearnTeaching;questions:LearnQuestionKey[]};
export type LearnWord={id:string;unitId:string;term:string;reading:string;meaningEn:string;readingPolicy:string;otherKanji:string};
export type LearnKanji={id:string;unitId:string;character:string;meaningEn:string;on:string;kun:string;example:string;reading:string;reference:string;note:string};
export type LearnUnit={id:string;titleJa:string;title:string;scenarioEn:string;grammarTarget:number;objectiveIds:string[];vocabularyIds:string[];kanjiIds:string[]};
export type LearnReview={id:string;title:string;unitIds:string[];questionIds:string[]};
export type LearnCourse={courseId:string;version:string;source:{file:string;sha256:string;note:string};editorial:{method:string;nativeHumanReviewed:boolean};units:LearnUnit[];objectives:LearnObjective[];vocabulary:LearnWord[];kanji:LearnKanji[];reviews:LearnReview[]};
export type LearnPosition={unitId?:string;objectiveId?:string;reviewId?:string};
export type LearnScore={latest:number|null;best:number|null};
export type ObjectiveProgress=LearnScore & {read:boolean;completed:boolean};
export type LearnProgress={courseId:string;objectives:Record<string,ObjectiveProgress>;units:Record<string,{completed:number;total:number}>;reviews:Record<string,LearnScore & {completed:boolean}>;completed:number;total:number;complete:boolean;position:LearnPosition|null};
export type LearnCatalog={courseId:string;version:string;source:LearnCourse['source'];editorial:LearnCourse['editorial'];levels:{id:LearnLevel;available:boolean}[];units:LearnUnit[];reviews:LearnReview[];progress:LearnProgress};
export type LearnUnitDetail={unit:LearnUnit;objectives:Pick<LearnObjective,'id'|'title'|'pattern'|'track'|'prerequisite'>[];vocabulary:LearnWord[];kanji:LearnKanji[]};
export type LearnUnitPreview={unit:LearnUnit;current:Pick<LearnObjective,'id'|'title'|'pattern'|'explanation'> & {example:LearnObjective['examples'][number]|null;completed:boolean;read:boolean}};
export type LearnLesson=Omit<LearnObjective,'questions'> & {questionCount:number;previousId:string|null;nextId:string|null};
export type LearnFeedback={questionId:string;optionId:string;correct:boolean;correctOptionId:string;explanation:string};
export type LearnPractice={id:string;contextId:string;title:string;questions:LearnQuestion[];answers:LearnFeedback[];completed:boolean;score:number|null};
export type LearnApi={
 catalog():Promise<LearnCatalog>;
 unit(courseId:string,unitId:string):Promise<LearnUnitDetail>;
 previewUnit(courseId:string,unitId:string):Promise<LearnUnitPreview>;
 lesson(courseId:string,objectiveId:string):Promise<LearnLesson>;
 previewLesson(courseId:string,objectiveId:string):Promise<LearnLesson>;
 progress(courseId:string):Promise<LearnProgress>;
 markRead(courseId:string,objectiveId:string):Promise<LearnProgress>;
 startPractice(courseId:string,contextId:string,fresh?:boolean):Promise<LearnPractice>;
 answer(input:{sessionId:string;questionId:string;optionId:string;submissionId:string}):Promise<{practice:LearnPractice;progress:LearnProgress}>;
};
