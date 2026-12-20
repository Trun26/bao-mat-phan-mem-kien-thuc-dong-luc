import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';
import {evaluateSelectedEvidence,analyzeResearchEvaluation} from '../lib/research_evaluation.mjs';
import {analyzeIac} from '../lib/iac.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('three-source sensitivity preserves unknowns and shows fragile autonomy/relatedness evidence',async()=>{
 const r=await analyzeResearchEvaluation();assert.equal(r.distinct_security_study_corpora,3);assert.equal(r.selected_excerpts,21);assert.equal(r.scenarios[1].selected_excerpts,11);
 assert.equal(r.scenarios[0].counts.autonomy.supporting_evidence,2);assert.equal(r.scenarios[1].counts.autonomy.supporting_evidence,1);assert.equal(r.scenarios[0].counts.relatedness.supporting_evidence,2);assert.equal(r.scenarios[1].counts.relatedness.supporting_evidence,1);
 assert.ok(r.interpretation.knowledge_gap_seen_in_each_study);assert.deepEqual(r.interpretation.strict_autonomy_studies,['codereview']);assert.deepEqual(r.interpretation.strict_relatedness_studies,['dependencies']);
 assert.equal(r.coding.accuracy,null);assert.equal(r.coding.interrater_agreement,null);assert.equal(r.interpretation.relations_estimated,0);assert.equal(r.repeats.runs,3);assert.equal(new Set(r.repeats.sha256).size,1);
 const dep=r.scenarios[0].studies.find(s=>s.id==='dependencies');assert.deepEqual(dep.lopo_count_ranges.autonomy.supporting_evidence,[0,1]);
});
test('scope analysis rejects missing reviews, forged provenance and conflicting rule output',async()=>{
 const [r,m,review]=await Promise.all([analyzeIac(),read('data/assal/figure5_model.json'),read('data/research/sensitivity_review.json')]);
 let bad=structuredClone(review);bad.cases.pop();assert.throws(()=>evaluateSelectedEvidence(m,r.three_study_application.studies,bad),/Every selected/);
 bad=structuredClone(review);bad.cases.push(bad.cases[0]);assert.throws(()=>evaluateSelectedEvidence(m,r.three_study_application.studies,bad),/review row/);
 let studies=structuredClone(r.three_study_application.studies);studies[0].cases[0].source_anchor_verified=false;assert.throws(()=>evaluateSelectedEvidence(m,studies,review),/provenance/);
 studies=structuredClone(r.three_study_application.studies);studies[0].cases[0].states.autonomy='supporting_evidence';assert.throws(()=>evaluateSelectedEvidence(m,studies,review),/differs/);
});
