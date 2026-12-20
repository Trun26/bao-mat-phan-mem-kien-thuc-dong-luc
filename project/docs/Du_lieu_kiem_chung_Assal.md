# Dữ liệu bổ sung để đối chiếu mô hình Assal

Ngày kiểm tra: 14/12/2026. Giữ bài gốc: [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Kết luận hiện tại

Đã tải và kiểm tra ba mẫu ứng viên. Hai mẫu có đủ ba thành phần tâm lý nhưng không có đầu ra bảo mật; mẫu còn lại đo động lực bảo mật và ý định tuân thủ nhưng thiếu các thang đo nhu cầu năng lực, gắn kết, tự chủ. Vì vậy **chưa đủ ba dataset phù hợp để kiểm chứng toàn bộ mô hình Assal**. Không gộp các câu trả lời của những người khác nhau để lấp các biến thiếu.

Bài Assal đề xuất mô hình khái niệm từ phỏng vấn. Các phép tính dưới đây là phần mở rộng định lượng của đề tài; không phải chạy lại mô hình có trọng số của Assal, không phải tái lập quan hệ nhân quả hay các vòng phản hồi.

## 1. Lập trình viên: nhu cầu tâm lý nói chung

Nguồn: [Zenodo 10778925](https://zenodo.org/records/10778925), bài [DOI 10.1145/3638244](https://doi.org/10.1145/3638244). Tệp gốc 192 dòng × 903 cột, trích 108 câu hỏi nhu cầu tâm lý qua sáu đợt. Không chuyển ID tuyển người, thời gian, dữ liệu sức khỏe tinh thần, thông tin nhân khẩu hay câu trả lời tự do vào bộ dùng trong dự án.

Mỗi thành phần gồm sáu câu thang 1–5; đảo các câu 2,4,6,8,10,12,14,16,18 bằng 6−x theo mã tác giả. Phân tích chính dùng đợt đầu và yêu cầu đủ sáu câu cho mỗi điểm. Kết quả:

| Thành phần | n đủ câu | Trung bình | Cronbach α |
|---|---:|---:|---:|
| relatedness | 192 | 3,497 | 0,794 |
| competence | 192 | 3,572 | 0,771 |
| autonomy | 192 | 3,483 | 0,718 |

| Cặp biến | n | Spearman ρ | CI bootstrap 95% | p Holm |
|---|---:|---:|---|---:|
| competence – autonomy | 192 | 0,537 | [0,420; 0,636] | 0,0006 |
| relatedness – autonomy | 192 | 0,639 | [0,546; 0,723] | 0,0006 |
| competence – relatedness | 192 | 0,579 | [0,468; 0,668] | 0,0006 |

Hai mối liên hệ năng lực–tự chủ và gắn kết–tự chủ dương trong mẫu. Chưa có căn cứ nói chúng tạo ra hành vi bảo mật. Các đợt 2–6 là quan sát lặp của cùng mẫu, chỉ mô tả độ nhạy; không tính thành các dataset độc lập. Kết quả đầy đủ nằm ở results/sdt_partial_checks.json.

## 2. Mẫu xác nhận về hoạt động phát triển phần mềm

Nguồn: [Zenodo 7298506](https://zenodo.org/records/7298506), bài [DOI 10.1007/s10664-023-10293-z](https://doi.org/10.1007/s10664-023-10293-z). Chỉ dùng tệp Confirmatory, không dùng tệp Exploratory 192 người vì có chồng lấn với nghiên cứu dọc ở mục 1.

Tệp gốc 300 người, còn 290 sau lọc theo câu kiểm tra và thời gian ≥240 giây của tác giả. Kiểm tra ID tuyển người cục bộ không thấy trùng chính xác giữa hai mẫu; không đưa các ID này vào tệp trích. Kết quả kiểm tra trùng chỉ hỗ trợ đánh giá độc lập, không bảo đảm mọi khả năng trùng không được công bố đều bị loại.

Các câu hỏi nói về từng hoạt động. Chọn Coding làm phân tích chính; không gộp các hoạt động thành hàng độc lập vì một người có nhiều hoạt động. Có 148 người đủ cả ba điểm Coding; n theo từng thành phần/cặp biến được giữ riêng.

| Thành phần | n đủ câu | Trung bình | Cronbach α |
|---|---:|---:|---:|
| autonomy | 187 | 5,278 | 0,526 |
| relatedness | 160 | 4,725 | 0,730 |
| competence | 183 | 4,914 | 0,619 |

| Cặp biến | n | Spearman ρ | CI bootstrap 95% | p Holm |
|---|---:|---:|---|---:|
| competence – autonomy | 178 | 0,327 | [0,174; 0,466] | 0,0006 |
| relatedness – autonomy | 155 | 0,442 | [0,305; 0,569] | 0,0006 |
| competence – relatedness | 152 | 0,207 | [0,030; 0,360] | 0,0114 |

**Cần thận trọng về thang đo:** α tự chủ khoảng 0,526 và năng lực khoảng 0,619 trong phần Coding. Không coi các thang thích nghi này tự động tương đương với thang sáu câu của mục 1. Không có đầu ra bảo mật; chưa kiểm định toàn bộ Assal.

## 3. Động lực và ý định tuân thủ bảo mật

Nguồn: [OSF 84xdr](https://osf.io/84xdr/), bài [DOI 10.1016/j.cose.2026.104952](https://doi.org/10.1016/j.cose.2026.104952). Đã tải Motivational_Qualities.sav và mã R của tác giả. Có 268 phản hồi; còn 228 sau bước lọc bốn câu chú ý và thời gian >390 giây.

| Thành phần | n đủ câu | Trung bình | Cronbach α |
|---|---:|---:|---:|
| amotivation | 228 | 2,016 | 0,887 |
| external_regulation | 228 | 3,613 | 0,811 |
| introjected_regulation | 228 | 3,992 | 0,757 |
| identified_regulation | 228 | 4,453 | 0,868 |
| intrinsic_regulation | 228 | 3,898 | 0,899 |
| security_intention | 228 | 5,020 | 0,917 |

| Cặp biến | n | Spearman ρ | CI bootstrap 95% | p Holm |
|---|---:|---:|---|---:|
| amotivation – security_intention | 228 | -0,497 | [-0,599; -0,396] | 0,0010 |
| external_regulation – security_intention | 228 | 0,187 | [0,056; 0,314] | 0,0050 |
| introjected_regulation – security_intention | 228 | 0,349 | [0,230; 0,460] | 0,0010 |
| identified_regulation – security_intention | 228 | 0,378 | [0,262; 0,491] | 0,0010 |
| intrinsic_regulation – security_intention | 228 | 0,210 | [0,080; 0,332] | 0,0028 |

Đây là kiểm tra thăm dò trên mẫu sau lọc đầu tiên. Tác giả còn loại IRV và ngoại lệ đa biến để phân tích mẫu 218 người. Phần này chưa tái lập toàn bộ các bước đó, CFA, phân nhóm tiềm ẩn hay hệ số hồi quy của bài Keller.

Đối tượng là nhân viên văn phòng. Identified/intrinsic regulation là lý do thực hiện bảo mật, không phải thang đo trực tiếp competence/relatedness/autonomy của mô hình Assal. Ý định cũng không phải hành vi bảo mật quan sát được. Không dùng các cột động lực thay cho những cột nhu cầu còn thiếu.

## 4. Nguồn sát ba thành phần và bảo mật hơn nhưng còn thiếu tệp gốc

[Gangire, Da Veiga và Herselman, 2021](https://doi.org/10.1108/ICS-11-2020-0179) khảo sát 263 nhân viên đại học với các yếu tố competence, relatedness, autonomy và hành vi bảo mật. Đã tải và kiểm tra [luận văn 306 trang](https://ir.unisa.ac.za/handle/10500/27798), gồm bảng hỏi và các thống kê tổng hợp. Trong tài liệu và danh mục tệp đã kiểm tra chưa tìm thấy ma trận câu trả lời từng người tải được. Đây là ứng viên để xin dữ liệu, chưa được tính là dataset đã có. Đối tượng vẫn khác lập trình viên, nên ngay cả khi được cấp dữ liệu cũng cần nêu giới hạn chuyển bối cảnh.

[Karanassios và cộng sự, 2024](https://doi.org/10.1145/3679318.3685406) gần bối cảnh lập trình viên bảo mật hơn, nhưng chưa lấy được transcript và toàn bộ câu trả lời thang đo; các bảng/trích đoạn công bố không thay thế được dữ liệu đầy đủ.

## 5. Còn thiếu gì để kiểm chứng trên ba bộ đúng phạm vi?

Mỗi bộ cần có **cùng người trả lời** cung cấp các thang năng lực bảo mật, gắn kết trong nhóm, tính tự chủ/động lực tự nguyện, cơ hội học và hợp tác, cùng đầu ra thực hành bảo mật. Cần có bảng hỏi, quy tắc chấm điểm, thông tin tuyển mẫu và quyền sử dụng.

Ba bộ phải là ba mẫu được thu thập độc lập; không lấy ba seed, ba đợt của cùng người, hoặc ba nhóm được chia từ một CSV. Chỉ khảo sát cắt ngang cho phép đối chiếu quan hệ, chưa kiểm chứng hướng tác động hay vòng phản hồi. Muốn kiểm tra các phần đó cần dữ liệu dọc/can thiệp phù hợp.

Ưu tiên xin dữ liệu Assal kèm bộ mã hóa để tái dựng nghiên cứu định tính, đồng thời xin ma trận khảo sát Gangire và đánh giá câu hỏi gốc. Nếu chưa có dữ liệu tương thích, cần thu thập ba mẫu lập trình viên độc lập bằng cùng bộ câu hỏi được thử nghiệm/kiểm định; xác định cỡ mẫu bằng phân tích công suất cho mô hình dự kiến. Đây là dữ liệu chưa thu thập, không tạo bản CSV giả hoặc tự thêm nhãn cho đủ yêu cầu.

Không điền số liệu từ Kaggle chỉ vì có từ khóa cybersecurity. Chỉ chọn khi có câu hỏi gốc và ánh xạ được đúng các biến cần đo.

## Chạy lại phần đã làm

Trong thư mục dự án chạy:

```powershell
npm.cmd run sdt
npm.cmd test
```

Kết quả JSON: results/sdt_partial_checks.json. Bảng chấm điểm sáu đợt: results/russo_sdt_scales.csv. Bảng sàng lọc nguồn: results/assal_dataset_screening.csv. Manifest và quy tắc: sources/sdt/manifest.json. Các tệp *_items.csv chỉ giữ biến phân tích và kiểm tra chất lượng. Chương trình dùng JavaScript/Node.js, không dùng Python; không tạo Word.

Các tệp có checksum. Thay dữ liệu mà chưa kiểm tra nguồn và cập nhật manifest sẽ bị từ chối. Nguồn có thông tin giấy phép chưa rõ được giữ cục bộ cho học tập; chưa phát hành lại các tệp thô.
