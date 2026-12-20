import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const [paper,extension,training,related,verify]=await Promise.all(['results/assal_reconstruction.json','results/assal_partial_benchmark.json','results/training_checks.json','data/literature.json','results/project_verification.json'].map(read));
const t=paper.tables,p=paper.publishedTables,fmt=(x,d=4)=>Number(x).toFixed(d).replace('.',',');
const codereview=await read('results/codereview_checks.json');
const framework=await read('results/framework_corpora.json');
const eligibility=await read('results/source_eligibility.json');
const gbl=await read('results/gbl_checks.json');
const iac=await read('results/iac_checks.json');
const status={checked_on:'2026-12-15',base_paper:'10.1093/cybsec/tyaf005',technical_verification_passed:verify.passed,
 complete_teacher_requirements:false,public_paper_tables_reconstructed:p.published_table_inventory.length,
 taxonomy_activities:p.taxonomy.rows.length,published_motivation_codes:p.motivations.rows.length,related_doi_papers:related.length,
 independent_full_assal_security_validations:eligibility.completed_full_model_validations,required_independent_validations:3,
 source_compatibility_audit:{reviewed_sources:eligibility.source_records,available_partial_cohorts:eligibility.independent_available_cohorts,full_scope_application_cohorts:eligibility.full_scope_application_cohorts,details:'results/source_eligibility.json',qualitative_data_allowed:true},
 new_gbl_study:{response_rows:gbl.data_quality.response_rows,group_counts:gbl.groups.map(g=>({arm:g.arm,n:g.n})),unique_participants_verified:gbl.data_quality.unique_participants_verified,motivation_alpha:gbl.motivation.alpha,relatedness_measure:false,autonomy_measure:false,archive_statistics_matched:gbl.archive_reconciliation.matched,archive_statistics_checked:gbl.archive_reconciliation.checked,full_assal_validation:false},
 three_security_study_application:{independent_studies:iac.three_study_application.independent_security_related_studies,selected_draft_cases:iac.three_study_application.studies.reduce((n,s)=>n+s.cases.length,0),new_transcripts_verified:iac.original_transcripts_verified,shared_rules:'lib/framework_rules.mjs',full_model_validated:false,details:'results/iac_checks.json'},
 original_ml_checkpoint_available:false,original_full_transcripts_obtained:false,
 three_source_framework_review:{source_corpora:framework.distinct_source_corpora,security_corpora:framework.security_domain_corpora,context_corpora:framework.context_only_corpora,source_cells_verified:framework.workbook_source_cells_verified,draft_cases:framework.applications.length,independent_second_coder:false,full_model_validation:false},
 new_codereview_study:{independent_study_count:1,survey_n:codereview.survey.reviewers_n,published_n:codereview.survey.published_n,matches_published_n:codereview.survey.matches_published_n,interview_pdfs:codereview.interviews.files_n,readable_texts:codereview.interviews.text_readable_n,draft_excerpts:codereview.interviews.selected_excerpts_n,full_model_validated:false},
 partial_needs_cohort_ns:extension.cohorts.map(c=>c.n),new_training_study:{raw_n:training.sjt.raw_n,sjt_n:training.sjt.screened_n,matches_published_sample:training.sjt.matches_published_sample},
 blockers:['Assal is a qualitative conceptual framework; no original fitted ML checkpoint is supplied.','Full Assal interview transcripts have not been obtained for independent open/axial coding.','Downloaded sources do not provide three independent datasets jointly measuring the full security internalization framework.','Own regression and descriptive secondary analyses cannot be relabeled as the original full model or a published SOTA comparison.']};
