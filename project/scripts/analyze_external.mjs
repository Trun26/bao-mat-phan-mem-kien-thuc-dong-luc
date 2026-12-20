import fs from 'node:fs/promises';
import {analyzeExternal} from '../lib/external.mjs';
const result=await analyzeExternal();
await fs.writeFile(new URL('../results/external_analysis.json',import.meta.url),JSON.stringify(result,null,2));
const lines=['dataset,model,n,mae,rmse,normalized_mae'];
for(const d of result.datasets){console.log(JSON.stringify({dataset:d.id,raw:d.rows,complete:d.models.n,authorTablesMatch:d.tables?.every(t=>t.allCountsMatch),metrics:d.models.summary}));for(const m of d.models.summary)lines.push([d.id,m.model,d.models.n,m.mae,m.rmse,m.normalizedMAE].join(','));}
await fs.writeFile(new URL('../results/external_model_comparison.csv',import.meta.url),lines.join('\n')+'\n');
