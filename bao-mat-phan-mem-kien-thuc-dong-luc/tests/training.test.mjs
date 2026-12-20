import test from 'node:test';import assert from 'node:assert/strict';
import {observedNumber,passesTrainingTimeScreen,analyzeTraining} from '../lib/training.mjs';
test('Training: missing times stay missing; strict 7.5-minute cutoff, negative/invalid time rejected',()=>{
 assert.equal(observedNumber(''),null);assert.throws(()=>observedNumber('not a number'));assert.ok(passesTrainingTimeScreen({Minuten_Pretest:8,Minuten_Posttest:'',Minuten_FollowUp:10}));assert.equal(passesTrainingTimeScreen({Minuten_Pretest:7.5}),false);assert.throws(()=>passesTrainingTimeScreen({Minuten_Pretest:-1}));assert.throws(()=>passesTrainingTimeScreen({Minuten_Pretest:'not a number'}));
});
test('Actual training files: published sample and score sums match, no invented independent samples',async()=>{
 const r=await analyzeTraining();assert.equal(r.sjt.raw_n,184);assert.equal(r.sjt.screened_n,154);assert.deepEqual(r.sjt.group_counts,{'0':70,'1':84});assert.ok(r.sjt.matches_published_sample);assert.equal(r.sjt.score_sum_audit.mismatched_totals,0);assert.equal(r.sjt.score_sum_audit.mismatched_testlets,0);assert.equal(r.independent_study_count,1);assert.equal(r.whole_assal_model_validated,false);assert.equal(r.coverage.relatedness_need,false);assert.deepEqual(r.motivation.waves.map(w=>w.complete_five_scales_n),[184,127,91]);
});
