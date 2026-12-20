import fs from 'node:fs/promises';
import {analyzeCodeReview} from '../lib/codereview.mjs';
const root=new URL('../',import.meta.url),r=await analyzeCodeReview();
await fs.writeFile(new URL('results/codereview_checks.json',root),JSON.stringify(r,null,2)+'\n');
const csv=rows=>rows.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
await fs.writeFile(new URL('results/codereview_items.csv',root),csv([['item','n','valid_rating_n','agree_n','agree_pct_all','agree_pct_valid'],...r.survey.items.map(x=>[x.id,x.n,x.valid_rating_n,x.agree_n,x.agree_pct_of_all,x.agree_pct_of_valid_ratings])]));
const state={supporting_evidence:'Có bằng chứng hỗ trợ (dự thảo)',barrier_evidence:'Có bằng chứng rào cản (dự thảo)',not_established:'Chưa xác lập',mixed_evidence:'Hỗn hợp'};
const md=`# Dữ liệu review code và đối chiếu khung Assal

## Nguồn và mục đích

Braz & Bacchelli (2022), *Software Security during Modern Code Review: The Developer’s Perspective*, [DOI ${r.source.paper_doi}](https://doi.org/${r.source.paper_doi}). Gói [Zenodo v3](https://zenodo.org/records/6969369), DOI ${r.source.dataset_doi}, CC BY 4.0. Tệp do sinh viên tải ngày 14/12/2026; MD5 khớp ${r.source.archive_md5}. ${r.source_files_verified} tệp nguồn/đầu vào được kiểm tra SHA-256 khi chạy.

Đây là dữ liệu thứ cấp của **một nghiên cứu khác**, dùng xem các vấn đề về kiến thức, hỗ trợ và động lực trong Assal có thể được đối chiếu ra sao. Không thay bài gốc Assal và không gọi dữ liệu này là phỏng vấn gốc của Assal.

## Kết quả đọc và lọc khảo sát

- Tệp công khai: **${r.survey.raw_n}** phản hồi, sau khi bỏ đúng ba dòng đầu gồm tiêu đề và hai dòng metadata Qualtrics.
- Bỏ ${r.survey.qualifying_excluded_n} phản hồi theo chỉ định trong mã tác giả: còn ${r.survey.qualified_n}.
- Bỏ ${r.survey.nonreviewers_n} người trả lời không review code: còn **${r.survey.reviewers_n}**.
- Bài báo và chú thích mã tác giả ghi **${r.survey.published_n}** người. Chênh **${r.survey.delta_from_published_n}**; **chưa khớp**, chưa xác định nguyên nhân. Không thêm sáu người hoặc đổi mẫu số thành 182.
- Giữ ${r.survey.items.length} câu Likert dạng từng mục; không dựng điểm competence/relatedness/autonomy từ các câu không tương đương. Quyền chọn nội dung review chỉ là quyền lựa chọn trong một hoạt động, có nhóm bảo mật chưa chứng minh gắn kết tâm lý, và có đào tạo chưa chứng minh năng lực.

| Mục | Đồng ý/rất đồng ý | n có xếp hạng | Tỷ lệ trên toàn mẫu ${r.survey.reviewers_n} |
|---|---:|---:|---:|
${r.survey.items.map(x=>`| ${x.id}: ${x.label_vi} | ${x.agree_n} | ${x.valid_rating_n} | ${x.agree_pct_of_all.toFixed(2)}% |`).join('\n')}

Tỷ lệ trên toàn mẫu gồm cả thiếu/không áp dụng trong mẫu số. Tỷ lệ trên các xếp hạng hợp lệ và toàn bộ phân phối nằm trong results/codereview_checks.json. Không đổi thiếu/không áp dụng thành không đồng ý.

## Đối chiếu phỏng vấn

Có **${r.interviews.files_n} PDF / ${r.interviews.pages_n} trang**; ${r.interviews.text_readable_n} bản trích xuất văn bản đọc được, ${r.interviews.extraction_blocked_n} bản lỗi mã font. Đã kiểm tra trực quan trang đầu participant1: PDF hiển thị được nhưng lớp chữ trích xuất sai. Bốn bản lỗi không được dùng để tự gán nhãn. Các PDF có lời nói người tham gia, câu hỏi của người phỏng vấn và chú thích mã tác giả; không coi chú thích là phát biểu của người tham gia.

Chọn có chủ đích **${r.interviews.selected_excerpts_n} đoạn / ${r.interviews.selected_participants_n} mã người** từ sáu bản đọc được để minh họa áp dụng **cùng codebook Assal**. Có đọc ngữ cảnh quanh đoạn; đây không phải mã hóa toàn bộ transcript hoặc Grounded Theory làm lại từ đầu. Nhãn và diễn giải do trợ lý đề xuất, cần sinh viên/người mã hóa độc lập rà soát; chưa có nhãn chuẩn, độ đồng thuận hay accuracy.

| Mã | PDF / trang / thời gian | Diễn giải | Năng lực | Gắn kết | Tự chủ |
|---|---|---|---|---|---|
${r.interviews.applications.map(c=>`| ${c.id} (${c.participant}) | ${c.pdf}, tr. ${c.page}, ${c.timestamp} | ${c.paraphrase_vi} | ${state[c.states.competence]} | ${state[c.states.relatedness]} | ${state[c.states.autonomy]} |`).join('\n')}

**Chưa xác lập không có nghĩa là không tồn tại.** Đề xuất được học từ chuyên gia không tự chứng minh nhu cầu gắn kết đã được đáp ứng. Học thêm kiến thức không tự chứng minh năng lực thực tế tăng. Không suy ra tỷ lệ trong dân số hoặc quan hệ nhân quả từ sáu đoạn chọn lọc.

## Kiểm tra và chạy

Trong thư mục dự án, chạy **npm.cmd run codereview**. Kết quả ở results/codereview_checks.json và results/codereview_items.csv. Mở web bằng npm.cmd start, chọn Dữ liệu kiểm chứng Assal. Bộ kiểm thử kiểm tra số mẫu, checksum nguồn, trang/neo trích đoạn, dữ liệu thiếu và việc từ chối gán nguồn hỏng. Mã R đi kèm chỉ được đọc tham khảo, không thực thi.

## Còn thiếu

Gói này bổ sung được dữ liệu bảo mật thật và đối chiếu có nguồn. Khảo sát không có đủ ba thang nhu cầu trực tiếp; phần nhãn phỏng vấn còn là dự thảo. Hai thành phần khảo sát/phỏng vấn của cùng nghiên cứu không được tính thành hai bộ độc lập. Chưa đủ điều kiện kết luận toàn bộ mô hình Assal đã được kiểm chứng trên ba bộ. Việc này không làm thay đổi trạng thái chưa có transcript gốc Assal.
`;
await fs.writeFile(new URL('docs/Du_lieu_review_code_Assal.md',root),md);
console.log(`Code review: ${r.survey.raw_n} -> ${r.survey.qualified_n} -> ${r.survey.reviewers_n}; published ${r.survey.published_n} (mismatch retained). ${r.interviews.files_n} interview PDFs, ${r.interviews.text_readable_n} readable extractions, ${r.interviews.selected_excerpts_n} draft anchored excerpts. Not full validation.`);
