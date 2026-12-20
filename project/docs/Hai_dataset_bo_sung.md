# Hai dataset bổ sung và kết quả kiểm thử

Ngày cập nhật: 14/12/2026. Xem kết quả trực tiếp trên web tại mục Hai bộ khảo sát bổ sung.

Đã có ba nguồn khảo sát độc lập theo ba nhóm tác giả: OSF/Ryan; Mobile/Peruma; Abertay/Ünlü. Các bộ cùng chủ đề thực hành/nhận thức bảo mật lập trình viên nhưng khác câu hỏi và đầu ra. Do đó đây là ba phân tích trong từng nguồn, không phải huấn luyện trên một bộ rồi chứng minh chuyển sang hai bộ còn lại. Nếu tiêu chí học phần đòi hỏi cùng biến đích trên ba bộ, phần đó vẫn chưa đáp ứng.

## Thực hành bảo mật ứng dụng di động

[Nguồn dữ liệu](https://zenodo.org/records/13348080) · [Bài xuất bản](https://doi.org/10.1109/ICSME58944.2024.00081).

137 phản hồi, 32 cột; 137 phản hồi đủ biến. SHA-256: a9e07c544998d538b8e3b7ebcfafad6dbbb25db399a757343151c48b27d7d2a2.

**Đầu ra:** Số trong 3 biện pháp Q12 được chọn (0–3); chỉ số do đề tài xác định, không phải CA score tác giả OSF.

**Biến đầu vào:** How many years of general programming experience do you have?; How many years of mobile app development experience do you have?; How important is mobile app security to you when developing a mobile app?; To what extent is building mobile apps part of your job/employment duties?.

**Cách thử:** ba seed 42, 2026, 2027 × năm fold; baseline trung bình, Ridge lambda=1, kNN k=5. Các phương pháp dùng cùng fold; chuẩn hóa học riêng trong tập huấn luyện. Kết quả bổ sung này là thử nghiệm của đề tài, không phải kết quả dự đoán trong bài gốc.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7431 | 0.8403 |
| ridge | 0.6419 | 0.7860 |
| knn | 0.7017 | 0.8945 |

**Đối chiếu tác giả:** tính lại Q8, Q11, Q12, Q13, Q14, Q15; cả sáu bảng khớp từng số đếm. Q11–Q15 là nguồn cho các bảng 2–5 trong bài theo README gói tác giả. Đây là khớp số đếm lựa chọn, không phải tỷ lệ người trả lời. Q12 có 227 lượt chọn, trong đó 115 lượt chọn tuân thủ secure coding. Đếm 115/227 = 50,66% theo bảng gốc; nếu mô tả theo số người phải dùng 115/137 = 83,94% và ghi rõ mẫu số.

**Giới hạn:**

- Khảo sát tự khai, 137 người; không có 12 câu CA.
- Other không được suy diễn thành biện pháp chuẩn; đếm riêng ba lựa chọn có tên.
- Kiểm tra bảng gốc theo số lượt chọn; mẫu số tỷ lệ gốc là số lượt chọn, khác số người.
- Đầu ra count do đề tài chọn; chưa đo chất lượng triển khai hoặc lỗ hổng.

**Giấy phép:** Apache-2.0 in artifact LICENSE.txt

## Nhận thức bảo mật và thực hành kiểm tra đầu vào web

[Nguồn dữ liệu](https://doi.org/10.6084/m9.figshare.24579100) · [Bài xuất bản](https://doi.org/10.1109/SPW54247.2022.9833858).

34 phản hồi, 20 cột; 32 phản hồi đủ biến. SHA-256: 67f7c77174e771ffd71a798b3c77c251dd6d1b056a409ac5c99538251ffc3c62.

**Đầu ra:** Q2: tần suất phát triển kiểm tra đầu vào, mã hóa Never=0 … Frequently=3; không phải điểm đúng/sai.

**Biến đầu vào:** Trung bình mức quen thuộc 6 kiểm soát Q1 (0–2); Kinh nghiệm web Q14 (0–3); Quy mô nhóm Q15 (0–3).

**Cách thử:** ba seed 42, 2026, 2027 × năm fold; baseline trung bình, Ridge lambda=1, kNN k=5. Các phương pháp dùng cùng fold; chuẩn hóa học riêng trong tập huấn luyện. Kết quả bổ sung này là thử nghiệm của đề tài, không phải kết quả dự đoán trong bài gốc.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7316 | 0.9084 |
| ridge | 0.6388 | 0.7812 |
| knn | 0.6458 | 0.8125 |

**Giới hạn:**

- Chỉ 34 phản hồi; mẫu đủ biến nhỏ, kết quả đánh giá chéo rất bất ổn.
- Q2 là tần suất thứ bậc; hồi quy số là xấp xỉ, không chứng minh khoảng cách các mức bằng nhau.
- Không tự gán đáp án đúng cho các tình huống Q6.
- Bộ này kèm luận án và một phần liên quan bài SPW; không gọi là toàn bộ dữ liệu CTF hay toàn bộ thí nghiệm SPW.

**Giấy phép:** API metadata does not specify a license; do not redistribute publicly before confirmation.

## Vì sao không dùng nguồn Lancaster?

Nguồn Lancaster có DOI thật nhưng máy chủ chặn tải tự động ở thời điểm kiểm tra. Không vượt cơ chế chặn; đã thay bằng dữ liệu Abertay từ Figshare tải được cùng bảng hỏi.

## Cách chạy lại

```powershell
npm.cmd run analyze:external
npm.cmd test
npm.cmd start
```

Mở http://127.0.0.1:3039/#external. Mã phân tích trong lib/external.mjs. Không chạy Python; gói tác giả có mã Python nhưng bản bàn giao chỉ cần dữ liệu và các bảng kết quả để đối chiếu.
