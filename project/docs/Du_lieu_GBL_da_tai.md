# Kiểm tra bộ học bảo mật qua trò chơi vừa tải

Ngày kiểm tra: 15/12/2026. Nguồn: [Pande, Zenodo](https://zenodo.org/records/17405933), DOI 10.5281/zenodo.17405933. Bài liên quan: [Pande & Pant](https://doi.org/10.1177/00472395261452397). Phần này là phân tích dữ liệu học bảo mật bổ sung, giữ Assal là bài gốc.

## Đã kiểm tra và tính lại

Tệp ZIP bạn tải khớp MD5 công bố. Chương trình đọc trực tiếp sáu tệp dữ liệu/tham chiếu bên trong, xác nhận SHA-256, không chạy Apps Script hay cài requirements của tác giả. Có 1071 dòng phản hồi, 1071 dòng dữ liệu Excel và 1071 dòng nhật ký của cùng một nghiên cứu; không coi mỗi tệp hoặc hai nhóm là một dataset độc lập.

| Nhóm theo cột đã xử lý của tác giả | Số dòng có điểm | Điểm trung bình /10 | Độ lệch chuẩn | Trung vị |
|---|---:|---:|---:|---:|
| GBL | 573 | 8,986038 | 1,010338 | 9,00 |
| CONTROL | 498 | 7,841365 | 2,162637 | 8,00 |

Chênh trung bình theo cột nhóm được cấp: **1,144673 điểm**. Welch t = 10,829187, bậc tự do = 682,108096; Cohen d = 0,693979. Khoảng bootstrap 95% cho chênh trung bình: [0,937413; 1,356101], 3000 lần, seed 20261215. Bootstrap lấy lại các dòng độc lập trong từng nhóm được cấp; không xác nhận ngẫu nhiên hóa hoặc tính độc lập thực sự của người tham gia.

Tương quan Pearson giữa điểm hoạt động và điểm kiểm tra trong 573 dòng GBL có cả hai điểm là 0,276924. Đây là tương quan trong một nhóm, không phải bằng chứng chiều tác động.

Đối chiếu được **11/12 chỉ số đã tính lại** với bảng kết quả kèm ZIP và **8/8 trường thống kê nhóm**. Chưa tính lại ba p-value (Welch_p, MannWhitney_p, r_pvalue(GBL)); không nhập các p-value tác giả thành p-value do chương trình tính. Chưa chạy lại phân tích nhân tố.

Chỉ số còn lệch trong bảng ZIP mang nhãn Cohen_d: tác giả lưu 0,693492222, còn Cohen d theo độ lệch chuẩn gộp, chưa hiệu chỉnh, là 0,693979225. Số trong ZIP khớp giá trị 0,693492222 khi nhân d với hiệu chỉnh mẫu nhỏ 1 − 3/[4(n1+n2−2)−1], thường dùng để xấp xỉ Hedges g. Giữ nguyên nhãn nguồn và cả hai phép tính; chưa có mã phân tích của tác giả để xác nhận họ đã dùng công thức nào.

## Vấn đề độ tin cậy và dữ liệu nhóm

Tám câu trải nghiệm học đều có câu trả lời đầy đủ: 1071 dòng. Cronbach alpha tính lại = **0,031129**, rất thấp. Con số này khớp chính bảng Motivation_alpha trong ZIP. Vì vậy không coi tổng tám câu là thang động lực đã được xác nhận trong gói này; không tự bỏ câu hoặc đảo điểm để tăng alpha.

Toàn bộ 1071 ô mã người tham gia và cột nhóm gốc đều trống (0 ô nhóm có giá trị). Nhật ký có 1071 mã khác nhau nhưng không có mã tương ứng trong khảo sát để nối. Không ghép bằng thứ tự dòng hoặc timestamp. Phân tích dùng nguyên cột arm đã xử lý trong CSV; không xác nhận được cách gán ngẫu nhiên từ các tệp này. Không khẳng định 1071 dòng là 1071 người độc nhất đã được kiểm tra.

Đã đối chiếu 23562 ô khảo sát giữa Excel và CSV, có 0 khác biệt giá trị sau chuẩn hóa khoảng trắng/ô trống và đọc cột điểm hoạt động dưới dạng số. Có 573 khác biệt biểu diễn số như “17.0” trong CSV và số 17 trong Excel, được ghi riêng, không coi là sai điểm. Timestamp không dùng để ghép. 1071 điểm kiểm tra, 8568 mã câu Likert và 573 điểm hoạt động được so với các cột số đã xử lý; số sai khác lần lượt 0/0/0. Đây là kiểm tra mã hóa và tổng điểm được lưu; chưa chấm lại mười đáp án vì gói không có đáp án chuẩn được xác nhận độc lập.

## Không khớp số nào với bài xuất bản?

| Chỉ số | Tóm tắt bài báo | Tính từ ZIP | Chênh lệch |
|---|---:|---:|---:|
| mean_gbl | 9,10 | 8,986038 | -0,113962 |
| sd_gbl | 1,13 | 1,010338 | -0,119662 |
| mean_control | 8,12 | 7,841365 | -0,278635 |
| sd_control | 2,68 | 2,162637 | -0,517363 |
| welch_t | 7,60 | 10,829187 | 3,229187 |
| welch_df | 834,00 | 682,108096 | -151,891904 |
| cohen_d | 0,48 | 0,693979 | 0,213979 |
| activity_post_r | 0,29 | 0,276924 | -0,013076 |

Hầu hết chỉ số trong ZIP khớp tính lại; riêng nhãn Cohen_d có vấn đề định nghĩa nêu trên. Số từ ZIP khác tóm tắt bản xuất bản ở các chỉ số trong bảng. Tóm tắt cũng mô tả thang động lực có độ tin cậy tốt, trong khi alpha của gói đang có rất thấp. Chưa biết có khác phiên bản dữ liệu, cách lọc hay cách xử lý hay không; không sửa dữ liệu để ép khớp và không kết luận nguyên nhân từ sai khác này.

## Bộ này kiểm tra được phần nào của Assal?

| Câu hỏi | Diễn giải khi đối chiếu |
|---|---|
| I enjoyed participating in this activity. | Trải nghiệm thích thú; không phải thang gắn kết hay tự chủ. |
| The activity kept me interested from start to finish. | Hứng thú/chú ý trong hoạt động. |
| I felt confident while answering the questions. | Một câu tự tin theo tình huống; không đủ làm thang cảm nhận năng lực. |
| I tried my best to perform well. | Mức nỗ lực không cho biết làm tự nguyện hay do áp lực. |
| I was so involved that I lost track of time. | Trải nghiệm tập trung/flow, không phải quyền tự chủ. |
| The activity was challenging but manageable. | Cảm nhận thử thách; chỉ liên quan một phần đến năng lực. |
| I learned useful things from this activity. | Lợi ích học tập tự khai, không phải hành vi viết mã an toàn. |
| Overall, I am satisfied with this learning experience. | Hài lòng với trải nghiệm học tập. |

Bộ này có bối cảnh học bảo mật, mức tự tin, hứng thú, nỗ lực và điểm kiểm tra. **Không có câu đo trực tiếp gắn kết hoặc tự chủ**, không có thang cảm nhận năng lực đầy đủ và không đo hành vi bảo mật khi phát triển phần mềm. Điểm kiểm tra kiến thức khác cảm nhận năng lực; nỗ lực khác tự nguyện tiếp nhận bảo mật.

Quyết định: dùng để kiểm tra dữ liệu học bảo mật và đối chiếu từng phần; **không tính là bộ thứ ba kiểm chứng toàn bộ Assal**. Hai nhánh GBL/CONTROL là một nghiên cứu. Không đưa tám câu này vào mô hình hồi quy rồi đổi tên thành mô hình gốc Assal.

## Chạy và demo

Trong thư mục H:\DT039_BaoMat_QuocTrung_20261214:

```powershell
npm.cmd run gbl
npm.cmd run sources:check
npm.cmd start
```

Trên web mở Dữ liệu kiểm chứng Assal → Bộ học bảo mật qua trò chơi. Chỉ vào bảng hai nhóm, phần alpha và đối chiếu số liệu. Có thể nói: “Em đã tính lại thống kê của bộ dữ liệu công khai. Phần lớn chỉ số khớp bảng kèm ZIP; riêng hệ số hiệu ứng có khác biệt công thức và số liệu khác tóm tắt bài xuất bản. Bộ này thiếu biến gắn kết và tự chủ nên em chỉ dùng để phân tích học bảo mật, chưa kết luận kiểm chứng toàn bộ Assal.”

Kết quả: results/gbl_checks.json và results/gbl_paper_comparison.csv. Tệp nguồn và checksum: sources/gbl/manifest.json, sources/gbl/replication.zip. Không công khai mã nhật ký hoặc timestamp qua API. Chưa tạo Word hay PPT.
