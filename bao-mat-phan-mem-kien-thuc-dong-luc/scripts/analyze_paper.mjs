import fs from 'node:fs/promises';import {analyzePaper} from '../lib/paper.mjs';
const r=await analyzePaper(),out=new URL('../results/',import.meta.url);
await fs.writeFile(new URL('assal_reconstruction.json',out),JSON.stringify(r,null,2));
const csv=['learning_type,activities,raw_mentions,unique_pairs,distinct_participants',...r.tables.learning.map(a=>[a.type,a.activities,a.raw_mentions,a.unique_pairs,a.distinct_participants].join(','))].join('\n');await fs.writeFile(new URL('assal_learning.csv',out),csv+'\n');
console.log(JSON.stringify({doi:r.manifest.doi,n:r.tables.n,experience:r.tables.experience,meanDifference:r.tables.meanDifference,learning:r.tables.learning,anomalies:r.tables.anomalies,frameworkCases:r.applications.length,distinctIDs:new Set(r.applications.map(c=>c.participant_id)).size},null,2));
