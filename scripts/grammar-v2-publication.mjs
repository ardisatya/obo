import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {GRAMMAR_CONTENT_VERSION} from './grammar-v2.mjs';
const hash=value=>createHash('sha256').update(value).digest('hex');
export async function verifyGrammarPublication(identity,approval,sourceSha256,readReport=filename=>readFile('content/learn/grammar-v2/'+filename,'utf8')){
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
