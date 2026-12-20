# Mô hình triển khai và phạm vi đối chiếu

## Câu hỏi thực nghiệm

Trong mỗi bộ khảo sát, các biến được chọn có giúp dự đoán đầu ra thực hành tốt hơn dự đoán bằng trung bình tập huấn luyện không? Kết quả có ổn định khi đổi cách chia dữ liệu không? Các đầu ra giữ nguyên nghĩa theo bảng hỏi nguồn; không khẳng định các thang đo tương đương.

## Kiến trúc chương trình

```text
Excel / CSV của từng nguồn
    ↓
Kiểm tra schema, SHA-256 và câu hỏi nguồn
    ↓
Bộ xử lý riêng OSF / Mobile / Abertay
    ↓
Chọn biến đầu vào và biến đích theo từng nguồn
    ↓
Giữ mẫu đủ biến, chia cùng 5 fold cho mọi thuật toán
    ↓
Học chuẩn hóa trên train; không đọc test để fit
    ↓
Mean baseline / Ridge / kNN
    ↓
Dự đoán OOF; MAE, RMSE; sai số từng trường hợp
    ↓
Độ ổn định qua 3 seed, bootstrap cặp, đảo biến trên test
    ↓
JSON / CSV và giao diện Kiểm chứng kết quả
```

## Thuật toán dùng chung

Mean luôn trả trung bình nhãn trong tập train. Ridge giảm tổng bình phương sai số cộng phạt L2 cho các hệ số; intercept không bị phạt, lambda cố định 1. kNN chuẩn hóa đầu vào theo train, tìm 5 hàng gần nhất bằng khoảng cách Euclid và trả trung bình nhãn. Kết quả giới hạn vào miền đầu ra đã định trước. Không tối ưu siêu tham số bằng kết quả test.

Mỗi dataset dùng các biến riêng được công bố trong kết quả. Cùng ba thuật toán được huấn luyện lại trong từng nguồn. Không có checkpoint chung huấn luyện trên OSF rồi suy luận trực tiếp sang nguồn khác. Sự khác nhau của câu hỏi, miền và quần thể ngăn việc coi MAE trên ba bộ là cùng một thước đo thực hành.

## Công bằng trong so sánh

Trong từng dataset, cả ba thuật toán dùng cùng phản hồi, biến đầu vào, biến đích, seed và fold. Biến đích không được đưa trở lại đầu vào. Chuẩn hóa chỉ dùng thống kê train. Mean, Ridge và kNN là baseline triển khai trong đề tài; không gán tên mô hình công bố cho chúng hoặc tuyên bố hơn SOTA.

Phân tích Poisson trên OSF vẫn giữ để tham khảo trong trang So sánh phương pháp. Bảng thống nhất cả ba nguồn ở trang Kiểm chứng kết quả dùng mean/Ridge/kNN; không trộn hai bảng thành cùng một thí nghiệm.

## Cách đọc kiểm chứng

Đối chiếu Bảng VII: 18 hệ số Spearman khớp ở độ làm tròn công bố. Đây là kết quả tái tính, chưa bao gồm kiểm định ý nghĩa của tác giả, factor analysis hoặc Bảng VIII.

Đối chiếu Mobile: sáu bảng tần suất khớp từng số đếm trong artifact tác giả. Tỷ lệ tính trên lượt chọn khác tỷ lệ người; không cộng phần trăm lựa chọn nhiều đáp án rồi gọi là tỷ lệ người.

Bootstrap cặp lấy lại mẫu theo người sau khi trung bình sai số OOF qua seed. Khoảng chứa 0 không hỗ trợ một kết luận chắc chắn rằng phương pháp tốt hơn baseline trong thiết kế này. Không coi các fold hoặc seed là các mẫu độc lập. Kết quả với 32 người Abertay chỉ mang tính thăm dò.

Đảo biến trên tập test đo độ nhạy dự đoán của Ridge. Nếu các biến liên quan nhau, thông tin có thể được chia sẻ. Giá trị âm có thể do biến không hữu ích trong cách chia hiện tại hoặc do nhiễu; không suy ra biến đó gây hại ngoài đời.

## Liên hệ với mô hình bài gốc

Competence (năng lực), Relatedness (gắn kết) và Autonomy (tự chủ) thuộc mô hình khái niệm của Assal. Các thuật toán trên không phải phiên bản học máy của mô hình đó. Khi chưa có đúng thang đo, chưa có bản ghi gốc và chưa có quy trình kiểm chứng phù hợp, không tuyên bố đã tái lập đầy đủ mô hình Assal.

## Phần cần bổ sung để đạt trọn yêu cầu so sánh cùng bài toán

Cần xác nhận một biến đích đo cùng khái niệm trên nhiều nguồn và tái lập thiết lập baseline công bố thích hợp. Hiện kết quả đáp ứng so sánh thuật toán trong từng nguồn, chưa đủ để chứng minh chuyển mô hình CA hoặc đóng góp kiến trúc mới vượt các nghiên cứu đã khảo sát.
