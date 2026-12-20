import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readDataset,describeOther} from '../lib/data.mjs';
import {analyzeOSF} from '../lib/analyze.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const input=process.argv[2]?path.resolve(process.argv[2]):path.join(root,'data/raw/DSQ_For_Analysis.xlsx');
const dataset=await readDataset(await fs.readFile(input),path.basename(input));
const result=analyzeOSF(dataset);
await fs.mkdir(path.join(root,'results'),{recursive:true});
await fs.writeFile(path.join(root,'results/osf_analysis.json'),JSON.stringify(result,null,2));
const csv=(headers,rows)=>[headers,...rows].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
await fs.writeFile(path.join(root,'results/model_comparison.csv'),'\uFEFF'+csv(['seed','model','n','MAE','RMSE','PoissonDeviance'],result.models.runs.map(r=>[r.seed,r.model,r.n,r.mae,r.rmse,r.poissonDeviance])));
await fs.writeFile(path.join(root,'results/associations.csv'),'\uFEFF'+csv(['field','label','n','rho','CI_low','CI_high','p_permutation','p_Holm'],result.associations.map(r=>[r.field,r.label,r.n,r.rho,...r.ci,r.p,r.pHolm])));
await fs.writeFile(path.join(root,'results/data_quality.csv'),'\uFEFF'+csv(['field','label','n','valid','blank','outside_scale'],result.quality.map(r=>[r.field,r.label,r.total,r.valid,r.blank,r.outside])));
try{const aux=await readDataset(await fs.readFile(path.join(root,'data/raw/zenodo_pilot.csv')),'zenodo.csv');await fs.writeFile(path.join(root,'results/zenodo_profile.json'),JSON.stringify(describeOther(aux),null,2));}catch(e){console.error('Chưa có bộ khảo sát phụ:',e.message);}
console.log(JSON.stringify({summary:result.summary,models:result.models.summary,associations:result.associations.map(r=>({field:r.field,rho:r.rho,n:r.n,pHolm:r.pHolm})),fitWarnings:result.models.fitWarnings,runtimeMs:result.method.runtimeMs},null,2));
