import fs from 'node:fs/promises';
import {auditSourceEligibility} from '../lib/source_eligibility.mjs';
const root=new URL('../',import.meta.url),r=await auditSourceEligibility(root);
await fs.writeFile(new URL('results/source_eligibility.json',root),JSON.stringify(r,null,2)+'\n');
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const cols=['id','cohort','title','method','domain','response_artifact_obtained','competence','relatedness','autonomy','security_learning','security_internalization','ready_for_full_scope_application','decision_vi'];
await fs.writeFile(new URL('results/source_eligibility.csv',root),cols.join(',')+'\n'+r.sources.map(s=>cols.map(k=>csv(s.constructs[k]??s[k])).join(',')).join('\n')+'\n');
console.log(JSON.stringify({source_records:r.source_records,available_cohorts:r.independent_available_cohorts,full_scope_application_cohorts:r.full_scope_application_cohorts,completed_full_model_validations:r.completed_full_model_validations}));
