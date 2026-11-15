/** Records completed human/independent-agent evidence; this script does not perform review. */
import {readFile,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {grammarSourceIdentity,GRAMMAR_CONTENT_VERSION} from './grammar-v2.mjs';
import {verifyGrammarPublication} from './grammar-v2-publication.mjs';
import {readInventory} from './read-learn-inventory.mjs';
const hash=value=>createHash('sha256').update(value).digest('hex'),identity=await grammarSourceIdentity();
const sourceSha256=(await readInventory('resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx')).source.sha256;
const reports=[];for(const file of (await readdir('content/learn/grammar-v2')).filter(name=>/^review-[A-Za-z0-9-]+\.md$/u.test(name)).sort())reports.push({file,text:await readFile('content/learn/grammar-v2/'+file,'utf8')});
const approved=reports.filter(report=>/\*\*approved\b/iu.test(report.text));
const lessons=Object.fromEntries(Object.entries(identity.lessons).map(([id,semanticSha256])=>{
 const sourceSha256=identity.sources[`content/learn/grammar-v2/${id}.mjs`],baseSha256=identity.baseLessons[id];
 const report=approved.find(report=>[id,semanticSha256,sourceSha256,baseSha256].every(value=>report.text.includes(value)));
 if(!report)throw Error('Missing actual exact-source independent review: '+id);
 return [id,{semanticSha256,sourceSha256,baseSha256,reportFile:report.file,reportSha256:hash(report.text)}];
}));
const pipeline=approved.find(report=>report.text.includes(identity.pipeline));if(!pipeline)throw Error('Missing current independent pipeline review.');
const approval={status:'approved',reviewerType:'independent-agent',nativeHumanReviewed:false,reviewedAt:new Date().toISOString().slice(0,10),contentVersion:GRAMMAR_CONTENT_VERSION,sourceSha256,baseContentSha256:identity.base,lessons,pipeline:{sha256:identity.pipeline,reportFile:pipeline.file,reportSha256:hash(pipeline.text)}};
await verifyGrammarPublication(identity,approval,sourceSha256);
await writeFile('content/learn/grammar-v2/editorial-review.json',JSON.stringify(approval,null,2)+'\n');
console.log(`Recorded actual independent review evidence for${Object.keys(lessons).length} grammar revisions and composition pipeline.`);
