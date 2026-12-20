import {performance} from 'node:perf_hooks';
import {caScore,ordinal,MAIN_FEATURES,LABELS,prepareOSF} from './data.mjs';
import {association,holm,mean,quantile,repeatedCV} from './stats.mjs';

export const CONFIG=Object.freeze({version:'1.0.0',associationSeed:2026,permutations:999,bootstraps:500,seeds:[42,2026,2027],folds:5,lambda:1});
export function analyzeOSF(dataset,{quick=false}={}){
 const t=performance.now(),p=prepareOSF(dataset),rows=p.rows;
 const y=rows.map(caScore);
 const hist=Array.from({length:13},(_,score)=>({score,n:y.filter(v=>v===score).length}));
 const assocFields=[...MAIN_FEATURES,'SecurityDevEnjoy_15'];
 const associations=assocFields.map((field,i)=>{
  const pairs=rows.map(r=>[ordinal(field,r[field]),caScore(r)]).filter(([x])=>x!==null);
  return {field,label:LABELS[field],...association(pairs,{seed:CONFIG.associationSeed+i,permutations:quick?99:CONFIG.permutations,bootstraps:quick?50:CONFIG.bootstraps})};
 });
 const adjusted=holm(associations.map(x=>x.p));associations.forEach((r,i)=>r.pHolm=adjusted[i]);
 const modeling=rows.map(r=>({x:MAIN_FEATURES.map(f=>ordinal(f,r[f])),y:caScore(r)})).filter(r=>r.x.every(v=>v!==null));
 if(modeling.length<50)throw new Error('Cần ít nhất 50 phản hồi có đủ sáu biến đã chọn để chạy so sánh mô hình.');
 const cv=repeatedCV(modeling,{seeds:CONFIG.seeds,folds:CONFIG.folds,lambda:CONFIG.lambda});
 const groups=['ProgExperience_7','OrgSize_20','AloneOrTeam_19','SecPrivTraining_40'].map(field=>{
  const levels=p.quality.find(q=>q.field===field)?.levels||[];
  return {field,label:LABELS[field],groups:levels.map(level=>{const rs=rows.filter(r=>r[field]===level);return {level,n:rs.length,caMean:mean(rs.map(caScore)),caMedian:quantile(rs.map(caScore),.5)};})};
 });
 const sensitive=rows.map(r=>{
  const known=p.activities.length-Object.keys(r).filter(k=>p.activities.some(a=>a.field===k)&&!['True','False'].includes(r[k])).length;
  return {known,true:caScore(r)};
 });
 const alternative=sensitive.filter(r=>r.known>0).map(r=>r.true/r.known);
 const noException=prepareOSF(dataset,{allowAuthorException:false});
 const least=associations.filter(x=>x.rho!==null).sort((a,b)=>Math.abs(b.rho)-Math.abs(a.rho));
 return {
  title:'Phân tích thực hành bảo mật của lập trình viên',kind:'osf',generatedUtc:new Date().toISOString(),config:{...CONFIG,quick},sha256:dataset.sha256,
  source:{name:'Developer Secure-Coding Sentiment, Practice and Culture in Organisations',url:'https://osf.io/tfxp9/',doi:'10.1109/ICSE-SEIP66354.2025.00054',scope:'Khảo sát cắt ngang, người trả lời tự khai. Không phải dữ liệu phỏng vấn gốc của Assal.'},
  summary:{raw:p.stages[0].n,n:rows.length,columns:p.rawColumns,meanCA:mean(y),medianCA:quantile(y,.5),minCA:Math.min(...y),maxCA:Math.max(...y),cultureComplete:p.sourceComplete,modelComplete:modeling.length,rowsWithUnknownCA:p.unknownCA.filter(x=>x>0).length,authorAttentionException:p.exceptionCount},
  stages:p.stages,quality:p.quality,activities:p.activities,histogram:hist,associations,groups,models:cv,featureNames:MAIN_FEATURES.map(f=>({field:f,label:LABELS[f]})),
  sensitivity:{authorCAMean:mean(y),knownAnswerFractionMean:mean(alternative),knownAnswerFractionN:alternative.length,meanKnownAnswers:mean(sensitive.map(r=>r.known)),completeAll12Known:sensitive.filter(r=>r.known===12).length,withoutAttentionExceptionN:noException.rows.length,withoutAttentionExceptionMeanCA:mean(noException.rows.map(caScore)),note:'Tỷ lệ True trên số câu True/False là chỉ số phân tích độ nhạy do đề tài đề xuất, khác CA score gốc. Không so sánh trực tiếp hai thang điểm. Không coi không biết là xác nhận không thực hiện.'},
  highlights:least.slice(0,3).map(x=>({label:x.label,rho:x.rho,n:x.n,pHolm:x.pHolm,ci:x.ci})),
  limitations:[
   'Các liên hệ không chứng minh nguyên nhân. Không dùng kết quả để xếp hạng năng lực của cá nhân.',
   'CA score đếm hoạt động được xác nhận; cách gốc gán không biết, không áp dụng và thiếu bằng 0.',
   'Chỉ có một dataset tương thích mô hình OSF. Ba seed và năm fold không phải ba dataset độc lập.',
   'Chưa kiểm chứng đầy đủ mô hình competence–relatedness–autonomy của Assal; không có nhãn mức độ cần bảo mật.',
   'Loại phản hồi ngoài thang cho từng phép tính có thể tạo thiên lệch chọn mẫu; luôn công bố n.',
   'Poisson là mô hình tham chiếu cho số đếm, chưa chứng minh mọi giả định phân phối; có so sánh sai số và sai số theo vùng điểm.',
   'Đánh giá chéo theo phản hồi. Không có mã công ty để kiểm soát trùng nhóm tổ chức.',
   'Giấy phép riêng của bảng OSF chưa xác định trong metadata. Không đưa bản dữ liệu lên dịch vụ công khai.'
  ],
  method:{target:'CA score 0–12 theo tác giả',predictors:MAIN_FEATURES,association:'Spearman; kiểm định hoán vị hai phía; p hiệu chỉnh Holm trên 7 liên hệ định trước; CI bootstrap percentile 95%. Không kiểm định nhân quả.',evaluation:'3 seed × 5-fold CV. Cùng fold cho 3 mô hình. Chuẩn hóa chỉ học trên train. Không dùng 12 cột tạo CA score làm predictor. Lambda=1 định trước, không tinh chỉnh trên test.',metrics:'MAE, RMSE, mean Poisson deviance; nhỏ hơn tốt hơn. Không báo Accuracy cho bài toán hồi quy.',runtimeMs:performance.now()-t}
 };
}
