import test from 'node:test';
import assert from 'node:assert/strict';
import {scaleValue,alpha,analyzeSDT} from '../lib/sdt.mjs';
test('SDT: missing stays missing, reverse coding respects endpoints, out-of-scale rejected',()=>{
 assert.equal(scaleValue(' '),null);assert.equal(scaleValue('1',{reverse:true}),5);assert.equal(scaleValue('5',{reverse:true}),1);assert.throws(()=>scaleValue('0'));assert.throws(()=>scaleValue('6'));assert.equal(scaleValue('6',{max:6}),6);
});
test('SDT: identical varying items have alpha 1; constant totals have undefined alpha',()=>{
 assert.ok(Math.abs(alpha([[1,1],[2,2],[3,3]])-1)<1e-12);assert.equal(alpha([[1,2],[1,2],[1,2]]),null);assert.throws(()=>alpha([[1,null],[2,2],[3,3]]));
});
test('SDT: audited files preserve cohort independence and do not claim whole-model validation',async()=>{
 const r=await analyzeSDT();assert.equal(r.russo.raw_rows,192);assert.equal(r.russo.independent_cohorts,1);assert.equal(r.russo.waves.length,6);assert.equal(r.russo.waves[0].three_scales_complete_n,192);assert.equal(r.keller.raw_n,268);assert.equal(r.keller.after_attention_and_duration_n,228);assert.equal(r.keller.final_author_sample_reproduced,false);assert.equal(r.russo_confirmatory.raw_n,300);assert.equal(r.russo_confirmatory.screened_n,290);assert.equal(r.russo_confirmatory.independence.exact_recruitment_id_matches_with_russo2024,0);assert.equal(r.whole_assal_model_validated,false);assert.equal(r.fully_eligible_independent_assal_security_datasets,0);
});