await fs.writeFile(new URL('results/research_readiness.json',root),JSON.stringify(status,null,2)+'\n');
const md=`# Bộ kết quả và minh chứng để chuẩn bị báo cáo

Đào Quốc Trung · Đề tài dựa trên Assal và cộng sự · 14/12/2026.

**Chốt trạng thái:** chương trình đã được dựng và kiểm tra trong phạm vi triển khai; chưa hoàn thành toàn bộ yêu cầu kiểm chứng nghiên cứu trên ba bộ dữ liệu tương thích. Tệp này tập hợp kết quả có thể trình bày ngay, không phải giấy xác nhận hoàn thành đề tài.

## 1. Bài gốc làm gì?

[Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005) tìm hiểu cách người phát triển học kiến thức bảo mật và điều thúc đẩy/cản trở họ thực hành bảo mật. Tác giả phỏng vấn 13 người và phân tích định tính bằng Grounded Theory. Kết quả là phân loại cơ hội học, các mã động lực và khung tiếp nhận bảo mật với năng lực, gắn kết và tự chủ. Không có checkpoint ML hoặc accuracy của mô hình gốc để tải và chạy.

## 2. Đã dựng lại được gì từ chính bài gốc?

| Nội dung công bố | Phần đã tái biểu diễn/kiểm tra | Neo nguồn |
|---|---|---|
| Bảng 1 | ${t.n} người; tổng kinh nghiệm ${t.experience.sum}; trung bình ${fmt(t.experience.mean,6)}; trung vị ${t.experience.median} | PDF trang 5; data/assal/table1_demographics.csv |
| Bảng 2 | ${p.taxonomy.rows.length} hoạt động; khởi xướng, kiểu học và 5 đặc điểm được đọc từ bảng gốc | PDF trang 7; data/assal/published_tables.json |
| Bảng B1 | Chính quy/bán chính quy/không chính quy: số người phân biệt ${t.learning.map(l=>l.distinct_participants).join('/')} | PDF trang 18; data/assal/table_b1_mentions.csv |
| Bảng C1 | ${p.motivations.rows.length} mã động lực/thiếu động lực, có nhóm và diễn giải tiếng Việt | PDF trang 18–19; data/assal/published_tables.json |
| Mô hình tiếp nhận bảo mật | Ba thành phần, quan hệ khái niệm và sơ đồ PDF gốc | PDF trang 12–14; data/assal/figure5_model.json |

Bài mô tả trung bình kinh nghiệm 9,35; tính từ các dòng được ${fmt(t.experience.mean,6)}, chênh ${fmt(t.meanDifference,6)} năm. Giữ sai khác để đối chiếu, chưa kết luận nguyên nhân. P11 lặp trong A04 của B1 được giữ ở bản chép, chỉ bỏ trùng khi đếm cặp người–hoạt động. Không cộng 7+10+11 thành tổng mẫu vì các nhóm có người trùng nhau.

21 mã C1 không phải 21 người. Tác giả không cho tần suất từng mã trong bảng này; chương trình không tạo tỷ lệ người theo mã. Bản diễn giải 9 trích đoạn hiện có vẫn là dự thảo, chưa có người mã hóa thứ hai và không phải nhãn chuẩn.

## 3. Dữ liệu thật và thực nghiệm mở rộng đã làm

| Nguồn | Kết quả đã chạy | Phạm vi |
|---|---|---|
| Hai mẫu nhu cầu lập trình viên | ${extension.cohorts.map(c=>c.n).join(' và ')} người đủ ba thang; cùng mẫu/fold để so sánh baseline và Ridge | Nhu cầu chung/theo hoạt động, chưa phải toàn bộ thực hành bảo mật |
| Nghiên cứu đào tạo OSF mới | ${training.sjt.raw_n} dòng, ${training.sjt.screened_n} sau lọc SJT, nhóm ${training.sjt.group_counts[0]}/${training.sjt.group_counts[1]}; ${training.sjt.score_sum_audit.compared_totals} tổng điểm khớp | Kiểm tra mẫu, tổng điểm và mô tả; chưa chạy mô hình thay đổi tiềm ẩn |
| Khảo sát động lực đào tạo | ${training.motivation.waves.map(w=>w.complete_five_scales_n).join('/')} người đủ năm thang qua ba đợt | Hao hụt mẫu; ba đợt không phải ba dataset |
| OSF Ryan, Mobile, Abertay | Phân tích riêng, so sánh thuật toán và đối chiếu số liệu trong từng bài | Các đầu ra khác nhau; không cộng thành ba kiểm chứng Assal |

${extension.cohorts.map(c=>{const a=c.summary.find(m=>m.model==='mean'),b=c.summary.find(m=>m.model==='competence_relatedness');return `Trong ${c.label}, MAE dự đoán điểm tự chủ bằng cả năng lực và gắn kết là ${fmt(b.mae)} so với baseline ${fmt(a.mae)}, trên thang [0,1].`;}).join('\n\n')}

Đây là thử nghiệm định lượng do đề tài định nghĩa, không phải hồi quy tác giả Assal công bố. Không gọi MAE là accuracy bảo mật, không suy ra chiều nhân quả hoặc vòng phản hồi từ tương quan/dự đoán.

## 4. Căn cứ nghiên cứu liên quan

Đã có ${related.length} bài liên quan, DOI và bảng phương pháp–giới hạn–kế thừa trong data/literature.json; xem trang Nghiên cứu nền. Không dùng arXiv làm tài liệu tham khảo. Danh sách này không có nghĩa đã tái lập mô hình của cả mười bài hoặc vượt SOTA.

## 5. Phần chưa thể đánh dấu hoàn tất

| Yêu cầu còn thiếu | Nguyên nhân thực tế | Điều kiện để hoàn thành đúng |
|---|---|---|
| Tái mã hóa nghiên cứu gốc | Chưa có transcript đầy đủ và vật liệu mã hóa gốc | Dữ liệu được cấp quyền, quy trình mã hóa và kiểm tra độc lập |
| Cùng mô hình trên ba bộ tương thích | Các bộ đã tải thiếu hoặc đo khác các thành phần/đầu ra | Ba mẫu độc lập, định nghĩa thang đo/đầu ra tương thích và quyền sử dụng |
| Chạy checkpoint gốc, đối chiếu SOTA dự đoán | Assal không cung cấp checkpoint hay mô hình số được huấn luyện | Xác định rõ bài toán mở rộng và baseline phù hợp; không đổi tên mô hình tự viết thành mô hình gốc |
| Khẳng định tác động, vòng phản hồi | Kiểm tra hiện có không đủ thiết kế nhân quả | Quan sát theo thời gian hoặc can thiệp thích hợp, kiểm soát cấu trúc cụm/hao hụt mẫu |

Video thầy yêu cầu đối chiếu mô hình và ít nhất ba tập dữ liệu; ví dụ trong video là mô hình dự đoán có checkpoint. Bài Assal được giao thuộc nghiên cứu định tính. Đây là khác biệt cần được thống nhất về tiêu chí đánh giá, không phải lỗi phần mềm có thể sửa bằng chạy thêm lệnh. Không báo đã đáp ứng hai yêu cầu này khi chưa có bằng chứng.

## 6. Demo gọn

1. Terminal tại thư mục H:\\DT039_BaoMat_QuocTrung_20261214: npm.cmd start.
2. Mở trang Bài gốc Assal: chỉ PDF, mô hình, kiểm tra bảng và các bảng đã biểu diễn lại.
3. Mở Dữ liệu kiểm chứng Assal: chỉ nguồn thật, hai mẫu nhu cầu và mẫu đào tạo mới; giải thích mỗi bộ kiểm tra được phần nào.
4. Khi được hỏi code: mở lib/paper.mjs, lib/published_tables.mjs, lib/assal_extension.mjs hoặc lib/training.mjs theo đúng phần đang trình bày.
5. Khi cần kiểm tra toàn dự án: npm.cmd run verify. Không cần chạy toàn bộ pipeline trong lúc nói nếu đã có kết quả lưu.

## 7. Tệp minh chứng cần mở

- results/project_verification.json: từng bước chạy và kiểm thử chương trình.
- results/research_readiness.json: phần đạt kỹ thuật và phần chưa đủ yêu cầu nghiên cứu.
- results/assal_reconstruction.json: bài gốc, bảng công bố và minh họa khung.
- results/assal_partial_benchmark.json: thí nghiệm dự đoán từng phần.
- results/training_checks.json: mẫu SJT, các tổng điểm và các thang động lực.
- sources/sdt/search_followup.json: nhật ký nguồn, tệp lấy được và nguồn chưa dùng được.

Chưa tạo Word hoặc PowerPoint. Có thể dùng các kết quả và đường dẫn này để tự viết nội dung báo cáo; giữ rõ phần kết quả tác giả, phần dựng lại và phần thực nghiệm mở rộng.
`;
await fs.writeFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),md);
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),'\n## Ảnh bảng gốc để đối chiếu\n\n- sources/assal/table2-page7.png: nguyên trang 7, Bảng 2.\n- sources/assal/tablec1-page18.png và tablec1-page19.png: nguyên trang 18–19, Bảng C1.\n- sources/assal/figure5-page.png: trang nguồn có mô hình.\n\nẢnh được render từ PDF tác giả. Khi sử dụng, dẫn Assal và cộng sự, 2025, DOI 10.1093/cybsec/tyaf005 và trang nguồn.\n');
console.log('Đã tạo bộ kết quả báo cáo; trạng thái đầy đủ yêu cầu nghiên cứu: CHƯA ĐẠT (không tự đổi thành đạt).');
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),`\n## Dữ liệu mới: bảo mật khi review code\n\nĐã lấy được gói Braz & Bacchelli 2022 (DOI 10.1145/3540250.3549135), Zenodo v3. Khảo sát công khai ${codereview.survey.raw_n} phản hồi, sau lọc còn ${codereview.survey.reviewers_n}, khác ${codereview.survey.published_n} người công bố (chưa rõ nguyên nhân). Có ${codereview.interviews.files_n} PDF phỏng vấn, ${codereview.interviews.text_readable_n} bản trích xuất văn bản dùng được. ${codereview.interviews.selected_excerpts_n} đoạn đã đối chiếu cùng codebook Assal nhưng nhãn vẫn là dự thảo, chưa có người mã hóa độc lập.\n\nXem docs/Du_lieu_review_code_Assal.md và results/codereview_checks.json. Chạy npm.cmd run codereview. Dữ liệu này là của nghiên cứu khác, không phải transcript gốc Assal; hai thành phần khảo sát/phỏng vấn tính là một nguồn và chưa chứng minh toàn bộ mô hình trên ba bộ.\n`);
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),`\n## Cập nhật 15/12/2026: các bảng bạn vừa tải\n\nĐã đọc 21 sheet người tham gia trong bảng phân tích thư viện: ${framework.dependencies.nonempty_response_cells_all_questions} ô phản hồi không trống, giữ ${framework.dependencies.security_question_cells} ô câu hỏi bảo mật. Kiểm tra bảng tác giả được ${framework.dependencies.merged_code_audit.syntax_tolerant_count_matches}/48 số đếm và 48/48 phép chia tỷ lệ khớp. TESEPS có ${framework.psychsafety.excerpt_rows} dòng trích đoạn của 12 mã người, chỉ bổ trợ bối cảnh nhóm.\n\nXem docs/Tong_hop_3_nguon_doi_chieu_Assal.md; chạy npm.cmd run framework. Có ba nguồn được đối chiếu nhưng chỉ hai nguồn thuộc bảo mật; không đổi thành ba kiểm chứng toàn bộ mô hình. Chưa cần tải thêm từng Interview PDF để chạy phần phân tích bảng câu trả lời hiện có.\n`);
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),`\n## Sàng lọc thêm nguồn theo đúng phương pháp định tính\n\nĐã lập ma trận tương thích cho ${eligibility.source_records} nguồn ưu tiên, trong đó ${eligibility.independent_available_cohorts} nhóm mẫu có phản hồi để phân tích từng phần. Đây không phải số kiểm chứng toàn bộ mô hình; hiện chưa đủ ba. Phỏng vấn đủ ngữ cảnh cũng có thể dùng để áp dụng khung Assal, không bắt buộc tất cả dữ liệu là khảo sát Likert.\n\nChạy npm.cmd run sources:check; xem docs/Ket_qua_tim_du_lieu_15_12.md và results/source_eligibility.csv. Bài Reittinger đã có PDF nhưng chưa có tập transcript, không tạo kết quả phỏng vấn từ bài này.\n`);
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),`\n## Bộ GBL bạn vừa tải\n\nĐã kiểm tra ZIP khớp MD5, đọc ${gbl.data_quality.response_rows} dòng; nhóm GBL ${gbl.groups[0].n} và CONTROL ${gbl.groups[1].n}. Trung bình điểm lần lượt ${fmt(gbl.groups[0].mean,6)} và ${fmt(gbl.groups[1].mean,6)}/10. Tính lại khớp ${gbl.archive_reconciliation.matched}/${gbl.archive_reconciliation.checked} chỉ số trong bảng ZIP và 8/8 trường mô tả nhóm. Nhãn Cohen_d trong ZIP khớp giá trị Hedges g hiệu chỉnh mẫu nhỏ; giữ riêng d chưa hiệu chỉnh. Số liệu khác tóm tắt bản xuất bản, chưa biết nguyên nhân.\n\nAlpha tám câu là ${fmt(gbl.motivation.alpha,6)}, rất thấp; không coi đây là thang động lực đã xác nhận. Mã người/nhóm gốc trống, không ghép log hay xác nhận người độc nhất/ngẫu nhiên hóa. Không có câu gắn kết/tự chủ; không phải bộ thứ ba kiểm chứng toàn bộ Assal.\n\nChạy npm.cmd run gbl. Xem docs/Du_lieu_GBL_da_tai.md, results/gbl_checks.json và results/gbl_paper_comparison.csv.\n`);
await fs.appendFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),`\n## Đã có thêm corpus phỏng vấn IaC\n\nGói Zenodo 8252990 bạn vừa tải có ${iac.original_transcripts_verified} bản chép văn bản và chín tài liệu trả lời chuẩn; các phiên bản PDF không được tính thêm người. Đã kiểm tra ZIP/MD5, byte tệp và neo trang. Có ${iac.three_study_application.independent_security_related_studies} nghiên cứu liên quan bảo mật để đối chiếu cùng khung (review code, thư viện nguồn mở, IaC), ${iac.three_study_application.studies.reduce((n,s)=>n+s.cases.length,0)} ví dụ dự thảo.\n\nCác ví dụ mới có thể chỉ ra khó khăn kiến thức và hỗ trợ công việc. Chưa xác lập tự chủ bảo mật từ các đoạn IaC đã chọn; chưa mã hóa toàn bộ/rà soát độc lập, không xác nhận mọi quan hệ hay vòng phản hồi. Chạy npm.cmd run iac; xem docs/Ba_nguon_bao_mat_ap_dung_Assal.md và results/three_security_studies.csv.\n`);
