import fs from 'node:fs/promises';import {createHash}from'node:crypto';
import {unzipSync}from'fflate';import{parse}from'csv-parse/sync';import readXlsxFile from'read-excel-file/node';
import{mean,pearson,ranks,rng,quantile}from'./stats.mjs';import{alpha}from'./sdt.mjs';
const root=new URL('../',import.meta.url),sha=b=>createHash('sha256').update(b).digest('hex');
export const gblItems=[
 'I enjoyed participating in this activity.','The activity kept me interested from start to finish.',
 'I felt confident while answering the questions.','I tried my best to perform well.',
 'I was so involved that I lost track of time.','The activity was challenging but manageable.',
 'I learned useful things from this activity.','Overall, I am satisfied with this learning experience.'
];
export function parseGblNumber(v,{min,max,integer=true}={}){
 if(v===null||v===undefined||String(v).trim()==='')return null;
 const n=Number(v);if(!Number.isFinite(n)||(integer&&!Number.isInteger(n))||(min!==undefined&&n<min)||(max!==undefined&&n>max))throw Error('Invalid GBL numeric value');return n;
}
export function parseGblItem(v){
 if(v===null||v===undefined||String(v).trim()==='')return null;
 const m=String(v).match(/^(Strongly disagree|Disagree|Neutral|Neither agree nor disagree|Agree|Strongly agree)\s*\(([1-5])\)$/i);
 if(!m)throw Error('Unknown GBL response label');
 const labels={'strongly disagree':1,disagree:2,neutral:3,'neither agree nor disagree':3,agree:4,'strongly agree':5};
 if(labels[m[1].toLowerCase()]!==Number(m[2]))throw Error('GBL label and numeric code disagree');return Number(m[2]);
}
export function parseGblScore(v){
 if(v===null||v===undefined||String(v).trim()==='')return null;
 const m=String(v).match(/^\s*(\d+)\s*\/\s*10\s*$/);if(!m)throw Error('Unknown GBL score format');return parseGblNumber(m[1],{min:0,max:10});
}
export function describeGbl(a){const m=mean(a);return{n:a.length,mean:m,sd:a.length>1?Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1)):null,median:quantile(a,.5)};}
export function compareGblGroups(g,c){
 if(g.length<2||c.length<2)throw Error('Insufficient group data');
 const a=describeGbl(g),b=describeGbl(c),v1=a.sd**2/a.n,v2=b.sd**2/b.n,se=Math.sqrt(v1+v2);
 const pooled=Math.sqrt(((a.n-1)*a.sd**2+(b.n-1)*b.sd**2)/(a.n+b.n-2));
 const all=ranks([...g,...c]);
 const d=pooled?(a.mean-b.mean)/pooled:null;
 return{mean_difference:a.mean-b.mean,welch_t:se?(a.mean-b.mean)/se:null,welch_df:(v1+v2)?(v1+v2)**2/(v1*v1/(a.n-1)+v2*v2/(b.n-1)):null,cohen_d:d,hedges_g_approx:d===null?null:d*(1-3/(4*(a.n+b.n-2)-1)),mann_whitney_u_gbl:all.slice(0,g.length).reduce((s,x)=>s+x,0)-g.length*(g.length+1)/2};
}
export function bootstrapGbl(g,c,{seed=20261215,replicates=3000}={}){
 if(!g.length||!c.length)throw Error('Empty bootstrap group');
 const random=rng(seed),a=[];
 for(let k=0;k<replicates;k++){let x=0,y=0;for(let i=0;i<g.length;i++)x+=g[Math.floor(random()*g.length)];for(let i=0;i<c.length;i++)y+=c[Math.floor(random()*c.length)];a.push(x/g.length-y/c.length);}
 return{seed,replicates,mean_difference_ci95:[quantile(a,.025),quantile(a,.975)],method:'Independent row bootstrap within the supplied arms, conditional on response-row independence and supplied grouping; not proof of randomization or a causal intervention effect.'};
}
export function auditGblRows(rows){
 let scoreCompared=0,scoreMismatch=0,itemCompared=0,itemMismatch=0,activityCompared=0,activityMismatch=0;
 const itemFields=gblItems.map(q=>'Please respond to the following: ['+q+']');
 const people=rows.map((r,index)=>{
  const arm=String(r.arm??'').trim();if(!['GBL','CONTROL'].includes(arm))throw Error('Unknown supplied GBL arm');
  const score=parseGblScore(r.Score),stored=parseGblNumber(r.post_total,{min:0,max:10});if(score!==null&&stored!==null){scoreCompared++;if(score!==stored)scoreMismatch++;}
  const items=itemFields.map(k=>{const a=parseGblItem(r[k]),b=parseGblNumber(r[k+'_num'],{min:1,max:5});if(a!==null&&b!==null){itemCompared++;if(a!==b)itemMismatch++;}return a;});
  const activity=parseGblNumber(r['Activity Score '],{min:0,max:1000}),storedActivity=parseGblNumber(r.activity_score_num,{min:0,max:1000});
  if(activity!==null&&storedActivity!==null){activityCompared++;if(activity!==storedActivity)activityMismatch++;}
  return{row:index+2,arm,score,items,activity};
 });
 const ids=rows.map(r=>String(r['Participant Code ']??'').trim()).filter(Boolean),keys=Object.keys(rows[0]??{}).slice(0,23),fingerprints=rows.map(r=>JSON.stringify(keys.map(k=>r[k])));
 return{people,audit:{response_rows:rows.length,missing_participant_code_rows:rows.length-ids.length,distinct_nonempty_participant_codes:new Set(ids).size,raw_group_nonempty_rows:rows.filter(r=>String(r['Group ']??'').trim()).length,identical_original_row_duplicates:fingerprints.length-new Set(fingerprints).size,source_score_comparisons:scoreCompared,source_score_mismatches:scoreMismatch,item_code_comparisons:itemCompared,item_code_mismatches:itemMismatch,activity_code_comparisons:activityCompared,activity_code_mismatches:activityMismatch,rows_with_partial_items:people.filter(p=>p.items.some(v=>v===null)).length,activity_by_supplied_arm:['GBL','CONTROL'].map(arm=>({arm,rows:people.filter(p=>p.arm===arm).length,activity_observed:people.filter(p=>p.arm===arm&&p.activity!==null).length}))}};
}
export async function analyzeGbl(){
 const spec=JSON.parse(await fs.readFile(new URL('sources/gbl/manifest.json',root),'utf8')),b=await fs.readFile(new URL(spec.archive.path,root));
 if(b.length!==spec.archive.bytes||sha(b)!==spec.archive.sha256||createHash('md5').update(b).digest('hex')!==spec.archive.md5)throw Error('GBL source archive checksum mismatch');
 const names=['GBL_Study_Working_Parsed_1071.csv','GBL_Control_Study_Logs.csv','GBL_Study_Group_Descriptives_1071.csv','GBL_Study_Results_Summary_1071.csv','Cybersecurity_Study_Survey.xlsx','README.txt'];
 const z=unzipSync(new Uint8Array(b),{filter:f=>names.includes(f.name)&&f.originalSize<=5_000_000});
 for(const f of spec.entries){if(!z[f.name]||sha(z[f.name])!==f.sha256)throw Error('GBL archive entry checksum mismatch: '+f.name);}
 const csv=name=>parse(Buffer.from(z[name]).toString('utf8'),{columns:true,bom:true,skip_empty_lines:true}),rows=csv(names[0]),logs=csv(names[1]),authorGroups=csv(names[2]),authorMetrics=csv(names[3]);
 const headers=Object.keys(rows[0]??{});if(headers.length!==34||gblItems.some(q=>!headers.includes('Please respond to the following: ['+q+']')))throw Error('Unexpected GBL schema');
 const {people,audit}=auditGblRows(rows),sheets=await readXlsxFile(Buffer.from(z[names[4]])),sheet=sheets.find(s=>s.sheet===spec.workbook_sheet)?.data;
 if(!sheet||sheet.length!==rows.length+1)throw Error('GBL workbook row count mismatch');
 const canon=x=>String(x??'').trim();let compared=0,mismatches=0,numericRepresentationDifferences=0;
 const sourceHeaders=headers.slice(0,23);if(sourceHeaders.some((h,j)=>canon(h)!==canon(sheet[0][j])))throw Error('GBL workbook column mapping mismatch');
 for(let i=0;i<rows.length;i++)for(let j=1;j<23;j++){
  compared++;const left=rows[i][sourceHeaders[j]],right=sheet[i+1][j];
  if(j===4){if(parseGblNumber(left)!==parseGblNumber(right))mismatches++;else if(canon(left)!==canon(right))numericRepresentationDifferences++;}
  else if(canon(left)!==canon(right))mismatches++;
 }
 const groups=['GBL','CONTROL'].map(arm=>({arm,...describeGbl(people.filter(p=>p.arm===arm&&p.score!==null).map(p=>p.score))})),g=people.filter(p=>p.arm==='GBL'&&p.score!==null).map(p=>p.score),c=people.filter(p=>p.arm==='CONTROL'&&p.score!==null).map(p=>p.score),effect=compareGblGroups(g,c);
 const complete=people.filter(p=>p.items.every(v=>v!==null)),paired=people.filter(p=>p.arm==='GBL'&&p.activity!==null&&p.score!==null),reliability=alpha(complete.map(p=>p.items)),r=pearson(paired.map(p=>p.activity),paired.map(p=>p.score));
 const computed={N_total:people.length,N_GBL:groups[0].n,N_CONTROL:groups[1].n,Posttest_mean_GBL:groups[0].mean,Posttest_sd_GBL:groups[0].sd,Posttest_mean_CONTROL:groups[1].mean,Posttest_sd_CONTROL:groups[1].sd,Welch_t:effect.welch_t,MannWhitney_U:effect.mann_whitney_u_gbl,Cohen_d:effect.cohen_d,Motivation_alpha:reliability,'r(Activity,Post) in GBL':r};
 const reconciliation=authorMetrics.map(x=>({metric:x.Metric,archive_reported:parseGblNumber(x.Value,{integer:false}),recomputed:computed[x.Metric]??null,checked:Object.hasOwn(computed,x.Metric),matches:Object.hasOwn(computed,x.Metric)?Math.abs(Number(x.Value)-computed[x.Metric])<1e-9:null}));
 const groupAudit=authorGroups.flatMap(x=>['count','mean','std','median'].map(k=>{const actual=groups.find(g=>g.arm===x.arm)?.[{count:'n',mean:'mean',std:'sd',median:'median'}[k]];return{arm:x.arm,metric:k,reported:Number(x[k]),recomputed:actual,matches:Math.abs(Number(x[k])-actual)<1e-9};}));
 const paperComputed={mean_gbl:groups[0].mean,sd_gbl:groups[0].sd,mean_control:groups[1].mean,sd_control:groups[1].sd,welch_t:effect.welch_t,welch_df:effect.welch_df,cohen_d:effect.cohen_d,activity_post_r:r};
 const paperComparison=Object.entries(spec.paper_abstract.metrics).map(([metric,published])=>({metric,published,recomputed:paperComputed[metric],difference:paperComputed[metric]-published,matches_at_published_precision:Number(paperComputed[metric].toFixed(metric==='welch_df'?0:2))===published}));
 return{checked_on:spec.checked_on,source:spec.source,base_paper_doi:spec.base_paper_doi,whole_assal_model_validated:false,independent_study_count:1,groups,effect,bootstrap:bootstrapGbl(g,c),motivation:{items_n:8,complete_rows:complete.length,alpha:reliability,scale_mean:mean(complete.map(p=>mean(p.items))),interpretation_vi:'Độ nhất quán nội tại rất thấp trong gói dữ liệu này; không coi tổng 8 câu là thang động lực đã được xác nhận, không tách tùy ý thành ba nhu cầu.'},activity_post:{n:paired.length,pearson_r:r},
  data_quality:{...audit,workbook_response_rows:sheet.length-1,workbook_cells_compared:compared,workbook_cell_mismatches:mismatches,workbook_numeric_representation_differences:numericRepresentationDifferences,log_rows:logs.length,log_distinct_nonempty_ids:new Set(logs.map(x=>String(x.participant_id??'').trim()).filter(Boolean)).size,log_join_applied:false,randomization_linkage_verified:false,unique_participants_verified:false},
  archive_reconciliation:{metrics:reconciliation,checked:reconciliation.filter(x=>x.checked).length,matched:reconciliation.filter(x=>x.matches).length,not_recomputed:reconciliation.filter(x=>!x.checked).map(x=>x.metric),groups:groupAudit,group_fields_matched:groupAudit.filter(x=>x.matches).length,archive_labelled_d_matches_hedges_g_approx:Math.abs(Number(authorMetrics.find(x=>x.Metric==='Cohen_d')?.Value)-effect.hedges_g_approx)<1e-12,effect_size_note:'The archive-labelled Cohen_d differs from uncorrected pooled-SD Cohen d, but numerically matches d multiplied by 1 - 3/(4*(n1+n2-2)-1), a small-sample Hedges g approximation. Original author analysis code was not supplied, so this arithmetic observation does not establish the author implementation.'},
  paper_comparison:{source:spec.paper_abstract.url,accessed_on:spec.checked_on,metrics:paperComparison,all_metrics_match:paperComparison.every(x=>x.matches_at_published_precision),cause_of_difference:'Unknown; archive and later publication may reflect different processing or versions. Do not edit the data to force agreement.'},
  item_coverage:spec.item_coverage,license:spec.license,privacy:'Only aggregate summaries are returned. Raw archive is local reference material; survey codes are blank and no log participant IDs, URLs or timestamps are exposed through the API.',
  limits:['1,071 response rows are not independently verified as 1,071 unique participants.','Raw participant-code and group fields are blank; supplied arm labels are used descriptively and cannot be joined to log IDs.','No direct relatedness or autonomy items; one confidence item is not a validated perceived-competence scale.','Eight-item alpha is extremely low in this archive; engagement questions cannot be relabeled as a validated Assal instrument.','The archive statistics match recomputation but differ from the publisher abstract; cause is unestablished.','Quiz performance and learning experience are not observed secure-coding behavior or full security internalization.','No causal effect, factor-structure replication, original Assal ML model or full feedback-loop validation is claimed.']};
}
