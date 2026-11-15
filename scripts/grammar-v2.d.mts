import type {LearnObjective} from '../src/learn-shared';
export const GRAMMAR_CONTENT_VERSION:'1.2.0';
export const visualKinds:string[];
export function composeLessonV2(base:LearnObjective,patch:any):LearnObjective;
export function validateLessonV2(lesson:any):void;
export function loadGrammarLessons():Promise<LearnObjective[]>;
export function grammarSourceIdentity():Promise<{base:string;pipeline:string;sources:Record<string,string>;lessons:Record<string,string>;baseLessons:Record<string,string>;contentSha256:string}>;
