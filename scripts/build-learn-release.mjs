import {spawnSync} from 'node:child_process';
import {access,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {readInventory} from './read-learn-inventory.mjs';
import {attachGrammarV3Guides,attachN4GrammarV3Guides} from './grammar-v3.mjs';
import {attachVocabularyV2} from './vocabulary-v2.mjs';
import {enrichCoursePayload,unitLabsCounts} from './enrich-learn-course.mjs';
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

 // Enrich staged release courses with Grammar v3, 392 star-order translations, 40/40 Unit Labs, and Vocabulary v2.
 const learnDir=path.join(stage,'learn');
 const n5Inventory=await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx');

 const n5IdFile=path.join(learnDir,'n5.json');
 const n5IdBase=JSON.parse(await readFile(n5IdFile,'utf8'));
 const {course:n5IdV3,attached:n5V3Id}=await attachGrammarV3Guides(n5IdBase,'id');
 await writeFile(n5IdFile,JSON.stringify(enrichCoursePayload(n5IdV3,'n5','id')));

 const n5EnFile=path.join(learnDir,'n5.en.json');
 const n5EnBase=JSON.parse(await readFile(n5EnFile,'utf8'));
 const {course:n5EnV3,attached:n5V3En}=await attachGrammarV3Guides(n5EnBase,'en');
 await writeFile(n5EnFile,JSON.stringify(enrichCoursePayload(n5EnV3,'n5','en')));

 const n4IdFile=path.join(learnDir,'n4.json');
 const n4IdBase=JSON.parse(await readFile(n4IdFile,'utf8'));
 const {course:n4IdV3,attached:n4V3Id}=await attachN4GrammarV3Guides(n4IdBase,'id');
 await writeFile(n4IdFile,JSON.stringify(enrichCoursePayload(n4IdV3,'n4','id')));

 const n4EnFile=path.join(learnDir,'n4.en.json');
 const n4EnBase=JSON.parse(await readFile(n4EnFile,'utf8'));
 const {course:n4EnV3,attached:n4V3En}=await attachN4GrammarV3Guides(n4EnBase,'en');
 await writeFile(n4EnFile,JSON.stringify(enrichCoursePayload(n4EnV3,'n4','en')));

 const n5LexIdFile=path.join(learnDir,'n5-lexicon.json');
 const n5LexId=JSON.parse(await readFile(n5LexIdFile,'utf8'));
 const {resource:n5LexIdV2,attached:n5VocabId}=await attachVocabularyV2(n5LexId,n5Inventory,'n5','id');
 await writeFile(n5LexIdFile,JSON.stringify(n5LexIdV2));

 const n5LexEnFile=path.join(learnDir,'n5-lexicon.en.json');
 const n5LexEn=JSON.parse(await readFile(n5LexEnFile,'utf8'));
 const {resource:n5LexEnV2,attached:n5VocabEn}=await attachVocabularyV2(n5LexEn,n5Inventory,'n5','en');
 await writeFile(n5LexEnFile,JSON.stringify(n5LexEnV2));

 const n4LexIdFile=path.join(learnDir,'n4-lexicon.json');
 const n4LexId=JSON.parse(await readFile(n4LexIdFile,'utf8'));
 const {resource:n4LexIdV2,attached:n4VocabId}=await attachVocabularyV2(n4LexId,n4IdBase,'n4','id');
 await writeFile(n4LexIdFile,JSON.stringify(n4LexIdV2));

 const n4LexEnFile=path.join(learnDir,'n4-lexicon.en.json');
 const n4LexEn=JSON.parse(await readFile(n4LexEnFile,'utf8'));
 const {resource:n4LexEnV2,attached:n4VocabEn}=await attachVocabularyV2(n4LexEn,n4EnBase,'n4','en');
 await writeFile(n4LexEnFile,JSON.stringify(n4LexEnV2));

 const labs=unitLabsCounts();
 console.log(`Release stage enriched: N5 grammar-v3 ${n5V3Id}/${n5V3En} · N4 grammar-v3 ${n4V3Id}/${n4V3En} · Vocab v2 N5 ${n5VocabId}/${n5VocabEn} · N4 ${n4VocabId}/${n4VocabEn} · Unit Labs N5 ${labs.n5}/20 · N4 ${labs.n4}/20`);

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
  const optionalAudioDirs=[];
  for(const dir of ['resources/learn/grammar/audio','resources/learn/vocabulary/audio']){
   try{await access(dir);optionalAudioDirs.push({from:dir,to:dir});}catch{}
  }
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
    ...optionalAudioDirs,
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
