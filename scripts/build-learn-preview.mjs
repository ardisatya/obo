import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readInventory} from './read-learn-inventory.mjs';
import {compileCourse} from './learn-content.mjs';
import {loadGrammarLessons,grammarSourceIdentity,GRAMMAR_CONTENT_VERSION} from './grammar-v2.mjs';
import {buildLexicon} from './build-lexicon.mjs';

/** Local authoring output only; never overwrites the reviewed installation resource. */
export async function buildLearnPreview(outputRoot='.obo-preview'){
 await buildLexicon(outputRoot,{draft:true});
 const inventory=await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx');
 const lessons=await loadGrammarLessons(),identity=await grammarSourceIdentity();
 const course=compileCourse(inventory,lessons,{
  method:'Pratinjau lokal dari sumber terbaru; perubahan belum ditinjau editorial.',
  status:'draft',nativeHumanReviewed:false,contentSha256:identity.contentSha256,
 },{version:GRAMMAR_CONTENT_VERSION});
 const directory=path.join(outputRoot,'learn');
 await mkdir(directory,{recursive:true});
 const filename=path.join(directory,'n5.json');
 // Publish only after all structure, annotation and question validation succeeds.
 await writeFile(filename,JSON.stringify(course));
 console.log(`Pratinjau lokal Learn: ${course.objectives.length} materi dari sumber terbaru -> ${filename}`);
 return filename;
}

if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await buildLearnPreview();
