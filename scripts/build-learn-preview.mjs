import {readFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readInventory} from './read-learn-inventory.mjs';
import {compileFullGrammarV2,loadGrammarLessons,grammarSourceIdentity} from './grammar-v2.mjs';
import {attachGrammarV3Guides,attachN4GrammarV3Guides} from './grammar-v3.mjs';
import {attachVocabularyV2} from './vocabulary-v2.mjs';
import {enrichCoursePayload,unitLabsCounts} from './enrich-learn-course.mjs';
import {buildLexicon} from './build-lexicon.mjs';
import {buildN4} from './build-n4.mjs';
import {buildEnglishN5} from './learn-english.mjs';
import {buildReading} from './build-reading.mjs';
import {buildListening} from './build-listening.mjs';
import {buildMock} from './build-mock-exam.mjs';

/** Local authoring output only; never overwrites the reviewed installation resource. */
export async function buildLearnPreview(outputRoot='.obo-preview'){
 await buildLexicon(outputRoot,{draft:true});
 const inventory=await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx');
 const lessons=await loadGrammarLessons(),identity=await grammarSourceIdentity();
 const course=await compileFullGrammarV2(inventory,lessons,{
  method:'Pratinjau lokal dari sumber terbaru; perubahan belum ditinjau editorial.',
  status:'draft',nativeHumanReviewed:false,contentSha256:identity.contentSha256,
 });
 await buildN4(outputRoot,{draft:true});
 const directory=path.join(outputRoot,'learn');
 await mkdir(directory,{recursive:true});
 const n4Filename=path.join(directory,'n4.json');
 const n4IdCourse=JSON.parse(await readFile(n4Filename,'utf8'));
 const {course:n4IdV3,attached:n4AttachedId}=await attachN4GrammarV3Guides(n4IdCourse,'id');
 await writeFile(n4Filename,JSON.stringify(enrichCoursePayload(n4IdV3,'n4','id')));
 const n4EnFilename=path.join(directory,'n4.en.json');
 const n4EnCourse=JSON.parse(await readFile(n4EnFilename,'utf8'));
 const {course:n4EnV3,attached:n4AttachedEn}=await attachN4GrammarV3Guides(n4EnCourse,'en');
 await writeFile(n4EnFilename,JSON.stringify(enrichCoursePayload(n4EnV3,'n4','en')));
 const n4LexIdFile=path.join(directory,'n4-lexicon.json');
 const n4LexId=JSON.parse(await readFile(n4LexIdFile,'utf8'));
 const {resource:n4LexIdV2,attached:n4VocabId}=await attachVocabularyV2(n4LexId,n4IdCourse,'n4','id');
 await writeFile(n4LexIdFile,JSON.stringify(n4LexIdV2));
 const n4LexEnFile=path.join(directory,'n4-lexicon.en.json');
 const n4LexEn=JSON.parse(await readFile(n4LexEnFile,'utf8'));
 const {resource:n4LexEnV2,attached:n4VocabEn}=await attachVocabularyV2(n4LexEn,n4EnCourse,'n4','en');
 await writeFile(n4LexEnFile,JSON.stringify(n4LexEnV2));
 const filename=path.join(directory,'n5.json');
 // Publish only after all structure, annotation and question validation succeeds.
 await writeFile(filename,JSON.stringify(course));
 await buildEnglishN5(outputRoot,{draft:true});
 const {course:courseIdV3,attached:attachedId}=await attachGrammarV3Guides(course,'id');
 await writeFile(filename,JSON.stringify(enrichCoursePayload(courseIdV3,'n5','id')));
 const enFilename=path.join(directory,'n5.en.json');
 const courseEn=JSON.parse(await readFile(enFilename,'utf8'));
 const {course:courseEnV3,attached:attachedEn}=await attachGrammarV3Guides(courseEn,'en');
 await writeFile(enFilename,JSON.stringify(enrichCoursePayload(courseEnV3,'n5','en')));
 const n5LexIdFile=path.join(directory,'n5-lexicon.json');
 const n5LexId=JSON.parse(await readFile(n5LexIdFile,'utf8'));
 const {resource:n5LexIdV2,attached:n5VocabId}=await attachVocabularyV2(n5LexId,inventory,'n5','id');
 await writeFile(n5LexIdFile,JSON.stringify(n5LexIdV2));
 const n5LexEnFile=path.join(directory,'n5-lexicon.en.json');
 const n5LexEn=JSON.parse(await readFile(n5LexEnFile,'utf8'));
 const {resource:n5LexEnV2,attached:n5VocabEn}=await attachVocabularyV2(n5LexEn,inventory,'n5','en');
 await writeFile(n5LexEnFile,JSON.stringify(n5LexEnV2));
 await buildReading(outputRoot);
 await buildListening(outputRoot);
 await buildMock(outputRoot);
 const labs=unitLabsCounts();
 console.log(`Pratinjau lokal Learn: ${course.objectives.length} materi dari sumber terbaru (N5 grammar-v3: ${attachedId} ID / ${attachedEn} EN; N4 grammar-v3: ${n4AttachedId} ID / ${n4AttachedEn} EN; Vocab v2: N5 ${n5VocabId}/${n5VocabEn} · N4 ${n4VocabId}/${n4VocabEn}; Unit Labs: N5 ${labs.n5}/20 · N4 ${labs.n4}/20) -> ${filename}`);
 return filename;
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await buildLearnPreview();
