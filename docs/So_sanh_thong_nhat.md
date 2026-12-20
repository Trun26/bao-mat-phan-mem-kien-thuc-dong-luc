# So sánh thống nhất trên ba nguồn khảo sát

Cùng ba thuật toán (baseline trung bình, Ridge, kNN), cùng fold và mẫu trong từng bộ. Đây là ba bài toán theo từng thang đo, không phải mô hình CA đã chuyển giữa ba nguồn. Không so sánh trực tiếp trị số MAE giữa các dataset. Không gọi là tái lập mô hình dự đoán Assal hoặc vượt SOTA.

## OSF / Ryan

Đầu ra: CA: 12 hoạt động được xác nhận. Mẫu đủ biến: 775.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 2.3919 | 2.9016 |
| ridge | 1.8871 | 2.3739 |
| knn | 2.0428 | 2.5453 |

### Chênh lệch sai số so với baseline

Bootstrap 1.000 lượt theo người trả lời, sau khi trung bình sai số OOF của mỗi người qua ba seed. Chênh lệch âm là sai số thấp hơn baseline. Đây chỉ là độ bất định có điều kiện trên mẫu và mô hình đánh giá; chưa tính đầy đủ sự phụ thuộc giữa các tập huấn luyện. Không coi ba seed là ba thí nghiệm độc lập.

- ridge: ΔMAE = -0.5048; khoảng bootstrap [-0.6055; -0.4060].
- knn: ΔMAE = -0.3491; khoảng bootstrap [-0.4490; -0.2475].

### Độ nhạy dự đoán theo biến

Đảo từng cột trong tập kiểm thử, tính mức tăng MAE của Ridge (10 lượt/fold). Cột tương quan nhau có thể chia sẻ thông tin; không diễn giải là tác động hoặc mức quan trọng của con người.

| Biến | MAE tăng khi đảo |
|---|---:|
| Kiến thức tự đánh giá | 0.0201 |
| Quan tâm đến bảo mật | -0.0024 |
| Hỗ trợ để viết code an toàn | 0.0927 |
| Nhóm ưu tiên bảo mật | 0.1967 |
| Trao đổi về bảo mật | 0.0670 |
| Được đào tạo bảo mật/quyền riêng tư | 0.1282 |

### Các trường hợp Ridge sai nhiều nhất

Một người có thể xuất hiện qua nhiều seed; không xuất ID hoặc vị trí dòng nguồn.

| Seed | Fold | Thực tế | Dự đoán | Sai số tuyệt đối |
|---|---:|---:|---:|---:|
| 42 | 5 | 0 | 7.534 | 7.534 |
| 2026 | 4 | 0 | 7.455 | 7.455 |
| 2026 | 2 | 0 | 7.361 | 7.361 |
| 2027 | 2 | 0 | 7.240 | 7.240 |
| 42 | 1 | 0 | 7.001 | 7.001 |
| 2027 | 4 | 0 | 6.979 | 6.979 |
| 2026 | 3 | 11 | 4.521 | 6.479 |
| 42 | 5 | 1 | 7.445 | 6.445 |
| 2027 | 2 | 11 | 4.581 | 6.419 |
| 2027 | 3 | 12 | 5.616 | 6.384 |

## Thực hành bảo mật ứng dụng di động

Đầu ra: Số trong 3 biện pháp Q12 được chọn (0–3); chỉ số do đề tài xác định, không phải CA score tác giả OSF.. Mẫu đủ biến: 137.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7431 | 0.8403 |
| ridge | 0.6419 | 0.7860 |
| knn | 0.7017 | 0.8945 |

### Chênh lệch sai số so với baseline

Bootstrap 1.000 lượt theo người trả lời, sau khi trung bình sai số OOF của mỗi người qua ba seed. Chênh lệch âm là sai số thấp hơn baseline. Đây chỉ là độ bất định có điều kiện trên mẫu và mô hình đánh giá; chưa tính đầy đủ sự phụ thuộc giữa các tập huấn luyện. Không coi ba seed là ba thí nghiệm độc lập.

- ridge: ΔMAE = -0.1013; khoảng bootstrap [-0.1513; -0.0541].
- knn: ΔMAE = -0.0414; khoảng bootstrap [-0.0997; 0.0179].

### Độ nhạy dự đoán theo biến

Đảo từng cột trong tập kiểm thử, tính mức tăng MAE của Ridge (10 lượt/fold). Cột tương quan nhau có thể chia sẻ thông tin; không diễn giải là tác động hoặc mức quan trọng của con người.

