import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {authoredFiles} from './learn-sources.mjs';
import {LEARN_CONTENT_VERSION} from './learn-content.mjs';
const files=['u01-u07','u08-u14','u15-u20'];
const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
const reports=await Promise.all(files.map(name=>readFile(`content/learn/n5/review-${name}.md`,'utf8')));
if(reports.some(report=>!report.includes('**approved**')))throw Error('Every independent editorial review must approve its complete range');
for(const [index,name] of files.entries()){
 const rangeHash=createHash('sha256').update(await readFile(`content/learn/n5/${name}.mjs`)).update(await readFile(`content/learn/n5/${name}-guides.mjs`)).digest('hex');
 if(!reports[index].includes(`Guided lessons${LEARN_CONTENT_VERSION}`)||!reports[index].includes(`Range SHA-256: ${rangeHash}`)||!reports[index].includes(`Source SHA-256: ${inventory.source.sha256}`))throw Error('Editorial approval must bind the exact guided range and workbook: '+name);
}
const hash=createHash('sha256');for(const file of authoredFiles)hash.update(await readFile(file));
await writeFile('content/learn/n5/editorial-review.json',JSON.stringify({status:'approved',reviewerType:'independent-agent',reviewedAt:new Date().toISOString().slice(0,10),nativeHumanReviewed:false,contentVersion:LEARN_CONTENT_VERSION,contentSha256:hash.digest('hex'),sourceSha256:inventory.source.sha256,reports:files.map((name,index)=>({file:`review-${name}.md`,sha256:createHash('sha256').update(reports[index]).digest('hex')}))},null,2)+'\n');
console.log('Recorded three actual independent-agent editorial approvals; no native-human certification.');
