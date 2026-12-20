import fs from 'node:fs/promises';import {createHash} from 'node:crypto';import {parse} from 'csv-parse/sync';
import {mean} from './stats.mjs';import {alpha,scaleValue} from './sdt.mjs';
const root=new URL('../',import.meta.url),sha=b=>createHash('sha256').update(b).digest('hex');
export const observedNumber=v=>{if(v===null||v===undefined||String(v).trim()==='')return null;const n=Number(v);if(!Number.isFinite(n))throw new Error('Invalid numeric response.');return n;};
const summary=a=>({n:a.length,mean:mean(a),sd:a.length<2?null:Math.sqrt(a.reduce((s,v)=>s+(v-mean(a))**2,0)/(a.length-1))});
const sumComplete=a=>a.every(v=>v!==null)?a.reduce((s,x)=>s+x,0):null;
const isObserved=v=>v!==null;
export function passesTrainingTimeScreen(row){return ['Minuten_Pretest','Minuten_Posttest','Minuten_FollowUp'].every(k=>{const v=observedNumber(row[k]);if(v!==null&&(!Number.isFinite(v)||v<0))throw new Error('Invalid completion time.');return v===null||v>7.5;});}
export function auditSjt(rows,spec){
 const components=['TA','TI','TIA','TC','TJ','TM','TCFU'];
 let compared_testlets=0,compared_totals=0,mismatched_testlets=0,mismatched_totals=0;
 const scored=rows.map(row=>{const scores=[1,2,3].map(time=>{
  const testlets=[1,2,3].map(task=>{const fields=components.map(part=>`A${task}.0${time}_${part}_Scoring`),values=fields.map(k=>{const v=observedNumber(row[k]);if(v!==null&&(!Number.isInteger(v)||v<0||v>2))throw new Error('Invalid SJT component score: '+k);return v;});
   const actual=sumComplete(values),stored=observedNumber(row[`Total_A${task}_0${time}_Score`]);if(actual!==null&&stored!==null){compared_testlets++;if(Math.abs(actual-stored)>1e-9)mismatched_testlets++;}return actual;});
  const total=sumComplete(testlets),stored=observedNumber(row[['Pretest_Gesamt','Posttest_Gesamt','FollowUp_Gesamt'][time-1]]);if(total!==null&&stored!==null){compared_totals++;if(Math.abs(total-stored)>1e-9)mismatched_totals++;}return total;
 });return {group:observedNumber(row.control),scores,keep:passesTrainingTimeScreen(row)};});
 if(scored.some(p=>![0,1].includes(p.group)))throw new Error('Unknown trial group.');
 const kept=scored.filter(r=>r.keep),counts=Object.fromEntries([0,1].map(g=>[g,kept.filter(r=>r.group===g).length]));
 const waves=[0,1,2].flatMap(t=>[0,1].map(g=>({wave:t,group:g,...summary(kept.filter(p=>p.group===g&&p.scores[t]!==null).map(p=>p.scores[t]))})));
 const changes=[[0,1],[0,2],[1,2]].flatMap(([a,b])=>[0,1].map(g=>{const paired=kept.filter(p=>p.group===g&&p.scores[a]!==null&&p.scores[b]!==null);return {from:a,to:b,group:g,...summary(paired.map(p=>p.scores[b]-p.scores[a]))};}));
 return {raw_n:rows.length,screened_n:kept.length,excluded_time_n:rows.length-kept.length,group_counts:counts,
  matches_published_sample:kept.length===spec.reported_screened_n&&Object.keys(spec.reported_groups).every(k=>counts[k]===spec.reported_groups[k]),
  score_sum_audit:{compared_testlets,mismatched_testlets,compared_totals,mismatched_totals},waves,paired_changes:changes,
  scope:spec.coverage,screen:spec.screen,
  method:'Recompute each stored testlet from seven stored 0–2 scoring components; total is the strict sum of three testlets (0–42). Original item-answer scoring rules are not independently reimplemented. No missing-as-zero conversion. Descriptive observed-score changes only; not the published latent change score model, cluster-adjusted intervention effect or causal estimate.'};
}
export function auditTrainingMotivation(rows,spec){
 const waves=spec.waves.map((prefix,wave)=>{
  const people=rows.map(row=>({group:observedNumber(row.control),scales:Object.fromEntries(Object.entries(spec.groups).map(([name,fields])=>{const values=fields.map(k=>scaleValue(row[prefix+k],{max:6}));return [name,{values,score:values.every(isObserved)?mean(values):null}];}))}));
  return {wave,scales:Object.keys(spec.groups).flatMap(construct=>[0,1].map(group=>{const complete=people.filter(p=>p.group===group&&p.scales[construct].score!==null);return {construct,group,...summary(complete.map(p=>p.scales[construct].score)),alpha:alpha(complete.map(p=>p.scales[construct].values))};})),complete_five_scales_n:people.filter(p=>Object.values(p.scales).every(s=>s.score!==null)).length,people};
 });
 const changes=[[0,1],[0,2],[1,2]].flatMap(([a,b])=>Object.keys(spec.groups).flatMap(construct=>[0,1].map(group=>{const paired=rows.map((_,i)=>[waves[a].people[i],waves[b].people[i]]).filter(([x,y])=>x.group===group&&x.scales[construct].score!==null&&y.scales[construct].score!==null);return {from:a,to:b,construct,group,...summary(paired.map(([x,y])=>y.scales[construct].score-x.scales[construct].score))};})));
 return {raw_n:rows.length,waves:waves.map(({people,...w})=>w),paired_changes:changes,scope:spec.coverage,
  method:'All raw rows described, separately from SJT filtering; full scale items required. Paired changes use the same people with two observed complete scales. No imputation, pooling across waves, significance or causal claim. No author motivation analysis code was supplied in this node.'};
}
export async function analyzeTraining(){
 const manifest=JSON.parse(await fs.readFile(new URL('sources/training/manifest.json',root),'utf8')),data={};
 for(const f of manifest.files){const b=await fs.readFile(new URL(f.path,root));if(sha(b)!==f.sha256)throw new Error('Training data checksum mismatch: '+f.path);data[f.path]=parse(b.toString('utf8'),{columns:true,bom:true});}
 return {checked_on:manifest.checked_on,base_paper_doi:manifest.base_paper_doi,whole_assal_model_validated:false,independent_study_count:1,
  motivation:auditTrainingMotivation(data['data/training/motivation_items.csv'],manifest.motivation),sjt:auditSjt(data['data/training/sjt_items.csv'],manifest.sjt),
  independence:manifest.independence,license:manifest.license,privacy:manifest.privacy,
  coverage:{security_context:true,motivational_regulations:true,performance_competence:true,perceived_competence_need:false,relatedness_need:false,autonomy_need:false,full_assal:false},
  limits:['Two files, trial arms and three waves are not separate independent datasets.','No cross-file participant join by row order.','SJT performance is distinct from perceived competence in Assal.','Motivation file lacks all three psychological-need scales.','Observed-score checks do not reproduce latent change score modeling or cluster-adjusted causal inference.','Sample is vocational apprentices, not a professional software-developer sample.']};
}
