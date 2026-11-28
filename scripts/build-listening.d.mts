import type {ListeningResource} from '../src/listening-shared';
export declare const LISTENING_CONTENT_VERSION:string;
export declare function compileListeningLevel(level:'n5'|'n4'):Promise<{id:ListeningResource;en:ListeningResource}>;
export declare function buildListening(outputRoot?:string):Promise<void>;
