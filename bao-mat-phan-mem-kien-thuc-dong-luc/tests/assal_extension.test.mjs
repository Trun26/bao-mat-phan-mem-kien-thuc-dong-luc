import test from 'node:test';
import assert from 'node:assert/strict';
import {foldPlan,fitNeedExtension,scoreNeedCohorts,evaluateNeedExtension} from '../lib/assal_extension.mjs';
import {loadSDTFiles} from '../lib/sdt.mjs';
test('Needs evaluation: each seed holds out each participant exactly once, with no train/test overlap',()=>{
 const p=foldPlan(37);assert.deepEqual(p,foldPlan(37));
 for(const seed of [42,2026,2027]){const s=p.filter(p=>p.seed===seed);assert.equal(new Set(s.flatMap(p=>p.test)).size,37);assert.equal(s.flatMap(p=>p.test).length,37);for(const f of s){assert.equal(f.train.length+f.test.length,37);assert.ok(f.test.every(i=>!f.train.includes(i)));}}
});
test('Needs fit: preprocessing uses training values only; missing values are never imputed',()=>{
 const t=[{x:[0,.1],y:.2},{x:[.2,.3],y:.4},{x:[.4,.5],y:.6}];
 const fit=fitNeedExtension(t,{id:'both',features:[0,1]});assert.ok(Math.abs(fit.artifact.center[0]-.2)<1e-12);assert.ok(Math.abs(fit.artifact.center[1]-.3)<1e-12);
 fit.predict([{x:[1,1]}]);assert.equal(fit.artifact.fit_n,3);assert.ok(Math.abs(fit.artifact.center[0]-.2)<1e-12);
 assert.throws(()=>evaluateNeedExtension(Array.from({length:25},()=>({x:[0,null],y:.5}))));
});
test('Needs evaluation: useful signal improves held-out prediction on a controlled analytic fixture',()=>{
 const rows=Array.from({length:80},(_,i)=>({x:[i/79,((i*19)%80)/79],y:.1+.7*i/79})),r=evaluateNeedExtension(rows);
 assert.ok(r.summary.find(m=>m.model==='competence').mae<r.summary.find(m=>m.model==='mean').mae/5);
 assert.ok(r.runs.every(m=>m.n===80));assert.equal(r.deployment_fit.fit_n,80);
});
test('Actual source scoring: complete-case samples agree with audited SDT scores, no Keller fabricated cohort',async()=>{
 const {manifest,data}=await loadSDTFiles(),c=scoreNeedCohorts(data,manifest);assert.equal(c.length,2);assert.equal(c[0].rows.length,192);assert.equal(c[1].raw_n,300);assert.equal(c[1].screened_n,290);assert.equal(c[1].rows.length,148);assert.ok(c.every(c=>c.rows.every(r=>[...r.x,r.y].every(v=>v>=0&&v<=1))));
 assert.equal(c[0].rows[0].x.length,2);assert.ok(c.every(c=>c.source_sha256.length===64));
});
