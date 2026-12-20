import assert from 'node:assert/strict';
const base=process.env.BASE_URL||'http://127.0.0.1:3039';
const get=async name=>{const r=await fetch(base+'/api/'+name);assert.equal(r.status,200);return r.json();};
const p=await get('paper-check');assert.equal(p.matches,18);assert.equal(p.total,18);assert.ok(p.comparisons.every(r=>r.roundingMatch));
const b=await get('benchmark');assert.deepEqual(b.datasets.map(d=>d.n),[775,137,32]);
for(const d of b.datasets){assert.deepEqual(d.summary.map(r=>r.model),['mean','ridge','knn']);assert.equal(d.runs.length,9);assert.equal(d.paired.length,2);assert.ok(d.paired.every(r=>r.low<=r.high));}
console.log('Verification API passed: published 18/18 coefficients, 3 sources, common methods, paired intervals.');
