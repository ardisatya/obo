export const lessonRanges:string[];
export const authoredFiles:string[];
export function loadAuthoredLessons():Promise<import('../src/learn-shared').LearnObjective[]>;
