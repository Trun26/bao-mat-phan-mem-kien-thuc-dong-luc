import test from'node:test';import assert from'node:assert/strict';
import{gblItems,parseGblItem,parseGblScore,parseGblNumber,compareGblGroups,bootstrapGbl,auditGblRows,analyzeGbl}from'../lib/gbl.mjs';
test('GBL preserves missing versus zero and checks labels instead of silently coercing',()=>{
 assert.equal(parseGblNumber(''),null);assert.equal(parseGblScore('0 / 10'),0);assert.equal(parseGblScore(''),null);assert.equal(parseGblItem('Agree(4)'),4);
 assert.throws(()=>parseGblItem('Agree(1)'),/disagree/);assert.throws(()=>parseGblScore('11 / 10'));assert.throws(()=>parseGblItem('unknown'));
});
test('GBL group statistics and tied-rank U agree with an analytic fixture; constant bootstrap is exact',()=>{
 const r=compareGblGroups([3,5,7],[1,3,5]);assert.equal(r.mean_difference,2);assert.ok(Math.abs(r.welch_t-Math.sqrt(1.5))<1e-12);assert.ok(Math.abs(r.welch_df-4)<1e-12);assert.equal(r.cohen_d,1);assert.equal(r.mann_whitney_u_gbl,7);
 assert.deepEqual(bootstrapGbl([2,2,2],[0,0,0],{replicates:100}).mean_difference_ci95,[2,2]);
});
test('GBL coding audit flags a corrupt numeric duplicate and does not invent participant identity',()=>{
 const row={arm:'CONTROL',Score:'0 / 10',post_total:'0','Participant Code ':'','Group ':'','Activity Score ':'',activity_score_num:''};
 for(const q of gblItems){const k='Please respond to the following: ['+q+']';row[k]='Agree(4)';row[k+'_num']='1';}
 const r=auditGblRows([row]);assert.equal(r.people[0].score,0);assert.equal(r.audit.item_code_mismatches,8);assert.equal(r.audit.missing_participant_code_rows,1);assert.equal(r.audit.distinct_nonempty_participant_codes,0);
});
test('actual MD5/SHA-verified archive matches its tables but keeps publication mismatch and absent Assal measures',async()=>{
 const r=await analyzeGbl();assert.equal(r.data_quality.response_rows,1071);assert.deepEqual(r.groups.map(g=>g.n),[573,498]);assert.equal(r.archive_reconciliation.checked,12);assert.equal(r.archive_reconciliation.matched,11);assert.equal(r.archive_reconciliation.group_fields_matched,8);assert.equal(r.archive_reconciliation.archive_labelled_d_matches_hedges_g_approx,true);assert.deepEqual(r.archive_reconciliation.metrics.filter(x=>x.checked&&!x.matches).map(x=>x.metric),['Cohen_d']);
 assert.ok(Math.abs(r.motivation.alpha-.031128905124969082)<1e-12);assert.equal(r.data_quality.workbook_cell_mismatches,0);assert.equal(r.data_quality.workbook_numeric_representation_differences,573);assert.equal(r.data_quality.source_score_mismatches,0);assert.equal(r.data_quality.item_code_mismatches,0);
 assert.equal(r.data_quality.missing_participant_code_rows,1071);assert.equal(r.data_quality.raw_group_nonempty_rows,0);assert.equal(r.data_quality.log_join_applied,false);assert.equal(r.data_quality.unique_participants_verified,false);assert.equal(r.paper_comparison.all_metrics_match,false);assert.equal(r.whole_assal_model_validated,false);assert.equal(r.independent_study_count,1);
 assert.ok(r.item_coverage.every(x=>!x.assal_relatedness_measure&&!x.assal_autonomy_measure));
});
