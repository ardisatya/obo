import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { readInventory } from './read-learn-inventory.mjs';
import { compileCourse,LEARN_CONTENT_VERSION } from './learn-content.mjs';
import {loadAuthoredLessons,authoredFiles,lessonRanges} from './learn-sources.mjs';
import {compileFullGrammarV2,loadGrammarLessons,grammarSourceIdentity,GRAMMAR_CONTENT_VERSION} from './grammar-v2.mjs';
import {verifyGrammarPublication,verifyOwnerGrammarPublication} from './grammar-v2-publication.mjs';
const inventory=await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx');
const bytes=await Promise.all(authoredFiles.map(file=>readFile(file)));
const sha256=createHash('sha256');bytes.forEach(b=>sha256.update(b));const contentHash=sha256.digest('hex');
const review=JSON.parse(await readFile('content/learn/n5/editorial-review.json','utf8'));
if(review.contentSha256!==contentHash||review.sourceSha256!==inventory.source.sha256||review.contentVersion!==LEARN_CONTENT_VERSION||review.status!=='approved'||review.reviewerType!=='independent-agent')throw Error('Independent editorial review must approve the exact authored sources before bundling');
if(review.reports?.length!==3||lessonRanges.some(range=>!review.reports.some(report=>report.file===`review-${range}.md`)))throw Error('Every authored range requires an editorial report');
for(const report of review.reports){if(!/^review-u\d{2}-u\d{2}\.md$/.test(report.file))throw Error('Invalid review report');const text=await readFile('content/learn/n5/'+report.file);if(createHash('sha256').update(text).digest('hex')!==report.sha256)throw Error('Editorial report changed');}
// Building application shells does not publish draft lesson revisions. The
// reviewed legacy source gate above applies to both paths; v2 is explicit.
let lessons=await loadAuthoredLessons(),version=LEARN_CONTENT_VERSION;
let editorial={method:'Tinjauan editorial agen independen; belum ditinjau penutur asli manusia.',nativeHumanReviewed:false,contentSha256:contentHash,reviewedAt:review.reviewedAt};
let course;
if(process.argv.includes('--grammar-v2')){
 const identity=await grammarSourceIdentity();
 let revisionReview;
 try{revisionReview=JSON.parse(await readFile('content/learn/grammar-v2/editorial-review.json','utf8'));}
 catch(error){if(error.code==='ENOENT')throw Error('Independent editorial review is required before publishing Grammar v2.');throw error;}
 lessons=await loadGrammarLessons();version=GRAMMAR_CONTENT_VERSION;
 editorial={...editorial,contentSha256:identity.contentSha256,baseContentSha256:contentHash,reviewedAt:revisionReview.reviewedAt};
 if(revisionReview.reviewerType==='project-owner'){
  editorial={...editorial,status:'approved',method:'Persetujuan materi oleh pemilik proyek'};
  course=await compileFullGrammarV2(inventory,lessons,editorial);
  await verifyOwnerGrammarPublication(identity,revisionReview,inventory.source.sha256,course);
 }else{
  await verifyGrammarPublication(identity,revisionReview,inventory.source.sha256);
 }
}
course??=compileCourse(inventory,lessons,editorial,{version});
const outputRoot=process.argv.find(argument=>argument.startsWith('--output='))?.slice(9)||'resources';
const outputDirectory=path.join(outputRoot,'learn');
await mkdir(outputDirectory,{recursive:true});await writeFile(path.join(outputDirectory,'n5.json'),JSON.stringify(course));
console.log(`Learn N5: ${course.units.length} units, ${course.objectives.length} lessons, ${course.objectives.flatMap(o=>o.questions).length} questions, ${course.reviews.length} reviews. Source ${inventory.source.sha256}`);
