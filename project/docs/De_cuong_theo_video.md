# Tái dựng bài Assal theo cấu trúc yêu cầu trong video

Mục tiêu chính: tái dựng phần có thể kiểm chứng của bài **Software security in practice: knowledge and motivation**, DOI [10.1093/cybsec/tyaf005](https://doi.org/10.1093/cybsec/tyaf005). Không đổi sang bài toán URL, không thay bài gốc bằng nghiên cứu Ryan.

## 1. Khảo sát nghiên cứu liên quan

Danh mục 10 bài đã có trong `data/literature.json`, kèm DOI, cách thực hiện, giới hạn và phần kế thừa. Cần phân biệt mô hình khái niệm, thang đo tâm lý, phân tích thống kê và mô hình dự đoán. Không phải bài liên quan nào cũng cung cấp thuật toán, dữ liệu huấn luyện hoặc checkpoint.

## 2. Khoảng trống và mục tiêu thực hiện

Câu hỏi của Assal là cách lập trình viên học bảo mật và động lực/cản trở thực hành. Phần tái dựng kiểm tra việc biểu diễn mô hình có đúng thành phần, truy nguyên trích đoạn và tính lại bảng công khai. Phần mở rộng định lượng hỏi các yếu tố khảo sát liên hệ với thực hành như thế nào; chưa tự coi nó là kiểm chứng mô hình Assal.

Hai mục tiêu cụ thể đã có mã chạy: (1) tái biểu diễn khung Competence–Relatedness–Autonomy và truy vết căn cứ; (2) kiểm tra các số liệu công khai, nêu sai khác và phạm vi tái lập. Đây không phải tuyên bố đóng góp một mô hình học máy mới.

## 3. Dữ liệu và xử lý

| Nguồn | Dữ liệu thực sự có | Dùng vào việc gì |
|---|---|---|
| Bài Assal | Bảng 1 gồm 13 người; Bảng B1 gồm 12 hoạt động; trích đoạn công khai | Tái tính, truy vết và minh họa áp dụng khung |
| OSF/Ryan | 1.100 phản hồi, 863 sau lọc | Thực nghiệm mở rộng về kiến thức, hỗ trợ và CA score |
| Mobile | 137 phản hồi | Thực nghiệm mở rộng theo câu hỏi thực hành ứng dụng di động |
| Abertay | 34 phản hồi, 32 đủ biến | Thử nghiệm thăm dò về tần suất phát triển kiểm tra đầu vào |

Ba nguồn khảo sát sau không phải transcript của 13 người Assal. Chưa có ánh xạ hợp lệ để đổi đầu ra của chúng thành nhãn chung Competence/Relatedness/Autonomy. Không được tự coi mức quan tâm là autonomy hay số hoạt động là competence.

## 4. Mô hình bài báo và cách triển khai

Xem Hình 5, trang 13 của bài PDF trong web. Các hoạt động học góp phần vào cảm nhận năng lực; hoạt động có phối hợp góp phần vào gắn kết; chúng liên hệ với tự chủ và các vòng phản hồi trong mô hình tác giả.

`lib/paper.mjs` biểu diễn ba thành phần, kiểm tra checksum nguồn và neo trang, rồi áp dụng bộ quy tắc công khai cho nhãn bằng chứng đã được mã hóa ở mức đoạn trích. Bộ mã hóa thực thi là phần diễn giải trong dự án, không phải phần mềm của tác giả. Chưa có hai người mã hóa và độ đồng thuận; vì vậy các nhãn còn là dự thảo.

`lib/benchmark.mjs` là phần mở rộng mean/Ridge/kNN. Không gán các mô hình này cho Assal, không tính accuracy cho mô hình khái niệm từ nhãn tự gán.

## 5. Thiết kế đánh giá và so sánh

Phần tái dựng: đối chiếu DOI, checksum, thành phần, trang nguồn và các số tính lại. Phần mở rộng: cùng mẫu/fold/seed cho các thuật toán trong từng bộ; chuẩn hóa chỉ học từ train; báo cáo MAE/RMSE thay vì tự tạo nhãn phân loại.

Đã đối chiếu thêm 18 hệ số trong Bảng VII của Ryan và sáu bảng tần suất trong artifact Mobile. Đây là tái tính kết quả công khai, không phải đã chạy lại toàn bộ Grounded Theory của Assal.

## 6. Kết quả có thể trình bày

- Bảng 1: n=13, tổng kinh nghiệm 122 năm, trung vị 8; trung bình tính lại 9,384615 so với 9,35 trong mô tả, lệch 0,034615 năm. Không chỉnh dữ liệu để ép khớp.
- Bảng B1: số người khác nhau trong Formal/Semi-formal/Informal là 7/10/11; một người có thể xuất hiện ở nhiều nhóm. P11 lặp ở A04 được giữ trong bản nguồn và gắn cờ.
- Mô hình: ba thành phần gốc được hiển thị cùng hình nguyên bản và căn cứ trang. Minh họa trên 9 đoạn thuộc 8 mã người, không đại diện toàn bộ transcript hay hiệu quả mô hình.
- Phần mở rộng có kết quả thực nghiệm riêng, độ bất định và các trường hợp dự đoán sai.

## 7. Những gì chưa thể thay bằng code

Chưa có transcript và quá trình mã hóa đầy đủ để một nhóm khác độc lập thực hiện lại Grounded Theory rồi so sánh phát hiện với tác giả. Không có checkpoint ML gốc của bài Assal để chạy. Chưa có thang đo chung hợp lệ trên ba khảo sát. Đây là giới hạn nguồn và thiết kế, không phải thiếu một lệnh chạy.

Witschey và cộng sự nêu rõ không công khai dữ liệu thô vì cam kết riêng tư: [bài gốc, mục 3.1](https://thomas-zimmermann.com/publications/files/witschey-esecfse-2015.pdf). Gói [TeamUSEC](https://publications.teamusec.de/2022-usenix-dev-sampling/) liệt kê bảng hỏi và tài liệu bổ trợ; chưa xác minh có dữ liệu từng người để chạy lại.

Muốn áp dụng đầy đủ yêu cầu so sánh SOTA và cùng mô hình trên ba dataset cho đề tài này, cần bổ sung dữ liệu/thang đo và một thiết kế định lượng phù hợp. Không được đổi tên ba khảo sát hiện có để tuyên bố đã đáp ứng. Bản tái dựng hiện tại phải được bảo vệ đúng phạm vi nói trên.

## Demo đúng bài gốc

```powershell
npm.cmd run paper
npm.cmd test
npm.cmd start
```

Mở http://127.0.0.1:3039/#paper. Trình bày lần lượt câu hỏi nghiên cứu → số liệu công khai → hình mô hình gốc → chọn một đoạn có trang nguồn → phần chưa kiểm chứng. Sau đó mới chuyển sang các trang mở rộng khi cần.
