import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {readDataset,prepareOSF,CA_FIELDS,caScore,ordinal,tableToRows,describeOther} from '../lib/data.mjs';
import {spearman} from '../lib/stats.mjs';
const raw=new URL('../data/raw/DSQ_For_Analysis.xlsx',import.meta.url);
test('Tệp Excel gốc khớp checksum và các mốc lọc công bố',async()=>{
 const data=await readDataset(await fs.readFile(raw),'dataset.xlsx');
 assert.equal(data.sha256,'f140cb8b56ca599742b79d4c084fbf5f903311599bde146fbb80f3101d4e7c85');
 const p=prepareOSF(data);assert.deepEqual(p.stages.map(r=>r.n),[1100,1048,993,962,863]);
 assert.equal(data.headers.length,66);assert.equal(p.sourceComplete,539);
 assert.equal(p.rows.reduce((s,r)=>s+caScore(r),0),5174);
 assert.equal(p.exceptionCount,1);
 assert.equal(prepareOSF(data,{allowAuthorException:false}).rows.length,862);
 assert.ok(p.rows.every(r=>!Object.hasOwn(r,'Email')&&!Object.hasOwn(r,'Name')));
 const rho=spearman(p.rows.map(r=>ordinal('SecurityDevKnowledge_12',r.SecurityDevKnowledge_12)),p.rows.map(caScore));
 assert.ok(Math.abs(rho-.312)<.0005,'Đối chiếu Table VII: rho kiến thức–CA làm tròn 0.312');
});
test('Không biết/không áp dụng không bị mã hóa thành No',()=>{
 assert.equal(ordinal('SecToolsYesNo_26',"I don't know"),null);
 assert.equal(ordinal('SecToolsYesNo_26','Not applicable'),null);
 assert.equal(ordinal('SecToolsYesNo_26','No'),0);
 assert.equal(ordinal('SecToolsYesNo_26','Yes'),1);
 assert.equal(caScore(Object.fromEntries(CA_FIELDS.map(f=>[f,"I don't know"]))),0);
});
test('Từ chối ID trùng và schema không tương thích',async()=>{
 const data=await readDataset(await fs.readFile(raw),'dataset.xlsx');
 assert.throws(()=>prepareOSF({...data,rows:[...data.rows,data.rows[0]]}),/ID trùng/);
 assert.throws(()=>prepareOSF({headers:['a'],rows:[{a:1}]}),/chưa tương thích/);
 assert.throws(()=>tableToRows([['ID','ID'],['1','2']]),/trùng/);
});
test('Khảo sát 59 người chỉ được mô tả, không giả thành kiểm thử OSF',async()=>{
 const d=await readDataset(await fs.readFile(new URL('../data/raw/zenodo_pilot.csv',import.meta.url)),'pilot.csv');
 const profile=describeOther(d);assert.equal(profile.rows,59);assert.equal(profile.columns,59);assert.equal(profile.osfCompatible,false);
 assert.throws(()=>prepareOSF(d),/chưa tương thích/);
});
