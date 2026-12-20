import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {analyzeIac} from './iac.mjs';
import {frameworkEvidenceStates} from './framework_rules.mjs';
const root=new URL('../',import.meta.url),sha=x=>createHash('sha256').update(x).digest('hex');
const components=['competence','relatedness','autonomy'];
const established=s=>s!=='not_established';

function summarize(model,cases){
 const counts=Object.fromEntries(components.map(k=>[k,Object.fromEntries(['supporting_evidence','barrier_evidence','mixed_evidence','not_established'].map(s=>[s,cases.filter(c=>frameworkEvidenceStates(model,c.codes).states[k]===s).length]))]));
 return {selected_excerpts:cases.length,selected_participant_keys:new Set(cases.map(c=>c.study+':'+c.participant)).size,counts,
  components_with_selected_evidence:components.filter(k=>cases.some(c=>established(frameworkEvidenceStates(model,c.codes).states[k]))),
  within_excerpt_pairs:model.proposed_links.map(link=>({...link,excerpts_with_both:cases.filter(c=>{const states=frameworkEvidenceStates(model,c.codes).states;return established(states[link.from])&&established(states[link.to]);}).length,directional_effect_estimate:null,reason:'Co-occurrence is not a temporal or causal estimate; selected excerpts are not joint validated measurements.'}))};
}
export function evaluateSelectedEvidence(model,studies,review){
 if(review.framework_doi!==model.doi||review.status!=='assistant_scope_review_not_independent_coding')throw Error('Wrong research scope provenance');
 const ids=new Set(),cohorts=new Set(),cases=[];
 for(const study of studies){
  if(cohorts.has(study.cohort)||study.security_related!==true)throw Error('Duplicate or non-security study');cohorts.add(study.cohort);
  for(const c of study.cases){
   if(ids.has(c.id)||c.source_anchor_verified!==true||!c.participant||!c.source||c.coding_status!=='assistant_draft_not_independent_rater')throw Error('Evidence identity, anchor or coding provenance invalid');ids.add(c.id);
   const expected=frameworkEvidenceStates(model,c.codes).states;if(JSON.stringify(expected)!==JSON.stringify(c.states))throw Error('Source state differs from shared framework rules');
   cases.push({...c,study:study.id,participant_key:study.id+':'+c.participant});
  }
 }
 const reviews=new Map();for(const r of review.cases){if(reviews.has(r.id)||!ids.has(r.id)||typeof r.retain_strict!=='boolean'||!r.reason_vi)throw Error('Invalid sensitivity review row');reviews.set(r.id,r);}
 if(reviews.size!==ids.size)throw Error('Every selected excerpt requires an explicit scope decision');
 const evidence=cases.map(c=>({...c,retain_strict:reviews.get(c.id).retain_strict,scope_reason_vi:reviews.get(c.id).reason_vi}));
 const scenarios=['selected_draft','strict_security_self_report'].map(id=>{
  const selected=id==='selected_draft'?cases:cases.filter(c=>reviews.get(c.id).retain_strict);
  return {id,...summarize(model,selected),studies:studies.map(s=>{
   const rows=selected.filter(c=>c.study===s.id),partKeys=[...new Set(rows.map(c=>c.participant_key))];
   const leave_one_participant_out=partKeys.map(key=>({removed_participant_key:key,...summarize(model,rows.filter(c=>c.participant_key!==key))}));
   return {id:s.id,title:s.title,doi:s.doi,url:s.url,...summarize(model,rows),leave_one_participant_out,
    lopo_count_ranges:Object.fromEntries(components.map(k=>[k,Object.fromEntries(['supporting_evidence','barrier_evidence'].map(state=>{const values=leave_one_participant_out.map(r=>r.counts[k][state]);return[state,values.length?[Math.min(...values),Math.max(...values)]:null];}))]))};
  })};
 });
 return {framework_doi:model.doi,framework_id:model.id,distinct_security_study_corpora:studies.length,selected_excerpts:cases.length,
  selection:'Purposefully selected existing draft examples; not exhaustive transcript coding or a probability sample.',
  sensitivity_design:review.design,strict_rule:review.strict_rule,scenarios,evidence,
  coding:{labels:'assistant_draft_not_independent_rater',independent_raters:0,interrater_agreement:null,author_gold_available:false,accuracy:null},
  interpretation:{knowledge_gap_seen_in_each_study:scenarios[1].studies.every(s=>s.counts.competence.barrier_evidence>0),strict_autonomy_studies:scenarios[1].studies.filter(s=>s.counts.autonomy.supporting_evidence>0).map(s=>s.id),strict_relatedness_studies:scenarios[1].studies.filter(s=>s.counts.relatedness.supporting_evidence>0).map(s=>s.id),all_relations_confirmed:false,relations_estimated:0,
   conclusion_vi:'Khó khăn về kiến thức bảo mật xuất hiện trong ví dụ của cả ba nguồn, kể cả khi loại phát biểu giả định và hỗ trợ kiến trúc. Bằng chứng gắn kết và tự chủ mỏng, nhạy với tiêu chí chọn đoạn; chưa đủ kiểm tra các quan hệ và vòng phản hồi của Assal. Đây là kết quả đánh giá khả năng áp dụng trên dữ liệu thứ cấp.'},
  scope:'Completed calculation for the declared selected-excerpt applicability analysis. It is not full reproduction of Grounded Theory, exhaustive recoding, independent validation or completion of every teacher requirement.'};
}
export async function analyzeResearchEvaluation(){
 const read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
 const [iac,model,review,search]=await Promise.all([analyzeIac(),read('data/assal/figure5_model.json'),read('data/research/sensitivity_review.json'),read('sources/eligibility/search_closeout_20261215.json')]);
 const runs=Array.from({length:3},()=>evaluateSelectedEvidence(model,iac.three_study_application.studies,review)),hashes=runs.map(r=>sha(JSON.stringify(r)));
 if(new Set(hashes).size!==1)throw Error('Non-deterministic selected-evidence analysis');
 return {checked_on:'2026-12-15',...runs[0],repeats:{runs:3,all_identical:true,sha256:hashes,interpretation:'Same fixed evidence and rules, three repeated computations; no new samples, ratings or independent experiments.'},inputs:{framework_sha256:sha(await fs.readFile(new URL('data/assal/figure5_model.json',root))),review_sha256:sha(await fs.readFile(new URL('data/research/sensitivity_review.json',root))),iac_source_files_verified:iac.source_files_verified,source_manifest:'sources/iac/manifest.json'},search_followup:search};
}
