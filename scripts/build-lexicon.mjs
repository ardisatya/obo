import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readInventory} from './read-learn-inventory.mjs';
import {compileLexicon,LEXICON_VERSION} from './lexicon-content.mjs';
import authored,{authoredFiles,unitSources} from '../content/learn/lexicon/index.mjs';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export async function buildLexicon(outputRoot='resources',{draft=false}={}){
 const inventory=await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx');
 for(const source of unitSources){try{compileLexicon(inventory,source.authored);}catch(error){throw Error(source.file+': '+error.message);}}
 const resource=compileLexicon(inventory,authored),digest=createHash('sha256');
 for(const file of authoredFiles)digest.update(await readFile(file));
 const contentSha256=digest.digest('hex');
 let reviewedAt;
 if(!draft){const review=JSON.parse(await readFile('content/learn/lexicon/editorial-review.json','utf8'));
  if(review.status!=='approved'||review.reviewerType!=='independent-agent'||review.version!==LEXICON_VERSION||review.contentSha256!==contentSha256||review.sourceSha256!==inventory.source.sha256)throw Error('Review editorial harus menyetujui seluruh sumber Kosakata/Kanji saat ini.');
  const reportFile=review.reportFile??'review-u01.md';
  if(!/^review-u\d{2}(?:-u\d{2})?\.md$/.test(reportFile))throw Error('Nama laporan review lexicon tidak valid.');
  const report=await readFile(path.join('content/learn/lexicon',reportFile));
  if(review.reportSha256!==hash(report))throw Error('Laporan review editorial Kosakata/Kanji berubah.');
  reviewedAt=review.reviewedAt;
 }
 resource.editorial={status:draft?'draft':'approved',contentSha256,...(reviewedAt?{reviewedAt}:{})};
 await mkdir(path.join(outputRoot,'learn'),{recursive:true});await writeFile(path.join(outputRoot,'learn/n5-lexicon.json'),JSON.stringify(resource));
 console.log(`Learn Kosakata/Kanji: ${resource.items.length} materi, ${resource.items.flatMap(x=>x.questions).length} soal (${draft?'draft':'reviewed'}).`);
 return resource;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await buildLexicon();
