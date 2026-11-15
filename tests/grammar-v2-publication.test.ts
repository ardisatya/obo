import {expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {grammarSourceIdentity,GRAMMAR_CONTENT_VERSION} from '../scripts/grammar-v2.mjs';
import {verifyGrammarPublication} from '../scripts/grammar-v2-publication.mjs';
const hash=(value:string)=>createHash('sha256').update(value).digest('hex');
async function fixture(){
 const identity=await grammarSourceIdentity(),source='test-workbook-sha';
 const report='**approved** independent test fixture\n'+[identity.pipeline,...Object.keys(identity.lessons),...Object.values(identity.lessons),...Object.values(identity.baseLessons),...Object.values(identity.sources)].join('\n');
 const lessons=Object.fromEntries(Object.entries(identity.lessons).map(([id,semanticSha256])=>[id,{semanticSha256,sourceSha256:identity.sources[`content/learn/grammar-v2/${id}.mjs`],baseSha256:identity.baseLessons[id],reportFile:'review-fixture.md',reportSha256:hash(report)}]));
 const approval={status:'approved',reviewerType:'independent-agent',nativeHumanReviewed:false,contentVersion:GRAMMAR_CONTENT_VERSION,sourceSha256:source,baseContentSha256:identity.base,lessons,pipeline:{sha256:identity.pipeline,reportFile:'review-pipeline.md',reportSha256:hash(report)}};
 return {identity,source,report,approval};
}
it('requires actual matching independent content, dependency and pipeline evidence',async()=>{
 const {identity,source,report,approval}=await fixture();
 await expect(verifyGrammarPublication(identity,approval,source,async()=>report)).resolves.toBeUndefined();
 for(const damage of [
  (x:any)=>x.status='draft',(x:any)=>x.reviewerType='author',(x:any)=>x.sourceSha256='foreign',
  (x:any)=>x.baseContentSha256='changed',(x:any)=>delete x.lessons.G007,
  (x:any)=>x.lessons.G007.semanticSha256='changed',(x:any)=>x.lessons.G007.baseSha256='changed',
  (x:any)=>x.lessons.G007.sourceSha256='changed',(x:any)=>x.pipeline.sha256='changed',
  (x:any)=>x.lessons.G007.reportFile='../outside.md',
 ]){const broken=structuredClone(approval);damage(broken);await expect(verifyGrammarPublication(identity,broken,source,async()=>report)).rejects.toThrow();}
 await expect(verifyGrammarPublication(identity,approval,source,async()=>report+'changed')).rejects.toThrow(/report|laporan/i);
});
it('rejects an otherwise honest old approval when a newly active lesson has not been reviewed',async()=>{
 const {identity,source,report,approval}=await fixture(),changed=structuredClone(identity);changed.lessons.G999='unreviewed';
 await expect(verifyGrammarPublication(changed,approval,source,async()=>report)).rejects.toThrow(/lesson|materi|review/i);
});
