import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';
import {analyzeFullCorpus,validateFullReview,evaluateFullReview} from '../lib/full_corpus.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('full declared corpus covers every included page/cell and keeps nonconfirming findings',async()=>{
 const r=await analyzeFullCorpus();assert.equal(r.analysis_completed,true);assert.equal(r.reviewed_units,448);assert.equal(r.evidence_records,247);assert.equal(r.reviewed_batches,29);assert.equal(r.relationship_assessments_completed,12);assert.equal(r.source_anchor_checks_passed,247);assert.deepEqual(r.coverage.map(s=>s.reviewed_units),[114,296,38]);assert.equal(r.repeated_calculations.identical,true);assert.equal(r.coding.author_gold,false);assert.equal(r.coding.classification_accuracy,null);assert.equal(r.coding.independent_human_review,false);assert.equal(r.causal_relationships_confirmed,0);
 const primary=r.scenarios[1];assert.ok(primary.studies.every(s=>s.source_units===r.coverage.find(c=>c.id===s.id).included_units));assert.equal(primary.studies.find(s=>s.id==='iac').participant_states.autonomy.supporting_evidence,0);assert.equal(r.units.filter(u=>u.evidence.length===0).length>0,true);assert.deepEqual(primary.studies.find(s=>s.id==='dependencies').leave_one_participant_out_ranges.competence.any_support,[6,7]);
});
test('full review rejects unreviewed units and invented evidence anchors',async()=>{
 const [m,u,reviews,manifest]=await Promise.all(['data/full_review/model.json','data/full_review/units.json','data/full_review/reviews.json','sources/full_review/manifest.json'].map(read));
 let bad=structuredClone(reviews);bad.batches.pop();assert.throws(()=>validateFullReview(m,u,bad,manifest),/unreviewed/);
 bad=structuredClone(reviews);bad.batches[0].evidence[0].anchor='This statement is invented and absent from the source';assert.throws(()=>validateFullReview(m,u,bad,manifest),/anchor/);
 bad=structuredClone(reviews);bad.independent_human_review=true;assert.throws(()=>validateFullReview(m,u,bad,manifest),/provenance/);
});
test('interviewer comments cannot be participant evidence; primary analysis excludes task proxies',async()=>{
 const [m,u,reviews,manifest]=await Promise.all(['data/full_review/model.json','data/full_review/units.json','data/full_review/reviews.json','sources/full_review/manifest.json'].map(read));
 const bad=structuredClone(reviews),batch=bad.batches.find(b=>b.reviewed_units.includes('IAC7-P02'));batch.evidence.push({unit:'IAC7-P02',code:'RELATEDNESS_SUPPORT',anchor:'It is important to have a cooperative process for defining the rules',kind:'self_report',note_vi:'Forged attribution test'});assert.throws(()=>validateFullReview(m,u,bad,manifest),/attribution/);
 const r=evaluateFullReview(m,validateFullReview(m,u,reviews,manifest),manifest),all=r.scenarios[0].studies.find(s=>s.id==='iac'),primary=r.scenarios[1].studies.find(s=>s.id==='iac');assert.ok(all.participant_states.competence.supporting_evidence>primary.participant_states.competence.supporting_evidence);assert.equal(primary.participant_states.competence.supporting_evidence,0);
});
