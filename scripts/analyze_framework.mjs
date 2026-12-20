import fs from 'node:fs/promises';import {analyzeFrameworkCorpora} from '../lib/framework_corpora.mjs';
const root=new URL('../',import.meta.url),r=await analyzeFrameworkCorpora(),d=r.dependencies,p=r.psychsafety,a=d.merged_code_audit;
await fs.writeFile(new URL('results/framework_corpora.json',root),JSON.stringify(r,null,2)+'\n');
const csv=rows=>rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
await fs.writeFile(new URL('results/framework_source_inventory.csv',root),csv([['corpus','domain','participant_ids','available_units','unit_kind','draft_cases','full_security_validation'],...r.corpora.map(c=>[c.id,c.domain,c.participants_in_available_text,c.available_units,c.available_unit_kind,c.draft_cases_n,c.full_assal_security_validation])]));
await fs.writeFile(new URL('results/dependency_code_audit.csv',root),csv([['author_label','reported_n','strict_prefix_n','syntax_tolerant_n','count_matches','reported_fraction','fraction_from_n','arithmetic_matches'],...a.rows.map(x=>[x.label,x.reported_n,x.strict_prefix_count,x.syntax_tolerant_count,x.count_matches,x.reported_fraction,x.fraction_from_reported_n,x.percentage_arithmetic_matches])]));
const md=`# Đối chiếu ba nguồn dữ liệu với khung Assal

Ngày kiểm tra: 15/12/2026. Giữ bài gốc **Software security in practice: knowledge and motivation**, DOI 10.1093/cybsec/tyaf005. Không dùng Python. Chưa tạo Word/PowerPoint.

## Kết quả mới

| Nguồn | Dữ liệu thực sự đọc được | Phạm vi dùng |
|---|---|---|
${r.corpora.map(c=>`| [${c.title}](${c.source_url}) | ${c.participants_in_available_text} mã người; ${c.available_units} đơn vị (${c.available_unit_kind}) | ${c.domain==='general_software_team_psychological_safety'?'Bổ trợ bối cảnh gắn kết; không đo hành vi bảo mật':'Đối chiếu từng phần về thực hành bảo mật'} |`).join('\n')}

**Ba nguồn không đồng nghĩa ba kiểm chứng toàn bộ mô hình.** Hai nguồn thuộc bảo mật phần mềm; TESEPS thuộc an toàn tâm lý trong nhóm. Phần mềm dùng cùng thành phần năng lực/gắn kết/tự chủ và cùng bộ mã minh bạch, nhưng không ép dữ liệu bối cảnh thành kết quả bảo mật. Không gộp người hoặc tính accuracy từ các nguồn này.

## 1. Bộ quản lý thư viện nguồn mở

Tệp Thesis Thematic Analysis.xlsx có **21 sheet R1 Codes–R21 Codes**, mỗi sheet 24 câu hỏi; **${d.nonempty_response_cells_all_questions} ô trả lời không trống**. Sau khi chỉ giữ Q8–Q24 về thư viện/bảo mật, còn **${d.security_question_cells} ô**, ${d.empty_or_unavailable_security_cells} ô thiếu/không có trong bảng. Không gọi các ô trống là câu trả lời phủ định. Đây là nội dung cấu trúc do tác giả công bố; chưa khẳng định đã có đủ 21 transcript gốc.

Hiện chỉ tải ${d.downloaded_pdf_count} PDF Interview 1. Nội dung mở đầu khớp R1 Codes, trong khi bảng hồ sơ gắn tên tệp đó với P05. Điều này cho thấy có các hệ mã khác nhau; không ghép P01 với R1 theo số thứ tự. Không dùng ngày, giờ hoặc thông tin nhận diện trong ứng dụng.

**Bạn chưa cần tải thêm PDF để chạy phân tích bảng câu trả lời.** Nếu cần kiểm chứng toàn bộ transcript gốc hoặc làm rõ đoạn thiếu, sẽ xác định tệp cụ thể sau khi đối chiếu, không yêu cầu tải hàng loạt không cần thiết.

### Kiểm tra bảng mã tác giả

- Bảng Merged Codes có **${a.reported_codes_n} mã**; ${a.percentage_arithmetic_matches}/${a.reported_codes_n} tỷ lệ khớp phép chia số người được báo cáo cho 21.
- Đếm đúng định dạng tiền tố: ${a.strict_count_matches}/${a.reported_codes_n} mã khớp.
- Đọc thêm các biến thể tiền tố được ghi rõ, không sửa nhãn nguồn: ${a.syntax_tolerant_count_matches}/${a.reported_codes_n} mã khớp.
- Có ${a.syntax_anomalies.length} tiền tố khác chuẩn. Không tự ghép nhãn “không có khó khăn” với “ít khó khăn”, hoặc nhãn gần giống để ép khớp.

| Nhãn có sai khác sau xử lý cú pháp | Số tác giả ghi | Đếm lại từ All Codes |
|---|---:|---:|
${a.rows.filter(x=>!x.count_matches).map(x=>`| ${x.label} | ${x.reported_n} | ${x.syntax_tolerant_count} |`).join('\n')}

Các nhãn xuất hiện ở All Codes nhưng không trùng tên trong bảng tổng hợp: ${a.unmapped_labels.map(x=>`${x.label} (${x.distinct_participants} người)`).join('; ')}. Đây là sai khác giữa các bảng công bố; không tự kết luận người tham gia trả lời sai hoặc tác giả nghiên cứu sai.

48 mã này là **bộ mã của nghiên cứu quản lý phụ thuộc**, không phải nhãn chuẩn competence/relatedness/autonomy của Assal.

## 2. Bộ TESEPS

Giữ **${p.excerpt_rows} dòng trích đoạn** ở năm sheet phỏng vấn, thuộc **${p.distinct_participant_ids} mã người**. Có ${p.distinct_normalized_quotes} đoạn khác nhau sau chuẩn hóa khoảng trắng/hoa thường, ${p.repeated_quote_rows} dòng lặp nguyên nội dung chuẩn hóa giữa các lựa chọn. Hai ID chữ thường được chuẩn hóa và ghi lại. Loại ${p.forum_rows_excluded} dòng diễn đàn khỏi phân tích người phỏng vấn; không cộng bài diễn đàn và người phỏng vấn thành một mẫu.

Đây là các đoạn được tác giả chọn và gán loại trong bảng, không mặc định là transcript đầy đủ. Phân loại gốc nói về giao tiếp, hỗ trợ, khó khăn và hệ quả trong nhóm. An toàn tâm lý khác an toàn thông tin; không đổi các câu về cảm giác an toàn khi phát biểu thành số liệu hành vi bảo mật.

## 3. Áp dụng khung và truy nguyên

Có **${r.applications.length} ví dụ dự thảo** trên ba nguồn: 6 đoạn review code, 6 câu trả lời quản lý phụ thuộc, 4 đoạn bối cảnh nhóm. Neo nguồn PDF hoặc sheet/ô được kiểm tra. Chỉ các ví dụ được chọn mới có nhãn Assal; những ô còn lại không bị tự động phân loại bằng từ khóa. Nhãn do trợ lý đề xuất, chưa có người mã hóa độc lập hoặc nhãn chuẩn của tác giả. Không có kappa/accuracy giả lập.

| Ví dụ | Nguồn | Vị trí | Nội dung đối chiếu | Mã dự thảo |
|---|---|---|---|---|
${r.applications.map(c=>`| ${c.id} | ${c.dataset} | ${c.source.sheet?`${c.source.sheet}!${c.source.cell}`:`PDF tr. ${c.source.page}`} | ${c.paraphrase_vi} | ${(c.codes??[]).join(', ')||'Chưa đủ bằng chứng để gán mã'} |`).join('\n')}

Một ví dụ về ý định có điều kiện vẫn giữ cờ conditional_intention, không biến thành hành vi quan sát. “Chưa xác lập” là thiếu bằng chứng trong đoạn đang xét, không có nghĩa nhu cầu đó không tồn tại.

## 4. Chạy và demo

Tại thư mục dự án H:\\DT039_BaoMat_QuocTrung_20261214:

1. npm.cmd run framework: đọc nguồn, kiểm tra checksum/ô nguồn, đếm lại bảng mã và áp dụng khung cho ví dụ.
2. npm.cmd start: mở web tại http://127.0.0.1:3039, chọn Dữ liệu kiểm chứng Assal.
3. Mở results/framework_corpora.json, framework_source_inventory.csv và dependency_code_audit.csv để xem kết quả.
4. Khi cần kiểm tra toàn bộ phần triển khai, chạy npm.cmd run verify.

## 5. Phần đạt và phần chưa đủ yêu cầu

Đã bổ sung nguồn thật, đọc nội dung câu trả lời, kiểm tra số liệu bảng tác giả, xử lý thiếu/trùng, truy nguyên nhãn và hiển thị kết quả. Bài gốc Assal, mười bài DOI nền, các bảng tái dựng và thử nghiệm định lượng từng phần vẫn được giữ riêng.

Chưa có transcript gốc Assal, mã hóa độc lập trên toàn bộ corpus, hoặc ba mẫu cùng đo đủ mô hình tiếp nhận bảo mật. Ba nguồn hiện có không khắc phục được việc một nguồn chỉ đo bối cảnh nhóm. Vì vậy kết quả này **chưa được ghi là hoàn thành đầy đủ yêu cầu kiểm chứng toàn bộ Assal trên ba bộ**. Không có checkpoint ML gốc để chạy, vì Assal công bố khung định tính.
`;
await fs.writeFile(new URL('docs/Tong_hop_3_nguon_doi_chieu_Assal.md',root),md);
console.log(`Framework: ${r.distinct_source_corpora} source corpora (${r.security_domain_corpora} security + ${r.context_only_corpora} context); ${d.security_question_cells} dependency response cells; ${p.excerpt_rows} psychological-safety rows; ${r.applications.length} draft examples. Author codes: ${a.syntax_tolerant_count_matches}/${a.reported_codes_n} counts, ${a.percentage_arithmetic_matches}/${a.reported_codes_n} percentage arithmetic match. Full security validation: not established.`);
