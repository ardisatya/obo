import {spawnSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {buildLexicon} from './build-lexicon.mjs';
import {buildN4} from './build-n4.mjs';
import {buildEnglishN5} from './learn-english.mjs';
import {buildReading} from './build-reading.mjs';
import {buildListening} from './build-listening.mjs';
import {buildMock} from './build-mock-exam.mjs';

// Package only a fully reviewed set, staged outside the installed resource tree.
const prefix=path.resolve(os.tmpdir(),'obo-learn-release-');
const stage=await mkdtemp(prefix);
try{
 const grammar=spawnSync(process.execPath,['scripts/build-learn.mjs','--grammar-v2',`--output=${stage}`],{stdio:'inherit'});
 if(grammar.error)throw grammar.error;
 if(grammar.status!==0)throw Error('Grammar v2 review must pass before staging the release.');
 await buildLexicon(stage);
 await buildN4(stage);
 await buildEnglishN5(stage);
 await buildReading(stage);
 await buildListening(stage);
 await buildMock(stage);
 if(process.argv.includes('--dist')){
  const npmCli=process.env.npm_execpath;
  if(!npmCli)throw Error('Run npm run dist to build the Windows release.');
  const appBuild=spawnSync(process.execPath,[npmCli,'run','build:app'],{
   env:{...process.env,OBO_RELEASE_BUILD_DIR:stage},
   stdio:'inherit',
  });
  if(appBuild.error)throw appBuild.error;
  if(appBuild.status!==0)throw Error('Windows release application build failed.');
  const {version,build:baseConfig}=JSON.parse(await readFile('package.json','utf8'));
  const configFile=path.join(stage,'electron-builder.json');
  // Load a single configuration so electron-builder does not merge the default
  // resource copy with the reviewed one and write the same destinations twice.
  await writeFile(configFile,JSON.stringify({
   ...baseConfig,
   directories:{...baseConfig.directories,output:path.join('release',version)},
   files:[
    {from:path.join(stage,'dist'),to:'dist'},
    {from:path.join(stage,'dist-electron'),to:'dist-electron'},
    'package.json',
   ],
   extraResources:[
    {from:'resources',to:'resources',filter:['**/*','!syllabus/**','!content/**','!learn/**','!speaking/**','!**/.env*']},
    {from:path.join(stage,'learn'),to:'resources/learn'},
    {from:'resources/learn/listening/audio',to:'resources/learn/listening/audio'},
    {from:'resources/learn/mock/audio',to:'resources/learn/mock/audio'},
   ],
  }));
  const {build,Platform,Arch}=await import('electron-builder');
  await build({
   targets:Platform.WINDOWS.createTarget(['nsis'],Arch.x64),
   config:configFile,
   publish:'never',
  });
 }
}finally{
 if(path.dirname(stage)===path.dirname(prefix)&&stage.startsWith(prefix))await rm(stage,{recursive:true,force:true});
}
