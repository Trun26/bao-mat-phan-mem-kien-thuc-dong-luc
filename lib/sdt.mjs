import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parse} from 'csv-parse/sync';
import {mean,association,holm} from './stats.mjs';
const root=new URL('../',import.meta.url),sha=b=>createHash('sha256').update(b).digest('hex');
export function scaleValue(raw,{min=1,max=5,reverse=false}={}){
 if(raw===null||raw===undefined||String(raw).trim()==='')return null;
 const n=Number(raw);if(!Number.isInteger(n)||n<min||n>max)throw new Error('Câu trả lời ngoài thang đo.');
 return reverse?min+max-n:n;
}
export function alpha(completeRows){
 if(completeRows.length<3)return null;const k=completeRows[0].length;
 if(k<2||completeRows.some(r=>r.length!==k||r.some(x=>!Number.isFinite(x))))throw new Error('Alpha chỉ nhận các dòng đủ câu hỏi.');
 const variance=a=>{const m=mean(a);return a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1);};
 const total=variance(completeRows.map(r=>r.reduce((a,b)=>a+b,0)));
 return total?k/(k-1)*(1-Array.from({length:k},(_,j)=>variance(completeRows.map(r=>r[j]))).reduce((a,b)=>a+b,0)/total):null;
}
export function scoreRusso(rows,spec){
 return spec.field_maps.map((fields,wave)=>{
  const people=rows.map(row=>Object.fromEntries(Object.entries(spec.groups).map(([name,items])=>{
   const values=items.map(i=>scaleValue(row[fields[i-1]],{reverse:spec.reverse_items.includes(i)})),valid=values.filter(v=>v!==null);
   return [name,{values,answered:valid.length,available:mean(valid),complete:valid.length===items.length?mean(valid):null}];
  })));
  const scales=Object.keys(spec.groups).map(name=>{const complete=people.filter(p=>p[name].complete!==null);return {construct:name,available_n:people.filter(p=>p[name].available!==null).length,complete_n:complete.length,complete_mean:mean(complete.map(p=>p[name].complete)),alpha:alpha(complete.map(p=>p[name].values))};});
  const pairs=[['competence','autonomy'],['relatedness','autonomy'],['competence','relatedness']].map(([a,b],i)=>{const p=people.filter(p=>p[a].complete!==null&&p[b].complete!==null).map(p=>[p[a].complete,p[b].complete]);return {a,b,...association(p,{seed:20261214+wave*10+i,permutations:4999,bootstraps:1000})};});
  const corrected=holm(pairs.map(p=>p.p));pairs.forEach((p,i)=>p.p_holm_within_wave=corrected[i]);
  return {wave:wave+1,scales,pairs,three_scales_complete_n:people.filter(p=>Object.values(p).every(s=>s.complete!==null)).length};
 });
}
export function auditKeller(rows,spec){
 const screened=rows.filter(r=>Number(r.Attention_1)===1&&Number(r.Attention_2)===6&&Number(r.Attention_3)===1&&Number(r.Attention_4)===1&&Number(r.Duration__in_seconds_)>390);
 const people=screened.map(r=>Object.fromEntries(Object.entries(spec.groups).map(([name,fields])=>{const v=fields.map(k=>scaleValue(r[k],{max:6}));return [name,v.every(x=>x!==null)?mean(v):null];})));
 const scales=Object.entries(spec.groups).map(([name,fields])=>{
  const complete=screened.map(r=>fields.map(k=>scaleValue(r[k],{max:6}))).filter(r=>r.every(x=>x!==null));
  return {construct:name,items:fields.length,complete_n:complete.length,mean:mean(complete.map(r=>mean(r))),alpha:alpha(complete)};
 });
 const pairs=Object.keys(spec.groups).filter(k=>k!=='security_intention').map((a,i)=>({a,b:'security_intention',...association(people.filter(p=>p[a]!==null&&p.security_intention!==null).map(p=>[p[a],p.security_intention]),{seed:20261514+i,permutations:4999,bootstraps:1000})}));
 const adjusted=holm(pairs.map(p=>p.p));pairs.forEach((p,i)=>p.p_holm=adjusted[i]);
 return {raw_n:rows.length,after_attention_and_duration_n:screened.length,excluded_first_stage:rows.length-screened.length,reported_final_n:spec.reported_final_n,final_author_sample_reproduced:false,scales,pairs,scope:spec.analysis_scope,association_scope:'Exploratory motivation–intention associations on first-stage-screened responses only; not reproduction of the authors final latent profiles/regression, not Assal whole-model validation.'};
}
export function auditConfirmatory(rows,spec){
 const screened=rows.filter(r=>Number(r.Test_item)===3&&Number(r.Duration__in_seconds_)>=240&&spec.tasks.every(t=>String(r[`A${t}_Task1_IVs_10`]??'').trim()===''||Number(r[`A${t}_Task1_IVs_10`])===7));
 const tasks=spec.tasks.map((task,j)=>{
  const people=screened.map(row=>Object.fromEntries(Object.entries(spec.groups).map(([name,items])=>{
   const values=items.map(i=>scaleValue(row[`A${task}_Task1_IVs_${i}`],{max:7,reverse:spec.reverse_items.includes(i)}));return [name,{values,score:values.every(v=>v!==null)?mean(values):null}];
  })));
  const scales=Object.keys(spec.groups).map(name=>{const complete=people.filter(p=>p[name].score!==null);return {construct:name,complete_n:complete.length,mean:mean(complete.map(p=>p[name].score)),alpha:alpha(complete.map(p=>p[name].values))};});
  const pairs=[['competence','autonomy'],['relatedness','autonomy'],['competence','relatedness']].map(([a,b],i)=>({a,b,...association(people.filter(p=>p[a].score!==null&&p[b].score!==null).map(p=>[p[a].score,p[b].score]),{seed:20261314+j*10+i,permutations:4999,bootstraps:1000})}));
  const adjusted=holm(pairs.map(p=>p.p));pairs.forEach((p,i)=>p.p_holm_within_task=adjusted[i]);
  return {task,name:spec.task_names[j],scales,pairs,three_scales_complete_n:people.filter(p=>Object.values(p).every(s=>s.score!==null)).length};
 });
 return {raw_n:rows.length,screened_n:screened.length,primary_task:spec.primary_task,tasks,independence:spec.independence,scope:spec.coverage,method:'Author screening and task-specific scale composition; reverse item 9 as 8-x. Complete items required for each scale. Coding task predeclared as primary; other tasks describe the same people and are not independent datasets. No pooled task-row inference.'};
}
export async function loadSDTFiles(){
 const manifest=JSON.parse(await fs.readFile(new URL('sources/sdt/manifest.json',root),'utf8'));
 const data={};for(const f of manifest.files){const b=await fs.readFile(new URL(f.path,root));if(sha(b)!==f.sha256)throw new Error('Checksum dữ liệu SDT không khớp: '+f.path);data[f.path]=parse(b.toString('utf8'),{columns:true,bom:true});}
 return {manifest,data};
}
export async function analyzeSDT(){
 const {manifest,data}=await loadSDTFiles();
 const waves=scoreRusso(data['data/sdt/russo2024_items.csv'],manifest.russo);
 return {checked_on:manifest.checked_on,original_paper:manifest.original_paper,fully_eligible_independent_assal_security_datasets:0,target:3,whole_assal_model_validated:false,
  russo:{source:manifest.russo.data_doi,raw_rows:manifest.russo.original_rows,independent_cohorts:1,primary_wave:1,waves,scope:manifest.russo.coverage,method:'Primary analysis: wave 1, complete six-item scales. Other waves are descriptive sensitivity checks of the same cohort. Spearman, participant bootstrap percentile CI (1,000), 4,999 permutations, Holm within each wave. No cross-wave pooled inference; no causal or security-validation claim.'},
  keller:auditKeller(data['data/sdt/keller2026_items.csv'],manifest.keller),
  russo_confirmatory:auditConfirmatory(data['data/sdt/russo2023_confirmatory_items.csv'],manifest.russo_confirmatory),
  missing:['Three independent datasets with compatible security-context measures on the same individuals.','Direct competence, relatedness and autonomy measures together with security learning, collaboration, autonomous motivation and security practice outcomes.','Longitudinal or experimental observations if testing directionality and feedback loops.','Full Assal interviews and independent coding if attempting the original qualitative reconstruction.'],
  note:'These are three downloaded candidate samples with partial construct coverage. They are not three completed validations of Assal. Fields missing in one dataset cannot be filled by unrelated respondents in another dataset.'};
}
