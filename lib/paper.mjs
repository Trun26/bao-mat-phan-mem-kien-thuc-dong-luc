import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parse} from 'csv-parse/sync';
import {mean,quantile} from './stats.mjs';
import {loadPublishedTables} from './published_tables.mjs';
import {frameworkEvidenceStates} from './framework_rules.mjs';
const root=new URL('../',import.meta.url),file=p=>new URL(p,root),hash=b=>createHash('sha256').update(b).digest('hex');
export function recomputeTables(people,activities){
 const ids=new Set(people.map(r=>r.id));if(ids.size!==people.length||people.some(r=>!/^P(?:[1-9]|1[0-3])$/.test(r.id)))throw new Error('Mã người tham gia trùng hoặc không hợp lệ.');
 const years=people.map(r=>Number(r.years_experience));if(years.some(v=>!Number.isFinite(v)||v<0))throw new Error('Kinh nghiệm không hợp lệ.');
 const anomalies=[],rows=activities.map(a=>{const raw=a.participant_ids_raw.split(';').filter(Boolean),unique=[...new Set(raw)];if(raw.some(id=>!ids.has(id)))throw new Error('Hoạt động chứa mã người không có trong Bảng 1.');for(const id of unique){const n=raw.filter(x=>x===id).length;if(n>1)anomalies.push({activity:a.activity_id,participant:id,occurrences:n,decision:'Giữ nguyên dữ liệu nguồn; chỉ loại trùng khi tính số cặp người–hoạt động.'});}return {...a,raw_mentions:raw.length,participant_activity_pairs:unique.length,participant_ids:unique};});
 const learning=['Formal','Semi-formal','Informal'].map(type=>{const a=rows.filter(r=>r.learning_type===type);return {type,activities:a.length,raw_mentions:a.reduce((s,r)=>s+r.raw_mentions,0),unique_pairs:a.reduce((s,r)=>s+r.participant_activity_pairs,0),distinct_participants:new Set(a.flatMap(r=>r.participant_ids)).size};});
 return {n:people.length,experience:{sum:years.reduce((a,b)=>a+b,0),mean:mean(years),median:quantile(years,.5),min:Math.min(...years),max:Math.max(...years)},female:people.filter(p=>p.gender==='F').length,male:people.filter(p=>p.gender==='M').length,largeEnterprise:people.filter(p=>p.company_size==='Large enterprise').length,sme:people.filter(p=>p.company_size==='SME').length,activities:rows,learning,anomalies,reportedMean:9.35,meanDifference:mean(years)-9.35,meanMatchesAtTwoDecimals:Math.abs(mean(years)-9.35)<.005};
}
export function applyFramework(model,evidence,text){
 const known=new Set(model.codebook.map(c=>c.id)),seen=new Set(),norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 if(model.doi!=='10.1093/cybsec/tyaf005'||evidence.doi!==model.doi)throw new Error('Sai bài báo.');
 if(model.components.map(c=>c.id).join(',')!=='competence,relatedness,autonomy')throw new Error('Thành phần mô hình không khớp.');
 return evidence.cases.map(c=>{
  if(seen.has(c.id))throw new Error('Mã đoạn trích trùng.');seen.add(c.id);
  if(c.independent_data!==false||c.source_kind!=='published_excerpt_paraphrase')throw new Error('Không được coi trích đoạn công bố là dữ liệu kiểm chứng độc lập.');
  if(c.evidence_codes.some(k=>!known.has(k)))throw new Error('Mã bằng chứng không có trong bộ quy tắc.');
  const start=text.indexOf(`=== PAGE ${c.pdf_page} ===`),end=text.indexOf('=== PAGE ',start+12),page=text.slice(start,end<0?undefined:end);
  if(start<0||norm(c.source_anchor_en).length<12||!norm(page).includes(norm(c.source_anchor_en)))throw new Error('Không tìm được neo trích đoạn ở trang nguồn.');
  const states=frameworkEvidenceStates(model,c.evidence_codes).details;
  return {...c,states,sourceAnchorVerified:true,causalValidation:false,reviewStatus:'Bản diễn giải và mã hóa dự thảo; chưa có người mã hóa thứ hai.'};
 });
}
export async function analyzePaper(){
 const [pb,ab,modelb,eb,pdf,textb,manifestb]=await Promise.all(['data/assal/table1_demographics.csv','data/assal/table_b1_mentions.csv','data/assal/figure5_model.json','data/assal/model_evidence.json','sources/assal/Assal2025JCyberSec.pdf','sources/assal/paper_extracted.txt','sources/assal/manifest.json'].map(p=>fs.readFile(file(p))));
 const model=JSON.parse(modelb),evidence=JSON.parse(eb),manifest=JSON.parse(manifestb);
 if(hash(pdf)!==manifest.pdf_sha256||hash(textb)!==model.source_text_sha256)throw new Error('Nguồn bài báo thay đổi checksum.');
 if(hash(pb)!=='b36e49dec3fd425cbfbc77b882659b8334758ff7d768d39460900c282129316e'||hash(ab)!=='9c06808074b099ba102bb3966a7fd7be226b52e41c54d5cca5f0fc088be898f4')throw new Error('Bản chép bảng công khai đã thay đổi.');
 const people=parse(pb,{columns:true,bom:true}),activities=parse(ab,{columns:true,bom:true});
 const tables=recomputeTables(people,activities),applications=applyFramework(model,evidence,textb.toString('utf8')),publishedTables=await loadPublishedTables(activities);
 return {generatedUtc:new Date().toISOString(),manifest,tables,model,applications,publishedTables,methodology:{design:'Phỏng vấn 13 người làm phần mềm; phân tích định tính bằng Grounded Theory.',questions:['Lập trình viên học kiến thức bảo mật bằng cách nào?','Điều gì thúc đẩy hoặc cản trở họ thực hành bảo mật?'],reconstruction:'Tái biểu diễn mô hình công bố, kiểm tra các bảng công khai và minh họa áp dụng khung cho trích đoạn có nguồn.',limits:['Chưa có transcript phỏng vấn đầy đủ để chạy lại open/axial coding độc lập.','Nhãn trên 9 trích đoạn là bản diễn giải dự thảo, không phải nhãn chuẩn do tác giả phát hành.','Chưa đo độ đồng thuận giữa hai người mã hóa.','Không có huấn luyện ML, độ chính xác hoặc kiểm định nhân quả trong phần tái dựng này.']},evidenceSelection:evidence.selection,evidenceReview:evidence.coded_by,sourceSHA256:hash(pdf)};
}
