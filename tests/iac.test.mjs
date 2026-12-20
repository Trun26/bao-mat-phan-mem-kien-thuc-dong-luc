import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';
import{analyzeIac,applyIacEvidence,summarizeSecurityStudies}from'../lib/iac.mjs';import{frameworkEvidenceStates}from'../lib/framework_rules.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('IAC original archive has nine transcript texts and three independent scoped security studies',async()=>{
 const r=await analyzeIac();assert.equal(r.original_transcripts_verified,9);assert.equal(r.canonical_answer_documents,9);assert.equal(r.extra_pdf_versions_not_new_participants,1);assert.equal(r.applications.length,9);assert.equal(r.three_study_application.independent_security_related_studies,3);assert.deepEqual(r.three_study_application.studies.map(s=>s.id),['codereview','dependencies','iac']);
 assert.equal(r.three_study_application.studies.reduce((n,s)=>n+s.cases.length,0),21);assert.ok(r.applications.every(x=>x.states.autonomy==='not_established'));assert.equal(r.whole_assal_model_validated,false);assert.equal(r.interrater_agreement,null);
});
test('IAC selected evidence rejects moving an anchor or changing provenance; empty coding remains unknown',async()=>{
 const m=await read('data/assal/figure5_model.json'),e=await read('data/iac/evidence.json'),texts=new Map();for(let p=1;p<=9;p++)texts.set('P'+p,await fs.readFile(new URL('sources/iac/P'+p+'_answers.txt',root),'utf8'));
 const bad=structuredClone(e.cases);bad[0].page=1;assert.throws(()=>applyIacEvidence(m,bad,texts),/anchor/);
 const label=structuredClone(e.cases);label[0].coding_status='author_gold';assert.throws(()=>applyIacEvidence(m,label,texts),/provenance/);
 assert.deepEqual(frameworkEvidenceStates(m,[]).states,{competence:'not_established',relatedness:'not_established',autonomy:'not_established'});
});
test('context-only corpora and duplicate cohorts cannot fill three security study slots',async()=>{
 const m=await read('data/assal/figure5_model.json'),s={id:'x',cohort:'one',security_related:true,cases:[]};assert.throws(()=>summarizeSecurityStudies(m,[s,{...s,id:'y'}]),/Duplicate/);assert.throws(()=>summarizeSecurityStudies(m,[{...s,id:'psychsafety'}]),/Context-only/);
});
