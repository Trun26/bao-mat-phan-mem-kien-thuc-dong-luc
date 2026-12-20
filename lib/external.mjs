import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import read from 'read-excel-file/node';
import {parse} from 'csv-parse/sync';
import {mean,rng,shuffle,fitModel,metrics,association} from './stats.mjs';
const index=(levels,v)=>{const i=levels.indexOf(v);return i<0?null:i;};
const counts=a=>Object.fromEntries([...new Set(a)].sort().map(k=>[k,a.filter(v=>v===k).length]));
const sha=b=>createHash('sha256').update(b).digest('hex');
const root=new URL('../',import.meta.url);
// Each dataset retains its own outcome. These are within-source experiments,
// never evidence for transfer of the OSF CA model to a different instrument.
export function evaluateExternal(data,max,{seeds=[42,2026,2027],folds=5}={}){
 if(data.length<20)throw new Error('Cần ít nhất 20 phản hồi đủ biến cho đánh giá thăm dò.');
 const runs=[];
 for(const seed of seeds){const ids=shuffle(data.map((_,i)=>i),rng(seed));const preds={mean:[],ridge:[],knn:[]};
  for(let fold=0;fold<folds;fold++){
   const train=ids.filter((_,i)=>i%folds!==fold).map(i=>data[i]),test=ids.filter((_,i)=>i%folds===fold).map(i=>data[i]);
   for(const name of ['mean','ridge']){const m=fitModel(train.map(r=>r.x),train.map(r=>r.y),name);const p=m.predict(test.map(r=>r.x));test.forEach((r,i)=>preds[name].push([r.y,Math.min(max,Math.max(0,p[i]))]));}
   const p=train[0].x.length,center=Array.from({length:p},(_,j)=>mean(train.map(r=>r.x[j]))),scale=center.map((v,j)=>Math.sqrt(mean(train.map(r=>(r.x[j]-v)**2)))||1);
   for(const r of test){const nearest=train.map((t,i)=>({i,d:t.x.reduce((s,v,j)=>s+((v-r.x[j])/scale[j])**2,0),y:t.y})).sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,5);preds.knn.push([r.y,mean(nearest.map(t=>t.y))]);}
  }
  for(const model of Object.keys(preds)){const v=metrics(preds[model].map(r=>r[0]),preds[model].map(r=>r[1]));runs.push({seed,model,n:v.n,mae:v.mae,rmse:v.rmse,normalizedMAE:v.mae/max});}
 }
 return {n:data.length,seeds,folds,runs,summary:['mean','ridge','knn'].map(model=>{let a=runs.filter(r=>r.model===model);return {model,mae:mean(a.map(r=>r.mae)),rmse:mean(a.map(r=>r.rmse)),normalizedMAE:mean(a.map(r=>r.normalizedMAE))};}),method:'Within-dataset 3×5-fold exploratory regression. Same splits; train-only scaling; Ridge lambda=1; kNN k=5 fixed. Outcomes differ across instruments. Normalizing by range does not establish measurement equivalence. No transfer validation.'};
}
export async function analyzeExternal({includeRows=false}={}){
 const mobileFile=new URL('data/external/mobile2024/package/Artifacts/SurveyResponse.csv',root),attackFile=new URL('data/external/attack2023/Survey_Questions_and_Responses.xlsx',root);
 const mb=await fs.readFile(mobileFile),ab=await fs.readFile(attackFile);
 const mr=parse(mb,{columns:true,bom:true}),h=Object.keys(mr[0]);
 if(mr.length!==137||h.length!==32||!h[15].startsWith('What steps do you take to ensure that your mobile app'))throw new Error('Cấu trúc khảo sát mobile khác bản đã xác minh.');
 if(new Set(mr.map(r=>r[h[0]])).size!==mr.length)throw new Error('Mobile có mã phản hồi trùng.');
 const tables=[];
 for(const [q,col] of [[8,8],[11,13],[12,15],[13,17],[14,19],[15,21]]){
  const actual=counts(mr.flatMap(r=>r[h[col]].split(',').map(s=>s.trim()).filter(Boolean)));
  const original=parse(await fs.readFile(new URL(`data/external/mobile2024/package/Artifacts/multichoice-questions/survey-${String(q).padStart(2,'0')}-frequency_single_choice.csv`,root)),{columns:true});
  const expected=Object.fromEntries(original.filter(r=>r.AnswerOption!=='Total').map(r=>[r.AnswerOption,Number(r.Count)]));
  const categories=[...new Set([...Object.keys(actual),...Object.keys(expected)])].map(option=>({option,calculated:actual[option]||0,author:expected[option]||0,difference:(actual[option]||0)-(expected[option]||0)}));
  tables.push({question:q,label:h[col],mentions:Object.values(actual).reduce((a,b)=>a+b,0),allCountsMatch:categories.every(r=>r.difference===0),categories});
 }
 const steps=['Adherence to secure coding practices','Conduct regular security audits or reviews','Test the app using penetration and other security-related testing tools'];
 const exp=['Less than 1 year','1–2 years','3–5 years','6–10 years','More than 10 years'];
 const imp=['Not at all important','Slightly important','Moderately important','Very important','Extremely important'];
 const duty=['Not at all','Very little','Somewhat','A lot','Most of the time','All of the time'];
 const mobile=mr.map(r=>({x:[index(exp,r[h[3]]),index(exp,r[h[4]]),index(imp,r[h[12]]),index(duty,r[h[5]])],y:steps.filter(s=>r[h[15]].split(',').includes(s)).length}));
 const md=mobile.filter(r=>r.x.every(v=>v!==null));
 const sheets=await read(ab),sheet=sheets.find(s=>s.sheet==='responses'),questions=sheets.find(s=>s.sheet==='questions');
 if(!sheet||!questions||sheet.data[0].join(',')!==Array.from({length:20},(_,i)=>'Q'+(i+1)).join(','))throw new Error('Không đúng cấu trúc Abertay đã kiểm tra.');
 const ar=sheet.data.slice(1).filter(r=>r.some(v=>v!==null)),freq=['Never','Rarely','Occasionally','Frequently'];
 const attack=ar.map(r=>{
  const familiar=String(r[0]||'').split(';').map(v=>index(['Unfamiliar','Somewhat familiar','Familiar'],v));
  return {x:[familiar.length===6&&familiar.every(v=>v!==null)?mean(familiar):null,index(['< 1 Year','1 - 5 Years','6 - 10 Years','> 10 Years'],r[13]),index(['1 Person','1 - 5 People','6 - 10 People','> 10 People'],r[14])],y:index(freq,r[1])};
 });
 const ad=attack.filter(r=>r.y!==null&&r.x.every(v=>v!==null));
 const output={generatedUtc:new Date().toISOString(),scope:'Three independent research sources including OSF, with separate outcomes; not three compatible CA datasets.',datasets:[
 {id:'mobile2024',title:'Thực hành bảo mật ứng dụng di động',authors:'Peruma và cộng sự',source:'https://zenodo.org/records/13348080',doi:'10.1109/ICSME58944.2024.00081',sha256:sha(mb),rows:mr.length,columns:h.length,license:'Apache-2.0 in artifact LICENSE.txt',target:'Số trong 3 biện pháp Q12 được chọn (0–3); chỉ số do đề tài xác định, không phải CA score tác giả OSF.',features:[h[3],h[4],h[12],h[5]],targetCounts:counts(mobile.map(r=>r.y)),tables,association:association(md.map(r=>[r.x[2],r.y])),models:evaluateExternal(md,3),limitations:['Khảo sát tự khai, 137 người; không có 12 câu CA.','Other không được suy diễn thành biện pháp chuẩn; đếm riêng ba lựa chọn có tên.','Kiểm tra bảng gốc theo số lượt chọn; mẫu số tỷ lệ gốc là số lượt chọn, khác số người.','Đầu ra count do đề tài chọn; chưa đo chất lượng triển khai hoặc lỗ hổng.']},
 {id:'attack2023',title:'Nhận thức bảo mật và thực hành kiểm tra đầu vào web',authors:'Ünlü và cộng sự',source:'https://doi.org/10.6084/m9.figshare.24579100',doi:'10.1109/SPW54247.2022.9833858',sha256:sha(ab),rows:ar.length,columns:sheet.data[0].length,license:'API metadata does not specify a license; do not redistribute publicly before confirmation.',target:'Q2: tần suất phát triển kiểm tra đầu vào, mã hóa Never=0 … Frequently=3; không phải điểm đúng/sai.',features:['Trung bình mức quen thuộc 6 kiểm soát Q1 (0–2)','Kinh nghiệm web Q14 (0–3)','Quy mô nhóm Q15 (0–3)'],targetCounts:counts(ar.map(r=>r[1]||'Missing')),models:evaluateExternal(ad,3),association:association(ad.map(r=>[r.x[0],r.y])),questions:questions.data.slice(1).filter(r=>[1,2,14,15].includes(r[0])).map(r=>({number:r[0],text:r[1],answers:r[2]})),limitations:['Chỉ 34 phản hồi; mẫu đủ biến nhỏ, kết quả đánh giá chéo rất bất ổn.','Q2 là tần suất thứ bậc; hồi quy số là xấp xỉ, không chứng minh khoảng cách các mức bằng nhau.','Không tự gán đáp án đúng cho các tình huống Q6.','Bộ này kèm luận án và một phần liên quan bài SPW; không gọi là toàn bộ dữ liệu CTF hay toàn bộ thí nghiệm SPW.']}
 ]};
 if(includeRows){output.datasets[0].analysisRows=md;output.datasets[1].analysisRows=ad;}
 return output;
}
