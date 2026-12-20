import fs from'node:fs/promises';import{analyzeGbl}from'../lib/gbl.mjs';
const root=new URL('../',import.meta.url),r=await analyzeGbl(),num=(x,d=4)=>x===null?'Chưa tính':Number(x).toFixed(d).replace('.',','),csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
await fs.writeFile(new URL('results/gbl_checks.json',root),JSON.stringify(r,null,2)+'\n');
await fs.writeFile(new URL('results/gbl_paper_comparison.csv',root),'metric,published,recomputed,difference,matches_at_published_precision\n'+r.paper_comparison.metrics.map(x=>[x.metric,x.published,x.recomputed,x.difference,x.matches_at_published_precision].map(csv).join(',')).join('\n')+'\n');
const q=r.data_quality,a=r.archive_reconciliation;
const md=`# Kiểm tra bộ học bảo mật qua trò chơi vừa tải

Ngày kiểm tra: 15/12/2026. Nguồn: [Pande, Zenodo](https://zenodo.org/records/17405933), DOI 10.5281/zenodo.17405933. Bài liên quan: [Pande & Pant](https://doi.org/10.1177/00472395261452397). Phần này là phân tích dữ liệu học bảo mật bổ sung, giữ Assal là bài gốc.

## Đã kiểm tra và tính lại

Tệp ZIP bạn tải khớp MD5 công bố. Chương trình đọc trực tiếp sáu tệp dữ liệu/tham chiếu bên trong, xác nhận SHA-256, không chạy Apps Script hay cài requirements của tác giả. Có ${q.response_rows} dòng phản hồi, ${q.workbook_response_rows} dòng dữ liệu Excel và ${q.log_rows} dòng nhật ký của cùng một nghiên cứu; không coi mỗi tệp hoặc hai nhóm là một dataset độc lập.

| Nhóm theo cột đã xử lý của tác giả | Số dòng có điểm | Điểm trung bình /10 | Độ lệch chuẩn | Trung vị |
|---|---:|---:|---:|---:|
${r.groups.map(g=>`| ${g.arm} | ${g.n} | ${num(g.mean,6)} | ${num(g.sd,6)} | ${num(g.median,2)} |`).join('\n')}

Chênh trung bình theo cột nhóm được cấp: **${num(r.effect.mean_difference,6)} điểm**. Welch t = ${num(r.effect.welch_t,6)}, bậc tự do = ${num(r.effect.welch_df,6)}; Cohen d = ${num(r.effect.cohen_d,6)}. Khoảng bootstrap 95% cho chênh trung bình: [${r.bootstrap.mean_difference_ci95.map(x=>num(x,6)).join('; ')}], ${r.bootstrap.replicates} lần, seed ${r.bootstrap.seed}. Bootstrap lấy lại các dòng độc lập trong từng nhóm được cấp; không xác nhận ngẫu nhiên hóa hoặc tính độc lập thực sự của người tham gia.

Tương quan Pearson giữa điểm hoạt động và điểm kiểm tra trong ${r.activity_post.n} dòng GBL có cả hai điểm là ${num(r.activity_post.pearson_r,6)}. Đây là tương quan trong một nhóm, không phải bằng chứng chiều tác động.

Đối chiếu được **${a.matched}/${a.checked} chỉ số đã tính lại** với bảng kết quả kèm ZIP và **${a.group_fields_matched}/8 trường thống kê nhóm**. Chưa tính lại ba p-value (${a.not_recomputed.join(', ')}); không nhập các p-value tác giả thành p-value do chương trình tính. Chưa chạy lại phân tích nhân tố.

Chỉ số còn lệch trong bảng ZIP mang nhãn Cohen_d: tác giả lưu ${num(a.metrics.find(x=>x.metric==='Cohen_d').archive_reported,9)}, còn Cohen d theo độ lệch chuẩn gộp, chưa hiệu chỉnh, là ${num(r.effect.cohen_d,9)}. Số trong ZIP khớp giá trị ${num(r.effect.hedges_g_approx,9)} khi nhân d với hiệu chỉnh mẫu nhỏ 1 − 3/[4(n1+n2−2)−1], thường dùng để xấp xỉ Hedges g. Giữ nguyên nhãn nguồn và cả hai phép tính; chưa có mã phân tích của tác giả để xác nhận họ đã dùng công thức nào.

## Vấn đề độ tin cậy và dữ liệu nhóm

Tám câu trải nghiệm học đều có câu trả lời đầy đủ: ${r.motivation.complete_rows} dòng. Cronbach alpha tính lại = **${num(r.motivation.alpha,6)}**, rất thấp. Con số này khớp chính bảng Motivation_alpha trong ZIP. Vì vậy không coi tổng tám câu là thang động lực đã được xác nhận trong gói này; không tự bỏ câu hoặc đảo điểm để tăng alpha.

Toàn bộ ${q.missing_participant_code_rows} ô mã người tham gia và cột nhóm gốc đều trống (${q.raw_group_nonempty_rows} ô nhóm có giá trị). Nhật ký có ${q.log_distinct_nonempty_ids} mã khác nhau nhưng không có mã tương ứng trong khảo sát để nối. Không ghép bằng thứ tự dòng hoặc timestamp. Phân tích dùng nguyên cột arm đã xử lý trong CSV; không xác nhận được cách gán ngẫu nhiên từ các tệp này. Không khẳng định ${q.response_rows} dòng là ${q.response_rows} người độc nhất đã được kiểm tra.

Đã đối chiếu ${q.workbook_cells_compared} ô khảo sát giữa Excel và CSV, có ${q.workbook_cell_mismatches} khác biệt giá trị sau chuẩn hóa khoảng trắng/ô trống và đọc cột điểm hoạt động dưới dạng số. Có ${q.workbook_numeric_representation_differences} khác biệt biểu diễn số như “17.0” trong CSV và số 17 trong Excel, được ghi riêng, không coi là sai điểm. Timestamp không dùng để ghép. ${q.source_score_comparisons} điểm kiểm tra, ${q.item_code_comparisons} mã câu Likert và ${q.activity_code_comparisons} điểm hoạt động được so với các cột số đã xử lý; số sai khác lần lượt ${q.source_score_mismatches}/${q.item_code_mismatches}/${q.activity_code_mismatches}. Đây là kiểm tra mã hóa và tổng điểm được lưu; chưa chấm lại mười đáp án vì gói không có đáp án chuẩn được xác nhận độc lập.

## Không khớp số nào với bài xuất bản?

| Chỉ số | Tóm tắt bài báo | Tính từ ZIP | Chênh lệch |
|---|---:|---:|---:|
${r.paper_comparison.metrics.map(x=>`| ${x.metric} | ${num(x.published,2)} | ${num(x.recomputed,6)} | ${num(x.difference,6)} |`).join('\n')}

Hầu hết chỉ số trong ZIP khớp tính lại; riêng nhãn Cohen_d có vấn đề định nghĩa nêu trên. Số từ ZIP khác tóm tắt bản xuất bản ở các chỉ số trong bảng. Tóm tắt cũng mô tả thang động lực có độ tin cậy tốt, trong khi alpha của gói đang có rất thấp. Chưa biết có khác phiên bản dữ liệu, cách lọc hay cách xử lý hay không; không sửa dữ liệu để ép khớp và không kết luận nguyên nhân từ sai khác này.

## Bộ này kiểm tra được phần nào của Assal?

| Câu hỏi | Diễn giải khi đối chiếu |
|---|---|
${r.item_coverage.map(x=>`| ${x.item} | ${x.scope_vi} |`).join('\n')}

Bộ này có bối cảnh học bảo mật, mức tự tin, hứng thú, nỗ lực và điểm kiểm tra. **Không có câu đo trực tiếp gắn kết hoặc tự chủ**, không có thang cảm nhận năng lực đầy đủ và không đo hành vi bảo mật khi phát triển phần mềm. Điểm kiểm tra kiến thức khác cảm nhận năng lực; nỗ lực khác tự nguyện tiếp nhận bảo mật.

Quyết định: dùng để kiểm tra dữ liệu học bảo mật và đối chiếu từng phần; **không tính là bộ thứ ba kiểm chứng toàn bộ Assal**. Hai nhánh GBL/CONTROL là một nghiên cứu. Không đưa tám câu này vào mô hình hồi quy rồi đổi tên thành mô hình gốc Assal.

## Chạy và demo

Trong thư mục H:\\DT039_BaoMat_QuocTrung_20261214:

\`\`\`powershell
npm.cmd run gbl
npm.cmd run sources:check
npm.cmd start
\`\`\`

Trên web mở Dữ liệu kiểm chứng Assal → Bộ học bảo mật qua trò chơi. Chỉ vào bảng hai nhóm, phần alpha và đối chiếu số liệu. Có thể nói: “Em đã tính lại thống kê của bộ dữ liệu công khai. Phần lớn chỉ số khớp bảng kèm ZIP; riêng hệ số hiệu ứng có khác biệt công thức và số liệu khác tóm tắt bài xuất bản. Bộ này thiếu biến gắn kết và tự chủ nên em chỉ dùng để phân tích học bảo mật, chưa kết luận kiểm chứng toàn bộ Assal.”

Kết quả: results/gbl_checks.json và results/gbl_paper_comparison.csv. Tệp nguồn và checksum: sources/gbl/manifest.json, sources/gbl/replication.zip. Không công khai mã nhật ký hoặc timestamp qua API. Chưa tạo Word hay PPT.
`;
await fs.writeFile(new URL('docs/Du_lieu_GBL_da_tai.md',root),md);
console.log(JSON.stringify({response_rows:q.response_rows,group_counts:r.groups.map(g=>[g.arm,g.n]),archive_metrics_matched:a.matched,archive_metrics_checked:a.checked,alpha:r.motivation.alpha,workbook_cell_mismatches:q.workbook_cell_mismatches,full_assal_model_validated:false}));
