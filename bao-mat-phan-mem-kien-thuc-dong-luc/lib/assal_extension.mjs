// A student-defined predictive extension, NOT a numerical model published by Assal.
import {loadSDTFiles,scaleValue} from './sdt.mjs';
import {mean,fitModel,rng,shuffle,metrics} from './stats.mjs';
import {pairedCI} from './benchmark.mjs';
const specs=[{id:'mean',features:[]},{id:'competence',features:[0]},
 {id:'relatedness',features:[1]},{id:'competence_relatedness',features:[0,1]}];
const clamp=x=>Math.max(0,Math.min(1,x));
const completeMean=values=>values.every(v=>v!==null)?mean(values):null;
export function scoreNeedCohorts(data,manifest){
 const first=manifest.russo,fields=first.field_maps[0];
 const general=data['data/sdt/russo2024_items.csv'].map(row=>Object.fromEntries(Object.entries(first.groups).map(([name,items])=>[name,completeMean(items.map(i=>scaleValue(row[fields[i-1]],{reverse:first.reverse_items.includes(i)})))])));
 const second=manifest.russo_confirmatory;
 const screened=data['data/sdt/russo2023_confirmatory_items.csv'].filter(r=>Number(r.Test_item)===3&&Number(r.Duration__in_seconds_)>=240&&second.tasks.every(t=>String(r[`A${t}_Task1_IVs_10`]??'').trim()===''||Number(r[`A${t}_Task1_IVs_10`])===7));
 const task=screened.map(row=>Object.fromEntries(Object.entries(second.groups).map(([name,items])=>[name,completeMean(items.map(i=>scaleValue(row[`A${second.primary_task}_Task1_IVs_${i}`],{max:7,reverse:second.reverse_items.includes(i)})))])));
 const make=(id,label,people,min,max,doi,path,rawN)=>({id,label,raw_n:rawN,screened_n:people.length,source_doi:doi,
  source_sha256:manifest.files.find(f=>f.path===path).sha256,range:[min,max],
  rows:people.filter(p=>['competence','relatedness','autonomy'].every(k=>p[k]!==null)).map(p=>({x:[(p.competence-min)/(max-min),(p.relatedness-min)/(max-min)],y:(p.autonomy-min)/(max-min)}))});
 return [make('russo2024_w1','Russo 2024 · đợt 1',general,1,5,first.data_doi,'data/sdt/russo2024_items.csv',first.original_rows),
  make('russo2023_coding','Russo 2023 · hoạt động viết mã',task,1,7,second.data_doi,'data/sdt/russo2023_confirmatory_items.csv',second.original_rows)];
}
export function foldPlan(n,{seeds=[42,2026,2027],folds=5}={}){
 if(!Number.isInteger(n)||n<20||!Number.isInteger(folds)||folds<2||folds>n||!seeds.length||new Set(seeds).size!==seeds.length)throw new Error('Thiết lập chia mẫu không hợp lệ.');
 return seeds.flatMap(seed=>{const order=shuffle(Array.from({length:n},(_,i)=>i),rng(seed));return Array.from({length:folds},(_,fold)=>({seed,fold,train:order.filter((_,i)=>i%folds!==fold),test:order.filter((_,i)=>i%folds===fold)}));});
}
export function fitNeedExtension(train,spec){
 const X=train.map(r=>spec.features.map(j=>r.x[j])),model=fitModel(X,train.map(r=>r.y),spec.features.length?'ridge':'mean',{lambda:1});
 return {predict:rows=>model.predict(rows.map(r=>spec.features.map(j=>r.x[j]))).map(clamp),
  artifact:{model:spec.id,feature_indices:spec.features,lambda:spec.features.length?1:null,
   center:model.center??[],scale:model.scale??[],weights:model.weights??[],mean:model.value??null,
   output_range:[0,1],intercept_penalized:false,fit_n:train.length}};
}
export function evaluateNeedExtension(rows,options={}){
 if(rows.some(r=>r.x.length!==2||[...r.x,r.y].some(x=>!Number.isFinite(x)||x<0||x>1)))throw new Error('Cần đủ ba thang nhu cầu, đã quy về [0,1]; không điền biến thiếu.');
 const plan=foldPlan(rows.length,options),predictions=[],losses=rows.map(()=>Object.fromEntries(specs.map(s=>[s.id,[]])));
 for(const split of plan){const train=split.train.map(i=>rows[i]),test=split.test.map(i=>rows[i]);
  for(const spec of specs){const fit=fitNeedExtension(train,spec),p=fit.predict(test);
   split.test.forEach((id,i)=>{losses[id][spec.id].push(Math.abs(rows[id].y-p[i]));predictions.push({seed:split.seed,fold:split.fold,model:spec.id,actual:rows[id].y,prediction:p[i],absolute_error:Math.abs(rows[id].y-p[i])});});
  }
 }
 const seeds=[...new Set(plan.map(p=>p.seed))],runs=seeds.flatMap(seed=>specs.map(spec=>{const p=predictions.filter(p=>p.seed===seed&&p.model===spec.id),y=p.map(p=>p.actual),pred=p.map(p=>p.prediction),m=metrics(y,pred),v=y.reduce((s,x)=>s+(x-mean(y))**2,0);return {seed,model:spec.id,n:m.n,mae:m.mae,rmse:m.rmse,r2:v?1-y.reduce((s,x,i)=>s+(x-pred[i])**2,0)/v:null};}));
 const summary=specs.map(spec=>{const r=runs.filter(r=>r.model===spec.id);return {model:spec.id,mae:mean(r.map(r=>r.mae)),rmse:mean(r.map(r=>r.rmse)),r2:mean(r.map(r=>r.r2)),mae_min:Math.min(...r.map(r=>r.mae)),mae_max:Math.max(...r.map(r=>r.mae))};});
 const comparisons=specs.slice(1).map(spec=>({model:spec.id,reference:'mean',...pairedCI(losses.map(r=>mean(r[spec.id])-mean(r.mean)),{seed:20261214,repeats:2000})}));
 for(const reference of ['competence','relatedness'])comparisons.push({model:'competence_relatedness',reference,...pairedCI(losses.map(r=>mean(r.competence_relatedness)-mean(r[reference])),{seed:20261214,repeats:2000})});
 return {n:rows.length,seeds,folds:plan.length/seeds.length,feature_names:['competence','relatedness'],target:'autonomy',summary,runs,comparisons,
  largest_errors:predictions.filter(p=>p.model==='competence_relatedness').sort((a,b)=>b.absolute_error-a.absolute_error).slice(0,10),
  deployment_fit:fitNeedExtension(rows,specs[3]).artifact,
  evaluation:'Within-cohort complete cases; identical people and folds for every model. Ridge lambda=1 fixed; scaling fitted only on training folds. Target and predictors use theoretical endpoint normalization, not sample-fitted scaling. Final full-data fit is an export, not an additional test result.',
  uncertainty:'Paired percentile bootstrap over participant-averaged OOF absolute losses; negative difference favors the model. Conditional on this sample and fold plan; overlapping training samples and population selection are not modeled. Seeds are not independent studies.'};
}
export async function analyzeAssalExtension(){
 const {manifest,data}=await loadSDTFiles(),cohorts=scoreNeedCohorts(data,manifest);
 return {checked_on:'2026-12-14',base_paper_doi:'10.1093/cybsec/tyaf005',type:'student_defined_partial_predictive_extension',whole_assal_model_validated:false,
  compatible_security_datasets_completed:0,required_security_datasets:3,
  question:'Trong từng mẫu lập trình viên, competence và relatedness có giúp dự đoán autonomy tốt hơn trung bình mẫu huấn luyện không?',
  cohorts:cohorts.map(({rows,...meta})=>({...meta,excluded_quality_n:meta.raw_n-meta.screened_n,excluded_incomplete_n:meta.screened_n-rows.length,...evaluateNeedExtension(rows)})),
  excluded:[{id:'keller2026',reason:'Không có thang đo nhu cầu competence và relatedness; regulation của động lực không phải autonomy-need. Không chạy cùng phương trình, không điền hay ghép người từ nguồn khác.'}],
  limits:['Assal publishes a qualitative conceptual framework, not this regression or a checkpoint.','These cohorts measure general or task-specific needs, not security internalization.','Short adapted task scales and six-item general scales are not established as measurement invariant. Endpoint normalization does not establish equivalence.','Autonomy-need scores do not directly measure autonomous motivation to practice software security.','Cross-sectional prediction cannot estimate causation, reciprocal feedback, learning, collaboration or observed security outcomes.','Two cohorts are evaluated separately; no pooled training, cross-dataset transfer claim or SOTA comparison.']};
}
