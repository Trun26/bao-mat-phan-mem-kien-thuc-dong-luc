import fs from 'node:fs/promises';
import {analyzeResearchEvaluation} from '../lib/research_evaluation.mjs';
const root=new URL('../',import.meta.url),r=await analyzeResearchEvaluation();
await fs.writeFile(new URL('results/research_evaluation.json',root),JSON.stringify(r,null,2)+'\n');
const cell=v=>'"'+String(v??'').replaceAll('"','""')+'"';
async function csv(file,cols,rows){await fs.writeFile(new URL('results/'+file,root),'\ufeff'+cols.join(',')+'\n'+rows.map(row=>cols.map(k=>cell(row[k])).join(',')).join('\n')+'\n');}
const rows=r.evidence.map(e=>({study:e.study,id:e.id,participant_key:e.participant_key,source:JSON.stringify(e.source),anchor:e.anchor,codes:e.codes.join(';'),competence:e.states.competence,relatedness:e.states.relatedness,autonomy:e.states.autonomy,retain_strict:e.retain_strict,reason_vi:e.scope_reason_vi,coding_status:e.coding_status,paraphrase_vi:e.paraphrase_vi}));
await csv('research_evidence_audit.csv',Object.keys(rows[0]),rows);
const sensitivity=r.scenarios.flatMap(s=>s.studies.map(st=>({scenario:s.id,study:st.id,selected_excerpts:st.selected_excerpts,competence_support:st.counts.competence.supporting_evidence,competence_barrier:st.counts.competence.barrier_evidence,relatedness_support:st.counts.relatedness.supporting_evidence,autonomy_support:st.counts.autonomy.supporting_evidence,scope:'Selected draft examples only; no prevalence or causal estimates'})));
await csv('research_sensitivity.csv',Object.keys(sensitivity[0]),sensitivity);
const lopo=r.scenarios.flatMap(s=>s.studies.flatMap(st=>st.leave_one_participant_out.map(v=>({scenario:s.id,study:st.id,removed_participant_key:v.removed_participant_key,remaining_excerpts:v.selected_excerpts,competence_support:v.counts.competence.supporting_evidence,competence_barrier:v.counts.competence.barrier_evidence,relatedness_support:v.counts.relatedness.supporting_evidence,autonomy_support:v.counts.autonomy.supporting_evidence,scope:'Delete one selected participant key; not a new dataset or validation fold'}))));
await csv('research_leave_one_out.csv',Object.keys(lopo[0]),lopo);
const scenarios=r.scenarios.map(s=>`| ${s.id} | ${s.selected_excerpts} | ${s.counts.competence.supporting_evidence} / ${s.counts.competence.barrier_evidence} | ${s.counts.relatedness.supporting_evidence} | ${s.counts.autonomy.supporting_evidence} |`).join('\n');
await fs.writeFile(new URL('docs/Ket_qua_doi_chieu_ba_nguon.md',root),`# Kết quả đối chiếu khung Assal trên ba nguồn bảo mật

Đào Quốc Trung · 15/12/2026 · bài gốc DOI [10.1093/cybsec/tyaf005](https://doi.org/10.1093/cybsec/tyaf005).

## Câu hỏi phân tích

Ba corpus phỏng vấn công khai có cung cấp bằng chứng phù hợp với các thành phần năng lực, gắn kết và tự chủ của Assal không? Kết luận thay đổi thế nào khi chỉ giữ trải nghiệm bảo mật hiện tại/quá khứ, thay vì cả đề xuất và tình huống giả định?

Đây là câu hỏi về **khả năng áp dụng khung**, không phải bài toán phân loại lỗ hổng. Hoàn thành phép phân tích không đòi kết quả phải ủng hộ mô hình. Tuy nhiên, kết quả này cũng không thay thế việc kiểm chứng đủ quan hệ của bài gốc trên ba bộ tương thích mà thầy yêu cầu.

## Dữ liệu và phần được dùng

| Nguồn | Phần đọc được | Phần đã gán mã |
|---|---|---|
| [Review code](https://zenodo.org/records/6969369) | 6 bản văn bản phỏng vấn dùng được; 4 PDF khác trích xuất hạn chế | 6 ví dụ chủ đích |
| [Thư viện nguồn mở](https://zenodo.org/records/20576332) | 296 ô trả lời câu hỏi bảo mật, từ 21 mã người | 6 ví dụ chủ đích |
| [Tuân thủ IaC](https://zenodo.org/records/8252990) | 9 transcript lưu được; đã đọc 9 tài liệu trả lời chuẩn do tác giả chuẩn bị | 9 ví dụ chủ đích |

**21 ví dụ, không phải toàn bộ nội dung ba corpus đã được mã hóa.** Mã người được đặt trong namespace nguồn. Ba nghiên cứu khác nhau không bảo đảm tuyệt đối không có người trùng giữa các mẫu ẩn danh; không ghép hàng giữa nghiên cứu. Nhãn do trợ lý đề xuất, chưa được một người mã hóa độc lập rà soát. Việc so khớp chuỗi/neo trang chỉ kiểm tra nguồn tồn tại, không xác nhận diễn giải là đúng.

## Cách xử lý

1. Kiểm tra checksum nguồn và neo trang/ô của ví dụ, giữ riêng nguyên văn và diễn giải.
2. Áp dụng cùng tệp mô hình và hàm frameworkEvidenceStates cho ba nguồn. Không thay đổi bộ mã để đạt kết quả thuận lợi.
3. Phân tích độ nhạy hậu kiểm: giữ các đoạn tự thuật về trải nghiệm bảo mật hiện tại/quá khứ; loại ý định giả định, hỗ trợ kiến trúc và tác dụng công cụ chỉ được kỳ vọng. Mỗi quyết định có lý do trong research_evidence_audit.csv.
4. Bỏ lần lượt một mã người đã chọn trong từng nguồn để nhận ra kết quả chỉ dựa vào một ví dụ. Đây không phải cross-validation mô hình dự đoán.
5. Tính ba lần cùng đầu vào, kiểm tra hash đầu ra trùng. Đây là tính lặp xác định, không phải ba thí nghiệm độc lập.

## Kết quả

Đơn vị đếm trong bảng là **ví dụ dự thảo được chọn**. Hai số cột năng lực lần lượt là bằng chứng hỗ trợ / rào cản; các cột khác chỉ đếm hỗ trợ. Không dùng làm tỷ lệ người trong cộng đồng.

| Phạm vi | Số đoạn | Năng lực: hỗ trợ / rào cản | Gắn kết: hỗ trợ | Tự chủ: hỗ trợ |
|---|---:|---:|---:|---:|
${scenarios}

${r.interpretation.conclusion_vi}

Khi dùng tiêu chí chặt hơn, ví dụ tự chủ của nguồn thư viện bị loại vì hành động là giả định; ví dụ hỗ trợ của IaC bị loại vì nói về giải thích kiến trúc. Chưa đủ chứng cứ trong một đoạn không đồng nghĩa người tham gia thiếu động lực hoặc mô hình sai. Bỏ một ví dụ duy nhất có thể làm mất một thành phần trong một nguồn; xem khoảng đếm trong JSON và research_leave_one_out.csv. Không có ước lượng hướng tác động hoặc vòng phản hồi từ các đoạn chọn lọc này.

## Kết luận có thể báo cáo

“Em đã dựng lại phần công khai của bài Assal và đối chiếu cùng một khung trên ba nguồn phản hồi bảo mật. Các ví dụ cho thấy rào cản kiến thức xuất hiện ở cả ba bối cảnh. Bằng chứng về gắn kết và tự chủ phụ thuộc cách chọn đoạn; khi dùng điều kiện chặt hơn, một số bằng chứng không còn được giữ. Dữ liệu thứ cấp hiện có chưa cho phép kiểm chứng đầy đủ các quan hệ của mô hình. Kết quả đề tài là phép đối chiếu có truy nguồn và phân tích giới hạn áp dụng, không phải xác nhận toàn bộ mô hình.”

## Kết quả tác giả, phần dựng lại và phần mở rộng

- **Tác giả Assal:** 13 cuộc phỏng vấn; Grounded Theory; phân loại cách học, mã động lực và khung tiếp nhận bảo mật. Không có checkpoint ML công khai.
- **Dựng lại phần công khai:** biểu diễn lại bốn bảng, các thành phần mô hình và phép tính từ bảng. Trung bình kinh nghiệm tính từ Bảng 1 là 9,384615 so với mô tả 9,35; chênh khoảng 0,034615 năm, chưa xác nhận nguyên nhân.
- **Đề tài bổ sung:** web tra nguồn, bộ mã thực thi, đối chiếu 21 ví dụ trong ba corpus, kiểm tra độ nhạy và bỏ từng mã người. Đây là phân tích thứ cấp do đề tài thực hiện; không phải tác giả chạy mô hình số.
- **Phân tích định lượng bổ trợ:** hai mẫu nhu cầu và các nguồn đào tạo được giữ riêng. Khác biến và đầu ra nên không tính chúng là ba lần kiểm chứng toàn bộ Assal.

## Lần tìm dữ liệu bổ sung

Đã kiểm tra thêm tổng quan CHI 2025 và các nghiên cứu gần chủ đề. Frank & Kohn ghi dữ liệu cung cấp theo yêu cầu; Dang Pham và cộng sự ghi không có quyền chia sẻ; nghiên cứu Assal 2019 chưa tìm được tệp phản hồi công khai trong phần đã kiểm tra. Không suy ra “không tồn tại dữ liệu ở đâu cả”. Danh sách, nguồn và lý do: sources/eligibility/search_closeout_20261215.json. Không liên hệ tác giả hay gửi thông tin của sinh viên.

## Chạy lại

Trong thư mục mã nguồn của đề tài: npm.cmd run research. Xem results/research_evaluation.json, research_evidence_audit.csv, research_sensitivity.csv và research_leave_one_out.csv. Chạy npm.cmd run verify để kiểm tra toàn bộ chương trình. Mở web bằng CHAY_WEB.cmd; trang Dữ liệu kiểm chứng Assal có phần Kết quả đối chiếu ba nguồn.

Chưa tạo Word/PPT. Giữ rõ các hạn chế khi dùng kết quả để chuẩn bị báo cáo.
`);
console.log(JSON.stringify({studies:r.distinct_security_study_corpora,selected:r.selected_excerpts,strict:r.scenarios[1].selected_excerpts,repeats_identical:r.repeats.all_identical,relations_estimated:r.interpretation.relations_estimated}));
