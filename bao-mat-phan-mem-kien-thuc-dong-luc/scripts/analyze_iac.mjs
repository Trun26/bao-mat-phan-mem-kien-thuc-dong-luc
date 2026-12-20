import fs from'node:fs/promises';import{analyzeIac}from'../lib/iac.mjs';
const root=new URL('../',import.meta.url),r=await analyzeIac(),s=r.three_study_application;
await fs.writeFile(new URL('results/iac_checks.json',root),JSON.stringify(r,null,2)+'\n');
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
await fs.writeFile(new URL('results/three_security_studies.csv',root),'study,doi,available_people,selected_cases,competence_support,competence_barrier,relatedness_support,autonomy_support,full_model_validated\n'+s.studies.map(x=>[x.id,x.doi,x.available_people,x.cases.length,x.component_counts.competence.supporting_evidence,x.component_counts.competence.barrier_evidence,x.component_counts.relatedness.supporting_evidence,x.component_counts.autonomy.supporting_evidence,false].map(csv).join(',')).join('\n')+'\n');
const states={supporting_evidence:'Có bằng chứng hỗ trợ',barrier_evidence:'Có bằng chứng rào cản',not_established:'Chưa xác lập',mixed_evidence:'Hỗn hợp'};
const md=`# Đã có ba nguồn phỏng vấn liên quan bảo mật để áp dụng cùng khung

Nguồn mới: [Falazi và cộng sự, Zenodo 8252990](https://zenodo.org/records/8252990), phiên bản của DOI 8252989. Giữ Assal DOI 10.1093/cybsec/tyaf005 làm bài gốc. Giấy phép nguồn mới CC BY-NC 4.0; phân tích học thuật phi thương mại. Không chạy mã Java/Angular trong ZIP.

## Tệp mới đã kiểm tra

ZIP bạn tải khớp MD5 75d797bc791e8684ff787a471f00b13d. Có **9 bản chép văn bản** theo P1–P9 và **9 tài liệu trả lời chuẩn**. P2 có thêm một PDF khác phiên bản, không tính thành người thứ mười. P9 có bản dịch do nguồn cung cấp; chưa xác nhận quy trình dịch. Chương trình đối chiếu từng tệp văn bản với đúng mục trong ZIP, kiểm tra ${r.source_files_verified} checksum và neo trang của chín ví dụ.

Bộ câu hỏi có 24 câu, tập trung công sức, độ phức tạp, độ bất định, tính mới và ý định dùng công cụ sau xem hướng dẫn. Một số bản trả lời bỏ số 19 và dịch số câu sau đó lên tới 25; không ghép nội dung chỉ bằng số câu. Bản trả lời do tác giả chuẩn bị có thể có ghi chú người phỏng vấn, không đồng nhất với lời nói nguyên văn.

## Cùng một khung trên ba nghiên cứu

| Nghiên cứu | Dữ liệu đọc được | Ví dụ đã mã hóa dự thảo | Phạm vi |
|---|---:|---:|---|
${s.studies.map(x=>`| [${x.title}](${x.url}) | ${x.available_people} mã người trong phần dùng được | ${x.cases.length} | ${x.available_unit} |`).join('\n')}

Cả ba dùng đúng một tệp mô hình và cùng hàm frameworkEvidenceStates trong lib/framework_rules.mjs. Có ${s.studies.reduce((n,x)=>n+x.cases.length,0)} ví dụ được chọn; TESEPS không được dùng để lấp vị trí bộ bảo mật thứ ba. Mã người được giữ theo namespace nguồn, không nối P1 của nghiên cứu này với P1 của nghiên cứu khác.

**Đây là áp dụng cùng bộ mã vào ba nguồn liên quan bảo mật, chưa phải kiểm chứng đầy đủ mọi quan hệ của Assal.** Dữ liệu mới không hỏi trực tiếp quá trình nội tâm hóa bảo mật, không đo vòng phản hồi theo thời gian. Không suy ra tính tự chủ chỉ từ câu “sẽ dùng công cụ”. Không lấy số ví dụ gán nhãn thành tỷ lệ toàn bộ người tham gia.

## Chín ví dụ có neo nguồn của IaC

| Mã / trang tài liệu trả lời | Diễn giải | Năng lực | Gắn kết | Tự chủ |
|---|---|---|---|---|
${r.applications.map(x=>`| ${x.id} · ${x.participant} · tr. ${x.page} | ${x.paraphrase_vi} | ${states[x.states.competence]} | ${states[x.states.relatedness]} | ${states[x.states.autonomy]} |`).join('\n')}

Các nhãn do trợ lý đề xuất và vẫn là dự thảo. Chưa có rà soát độc lập hoặc nhãn chuẩn tác giả cho Assal, không có accuracy/kappa tạo ra. “Chưa xác lập” chỉ nói đoạn được chọn chưa đủ chứng cứ; không phải người tham gia không có nhu cầu đó. Ví dụ về hỏi đồng nghiệp thuộc bối cảnh kiến trúc/tuân thủ, không tự chứng minh tăng gắn kết dẫn tới tự chủ bảo mật.

## Kết luận dùng trong báo cáo

“Em đã tìm thêm dữ liệu phỏng vấn công khai về tuân thủ trong triển khai phần mềm. Hiện em áp dụng cùng khung Assal trên ba nghiên cứu liên quan bảo mật, có kiểm tra nguồn và neo bằng chứng. Việc áp dụng cho thấy dữ liệu có thể đối chiếu khó khăn về kiến thức và hỗ trợ trong công việc, nhưng chưa đủ xác nhận toàn bộ quan hệ, đặc biệt tính tự chủ và các vòng phản hồi. Đây là kết quả về phạm vi áp dụng và giới hạn dữ liệu, không phải ba lần xác nhận toàn bộ mô hình.”

## Chạy và mở kết quả

Trong H:\\DT039_BaoMat_QuocTrung_20261214: chạy npm.cmd run iac rồi npm.cmd start. Trang Dữ liệu kiểm chứng Assal có phần Ba nghiên cứu liên quan bảo mật. Kết quả: results/iac_checks.json và results/three_security_studies.csv. Nguồn: sources/iac/manifest.json và interviews.zip. Không có Python; chưa tạo Word/PPT.
`;
await fs.writeFile(new URL('docs/Ba_nguon_bao_mat_ap_dung_Assal.md',root),md);
console.log(JSON.stringify({verified_transcripts:r.original_transcripts_verified,security_related_studies:s.independent_security_related_studies,selected_examples:s.studies.reduce((n,x)=>n+x.cases.length,0),full_assal_model_validated:false}));
