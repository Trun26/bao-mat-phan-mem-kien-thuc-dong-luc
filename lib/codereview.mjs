import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parse} from 'csv-parse/sync';
import {frameworkEvidenceStates} from './framework_rules.mjs';
const root=new URL('../',import.meta.url),hash=b=>createHash('sha256').update(b).digest('hex');
const ratings=['Strongly disagree','Disagree','Neither agree nor disagree','Agree','Strongly agree'];
export function screenReviewers(rows){
 const seen=new Set();
 for(const r of rows){
  if(!/^\d+$/.test(String(r.row))||seen.has(String(r.row)))throw Error('Duplicate or invalid row number');seen.add(String(r.row));
  if(!['true','false'].includes(String(r.qualifier_excluded)))throw Error('Invalid qualifying exclusion flag');
  if(!['No','Yes, because I see value in code review','Yes, because I was told to do so'].includes(r.Q10))throw Error('Unknown review eligibility answer');
  if(r.Q35!=='Yes')throw Error('Public sharing consent is not confirmed');
 }
 const qualified=rows.filter(r=>String(r.qualifier_excluded)==='false'),reviewers=qualified.filter(r=>r.Q10!=='No');
 return {reviewers,counts:{raw_n:rows.length,qualifying_excluded_n:rows.length-qualified.length,qualified_n:qualified.length,nonreviewers_n:qualified.length-reviewers.length,reviewers_n:reviewers.length}};
}
export function summarizeReviewItems(rows,items){
 return items.map(item=>{
  const distribution=Object.fromEntries([...ratings,'Not applicable','Missing'].map(k=>[k,0]));
  for(const row of rows){const v=row[item.id]??'';if(v&&!Object.hasOwn(distribution,v))throw Error('Unexpected Likert response for '+item.id);distribution[v||'Missing']++;}
  const valid=ratings.reduce((s,k)=>s+distribution[k],0),agree=distribution.Agree+distribution['Strongly agree'];
  return {...item,n:rows.length,valid_rating_n:valid,agree_n:agree,agree_pct_of_all:rows.length?100*agree/rows.length:null,agree_pct_of_valid_ratings:valid?100*agree/valid:null,distribution};
 });
}
export function applyExternalEvidence(model,evidence,inventory,texts){
 if(evidence.source_doi!=='10.1145/3540250.3549135'||evidence.framework_doi!==model.doi)throw Error('Wrong external source/framework');
 if(evidence.coded_by!=='assistant_draft_not_independent_rater')throw Error('Unsupported coding provenance');
 const known=new Set(model.codebook.map(c=>c.id)),ids=new Set();
 const normalize=x=>x.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
 return evidence.cases.map(c=>{
  const source=inventory.find(x=>x.participant===c.participant);
  if(ids.has(c.id))throw Error('Duplicate evidence ID');ids.add(c.id);
  if(!source?.text_readable||!texts.has(c.participant))throw Error('Unreadable or missing source transcript');
  if(!c.codes.length||c.codes.some(k=>!known.has(k)))throw Error('Unknown evidence code');
  if(!Number.isInteger(c.page)||c.page<1||c.page>source.pages)throw Error('Invalid evidence page');
  const text=texts.get(c.participant),marker=`=== PAGE ${c.page} ===`,start=text.indexOf(marker),end=text.indexOf('=== PAGE ',start+marker.length),page=text.slice(start,end<0?undefined:end);
  if(start<0||normalize(c.anchor).length<20||!normalize(page).includes(normalize(c.anchor)))throw Error('Source anchor not found on declared page');
  const states=frameworkEvidenceStates(model,c.codes).states;
  return {...c,states,source_anchor_verified:true,pdf:source.pdf,review_status:'draft_requires_independent_coding',causal_validation:false};
 });
}
export async function analyzeCodeReview(){
 const manifest=JSON.parse(await fs.readFile(new URL('sources/codereview/manifest.json',root),'utf8'));
 for(const entry of manifest.files){if(!/^(?:sources|data)\/codereview\/[A-Za-z0-9_./-]+$/.test(entry.path)||entry.path.includes('..'))throw Error('Unsafe source path');if(hash(await fs.readFile(new URL(entry.path,root)))!==entry.sha256)throw Error('Source checksum mismatch: '+entry.path);}
 const read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
 const [mapping,model,evidence]=await Promise.all(['data/codereview/item_mapping.json','data/assal/figure5_model.json','data/codereview/evidence_draft.json'].map(read));
 const rows=parse(await fs.readFile(new URL('data/codereview/survey_items.csv',root)),{columns:true,bom:true}),screened=screenReviewers(rows),texts=new Map();
 for(const s of manifest.transcripts.filter(x=>x.text_readable))texts.set(s.participant,await fs.readFile(new URL(s.text,root),'utf8'));
 const applications=applyExternalEvidence(model,evidence,manifest.transcripts,texts);
 return {created_utc:new Date().toISOString(),source:{title:manifest.title,paper_doi:manifest.paper_doi,dataset_doi:manifest.dataset_doi,url:manifest.dataset_url,version:manifest.version,archive_md5:manifest.archive_md5,license:manifest.license},source_files_verified:manifest.files.length,
 independent_study_count:1,whole_assal_model_validated:false,
 survey:{...screened.counts,published_n:manifest.published_survey_n,delta_from_published_n:screened.counts.reviewers_n-manifest.published_survey_n,matches_published_n:screened.counts.reviewers_n===manifest.published_survey_n,method:'Remove the two author-flagged qualifying responses, then exclude Q10=No. Qualtrics has one header plus two metadata rows, not respondent rows. No imputation.',sample_mismatch_cause:'Unknown; do not insert missing respondents or silently replace the published n.',direct_validated_need_scales:mapping.direct_validated_need_scales,items:summarizeReviewItems(screened.reviewers,mapping.items)},
 interviews:{files_n:manifest.transcripts.length,pages_n:manifest.transcripts.reduce((s,t)=>s+t.pages,0),text_readable_n:texts.size,extraction_blocked_n:manifest.transcripts.filter(t=>!t.text_readable).length,inventory:manifest.transcripts,selected_excerpts_n:applications.length,selected_participants_n:new Set(applications.map(c=>c.participant)).size,selection:evidence.selection,coding_status:evidence.coded_by,applications,exhaustive_coding:false,independent_second_coder:false,agreement:null},
 limits:manifest.limits,scope:'A new independent security-related study, with survey descriptive checks and draft, source-anchored qualitative framework application. This is neither a complete Assal replication nor proof that the full model has been validated on three datasets.'};
}
