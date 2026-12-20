# Đối chiếu từng phần khung Assal trên dữ liệu công khai

Cập nhật 14/12/2026. Bài gốc vẫn là [Assal và cộng sự, Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Phạm vi

Assal đưa ra khung khái niệm từ phỏng vấn, không công bố hồi quy này, trọng số học máy hay checkpoint. Phương trình dự đoán điểm tự chủ từ năng lực và gắn kết là **phần mở rộng định lượng của đề tài**. Không coi nó là tái lập toàn bộ phân tích định tính hoặc toàn bộ mô hình gốc.

Hai bộ dưới đủ ba thang nhu cầu để chạy cùng thiết lập riêng trong từng bộ. Chúng không có đầy đủ các biến tiếp nhận bảo mật, hoạt động học, phối hợp và thực hành bảo mật. Điểm tự chủ tâm lý không đồng nhất với động lực tự chủ thực hành bảo mật.

## Dữ liệu thực sự sử dụng

| Bộ | Đầu vào | Sau lọc chất lượng | Đủ cả ba thang | Thang gốc | Nguồn |
|---|---:|---:|---:|---|---|
| Russo 2024 · đợt 1 | 192 | 192 | 192 | 1–5 | https://doi.org/10.5281/zenodo.10778925 |
| Russo 2023 · hoạt động viết mã | 300 | 290 | 148 | 1–7 | https://doi.org/10.5281/zenodo.7298506 |

Russo 2024 chỉ dùng đợt 1 làm phép so sánh chính. Sáu đợt trên cùng người không phải sáu bộ độc lập. Russo 2023 chỉ dùng mẫu xác nhận và hoạt động viết mã; bỏ mẫu khám phá 192 người vì trùng nguồn trước. α tự chủ khoảng 0,526 và năng lực khoảng 0,619 trong mẫu viết mã: cần lưu ý sai số đo và thiên lệch mẫu đủ dữ liệu. Hai bộ chưa được xác nhận bất biến đo lường.

Keller có 268 đầu vào và 228 qua bộ lọc đầu, chưa phải mẫu cuối 218 của tác giả. Bộ này thiếu các thang nhu cầu năng lực/gắn kết nên không chạy cùng phương trình. Không điền hay ghép người khác nhau giữa nguồn.

## Thiết lập và kết quả

Bốn thiết lập cùng người và cùng fold: baseline trung bình, Ridge chỉ năng lực, Ridge chỉ gắn kết, Ridge cả hai. λ = 1 cố định, intercept không phạt; chuẩn hóa đặc trưng chỉ từ tập huấn luyện. Điểm quy về [0,1] từ hai đầu lý thuyết. Đổi đơn vị không chứng minh hai thang tương đương.

Ba seed 42, 2026, 2027 × năm fold. Mỗi người làm mẫu kiểm thử đúng một lần trong mỗi seed. Bảng là trung bình metric ngoài mẫu qua seed; không dùng fit toàn bộ dữ liệu để báo cáo kiểm thử.

| Bộ | Thiết lập | MAE | RMSE | R² ngoài mẫu |
|---|---|---:|---:|---:|
| Russo 2024 · đợt 1 | Trung bình tập huấn luyện | 0,1403 | 0,1726 | -0,0131 |
| Russo 2024 · đợt 1 | Chỉ năng lực | 0,1184 | 0,1499 | 0,2358 |
| Russo 2024 · đợt 1 | Chỉ gắn kết | 0,1046 | 0,1359 | 0,3720 |
| Russo 2024 · đợt 1 | Năng lực + gắn kết | 0,1004 | 0,1334 | 0,3951 |
| Russo 2023 · hoạt động viết mã | Trung bình tập huấn luyện | 0,1779 | 0,2205 | -0,0038 |
| Russo 2023 · hoạt động viết mã | Chỉ năng lực | 0,1619 | 0,2090 | 0,0980 |
| Russo 2023 · hoạt động viết mã | Chỉ gắn kết | 0,1612 | 0,1920 | 0,2387 |
| Russo 2023 · hoạt động viết mã | Năng lực + gắn kết | 0,1492 | 0,1866 | 0,2809 |

MAE/RMSE là sai số trên thang [0,1], không phải accuracy hay tỷ lệ phát hiện bảo mật. Không xếp hạng chất lượng con người hoặc độ tương đương thang đo bằng sai số giữa hai bộ.

## So với baseline

| Bộ | ΔMAE (cả hai − baseline) | Bootstrap 95% |
|---|---:|---|
| Russo 2024 · đợt 1 | -0,0399 | [-0,0519; -0,0274] |
| Russo 2023 · hoạt động viết mã | -0,0287 | [-0,0462; -0,0111] |

Bootstrap 2.000 lượt theo người, sau khi trung bình sai số từng người qua seed. Δ âm: sai số thấp hơn baseline. Khoảng có điều kiện trên mẫu và thiết lập hiện có, không xử lý toàn bộ bất định từ chọn mẫu hay các tập huấn luyện chồng lấn. Ba seed không phải ba nghiên cứu.

Trong hai mẫu đã kiểm tra, cả hai biến giúp dự đoán điểm tự chủ tốt hơn baseline theo metric trên. Kết quả không chứng minh nhân quả, vòng phản hồi hay cải thiện thực hành bảo mật. Chưa phải so sánh SOTA hoặc chuyển nguyên mô hình giữa hai thang khác nhau.

## Chạy lại và kiểm tra

- npm.cmd run sdt: chấm lại thang, phân tích từng phần và so sánh dự đoán, không cần mạng.
- npm.cmd run assal-check: chỉ chạy lại so sánh dự đoán.
- npm.cmd test: kiểm tra tính toán và quy tắc chia mẫu.
- npm.cmd start: mở http://127.0.0.1:3039/#assal-data.
- results/assal_partial_benchmark.json: metric, từng seed, bootstrap, lỗi lớn và fit cuối.
- results/assal_partial_benchmark.csv: bảng so sánh.
- lib/assal_extension.mjs: mã chấm điểm, lọc mẫu, fit và đánh giá.
- sources/sdt/manifest.json: SHA-256 dữ liệu và định nghĩa câu hỏi.

deployment_fit chỉ là fit toàn bộ mẫu để lưu thông số phần mở rộng; không phải checkpoint của Assal và không phải metric kiểm thử.

## Phần chưa đáp ứng

Hiện có **0/3 bộ đủ kiểm chứng toàn bộ Assal trong ngữ cảnh bảo mật**. Hai mẫu nhu cầu cộng với Keller không tạo thành ba lần kiểm chứng. Chưa có transcript đầy đủ hoặc ba mẫu độc lập đo tương thích trên cùng người. Ưu tiên nguồn thứ cấp công khai; sinh viên không có mẫu tuyển khảo sát. Không tạo phản hồi giả để lấp phần thiếu.
