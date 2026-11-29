import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readInventory} from './read-learn-inventory.mjs';
import {compileFullGrammarV2,loadGrammarLessons,grammarSourceIdentity} from './grammar-v2.mjs';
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
 const filename=path.join(directory,'n5.json');
 // Publish only after all structure, annotation and question validation succeeds.
 await writeFile(filename,JSON.stringify(course));
 await buildEnglishN5(outputRoot,{draft:true});
 await buildReading(outputRoot);
 await buildListening(outputRoot);
 await buildMock(outputRoot);
 console.log(`Pratinjau lokal Learn: ${course.objectives.length} materi dari sumber terbaru -> ${filename}`);
 return filename;
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await buildLearnPreview();
