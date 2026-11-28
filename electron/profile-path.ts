import path from 'node:path';

type ProfileOptions={
  packaged:boolean;
  platform:NodeJS.Platform;
  executable:string;
  explicit?:string;
  development?:string;
};

export function resolveProfilePath({packaged,platform,executable,explicit,development}:ProfileOptions):string|undefined {
  if(!packaged&&development)return path.resolve(development);
  if(explicit)return path.resolve(explicit);
  if(packaged&&platform==='win32')return path.join(path.dirname(executable),'OboData');
}
