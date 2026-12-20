import test from 'node:test';import assert from 'node:assert/strict';
import {knn,pairedCI,benchmark} from '../lib/benchmark.mjs';
test('kNN dùng tập train và ổn định khi predictor không đổi',()=>{
 const predict=knn(Array.from({length:10},()=>({x:[1,2],y:3})));assert.deepEqual(predict([[1,2],[100,-5]]),[3,3]);
});
test('Bootstrap cặp cho sai khác hằng có khoảng đúng',()=>{const c=pairedCI(Array(20).fill(-1));assert.equal(c.difference,-1);assert.equal(c.low,-1);assert.equal(c.high,-1);});
test('Ba phương pháp khôi phục đầu ra hằng, đủ mẫu ở từng seed',()=>{const b=benchmark(Array.from({length:25},(_,i)=>({x:[i%4],y:2})),3,['x']);for(const s of b.summary)assert.ok(s.mae<1e-8);for(const r of b.runs)assert.equal(r.n,25);assert.ok(b.hardest.every(r=>!('position' in r)));});
