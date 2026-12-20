import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeExternal,evaluateExternal} from '../lib/external.mjs';
const result=await analyzeExternal(),[m,a]=result.datasets;
test('Mobile: 137 phản hồi, 32 cột, cả sáu bảng gốc khớp từng số đếm',()=>{
 assert.equal(m.rows,137);assert.equal(m.columns,32);assert.equal(m.tables.length,6);assert.ok(m.tables.every(t=>t.allCountsMatch));
 assert.equal(m.sha256,'a9e07c544998d538b8e3b7ebcfafad6dbbb25db399a757343151c48b27d7d2a2');
 assert.equal(m.tables.find(t=>t.question===12).mentions,227);
 assert.equal(m.tables.find(t=>t.question===12).categories.find(c=>c.option==='Adherence to secure coding practices').calculated,115);
 assert.equal(Object.values(m.targetCounts).reduce((a,b)=>a+b,0),137);
});
test('Abertay: đúng sheet responses, 34 người, 32 đủ biến; không gán CA giả',()=>{
 assert.equal(a.rows,34);assert.equal(a.columns,20);assert.equal(a.models.n,32);assert.equal(Object.values(a.targetCounts).reduce((a,b)=>a+b,0),34);
 assert.equal(a.sha256,'67f7c77174e771ffd71a798b3c77c251dd6d1b056a409ac5c99538251ffc3c62');
 assert.deepEqual(Object.keys(a.targetCounts).sort(),['Frequently','Never','Occasionally','Rarely']);assert.ok(a.target.includes('Q2'));
});
test('Các seed/fold phủ toàn bộ mỗi mẫu, không sinh NaN hoặc sai số âm',()=>{
 for(const d of [m,a]){assert.equal(d.models.runs.length,9);for(const r of d.models.runs){assert.equal(r.n,d.models.n);assert.ok(Number.isFinite(r.mae)&&r.mae>=0);assert.ok(r.rmse>=r.mae-1e-12);}}
});
test('Đánh giá nhỏ được từ chối; baseline hằng cho kết quả đúng; kNN xác định',()=>{
 assert.throws(()=>evaluateExternal([],3));const data=Array.from({length:25},(_,i)=>({x:[i%3],y:2}));
 const r=evaluateExternal(data,3);for(const s of r.summary)assert.ok(s.mae<1e-8);assert.deepEqual(r,evaluateExternal(data,3));
});
