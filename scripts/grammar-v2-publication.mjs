import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {GRAMMAR_CONTENT_VERSION} from './grammar-v2.mjs';
const hash=value=>createHash('sha256').update(value).digest('hex');
const readGrammarReport=filename=>readFile('content/learn/grammar-v2/'+filename,'utf8');

export async function verifyOwnerGrammarPublication(identity,approval,sourceSha256,course,readReport=readGrammarReport){
 if(approval?.status!=='approved'||approval.reviewerType!=='project-owner'||approval.nativeHumanReviewed!==false||!/^\d{4}-\d{2}-\d{2}$/u.test(approval.reviewedAt??''))throw Error('Grammar release requires documented project-owner approval.');
 const {editorial,...content}=course;
 const courseSha256=hash(JSON.stringify(content));
 if(approval.contentVersion!==GRAMMAR_CONTENT_VERSION||approval.sourceSha256!==sourceSha256||approval.baseContentSha256!==identity.base||approval.contentSha256!==identity.contentSha256||approval.courseSha256!==courseSha256)throw Error('Project-owner approval must match the exact Grammar v2 source and compiled course.');
 if(!/^review-owner-[A-Za-z0-9-]+\.md$/u.test(approval.reportFile??''))throw Error('Invalid project-owner grammar review report filename.');
 const report=await readReport(approval.reportFile);
 if(hash(report)!==approval.reportSha256||!report.includes(identity.contentSha256)||!report.includes(courseSha256))throw Error('Grammar project-owner approval report does not bind the exact content.');
}

export async function verifyGrammarPublication(identity,approval,sourceSha256,readReport=readGrammarReport){
 if(approval?.status!=='approved'||approval.reviewerType!=='independent-agent'||approval.nativeHumanReviewed!==false||approval.contentVersion!==GRAMMAR_CONTENT_VERSION||approval.sourceSha256!==sourceSha256||approval.baseContentSha256!==identity.base)throw Error('Independent grammar revision review must bind the exact base/version/workbook.');
 if(Object.keys(approval.lessons??{}).sort().join(',')!==Object.keys(identity.lessons).sort().join(','))throw Error('Every active grammar lesson requires its actual independent review.');
 const cache=new Map();
 async function evidence(entry,values){
  if(!/^review-[A-Za-z0-9-]+\.md$/u.test(entry?.reportFile))throw Error('Invalid grammar review report filename.');
  if(!cache.has(entry.reportFile))cache.set(entry.reportFile,await readReport(entry.reportFile));
  const text=cache.get(entry.reportFile);
  if(hash(text)!==entry.reportSha256||!(/\*\*approved\b/iu.test(text))||values.some(value=>!value||!text.includes(value)))throw Error('Grammar review report does not bind the actual final content: '+entry.reportFile);
 }
 for(const [id,semantic]of Object.entries(identity.lessons)){
  const entry=approval.lessons[id],raw=identity.sources[`content/learn/grammar-v2/${id}.mjs`],base=identity.baseLessons[id];
  if(entry.semanticSha256!==semantic||entry.sourceSha256!==raw||entry.baseSha256!==base)throw Error('Editorial approval is stale for grammar lesson '+id);
  await evidence(entry,[id,semantic,raw,base]);
 }
 if(approval.pipeline?.sha256!==identity.pipeline)throw Error('Grammar composition/publication pipeline requires current independent review.');
 await evidence(approval.pipeline,[identity.pipeline]);
}
