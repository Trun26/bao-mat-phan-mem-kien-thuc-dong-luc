import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const constructs=['competence','relatedness','autonomy','security_learning','security_internalization'];
const states=new Set(['present','partial','absent','unverified']);
// This gate assesses whether the available material can support a declared
// application. A passing metadata gate is never an empirical validation result.
export function assessSource(s){
 if(!s.id||!s.cohort||!Array.isArray(s.evidence)||!s.evidence.length)throw Error('Missing source identity or evidence');
 for(const c of constructs)if(!states.has(s.constructs?.[c]))throw Error('Unknown construct coverage: '+c);
 if(!['qualitative','quantitative','mixed','unverified'].includes(s.method))throw Error('Unknown method');
 const reasons=[];
 if(!s.response_artifact_obtained)reasons.push('Chưa có tệp phản hồi hoặc phỏng vấn để phân tích độc lập.');
 if(s.domain!=='software_security')reasons.push('Khác bối cảnh bảo mật trong phát triển phần mềm của Assal.');
 if(!s.linked_evidence_units)reasons.push('Chưa xác nhận bằng chứng liên kết theo người/đơn vị phân tích; không ghép các người khác nhau.');
 const missing=constructs.filter(c=>s.constructs[c]!=='present');
 if(missing.length)reasons.push('Thành phần chưa đủ bằng chứng: '+missing.join(', ')+'.');
 if(!s.use_conditions_documented)reasons.push('Chưa xác nhận đầy đủ điều kiện sử dụng dữ liệu.');
 return {...s,missing_constructs:missing,ready_for_full_scope_application:reasons.length===0,application_blockers_vi:reasons,
  full_model_validated:false,causal_feedback_validated:false,
  decision_vi:reasons.length===0?'Có thể lập phân tích cùng khung; chưa phải kết quả kiểm chứng.':s.response_artifact_obtained?'Chỉ đối chiếu trong phạm vi dữ liệu đang có.':'Nguồn ứng viên; chưa phải dataset đã phân tích.'};
}
export function summarizeEligibility(sources){
 const rows=sources.map(assessSource),ids=new Set();
 for(const s of rows){if(ids.has(s.id))throw Error('Duplicate source id');ids.add(s.id);}
 return {sources:rows,source_records:rows.length,independent_available_cohorts:new Set(rows.filter(s=>s.response_artifact_obtained).map(s=>s.cohort)).size,
  full_scope_application_cohorts:new Set(rows.filter(s=>s.ready_for_full_scope_application).map(s=>s.cohort)).size,
  completed_full_model_validations:0,required_independent_validations:3,
  scope:'Compatibility audit, not a statistical test, independent coding review, causal validation or original ML checkpoint execution.'};
}
export async function auditSourceEligibility(root=new URL('../',import.meta.url)){
 const registry=JSON.parse(await fs.readFile(new URL('sources/eligibility/registry.json',root),'utf8'));
 for(const s of registry.sources){
  if(s.response_artifact_obtained&&!(s.local_response_files?.length))throw Error('Obtained response material needs local files: '+s.id);
  for(const f of [...(s.local_response_files??[]),...(s.local_reference_files??[])]){
   if(!/^(?:data|sources)\/[A-Za-z0-9_./-]+$/.test(f.path)||f.path.split('/').includes('..'))throw Error('Unsafe source path');
   const b=await fs.readFile(new URL(f.path,root));
   if(createHash('sha256').update(b).digest('hex')!==f.sha256)throw Error('Eligibility source checksum mismatch: '+f.path);
  }
 }
 return {checked_on:registry.checked_on,base_paper:registry.base_paper,...summarizeEligibility(registry.sources),
  qualitative_coverage_rule:'Interview evidence can be used without Likert scales. Need satisfaction, autonomous regulation and security practice must remain distinct. Selected quotations do not establish coverage of a whole corpus.',
  original_reconstruction_rule:'Re-coding the original Assal study requires its original materials; an external study is not the original interview corpus.'};
}
