import type {ReadingResource} from '../src/reading-shared';
export declare const READING_CONTENT_VERSION:string;
export declare function compileReadingLevel(level:'n5'|'n4'):Promise<{id:ReadingResource;en:ReadingResource}>;
export declare function buildReading(outputRoot?:string):Promise<void>;
