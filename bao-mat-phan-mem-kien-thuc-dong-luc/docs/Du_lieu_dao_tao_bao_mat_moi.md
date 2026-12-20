# Dữ liệu đào tạo bảo mật mới tìm được

Cập nhật 14/12/2026. Giữ bài Assal DOI 10.1093/cybsec/tyaf005 làm gốc. Đây là nguồn thứ cấp để đối chiếu từng phần, chưa kiểm chứng toàn bộ mô hình trên ba bộ.

## Nguồn và tệp đã lấy được

- [OSF động lực học bảo mật](https://osf.io/kwbyr/): Effectiveness_Motivation.sav, 184 dòng × 161 biến gốc; bản trích 61 cột số.
- [OSF bài kiểm tra tình huống](https://osf.io/urmsh/): Effectiveness_SJT.sav, 184 dòng × 374 biến gốc; bản trích 79 cột số; kèm mã R và SPSS của tác giả.
- [Bài SJT xuất bản](https://doi.org/10.1016/j.cose.2026.105120): nghiên cứu đào tạo bảo mật ở học viên nghề, công bố 154 người sau lọc.

Đã đối chiếu SHA-256 chính thức của cả hai SAV và hai tệp mã. Manifest ở sources/training/manifest.json. Loại tên, mã người, mã truy cập khảo sát, ngày giờ, tuổi, nhân khẩu, mã trường/lớp và văn bản tự do khỏi bản trích. OSF chưa có giấy phép tái sử dụng rõ trong metadata đã kiểm tra: giữ phục vụ nghiên cứu cục bộ, không công khai phản hồi cá nhân.

Hai tệp có cùng cỡ mẫu và bối cảnh; đếm bảo thủ là một nghiên cứu. Không ghép chúng theo thứ tự dòng. Các đợt trước/sau/theo dõi và hai nhóm không tạo thành các bộ độc lập.

## Đã tính lại được gì?

Bộ lọc trong mã R: giữ người có thời gian hoàn tất mỗi đợt quan sát được lớn hơn 7,5 phút; thời gian thiếu được giữ. Từ 184 còn **154 người**, gồm **70 đối chứng, 84 can thiệp**, khớp cỡ mẫu công bố.

Tính lại tổng testlet từ bảy điểm thành phần đã có, rồi cộng ba testlet thành tổng 0–42. **402 tổng điểm, 0 sai khác**. Chưa tự tái chấm mọi đáp án gốc; đây là kiểm tra phép cộng các điểm thành phần đã được tác giả chấm.

| Thời điểm | Nhóm | n có điểm | Trung bình SJT | SD |
|---|---|---:|---:|---:|
| Trước | Đối chứng | 70 | 22,957 | 6,125 |
| Trước | Can thiệp | 84 | 25,298 | 5,084 |
| Sau | Đối chứng | 42 | 20,952 | 6,113 |
| Sau | Can thiệp | 57 | 28,649 | 5,981 |
| Theo dõi | Đối chứng | 31 | 24,290 | 4,748 |
| Theo dõi | Can thiệp | 43 | 28,279 | 6,580 |

Các hàng dùng số người có điểm tại từng đợt, chưa phải cùng một tập hoàn chỉnh. Thay đổi cặp trên cùng người được lưu riêng trong JSON, không lấy hai trung bình ở mẫu khác nhau làm thay đổi cá nhân.

Khảo sát động lực có năm thang: không có động lực, điều chỉnh bên ngoài, tự gây áp lực, coi hoạt động là quan trọng và hứng thú nội tại; thang 1–6. Chấm đủ câu mỗi thang. Số người đủ cả năm thang trước/sau/theo dõi: **184 / 127 / 91**. Hao hụt mẫu có thể làm thiên lệch xu hướng. Bản mô tả này dùng toàn bộ dòng gốc, không tự nhận đã tái lập mô hình động lực của tác giả.

## Liên hệ với Assal và phần chưa làm

Nguồn này bổ sung dữ liệu thật về học bảo mật, điều chỉnh động lực và khả năng làm bài tình huống. Không có đủ thang nhu cầu năng lực cảm nhận, gắn kết và tự chủ. Năng lực làm bài SJT không đồng nhất với cảm nhận năng lực trong mô hình Assal. Chưa kiểm định khung Assal đầy đủ, chưa tái lập mô hình thay đổi tiềm ẩn, chưa ước lượng tác động có hiệu chỉnh ngẫu nhiên hóa theo cụm. Không dùng kiểm định giả định các cá nhân độc lập để bỏ qua thiết kế theo cụm.

## Chạy trong VS Code

Chạy npm.cmd run training. Kết quả: results/training_checks.json và results/training_sjt_descriptives.csv. Mở npm.cmd start rồi trang Dữ liệu kiểm chứng Assal để xem bảng. Không dùng Python và chưa tạo báo cáo Word.
