# Dữ liệu review code và đối chiếu khung Assal

## Nguồn và mục đích

Braz & Bacchelli (2022), *Software Security during Modern Code Review: The Developer’s Perspective*, [DOI 10.1145/3540250.3549135](https://doi.org/10.1145/3540250.3549135). Gói [Zenodo v3](https://zenodo.org/records/6969369), DOI 10.5281/zenodo.6969369, CC BY 4.0. Tệp do sinh viên tải ngày 14/12/2026; MD5 khớp e815aa6b4c414171e97fafaff055c60f. 23 tệp nguồn/đầu vào được kiểm tra SHA-256 khi chạy.

Đây là dữ liệu thứ cấp của **một nghiên cứu khác**, dùng xem các vấn đề về kiến thức, hỗ trợ và động lực trong Assal có thể được đối chiếu ra sao. Không thay bài gốc Assal và không gọi dữ liệu này là phỏng vấn gốc của Assal.

## Kết quả đọc và lọc khảo sát

- Tệp công khai: **202** phản hồi, sau khi bỏ đúng ba dòng đầu gồm tiêu đề và hai dòng metadata Qualtrics.
- Bỏ 2 phản hồi theo chỉ định trong mã tác giả: còn 200.
- Bỏ 24 người trả lời không review code: còn **176**.
- Bài báo và chú thích mã tác giả ghi **182** người. Chênh **-6**; **chưa khớp**, chưa xác định nguyên nhân. Không thêm sáu người hoặc đổi mẫu số thành 182.
- Giữ 19 câu Likert dạng từng mục; không dựng điểm competence/relatedness/autonomy từ các câu không tương đương. Quyền chọn nội dung review chỉ là quyền lựa chọn trong một hoạt động, có nhóm bảo mật chưa chứng minh gắn kết tâm lý, và có đào tạo chưa chứng minh năng lực.

| Mục | Đồng ý/rất đồng ý | n có xếp hạng | Tỷ lệ trên toàn mẫu 176 |
|---|---:|---:|---:|
| Q42_1: Quyền lựa chọn nội dung review | 145 | 173 | 82.39% |
| Q42_2: Luôn cân nhắc bảo mật khi review | 108 | 175 | 61.36% |
| Q42_3: Cân nhắc tác động bảo mật của đề xuất | 127 | 173 | 72.16% |
| Q42_4: Trách nhiệm tìm lỗ hổng khi review | 119 | 173 | 67.61% |
| Q42_5: Tìm loại lỗi bảo mật cụ thể | 70 | 172 | 39.77% |
| Q42_6: Thay đổi mã có thể chịu lỗ hổng | 136 | 173 | 77.27% |
| Q42_7: Chuyên gia bảo mật review thay đổi mã | 19 | 162 | 10.80% |
| Q42_8: Ứng dụng đang phát triển nhạy cảm về bảo mật | 102 | 173 | 57.95% |
| Q44_1: Tổ chức nâng nhận thức bảo mật | 115 | 171 | 65.34% |
| Q44_2: Bảo mật là mối quan tâm chính | 78 | 173 | 44.32% |
| Q44_3: Lập trình viên có trách nhiệm bảo mật khi review | 121 | 172 | 68.75% |
| Q44_4: Tổ chức có nhóm bảo mật | 83 | 170 | 47.16% |
| Q44_5: Lãnh đạo ghi nhận review bảo mật | 42 | 159 | 23.86% |
| Q44_6: Tổ chức cung cấp đào tạo bảo mật | 70 | 171 | 39.77% |
| Q44_7: Được tự học bảo mật trong giờ làm | 93 | 172 | 52.84% |
| Q25_1: Khó đưa bảo mật vào review | 89 | 173 | 50.57% |
| Q25_2: Khó đưa bảo mật vào hoạt động phát triển khác | 65 | 171 | 36.93% |
| Q25_3: Tổ chức cần hỗ trợ thêm thực hành bảo mật | 143 | 173 | 81.25% |
| Q25_4: Bảo mật là một phần công việc của lập trình viên | 162 | 174 | 92.05% |

Tỷ lệ trên toàn mẫu gồm cả thiếu/không áp dụng trong mẫu số. Tỷ lệ trên các xếp hạng hợp lệ và toàn bộ phân phối nằm trong results/codereview_checks.json. Không đổi thiếu/không áp dụng thành không đồng ý.

## Đối chiếu phỏng vấn

Có **10 PDF / 201 trang**; 6 bản trích xuất văn bản đọc được, 4 bản lỗi mã font. Đã kiểm tra trực quan trang đầu participant1: PDF hiển thị được nhưng lớp chữ trích xuất sai. Bốn bản lỗi không được dùng để tự gán nhãn. Các PDF có lời nói người tham gia, câu hỏi của người phỏng vấn và chú thích mã tác giả; không coi chú thích là phát biểu của người tham gia.

Chọn có chủ đích **6 đoạn / 6 mã người** từ sáu bản đọc được để minh họa áp dụng **cùng codebook Assal**. Có đọc ngữ cảnh quanh đoạn; đây không phải mã hóa toàn bộ transcript hoặc Grounded Theory làm lại từ đầu. Nhãn và diễn giải do trợ lý đề xuất, cần sinh viên/người mã hóa độc lập rà soát; chưa có nhãn chuẩn, độ đồng thuận hay accuracy.

| Mã | PDF / trang / thời gian | Diễn giải | Năng lực | Gắn kết | Tự chủ |
|---|---|---|---|---|---|
| CR-E01 (CR5) | sources/codereview/interviews/participant5.pdf, tr. 12, 00:12:47 | Khi được yêu cầu tìm vấn đề bảo mật trong PR, người tham gia không biết bắt đầu ở đâu hoặc cần tìm loại lỗi nào. | Có bằng chứng rào cản (dự thảo) | Chưa xác lập | Chưa xác lập |
| CR-E02 (CR6) | sources/codereview/interviews/participant6.pdf, tr. 7, 00:07:47 | Người tham gia nói thiếu chuyên môn bảo mật nên khó nhận ra lỗi có thể gây lỗ hổng. | Có bằng chứng rào cản (dự thảo) | Chưa xác lập | Chưa xác lập |
| CR-E03 (CR7) | sources/codereview/interviews/participant7.pdf, tr. 12, 00:16:01 | Người tham gia cho rằng phản hồi chỉ ra lỗi bảo mật trong review có thể giúp học để tránh lặp lại. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| CR-E04 (CR8) | sources/codereview/interviews/participant8.pdf, tr. 9, 00:09:27–00:09:36 | Người tham gia mô tả áp dụng kiến thức hạn chế về làm sạch dữ liệu biểu mẫu vì coi đó là thực hành tốt giúp giảm vấn đề tấn công. | Chưa xác lập | Chưa xác lập | Có bằng chứng hỗ trợ (dự thảo) |
| CR-E05 (CR9) | sources/codereview/interviews/participant9.pdf, tr. 9, 00:09:43–00:09:47 | Người tham gia liên hệ khó khăn khi review bảo mật với việc bản thân thiếu chuyên môn trong lĩnh vực này. | Có bằng chứng rào cản (dự thảo) | Chưa xác lập | Chưa xác lập |
| CR-E06 (CR10) | sources/codereview/interviews/participant10.pdf, tr. 23, 00:28:25–00:28:45 | Người tham gia đề xuất chuyên gia chia sẻ kiến thức và hướng dẫn người mới, cùng công cụ nhắc chú ý đến lỗi bảo mật. | Chưa xác lập | Chưa xác lập | Chưa xác lập |

**Chưa xác lập không có nghĩa là không tồn tại.** Đề xuất được học từ chuyên gia không tự chứng minh nhu cầu gắn kết đã được đáp ứng. Học thêm kiến thức không tự chứng minh năng lực thực tế tăng. Không suy ra tỷ lệ trong dân số hoặc quan hệ nhân quả từ sáu đoạn chọn lọc.

## Kiểm tra và chạy

Trong thư mục dự án, chạy **npm.cmd run codereview**. Kết quả ở results/codereview_checks.json và results/codereview_items.csv. Mở web bằng npm.cmd start, chọn Dữ liệu kiểm chứng Assal. Bộ kiểm thử kiểm tra số mẫu, checksum nguồn, trang/neo trích đoạn, dữ liệu thiếu và việc từ chối gán nguồn hỏng. Mã R đi kèm chỉ được đọc tham khảo, không thực thi.

## Còn thiếu

Gói này bổ sung được dữ liệu bảo mật thật và đối chiếu có nguồn. Khảo sát không có đủ ba thang nhu cầu trực tiếp; phần nhãn phỏng vấn còn là dự thảo. Hai thành phần khảo sát/phỏng vấn của cùng nghiên cứu không được tính thành hai bộ độc lập. Chưa đủ điều kiện kết luận toàn bộ mô hình Assal đã được kiểm chứng trên ba bộ. Việc này không làm thay đổi trạng thái chưa có transcript gốc Assal.
