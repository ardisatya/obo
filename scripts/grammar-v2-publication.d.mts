export function verifyGrammarPublication(identity:any,approval:any,sourceSha256:string,readReport?:(filename:string)=>Promise<string>):Promise<void>;
export function verifyOwnerGrammarPublication(identity:any,approval:any,sourceSha256:string,course:object,readReport?:(filename:string)=>Promise<string>):Promise<void>;
