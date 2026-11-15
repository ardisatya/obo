export function validateAnnotated(text:string,label:string):void;
export function validateTeaching(teaching:unknown,id:string):void;
export function compileCourse(inventory:any,lessons:any[],editorial:any,options?:{version?:string}):import('../src/learn-shared').LearnCourse;
export const LEARN_CONTENT_VERSION:'1.1.2';
