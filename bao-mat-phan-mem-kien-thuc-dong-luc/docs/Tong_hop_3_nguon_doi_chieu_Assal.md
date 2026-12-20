# Đối chiếu ba nguồn dữ liệu với khung Assal

Ngày kiểm tra: 15/12/2026. Giữ bài gốc **Software security in practice: knowledge and motivation**, DOI 10.1093/cybsec/tyaf005. Không dùng Python. Chưa tạo Word/PowerPoint.

## Kết quả mới

| Nguồn | Dữ liệu thực sự đọc được | Phạm vi dùng |
|---|---|---|
| [Software Security during Modern Code Review: The Developer’s Perspective](https://zenodo.org/records/6969369) | 6 mã người; 6 đơn vị (Selected excerpts from readable interview PDFs) | Đối chiếu từng phần về thực hành bảo mật |
| [Vulnerabilities in Open-Source Dependencies: A Developer's Perspective](https://zenodo.org/records/20576332) | 21 mã người; 296 đơn vị (Nonempty security-question response cells Q8–Q24) | Đối chiếu từng phần về thực hành bảo mật |
| [Psychological Safety in Software Development: Interview Transcripts, Coding Schema, and Empirical Dataset](https://zenodo.org/records/18483236) | 12 mã người; 202 đơn vị (Published coded interview excerpt rows; overlapping selections) | Bổ trợ bối cảnh gắn kết; không đo hành vi bảo mật |

**Ba nguồn không đồng nghĩa ba kiểm chứng toàn bộ mô hình.** Hai nguồn thuộc bảo mật phần mềm; TESEPS thuộc an toàn tâm lý trong nhóm. Phần mềm dùng cùng thành phần năng lực/gắn kết/tự chủ và cùng bộ mã minh bạch, nhưng không ép dữ liệu bối cảnh thành kết quả bảo mật. Không gộp người hoặc tính accuracy từ các nguồn này.

## 1. Bộ quản lý thư viện nguồn mở

Tệp Thesis Thematic Analysis.xlsx có **21 sheet R1 Codes–R21 Codes**, mỗi sheet 24 câu hỏi; **415 ô trả lời không trống**. Sau khi chỉ giữ Q8–Q24 về thư viện/bảo mật, còn **296 ô**, 61 ô thiếu/không có trong bảng. Không gọi các ô trống là câu trả lời phủ định. Đây là nội dung cấu trúc do tác giả công bố; chưa khẳng định đã có đủ 21 transcript gốc.

Hiện chỉ tải 1 PDF Interview 1. Nội dung mở đầu khớp R1 Codes, trong khi bảng hồ sơ gắn tên tệp đó với P05. Điều này cho thấy có các hệ mã khác nhau; không ghép P01 với R1 theo số thứ tự. Không dùng ngày, giờ hoặc thông tin nhận diện trong ứng dụng.

**Bạn chưa cần tải thêm PDF để chạy phân tích bảng câu trả lời.** Nếu cần kiểm chứng toàn bộ transcript gốc hoặc làm rõ đoạn thiếu, sẽ xác định tệp cụ thể sau khi đối chiếu, không yêu cầu tải hàng loạt không cần thiết.

### Kiểm tra bảng mã tác giả

- Bảng Merged Codes có **48 mã**; 48/48 tỷ lệ khớp phép chia số người được báo cáo cho 21.
- Đếm đúng định dạng tiền tố: 44/48 mã khớp.
- Đọc thêm các biến thể tiền tố được ghi rõ, không sửa nhãn nguồn: 47/48 mã khớp.
- Có 3 tiền tố khác chuẩn. Không tự ghép nhãn “không có khó khăn” với “ít khó khăn”, hoặc nhãn gần giống để ép khớp.

| Nhãn có sai khác sau xử lý cú pháp | Số tác giả ghi | Đếm lại từ All Codes |
|---|---:|---:|
| Faces minimal challenges in addressing vulnerable dependencies | 5 | 0 |

Các nhãn xuất hiện ở All Codes nhưng không trùng tên trong bảng tổng hợp: faces no challenges in addressing vulnerable dependencies (5 người); faces some challenges in addressing vulnerable dependencies (1 người). Đây là sai khác giữa các bảng công bố; không tự kết luận người tham gia trả lời sai hoặc tác giả nghiên cứu sai.

48 mã này là **bộ mã của nghiên cứu quản lý phụ thuộc**, không phải nhãn chuẩn competence/relatedness/autonomy của Assal.

## 2. Bộ TESEPS

Giữ **202 dòng trích đoạn** ở năm sheet phỏng vấn, thuộc **12 mã người**. Có 200 đoạn khác nhau sau chuẩn hóa khoảng trắng/hoa thường, 2 dòng lặp nguyên nội dung chuẩn hóa giữa các lựa chọn. Hai ID chữ thường được chuẩn hóa và ghi lại. Loại 590 dòng diễn đàn khỏi phân tích người phỏng vấn; không cộng bài diễn đàn và người phỏng vấn thành một mẫu.

Đây là các đoạn được tác giả chọn và gán loại trong bảng, không mặc định là transcript đầy đủ. Phân loại gốc nói về giao tiếp, hỗ trợ, khó khăn và hệ quả trong nhóm. An toàn tâm lý khác an toàn thông tin; không đổi các câu về cảm giác an toàn khi phát biểu thành số liệu hành vi bảo mật.

## 3. Áp dụng khung và truy nguyên

Có **16 ví dụ dự thảo** trên ba nguồn: 6 đoạn review code, 6 câu trả lời quản lý phụ thuộc, 4 đoạn bối cảnh nhóm. Neo nguồn PDF hoặc sheet/ô được kiểm tra. Chỉ các ví dụ được chọn mới có nhãn Assal; những ô còn lại không bị tự động phân loại bằng từ khóa. Nhãn do trợ lý đề xuất, chưa có người mã hóa độc lập hoặc nhãn chuẩn của tác giả. Không có kappa/accuracy giả lập.

| Ví dụ | Nguồn | Vị trí | Nội dung đối chiếu | Mã dự thảo |
|---|---|---|---|---|
| CR-E01 | codereview | PDF tr. 12 | Khi được yêu cầu tìm vấn đề bảo mật trong PR, người tham gia không biết bắt đầu ở đâu hoặc cần tìm loại lỗi nào. | COMPETENCE_GAP |
| CR-E02 | codereview | PDF tr. 7 | Người tham gia nói thiếu chuyên môn bảo mật nên khó nhận ra lỗi có thể gây lỗ hổng. | COMPETENCE_GAP |
| CR-E03 | codereview | PDF tr. 12 | Người tham gia cho rằng phản hồi chỉ ra lỗi bảo mật trong review có thể giúp học để tránh lặp lại. | LEARNING_KNOWLEDGE, LEARNING_COLLAB |
| CR-E04 | codereview | PDF tr. 9 | Người tham gia mô tả áp dụng kiến thức hạn chế về làm sạch dữ liệu biểu mẫu vì coi đó là thực hành tốt giúp giảm vấn đề tấn công. | AUTONOMY_VALUE |
| CR-E05 | codereview | PDF tr. 9 | Người tham gia liên hệ khó khăn khi review bảo mật với việc bản thân thiếu chuyên môn trong lĩnh vực này. | COMPETENCE_GAP |
| CR-E06 | codereview | PDF tr. 23 | Người tham gia đề xuất chuyên gia chia sẻ kiến thức và hướng dẫn người mới, cùng công cụ nhắc chú ý đến lỗi bảo mật. | LEARNING_KNOWLEDGE, LEARNING_COLLAB |
| DEP-E01 | dependencies | R5 Codes!B12 | R5 nói chưa từng nghe về tấn công chuỗi cung ứng. | COMPETENCE_GAP |
| DEP-E02 | dependencies | R19 Codes!B12 | R19 mô tả hiểu biết về tấn công chuỗi cung ứng tăng sau khi biết các vụ tấn công, và thận trọng hơn khi cài gói. | COMPETENCE_AWARENESS |
| DEP-E03 | dependencies | R11 Codes!B22 | R11 cho biết giao tiếp tốt giữa nhóm bảo mật và nhóm phát triển giúp nắm tình trạng bảo mật của mã. | RELATEDNESS_SUPPORT |
| DEP-E04 | dependencies | R1 Codes!B11 | R1 mô tả cân nhắc độ tin cậy trước khi dùng một thư viện trong sản phẩm. | Chưa đủ bằng chứng để gán mã |
| DEP-E05 | dependencies | R7 Codes!B19 | R7 liên hệ vai trò người tham gia nguồn mở với ý định chủ động liên hệ và giúp bên duy trì bỏ thư viện có lỗ hổng. | AUTONOMY_VALUE |
| DEP-E06 | dependencies | R15 Codes!B23 | R15 nêu thời gian và kiến thức của nhóm duy trì là nguồn lực còn hạn chế. | Chưa đủ bằng chứng để gán mã |
| PS-E01 | psychsafety | Enablers!D3 | P1 mô tả liên lạc hằng ngày, quen biết và tình bạn trong nhóm giúp ích cho công việc. | RELATEDNESS_SUPPORT |
| PS-E02 | psychsafety | Strategies(Interview)!B4 | P1 kể về học và cải thiện mã qua lập trình cặp. | Chưa đủ bằng chứng để gán mã |
| PS-E03 | psychsafety | Barriers!D6 | Phát biểu đề cập người thiếu tự tin kỹ thuật khó nêu ý kiến hoặc thừa nhận chưa biết. | Chưa đủ bằng chứng để gán mã |
| PS-E04 | psychsafety | Enablers!D7 | P1 cảm thấy có thể trao đổi và bất đồng trong môi trường hiện tại, khác với một số công ty trước. | Chưa đủ bằng chứng để gán mã |

Một ví dụ về ý định có điều kiện vẫn giữ cờ conditional_intention, không biến thành hành vi quan sát. “Chưa xác lập” là thiếu bằng chứng trong đoạn đang xét, không có nghĩa nhu cầu đó không tồn tại.

## 4. Chạy và demo

Tại thư mục dự án H:\DT039_BaoMat_QuocTrung_20261214:

1. npm.cmd run framework: đọc nguồn, kiểm tra checksum/ô nguồn, đếm lại bảng mã và áp dụng khung cho ví dụ.
2. npm.cmd start: mở web tại http://127.0.0.1:3039, chọn Dữ liệu kiểm chứng Assal.
3. Mở results/framework_corpora.json, framework_source_inventory.csv và dependency_code_audit.csv để xem kết quả.
4. Khi cần kiểm tra toàn bộ phần triển khai, chạy npm.cmd run verify.

## 5. Phần đạt và phần chưa đủ yêu cầu

Đã bổ sung nguồn thật, đọc nội dung câu trả lời, kiểm tra số liệu bảng tác giả, xử lý thiếu/trùng, truy nguyên nhãn và hiển thị kết quả. Bài gốc Assal, mười bài DOI nền, các bảng tái dựng và thử nghiệm định lượng từng phần vẫn được giữ riêng.

Chưa có transcript gốc Assal, mã hóa độc lập trên toàn bộ corpus, hoặc ba mẫu cùng đo đủ mô hình tiếp nhận bảo mật. Ba nguồn hiện có không khắc phục được việc một nguồn chỉ đo bối cảnh nhóm. Vì vậy kết quả này **chưa được ghi là hoàn thành đầy đủ yêu cầu kiểm chứng toàn bộ Assal trên ba bộ**. Không có checkpoint ML gốc để chạy, vì Assal công bố khung định tính.
