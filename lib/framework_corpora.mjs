import fs from 'node:fs/promises';import {createHash} from 'node:crypto';import readXlsxFile from 'read-excel-file/node';
import {analyzeCodeReview} from './codereview.mjs';
import {frameworkEvidenceStates} from './framework_rules.mjs';
const root=new URL('../',import.meta.url),sha=b=>createHash('sha256').update(b).digest('hex');
const norm=x=>String(x??'').trim().replace(/\s+/g,' ').toLowerCase();
export function auditMergedCodes(all,merged){
 const participants=all[0].slice(1);if(participants.length!==21||new Set(participants).size!==21||participants.some(p=>!/^R(?:[1-9]|1\d|2[01])$/.test(p)))throw Error('Invalid author code-table participant headers');
 const counts=new Map(),strictCounts=new Map(),syntax=[],unparsed=[],identity=[];
 for(let row=1;row<all.length;row++){
  if(['Q5','Q6','Q7'].includes(all[row][0]))continue;
  for(let c=1;c<all[row].length;c++){
   const raw=String(all[row][c]??'').trim();if(!raw)continue;
   const parts=[...raw.matchAll(/R(\d+)-(?:Q-?)?(\d+)-([\s\S]*?)(?=R\d+-(?:Q-?)?\d+-|$)/g)];
   if(!parts.length)unparsed.push({row:row+1,column:c+1,participant:participants[c-1],raw});
   for(const m of parts){
    const person='R'+m[1],question='Q'+m[2],label=norm(m[3]),canonical=`${person}-${question}-`,prefix=m[0].slice(0,m[0].length-m[3].length);
    if(person!==participants[c-1])identity.push({row:row+1,column:c+1,declared:person,header:participants[c-1]});
    if(!counts.has(label))counts.set(label,new Set());counts.get(label).add(person);
    if(prefix===canonical){if(!strictCounts.has(label))strictCounts.set(label,new Set());strictCounts.get(label).add(person);}else syntax.push({row:row+1,column:c+1,raw_prefix:prefix,parsed_as:canonical,method:'Only prefix syntax parsed; source labels and values unchanged'});
   }
  }
 }
 const rows=merged.slice(1).map((r,i)=>{
  if(typeof r[0]!=='string'||!Number.isInteger(r[1])||r[1]<0||r[1]>21||!Number.isFinite(r[2]))throw Error('Invalid reported merged-code row');
  const calculated=counts.get(norm(r[0]))?.size??0;
  return {source_row:i+2,label:r[0],reported_n:r[1],reported_fraction:r[2],fraction_from_reported_n:r[1]/21,percentage_arithmetic_matches:Math.abs(r[1]/21-r[2])<1e-10,strict_prefix_count:strictCounts.get(norm(r[0]))?.size??0,syntax_tolerant_count:calculated,count_matches:calculated===r[1]};
 });
 const known=new Set(rows.map(r=>norm(r.label))),unmapped_labels=[...counts].filter(([k])=>!known.has(k)).map(([label,ids])=>({label,distinct_participants:ids.size}));
 return {n:21,rows,reported_codes_n:rows.length,strict_count_matches:rows.filter(r=>r.strict_prefix_count===r.reported_n).length,syntax_tolerant_count_matches:rows.filter(r=>r.count_matches).length,percentage_arithmetic_matches:rows.filter(r=>r.percentage_arithmetic_matches).length,syntax_anomalies:syntax,unparsed,participant_prefix_mismatches:identity,unmapped_labels,semantic_aliases_applied:false,scope:'Counts of author-coded labels, not independently validated interview labels or Assal construct scores.'};
}
export function validateWorkbookUnits(payload,depSheets,psSheets){
 const deps=new Map(depSheets.map(s=>[s.sheet,s.data])),ps=new Map(psSheets.map(s=>[s.sheet,s.data])),seen=new Set();
 for(const unit of payload.dependencies.responses){
  const sheet=deps.get(unit.sheet),r=sheet?.[unit.row-1];
  if(seen.has(unit.id)||!r||r[0]!==unit.question||r[1]!==unit.text||unit.cell!=='B'+unit.row||unit.sheet!==unit.participant+' Codes'||!/^Q(?:[89]|1\d|2[0-4])$/.test(unit.question))throw Error('Dependency source cell does not match curated evidence');seen.add(unit.id);
 }
 for(const unit of payload.psychsafety.excerpts){
  const sheet=ps.get(unit.sheet),r=sheet?.[unit.row-1],column=sheet?.[0].findIndex(x=>/quote/i.test(x));
  if(seen.has(unit.id)||!r||r[column]!==unit.text||String(r[0]).toUpperCase()!==unit.participant||r[0]!==unit.raw_participant||unit.cell!==String.fromCharCode(65+column)+unit.row)throw Error('Psychological-safety source cell does not match curated evidence');seen.add(unit.id);
 }
 if(JSON.stringify(payload.dependencies.all_codes)!==JSON.stringify(deps.get('All Codes'))||JSON.stringify(payload.dependencies.merged_codes)!==JSON.stringify(deps.get('Merged Codes')))throw Error('Author coding tables changed during curation');
 return seen.size;
}
export function applyWorkbookFramework(model,evidence,units){
 const known=new Set(model.codebook.map(c=>c.id)),byId=new Map(units.map(u=>[u.id,u])),seen=new Set(),normalize=x=>String(x).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 return evidence.map(c=>{
  const unit=byId.get(c.unit_id);if(!unit||seen.has(c.id))throw Error('Missing or duplicate framework evidence');seen.add(c.id);
  if((c.dataset==='psychsafety')!==(c.context==='general_software_team')||!['dependencies','psychsafety'].includes(c.dataset))throw Error('Invalid domain attribution');
  if((c.dataset==='dependencies'&&!c.unit_id.startsWith('DEP-'))||(c.dataset==='psychsafety'&&!c.unit_id.startsWith('PS-')))throw Error('Wrong source corpus');
  if(c.codes.some(k=>!known.has(k)))throw Error('Unknown Assal operational code');
  if(c.dataset==='psychsafety'&&c.codes.some(k=>!['RELATEDNESS_SUPPORT','RELATEDNESS_SHARED_GOAL'].includes(k)))throw Error('General team context cannot be relabeled as security learning or autonomous security behavior');
  if(normalize(c.anchor).length<20||!normalize(unit.text).includes(normalize(c.anchor)))throw Error('Anchor does not occur in source cell');
  const states=frameworkEvidenceStates(model,c.codes).states;
  return {...c,participant:unit.participant,source:{sheet:unit.sheet,cell:unit.cell},states,source_anchor_verified:true,coding_status:'assistant_draft_not_independent_rater',security_model_validation:false,causal_validation:false,observed_behavior:false,scope:c.dataset==='psychsafety'?'general_team_context_only':'partial_security_framework_application'};
 });
}
export async function analyzeFrameworkCorpora(){
 const read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
 const [manifest,payload,model,review]=await Promise.all([read('sources/framework/manifest.json'),read('data/framework/workbook_corpora.json'),read('data/assal/figure5_model.json'),analyzeCodeReview()]);
 if(manifest.framework_doi!==model.doi||manifest.coding.status!=='assistant_draft_not_independent_rater')throw Error('Unsupported framework/coding provenance');
 for(const f of manifest.files){if(!/^(?:data|sources)\/framework\/[A-Za-z0-9_./-]+$/.test(f.path)||f.path.includes('..'))throw Error('Unsafe source path');if(sha(await fs.readFile(new URL(f.path,root)))!==f.sha256)throw Error('Framework source checksum changed: '+f.path);}
 const [depSheets,psSheets]=await Promise.all(['sources/framework/dependencies/thematic_analysis.xlsx','sources/framework/psychsafety/data_codebook.xlsx'].map(async p=>readXlsxFile(await fs.readFile(new URL(p,root)))));
 const verifiedCells=validateWorkbookUnits(payload,depSheets,psSheets),audit=auditMergedCodes(payload.dependencies.all_codes,payload.dependencies.merged_codes),ps=payload.psychsafety.excerpts;
 const normalizedText=x=>String(x).normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim(),uniqueQuotes=new Set(ps.map(r=>normalizedText(r.text)));
 const workbookCases=applyWorkbookFramework(model,payload.evidence,[...payload.dependencies.responses,...ps]),reviewCases=review.interviews.applications.map(c=>({...c,dataset:'codereview',codes:c.codes,context:'security',basis:'self_report_or_proposed_support',source:{pdf:c.pdf,page:c.page},security_model_validation:false,coding_status:'assistant_draft_not_independent_rater',scope:'partial_security_framework_application'}));
 const cases=[...reviewCases,...workbookCases];
 const corpora=[{id:'codereview',title:review.source.title,source_url:review.source.url,doi:review.source.dataset_doi,domain:'software_security',participants_in_available_text:review.interviews.text_readable_n,original_interview_pdfs:review.interviews.files_n,available_unit_kind:'Selected excerpts from readable interview PDFs',available_units:review.interviews.selected_excerpts_n,full_assal_security_validation:false},
 {...manifest.sources[0],source_url:manifest.sources[0].url,participants_in_available_text:payload.dependencies.participants.length,available_unit_kind:'Nonempty security-question response cells Q8–Q24',available_units:payload.dependencies.responses.length,full_assal_security_validation:false},
 {...manifest.sources[1],source_url:manifest.sources[1].url,participants_in_available_text:new Set(ps.map(r=>r.participant)).size,available_unit_kind:'Published coded interview excerpt rows; overlapping selections',available_units:ps.length,full_assal_security_validation:false}].map(c=>({...c,draft_cases_n:cases.filter(x=>x.dataset===c.id).length}));
 return {created_utc:new Date().toISOString(),framework:{doi:model.doi,components:model.components.map(c=>c.id),operationalization:model.id,kind:'Same conceptual components and explicit evidence codebook; not an author-trained predictor'},source_files_sha_verified:manifest.files.length,workbook_source_cells_verified:verifiedCells,corpora,distinct_source_corpora:3,security_domain_corpora:2,context_only_corpora:1,full_assal_security_validations:0,complete_teacher_requirements:false,applications:cases,interrater_agreement:null,author_gold_labels_available:false,
 dependencies:{participants:payload.dependencies.participants.length,nonempty_response_cells_all_questions:payload.dependencies.nonempty_response_cells_all_questions,nonempty_text_response_cells_all_questions:payload.dependencies.nonempty_text_response_cells_all_questions,security_question_cells:payload.dependencies.responses.length,empty_or_unavailable_security_cells:21*17-payload.dependencies.responses.length,downloaded_pdf_count:payload.dependencies.downloaded_pdf_count,profiles_join_applied:false,profile_namespace_note:'P01–P21 in the profile workbook and R1–R21 in the coding workbook are separate identifiers. Interview 1 PDF matches the opening of R1 Codes; the profile links that filename to P05. Do not join by numeric suffix.',merged_code_audit:audit},
 psychsafety:{excerpt_rows:ps.length,distinct_normalized_quotes:uniqueQuotes.size,repeated_quote_rows:ps.length-uniqueQuotes.size,distinct_participant_ids:new Set(ps.map(r=>r.participant)).size,case_normalized_ids:payload.psychsafety.id_case_normalization_count,invalid_id_rows:payload.psychsafety.invalid_id_rows,forum_rows_excluded:payload.psychsafety.forum_rows_excluded,by_sheet:payload.psychsafety.interview_sheets.map(sheet=>({sheet,rows:ps.filter(r=>r.sheet===sheet).length,participants:new Set(ps.filter(r=>r.sheet===sheet).map(r=>r.participant)).size})),security_behavior_measurement:false},
 scope:'Three source corpora inspected, two security-related and one general software-team context. Draft deductive examples, not exhaustive re-coding, three full-model replications, causality, ML accuracy or a second-rater validation.'};
}
