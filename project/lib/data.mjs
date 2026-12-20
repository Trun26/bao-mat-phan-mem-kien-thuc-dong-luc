import {readSheet} from 'read-excel-file/node';
import {parse} from 'csv-parse/sync';
import {createHash} from 'node:crypto';

export const CA_FIELDS = ['SACodeReview_47','ComplianceAsReqs_48','QAAdversarial_49','QASecFeatures_50','InternalPenTest_51','EmergencyResponse_52','DefectsTracked_53','OpsBugsFedBack_54','PenTestAsDefects_55','NWSecurityBasics_56','SecurityReview_57','ExternalPenTest_59'];
export const LABELS = {
 SecurityDevKnowledge_12:'Kiến thức tự đánh giá',SecurityDevInterest_13:'Quan tâm đến bảo mật',SecurityDevEnjoy_15:'Thích thú khi lập trình bảo mật',SecureCodeSupport_23:'Hỗ trợ để viết code an toàn',RaiseSecConcerns_24:'Sẵn sàng nêu lo ngại bảo mật',SecToolsYesNo_26:'Có sẵn công cụ bảo mật',FreeToolUse_28:'Tự dùng công cụ miễn phí',FreeToolAsk_29:'Sẵn sàng xin phép dùng công cụ',FreeToolPermission_30:'Khả năng được chấp thuận công cụ',PaidToolPermission_31:'Khả năng được cấp kinh phí',SecCultureClaim_33:'Tuyên bố có văn hóa bảo mật',SecCultureReality_34:'Đánh giá văn hóa bảo mật',TeamPrioritisesSec_35:'Nhóm ưu tiên bảo mật',TeamTalksSec_36:'Trao đổi về bảo mật',SecTimePerWeek_43:'Thời gian dành cho bảo mật',SecPrivTraining_40:'Được đào tạo bảo mật/quyền riêng tư',SecureCodingPolicy_46:'Có chính sách lập trình an toàn',ProgExperience_7:'Kinh nghiệm lập trình',OrgSize_20:'Quy mô tổ chức',AloneOrTeam_19:'Quy mô nhóm',OrgNumDevs_21:'Số lập trình viên trong tổ chức',SACodeReview_47:'Phân tích tĩnh / rà soát mã',ComplianceAsReqs_48:'Tuân thủ thành yêu cầu',QAAdversarial_49:'QA theo góc nhìn đối kháng',QASecFeatures_50:'Kiểm thử tính năng bảo mật',InternalPenTest_51:'Pentest nội bộ',EmergencyResponse_52:'Ứng phó khẩn cấp',DefectsTracked_53:'Theo dõi lỗi',OpsBugsFedBack_54:'Phản hồi lỗi từ vận hành',PenTestAsDefects_55:'Ghi nhận phát hiện pentest',NWSecurityBasics_56:'Bảo mật mạng cơ bản',SecurityReview_57:'Rà soát bảo mật',ExternalPenTest_59:'Pentest bên ngoài'
};
const amount=['None at all','A little','A moderate amount','A lot','A great deal'];
const likely=['Very unlikely','Somewhat unlikely','Neither likely nor unlikely','Somewhat likely','Very likely'];
export const LEVELS={
 SecurityDevKnowledge_12:amount,SecurityDevInterest_13:amount,
 SecurityDevEnjoy_15:['I hate it','I don’t like it much','I think it’s ok','I enjoy it','I love it'],
 SecureCodeSupport_23:amount,RaiseSecConcerns_24:likely,SecToolsYesNo_26:['No','Yes'],
 FreeToolUse_28:likely,FreeToolAsk_29:likely,FreeToolPermission_30:likely,PaidToolPermission_31:likely,
 SecCultureClaim_33:['No','Yes'],SecCultureReality_34:['Strongly disagree','Somewhat disagree','Neither agree nor disagree','Somewhat agree','Strongly agree'],
 TeamPrioritisesSec_35:['Not at all','A little','A moderate amount','A lot','A great deal'],
 TeamTalksSec_36:['Never','Less than once a month','About once a month','A few times a month','About once a week','A few times a week','At least once a day'],
 SecTimePerWeek_43:['None','Less than half an hour','Less than two hours','Half a day','A day','2-4 days','A week'],
 SecPrivTraining_40:['No','Yes'],SecureCodingPolicy_46:['No','Yes'],
 ProgExperience_7:['1-3','4-5','6-10','11-20','>20'],
 OrgSize_20:['1','<10','10-49','50-199','200-999','1,000-9,999','> 10,000'],
 AloneOrTeam_19:['Alone','Small team (2-5)','Medium team (6-10)','Large team (11-49)','Very large team (50+)'],
 OrgNumDevs_21:['<10','10-50','51-100','101-500','501-1000','>1000']
};
export const MAIN_FEATURES=['SecurityDevKnowledge_12','SecurityDevInterest_13','SecureCodeSupport_23','TeamPrioritisesSec_35','TeamTalksSec_36','SecPrivTraining_40'];
export const CULTURE_FIELDS=['SecureCodeSupport_23','RaiseSecConcerns_24','SecToolsYesNo_26','FreeToolUse_28','FreeToolAsk_29','FreeToolPermission_30','PaidToolPermission_31','SecCultureClaim_33','SecCultureReality_34','TeamPrioritisesSec_35','TeamTalksSec_36','SecTimePerWeek_43'];
const SCREEN=['ID','WritesComputerCode_2','Parameter_3','ReturnValue_4','Attention1_14','Attention2_58','OrgSize_20'];
const REQUIRED=[...new Set([...SCREEN,...CA_FIELDS,...MAIN_FEATURES])];
const PRIVATE=new Set(['Email','Name','Erased_StartTime','Erased_EndTime']);
export const missing=v=>v===null||v===undefined||v===''||v==='NA';
export function ordinal(field,value){ if(missing(value))return null;const i=LEVELS[field]?.indexOf(String(value));return i>=0?i:null; }
export function caScore(row){return CA_FIELDS.reduce((n,f)=>n+(row[f]==='True'?1:0),0);}
export function tableToRows(table){
 if(!Array.isArray(table)||table.length<2)throw new Error('Tệp không có bảng dữ liệu.');
 if(table.length>20001)throw new Error('Giới hạn 20.000 dòng cho bản chạy trên máy.');
 const headers=table[0].map(v=>v==null?'':String(v).trim());
 const named=headers.filter(Boolean);
 if(new Set(named).size!==named.length)throw new Error('Tên cột bị trùng. Hãy sửa tiêu đề cột trước khi nhập.');
 if(!named.length||named.length>150)throw new Error('Số cột có tên không hợp lệ (tối đa 150).');
 const rows=table.slice(1).filter(r=>r.some(v=>!missing(v))).map(r=>{
   const obj=Object.create(null);
   headers.forEach((h,i)=>{if(h&&!PRIVATE.has(h)){const v=r[i];obj[h]=v==null?null:String(v).trim();}});
   return obj;
 });
 return {headers:named,rows};
}
export async function readDataset(buffer,name){
 const ext=name.toLowerCase().split('.').at(-1);let table;
 if(ext==='xlsx')table=await readSheet(buffer,{sheet:1});
 else if(ext==='csv'){
   const text=buffer.toString('utf8');const first=text.replace(/^\uFEFF/,'').split(/\r?\n/)[0];
   const delimiter=(first.match(/;/g)||[]).length>(first.match(/,/g)||[]).length?';':',';
   table=parse(text,{delimiter,bom:true,skip_empty_lines:true,relax_column_count:true,max_record_size:100000});
 } else throw new Error('Chỉ nhận tệp .xlsx hoặc .csv.');
 return {...tableToRows(table),sha256:createHash('sha256').update(buffer).digest('hex')};
}
export function prepareOSF(dataset,{allowAuthorException=true}={}){
 const absent=REQUIRED.filter(f=>!dataset.headers.includes(f));
 if(absent.length)throw new Error(`Tệp chưa tương thích bộ OSF. Thiếu cột: ${absent.join(', ')}. Không tự ánh xạ dữ liệu khác thành OSF.`);
 const ids=dataset.rows.map(r=>r.ID);
 if(ids.some(missing))throw new Error('ID bị thiếu. Cần mã phản hồi duy nhất để kiểm soát trùng lặp.');
 if(new Set(ids).size!==ids.length)throw new Error('Có ID trùng. Chưa chạy phân tích để tránh đếm hai lần.');
 const stages=[{name:'Phản hồi đầu vào',n:dataset.rows.length}];
 let r=dataset.rows.filter(x=>x.WritesComputerCode_2==='Yes');stages.push({name:'Thường xuyên viết code',n:r.length});
 r=r.filter(x=>['s_in','String s_in'].includes(x.Parameter_3)&&x.ReturnValue_4==='muspi merol');stages.push({name:'Qua câu hỏi lập trình',n:r.length});
 r=r.filter(x=>(x.Attention1_14==='A little'&&x.Attention2_58==='Definitely not')||(allowAuthorException&&x.ID==='810'));stages.push({name:'Qua kiểm tra chú ý',n:r.length});
 r=r.filter(x=>!missing(x.OrgSize_20)&&!['1','Not applicable'].includes(x.OrgSize_20));stages.push({name:'Làm việc trong tổ chức',n:r.length});
 if(r.length<30)throw new Error('Sau sàng lọc còn dưới 30 dòng; bản này chưa chạy mô hình trên mẫu quá nhỏ.');
 const safeFields=new Set([...SCREEN,...CA_FIELDS,...Object.keys(LEVELS)]);
 r=r.map(x=>{
  const y=Object.fromEntries(Object.entries(x).filter(([f])=>safeFields.has(f)));
  if(["I think it's ok",'I think is okay'].includes(y.SecurityDevEnjoy_15))y.SecurityDevEnjoy_15='I think it’s ok';
  return y;
 });
 const unknownCA=r.map(x=>CA_FIELDS.filter(f=>!['True','False'].includes(x[f])).length);
 const quality=Object.entries(LEVELS).filter(([f])=>dataset.headers.includes(f)).map(([field,levels])=>{
  const counts=Object.fromEntries(levels.map(v=>[v,0]));let blank=0,outside=0;
  for(const x of r){if(missing(x[field]))blank++;else if(levels.includes(x[field]))counts[x[field]]++;else outside++;}
  return {field,label:LABELS[field],blank,outside,valid:r.length-blank-outside,total:r.length,levels,counts};
 });
 const activities=CA_FIELDS.map(field=>({field,label:LABELS[field],true:r.filter(x=>x[field]==='True').length,false:r.filter(x=>x[field]==='False').length,unknown:r.filter(x=>!['True','False'].includes(x[field])).length}));
 const sourceComplete=r.filter(x=>CULTURE_FIELDS.every(f=>ordinal(f,x[f])!==null)).length;
 return {rows:r,stages,quality,activities,sourceComplete,unknownCA,exceptionCount:r.filter(x=>x.ID==='810'&&!(x.Attention1_14==='A little'&&x.Attention2_58==='Definitely not')).length,rawColumns:dataset.headers.length,sha256:dataset.sha256};
}
export function describeOther(dataset){
 const isZenodo=dataset.headers.includes('PersonalOpinion_knowledge')&&dataset.headers.includes('PersonalAgree_comply_SCG');
 const fields=isZenodo?['PersonalOpinion_knowledge','PersonalOpinion_skills','PersonalOpinion_competencies','PersonalOpinion_time','PersonalOpinion_resources','PersonalAgree_comply_SCG','PersonalAgree_happy_to_comply_SCG','WorkingInTeams_better_than_individual']:dataset.headers.filter(h=>!PRIVATE.has(h)).slice(0,20);
 const counts=fields.map(field=>{let blank=0;const map=new Map();for(const r of dataset.rows){if(missing(r[field]))blank++;else map.set(r[field],(map.get(r[field])||0)+1);}return {field,blank,n:dataset.rows.length,distinct:map.size,categories:map.size<=10?Object.fromEntries(map):null};});
 return {kind:isZenodo?'zenodo-pilot':'unknown',rows:dataset.rows.length,columns:dataset.headers.length,sha256:dataset.sha256,profile:counts,osfCompatible:false,reason:'Không có cùng 12 hoạt động để tính CA score. Chỉ xem mô tả; chưa dùng kiểm thử chuyển mô hình OSF.'};
}
