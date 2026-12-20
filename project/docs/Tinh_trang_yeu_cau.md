# Yêu cầu và bằng chứng

Lượt phân tích định tính thứ cấp đã hoàn tất trong phạm vi nguồn công bố. Không tự xác nhận giảng viên đã chấp nhận cách vận dụng yêu cầu mô hình/checkpoint cho một bài định tính.

| Yêu cầu | Thực hiện | Bằng chứng và giới hạn |
|---|---|---|
| Bài gốc và mô hình | Đã dựng phần công khai | Giữ Assal DOI 10.1093/cybsec/tyaf005; PDF, bốn bảng, ba thành phần và bốn quan hệ. Chưa tái mã hóa transcript gốc không có trong dữ liệu được cung cấp. (results/assal_reconstruction.json) |
| Ít nhất 10 nghiên cứu liên quan | Đã lập bảng và xác minh DOI | 10 bài xuất bản, phương pháp, giới hạn và kế thừa; không dùng arXiv. Kiểm tra metadata không đồng nghĩa đã tái lập 10 nghiên cứu. (results/literature_verified.csv) |
| Khoảng trống và mục tiêu | Đã đặc tả trong nghiên cứu thứ cấp | Kiểm tra khả năng áp dụng khung vào phản hồi công khai, chỉ ra phần dữ liệu quan sát được và phần không thể suy ra. (docs/Ket_qua_nghien_cuu_hoan_chinh.md) |
| Dữ liệu và xử lý | Đã thực hiện cho toàn bộ phạm vi đưa vào | 114 trang review code, 296 ô bảo mật, 38 trang IaC; nguồn, checksum, loại trừ và quyết định không gán mã đều được giữ. (results/full_corpus_coverage.csv) |
| Cùng khung trên ba nguồn | Đã hoàn tất lượt áp dụng định tính | 448 đơn vị được rà soát, 247 ghi nhận có neo. Cùng một bộ mã v2; kết quả có cả không quan sát được thành phần ở nguồn IaC. Không đồng nghĩa ba lần xác nhận toàn mô hình. (results/full_corpus_review.json) |
| Kiểm tra quan hệ mô hình | Đã đối chiếu 12 cặp nguồn–quan hệ | Đánh dấu câu chuyện phù hợp và trường hợp chưa tìm được trong lần mã hóa. Không có hệ số tác động/kiểm chứng nhân quả được tạo ra. (results/full_corpus_relations.csv) |
| Ổn định và phân tích lỗi/giới hạn | Đã tính và công bố | Hai phạm vi bằng chứng trên cùng đơn vị, bỏ từng mã người và ba lần tính lặp. Có rào cản/ngoại lệ; không có người mã hóa độc lập. (results/full_corpus_review.json) |
| Checkpoint ML và so sánh SOTA dự đoán | Không có artifact ML trong bài Assal | Bài gốc là mô hình giải thích định tính. Không gọi bộ mã của đề tài là trọng số tác giả. Các baseline định lượng bổ trợ được giữ riêng, không thay thế kiểm chứng Assal. (data/full_review/model.json) |
| Mã nguồn và bản chạy | Đã kiểm tra kỹ thuật | 57 kiểm thử đạt; Node.js 24, thư viện khóa phiên bản, web chạy localhost, có CSV và dữ liệu truy nguồn. (results/project_verification.json) |
| Word / PowerPoint | Chưa tạo mới theo yêu cầu của sinh viên | Có bản kết quả Markdown và hướng dẫn báo cáo/demo để chuẩn bị nội dung sau. (docs/Huong_dan_demo.md) |
