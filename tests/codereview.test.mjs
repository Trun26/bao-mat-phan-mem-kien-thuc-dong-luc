import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';
import {analyzeCodeReview,applyExternalEvidence,screenReviewers,summarizeReviewItems} from '../lib/codereview.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('Public code-review archive: real 202 -> 200 -> 176 mismatch is retained, all source hashes checked',async()=>{
 const r=await analyzeCodeReview();assert.equal(r.survey.raw_n,202);assert.equal(r.survey.qualified_n,200);assert.equal(r.survey.reviewers_n,176);assert.equal(r.survey.delta_from_published_n,-6);assert.equal(r.survey.matches_published_n,false);assert.equal(r.source_files_verified,23);assert.equal(r.independent_study_count,1);assert.equal(r.whole_assal_model_validated,false);assert.deepEqual(r.survey.direct_validated_need_scales,[]);
 assert.equal(r.interviews.files_n,10);assert.equal(r.interviews.text_readable_n,6);assert.equal(r.interviews.extraction_blocked_n,4);assert.equal(r.interviews.selected_excerpts_n,6);assert.equal(r.interviews.exhaustive_coding,false);assert.equal(r.interviews.agreement,null);assert.ok(r.interviews.applications.every(x=>x.source_anchor_verified&&x.states.relatedness==='not_established'));assert.ok(r.interviews.applications.some(x=>x.states.autonomy==='supporting_evidence'));
 for(const x of r.survey.items)assert.equal(Object.values(x.distribution).reduce((a,b)=>a+b,0),176);
});
test('External evidence refuses wrong page, corrupt extraction, invented code and relabeling as independent coding',async()=>{
 const model=await read('data/assal/figure5_model.json'),m=await read('sources/codereview/manifest.json'),e=await read('data/codereview/evidence_draft.json'),texts=new Map();for(const t of m.transcripts.filter(x=>x.text_readable))texts.set(t.participant,await fs.readFile(new URL(t.text,root),'utf8'));
 for(const mutate of [x=>x.cases[0].page=1,x=>x.cases[0].participant='CR1',x=>x.cases[0].codes=['INVENTED'],x=>x.coded_by='author_gold_labels']){const bad=structuredClone(e);mutate(bad);assert.throws(()=>applyExternalEvidence(model,bad,m.transcripts,texts));}
});
test('Review survey: preserve missing and not-applicable; reject duplicate rows and absent consent',()=>{
 const q=summarizeReviewItems([{X:'Agree'},{X:''},{X:'Not applicable'}],[{id:'X'}])[0];assert.equal(q.valid_rating_n,1);assert.equal(q.agree_pct_of_valid_ratings,100);assert.equal(q.distribution.Missing,1);assert.equal(q.distribution['Not applicable'],1);assert.ok(Math.abs(q.agree_pct_of_all-100/3)<1e-10);
 const row={row:1,qualifier_excluded:'false',Q10:'Yes, because I see value in code review',Q35:'Yes'};assert.throws(()=>screenReviewers([row,row]));assert.throws(()=>screenReviewers([{...row,Q35:'No'}]));assert.throws(()=>summarizeReviewItems([{X:'Maybe'}],[{id:'X'}]));
});
