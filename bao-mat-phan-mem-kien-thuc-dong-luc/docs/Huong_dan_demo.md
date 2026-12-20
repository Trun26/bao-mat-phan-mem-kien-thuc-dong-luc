# Báo cáo và demo

## Lời báo cáo khoảng 5 phút

“Đề tài của em dựa trên bài Assal về kiến thức và động lực bảo mật của người phát triển phần mềm. Tác giả phỏng vấn 13 người, phân tích Grounded Theory và đưa ra khung giải thích gồm cảm nhận năng lực, sự gắn kết và tính tự chủ. Ý chính là công cụ và tài liệu chưa đủ; cách học, hỗ trợ trong nhóm và lý do cá nhân coi trọng bảo mật cũng cần được xem xét.

Em dựng lại phần bảng và mô hình được công bố. Sau đó em đối chiếu cùng ba thành phần trên ba nguồn phản hồi về review code, thư viện nguồn mở và tuân thủ IaC. Toàn bộ phần đưa vào gồm 448 trang/ô đã được rà soát; có 247 ghi nhận bằng chứng. Đơn vị và phần bị loại được công bố rõ, không nói đây là toàn bộ transcript gốc của mọi nghiên cứu.

Kết quả có các ví dụ vừa biết xử lý lỗi đơn giản vừa gặp khó với lỗi phức tạp; có lý do bảo vệ người dùng và hỗ trợ trong nhóm. Nguồn IaC chủ yếu hỏi đánh giá công cụ, nên ở phạm vi chặt không tìm được bằng chứng tự chủ bảo mật trực tiếp. Đây là kết quả giới hạn dữ liệu, không phải em để một bộ chưa chạy.

Em cũng đối chiếu bốn quan hệ trên từng nguồn và giữ những câu chuyện phù hợp cơ chế, nhưng không suy ra quan hệ nhân quả từ số đoạn. Khi chỉ giữ tự thuật bảo mật trực tiếp hoặc bỏ một mã người, một số số đếm thay đổi. Chương trình cho xem rõ nguồn và cách tính thay vì chỉ đưa kết luận.

Phần em xây dựng là bộ dữ liệu đối chiếu có truy nguồn, quy tắc chung, phân tích độ nhạy và web xuất bảng. Việc mã hóa có trợ lý hỗ trợ, chưa có người mã hóa độc lập. Đây là nghiên cứu định tính thứ cấp, không phải checkpoint ML hoặc kết quả accuracy của bài Assal.”

## Demo 3–5 phút

1. Chạy npm.cmd start; mở http://127.0.0.1:3039/#paper. Chỉ PDF, ba thành phần và một bảng công bố.
2. Chọn **Kết quả ba nguồn**. Chỉ 448 đơn vị, ba nguồn và phần loại trừ; giải thích 100% là phạm vi đưa vào.
3. Xem bảng ba thành phần ở phạm vi chặt; chỉ dòng IaC không có bằng chứng tự chủ và giải thích câu hỏi công cụ khác động lực.
4. Trong sổ mã hóa chọn DEP-R19-Q11: xem văn bản, mã và diễn giải. Đây là câu chuyện kiến thức tăng → thận trọng/tìm hiểu thêm, chưa phải hệ số nhân quả.
5. Đổi sang phạm vi rộng để thấy ảnh hưởng việc giữ đề xuất/ý định/đại diện yếu. Mở độ nhạy bỏ mã người.
6. Bấm CSV ba thành phần hoặc CSV 448 quyết định. Khi cần chạy tại chỗ: npm.cmd run research. Kết quả chính ở results/full_corpus_review.json.

## Khi được hỏi model và code

Model gốc là khung tiếp nhận bảo mật C/R/A từ Hình 5, không phải mạng ML có trọng số. Mở data/full_review/model.json để chỉ bộ mã v2 của đề tài và phần ghi rõ kế thừa. Mở lib/full_corpus.mjs để chỉ khớp nguồn, quyết định mã hóa và tổng hợp; lib/framework_rules.mjs là quy tắc trạng thái dùng chung.

Nếu hỏi có giống toàn bộ bài gốc không: “Em dựng lại phần công khai và áp dụng khung vào dữ liệu thứ cấp, không tái tạo transcript phỏng vấn chưa công bố. Phần đó được ghi rõ trong giới hạn.” Nếu hỏi accuracy: “Phân tích định tính này không có nhãn chuẩn để báo accuracy. Em báo nguồn, phạm vi và độ nhạy, không tạo một tỷ lệ chính xác.”
