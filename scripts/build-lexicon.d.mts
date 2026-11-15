import type {LexiconResource} from '../src/lexicon-shared';
export function buildLexicon(outputRoot?:string,options?:{draft?:boolean}):Promise<LexiconResource & {editorial:{status:string;contentSha256:string;reviewedAt?:string}}>;