| Biến | MAE tăng khi đảo |
|---|---:|
| How many years of general programming experience do you have? | 0.0022 |
| How many years of mobile app development experience do you have? | -0.0062 |
| How important is mobile app security to you when developing a mobile app? | 0.1178 |
| To what extent is building mobile apps part of your job/employment duties? | -0.0055 |

### Các trường hợp Ridge sai nhiều nhất

Một người có thể xuất hiện qua nhiều seed; không xuất ID hoặc vị trí dòng nguồn.

| Seed | Fold | Thực tế | Dự đoán | Sai số tuyệt đối |
|---|---:|---:|---:|---:|
| 2026 | 5 | 0 | 2.001 | 2.001 |
| 42 | 4 | 0 | 1.850 | 1.850 |
| 2026 | 2 | 3 | 1.162 | 1.838 |
| 2027 | 1 | 0 | 1.822 | 1.822 |
| 2026 | 3 | 3 | 1.203 | 1.797 |
| 2026 | 2 | 3 | 1.222 | 1.778 |
| 42 | 3 | 3 | 1.228 | 1.772 |
| 42 | 4 | 3 | 1.240 | 1.760 |
| 2027 | 3 | 3 | 1.242 | 1.758 |
| 2027 | 2 | 3 | 1.248 | 1.752 |

## Nhận thức bảo mật và thực hành kiểm tra đầu vào web

Đầu ra: Q2: tần suất phát triển kiểm tra đầu vào, mã hóa Never=0 … Frequently=3; không phải điểm đúng/sai.. Mẫu đủ biến: 32.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7316 | 0.9084 |
| ridge | 0.6388 | 0.7812 |
| knn | 0.6458 | 0.8125 |

### Chênh lệch sai số so với baseline

Bootstrap 1.000 lượt theo người trả lời, sau khi trung bình sai số OOF của mỗi người qua ba seed. Chênh lệch âm là sai số thấp hơn baseline. Đây chỉ là độ bất định có điều kiện trên mẫu và mô hình đánh giá; chưa tính đầy đủ sự phụ thuộc giữa các tập huấn luyện. Không coi ba seed là ba thí nghiệm độc lập.

- ridge: ΔMAE = -0.0928; khoảng bootstrap [-0.2535; 0.0834].
- knn: ΔMAE = -0.0858; khoảng bootstrap [-0.2261; 0.0502].

### Độ nhạy dự đoán theo biến

Đảo từng cột trong tập kiểm thử, tính mức tăng MAE của Ridge (10 lượt/fold). Cột tương quan nhau có thể chia sẻ thông tin; không diễn giải là tác động hoặc mức quan trọng của con người.

| Biến | MAE tăng khi đảo |
|---|---:|
| Trung bình mức quen thuộc 6 kiểm soát Q1 (0–2) | 0.0130 |
| Kinh nghiệm web Q14 (0–3) | 0.0942 |
| Quy mô nhóm Q15 (0–3) | 0.0270 |

### Các trường hợp Ridge sai nhiều nhất

Một người có thể xuất hiện qua nhiều seed; không xuất ID hoặc vị trí dòng nguồn.

| Seed | Fold | Thực tế | Dự đoán | Sai số tuyệt đối |
|---|---:|---:|---:|---:|
| 2027 | 5 | 0 | 1.601 | 1.601 |
| 2027 | 2 | 3 | 1.402 | 1.598 |
| 2026 | 3 | 0 | 1.596 | 1.596 |
| 2027 | 2 | 3 | 1.411 | 1.589 |
| 2026 | 4 | 3 | 1.448 | 1.552 |
| 2026 | 2 | 3 | 1.487 | 1.513 |
| 2027 | 5 | 1 | 2.491 | 1.491 |
| 42 | 5 | 3 | 1.555 | 1.445 |
| 42 | 3 | 1 | 2.401 | 1.401 |
| 42 | 1 | 3 | 1.665 | 1.335 |

## Những yêu cầu chưa thể tuyên bố đã đạt

Chưa có đầu ra chung được xác nhận tương đương trên ba khảo sát; chưa có đánh giá chuyển mô hình CA. Chưa tái lập baseline có mã/thiết lập của nghiên cứu liên quan trên cùng dữ liệu; mean, Ridge và kNN là các baseline đề tài tự triển khai. Chưa xác nhận một đóng góp mô hình mới vượt các bài đã khảo sát. Các điểm này cần nêu rõ khi trình bày theo yêu cầu giảng viên.
