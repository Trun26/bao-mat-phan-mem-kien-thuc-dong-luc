import test from 'node:test';
import assert from 'node:assert/strict';
import {ranks,spearman,holm,fitModel,metrics,association,repeatedCV} from '../lib/stats.mjs';
test('Spearman xử lý hạng đồng hạng theo giá trị trung bình',()=>{
 assert.deepEqual(ranks([4,1,1,3]),[4,1.5,1.5,3]);
 assert.ok(Math.abs(spearman([1,1,2,3],[1,2,3,4])-0.9486832980505138)<1e-12);
 assert.equal(spearman([1,2,3],[3,2,1]),-1);
 assert.equal(spearman([1,1,1],[2,3,4]),null);
});
test('Hiệu chỉnh Holm kiểm soát bảy phép thử, không bỏ null thành 0',()=>{
 const p=holm([.01,.04,.03,null]);assert.deepEqual(p,[.03,.06,.06,null]);
});
test('Hồi quy không chuẩn hóa bằng dữ liệu kiểm thử',()=>{
 const model=fitModel([[0],[1],[2]],[1,3,5],'ridge',{lambda:0});
 assert.equal(model.center[0],1);assert.ok(Math.abs(model.predict([[3]])[0]-7)<1e-10);
 assert.equal(model.predict([[10000]])[0],12);
});
test('Poisson khôi phục trung bình với predictor không đổi',()=>{
 const m=fitModel([[0],[0],[0]],[1,2,3],'poisson');
 assert.ok(Math.abs(m.predict([[0]])[0]-2)<1e-6);
 assert.equal(m.converged,true);
});
test('Chỉ số hồi quy có kết quả giải tích kiểm tra độc lập',()=>{
 const m=metrics([0,2],[1,1]);assert.equal(m.mae,1);assert.equal(m.rmse,1);
 assert.ok(Math.abs(m.poissonDeviance-2*Math.log(2))<1e-12);
});
test('Hoán vị và bootstrap tái lập với seed cố định',()=>{
 const pairs=Array.from({length:30},(_,i)=>[i,i%6]);
 assert.deepEqual(association(pairs,{seed:7,permutations:99,bootstraps:50}),association(pairs,{seed:7,permutations:99,bootstraps:50}));
});
test('Mỗi lượt CV kiểm thử đủ mẫu, kết quả tái lập',()=>{
 const fixture=Array.from({length:40},(_,i)=>({x:[i%5,(i*7)%11],y:i%13}));
 const a=repeatedCV(fixture,{seeds:[7],folds:5});
 assert.equal(a.runs.length,3);assert.ok(a.runs.every(r=>r.n===40));
 assert.deepEqual(a,repeatedCV(fixture,{seeds:[7],folds:5}));
 assert.ok(a.summary.every(r=>Number.isFinite(r.rmse)));
});
