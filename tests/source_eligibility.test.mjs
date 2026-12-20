import test from 'node:test';import assert from 'node:assert/strict';
import {assessSource,summarizeEligibility,auditSourceEligibility} from '../lib/source_eligibility.mjs';
const fixture={id:'fixture',cohort:'one_study',evidence:[{locator:'test fixture only'}],method:'qualitative',domain:'software_security',response_artifact_obtained:true,linked_evidence_units:true,use_conditions_documented:true,constructs:{competence:'present',relatedness:'present',autonomy:'present',security_learning:'present',security_internalization:'present'}};
test('qualitative evidence does not require a fabricated numerical matrix or ML checkpoint',()=>{
 const r=assessSource(fixture);assert.equal(r.ready_for_full_scope_application,true);assert.equal(r.full_model_validated,false);assert.equal(r.causal_feedback_validated,false);
});
test('files, waves and treatment arms cannot inflate the number of independent cohorts',()=>{
 const r=summarizeEligibility([fixture,{...fixture,id:'another_file_same_study'},{...fixture,id:'second_study',cohort:'independent'}]);
 assert.equal(r.independent_available_cohorts,2);assert.equal(r.full_scope_application_cohorts,2);assert.equal(r.completed_full_model_validations,0);
});
test('unknown coverage, missing data and different domains are not promoted to full compatibility',()=>{
 for(const changed of [{constructs:{...fixture.constructs,autonomy:'unverified'}},{response_artifact_obtained:false},{linked_evidence_units:false},{domain:'general_software_teams'}])assert.equal(assessSource({...fixture,...changed}).ready_for_full_scope_application,false);
 assert.throws(()=>assessSource({...fixture,constructs:{...fixture.constructs,autonomy:'yes'}}),/Unknown construct/);
});
test('real registry verifies all available response/reference checksums and preserves blocked candidates',async()=>{
 const r=await auditSourceEligibility();assert.ok(r.source_records>=10);assert.equal(r.completed_full_model_validations,0);
 const g=r.sources.find(s=>s.id==='pande_gbl');assert.equal(g.response_artifact_obtained,true);assert.equal(g.constructs.relatedness,'absent');assert.equal(g.constructs.autonomy,'absent');assert.equal(g.ready_for_full_scope_application,false);
 const thesis=r.sources.find(s=>s.id==='alzahrani_thesis');assert.equal(thesis.response_artifact_obtained,false);
});
