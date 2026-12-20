# Phân tích kiến thức, hỗ trợ tổ chức và thực hành bảo mật của lập trình viên

Đào Quốc Trung — MSSV 1150080121. Bản tổng hợp kết quả thực hiện, chưa phải bản nộp đã hoàn thiện toàn bộ yêu cầu.

## Vấn đề và mục tiêu

Kiến thức bảo mật không tự động trở thành thực hành. Đề tài xem xét các yếu tố cá nhân và điều kiện trong tổ chức bằng khảo sát có thật, đồng thời xây dựng web để người xem kiểm tra nguồn dữ liệu, chất lượng câu trả lời và kết quả phân tích.

Mục tiêu cụ thể: kiểm tra và xử lý khảo sát theo quy tắc công bố; mô tả mức thực hành được xác nhận; đo liên hệ với kiến thức, quan tâm, hỗ trợ và đào tạo; so sánh baseline với hai phương pháp hồi quy trên cùng cách chia dữ liệu; công khai giới hạn của kết quả.

## Quan hệ với bài báo gốc

Mô hình khái niệm của Assal giải thích năng lực, gắn kết và tự chủ trong việc tiếp nhận bảo mật. Bộ OSF hiện dùng thuộc nghiên cứu Ryan, không phải dữ liệu phỏng vấn của Assal. Các biến OSF chỉ phản ánh một số khía cạnh liên quan; chưa đủ thang đo để kiểm chứng toàn bộ mô hình Assal. Đề tài không có trọng số hay độ chính xác của một mô hình học máy do Assal cung cấp để chạy lại.

Phần kế thừa trực tiếp về xử lý dữ liệu nằm ở nghiên cứu Ryan và mã công khai đi kèm. Phần hồi quy đánh giá chéo là mở rộng của đề tài. Cần giữ phân biệt này khi báo cáo.

## Tổng quan nghiên cứu

### 1. ‘Think secure from the beginning’: A Survey with Software Developers

Hala Assal; Sonia Chiasson (2019), ACM CHI. [DOI](https://doi.org/10.1145/3290605.3300519).

**Cách thực hiện:** Khảo sát 123 lập trình viên về thực hành, động lực và các rào cản bảo mật.

**Vấn đề cần chú ý:** Dữ liệu tự khai và phạm vi yếu tố chưa đầy đủ; cần nghiên cứu thêm mối liên hệ giữa động lực, rào cản và thực hành.

**Phần kế thừa:** Cách chọn nhóm biến và phân tích rào cản; không coi kiến thức đơn lẻ là đủ để bảo đảm thực hành.

### 2. Building and Validating a Scale for Secure Software Development Self-Efficacy

Daniel Votipka; Desiree Abrokwa; Michelle L. Mazurek (2020), ACM CHI. [DOI](https://doi.org/10.1145/3313831.3376754).

**Cách thực hiện:** Phát triển thang SSD-SES 15 mục qua chuyên gia và nhiều vòng khảo sát lập trình viên.

**Vấn đề cần chú ý:** Sự tự tin vào kỹ năng không đồng nghĩa năng lực thực tế hay phần mềm không có lỗ hổng.

**Phần kế thừa:** Chỉ tính thang đo khi có đúng các mục; bộ OSF hiện không có đủ SSD-SES, không tự gán điểm.

### 3. Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon

Ita Ryan; Utz Roedig; Klaas-Jan Stol (2023), IEEE/ACM ICSE. [DOI](https://doi.org/10.1109/ICSE48619.2023.00140).

**Cách thực hiện:** Khảo sát 1100 người, xây nhóm câu hỏi về 12 hoạt động thực hành và văn hóa bảo mật.

**Vấn đề cần chú ý:** Hoạt động được tự khai không chứng minh an toàn thực tế của phần mềm; đo văn hóa cần tiếp tục kiểm chứng.

**Phần kế thừa:** CA score và việc phân biệt thực hành với văn hóa. Cùng nguồn khảo sát với bài 2025, không phải hai dataset độc lập.

### 4. ‘ImmediateShortTerm3MthsAfterThatLOL’: Developer Secure-Coding Sentiment, Practice and Culture in Organisations

Ita Ryan; Utz Roedig; Klaas-Jan Stol (2025), IEEE/ACM ICSE-SEIP. [DOI](https://doi.org/10.1109/ICSE-SEIP66354.2025.00054).

**Cách thực hiện:** Lọc còn 863 người làm việc trong tổ chức; phân tích nhân tố văn hóa và các tương quan về kiến thức, hứng thú, thực hành.

**Vấn đề cần chú ý:** Dữ liệu tự khai; tương quan không chứng minh nhân quả. Số mẫu thay đổi theo phép phân tích.

**Phần kế thừa:** Dataset OSF, điều kiện lọc, mã hóa thứ bậc và điểm CA; đối chiếu Spearman trong Table VII.

### 5. Awareness of Secure Coding Guidelines in the Industry — A First Data Analysis

Tiago Espinha Gasiba; Ulrike Lechner; Maria Pinto-Albuquerque; Daniel Mendez Fernandez (2020), IEEE TrustCom. [DOI](https://doi.org/10.1109/TrustCom50675.2020.00055).

**Cách thực hiện:** Thiết kế bảng hỏi và phân tích khảo sát sơ bộ 59 người về nhận thức, tuân thủ và hỗ trợ.

**Vấn đề cần chú ý:** Khảo sát thử nghiệm và phạm vi địa lý hạn chế; câu hỏi có điều chỉnh sau thử nghiệm.

**Phần kế thừa:** Đối chiếu cách đo kiến thức và điều kiện. Dataset 59 người thiếu CA score; không dùng kiểm thử chéo mô hình OSF.

### 6. Is Secure Coding Education in the Industry Needed? An Investigation Through a Large Scale Survey

Tiago Espinha Gasiba và cộng sự (2021), IEEE/ACM ICSE-SEET. [DOI](https://doi.org/10.1109/ICSE-SEET52601.2021.00034).

**Cách thực hiện:** Phân tích 194 phản hồi về nhận thức và tuân thủ; đưa ra 15 gợi ý hành động.

**Vấn đề cần chú ý:** Tự khai, khó xác minh đầy đủ người trả lời và các ngành không đại diện đồng đều; còn cần kiểm chứng can thiệp.

**Phần kế thừa:** Đưa khuyến nghị có căn cứ từ vấn đề được quan sát. Không ghi tệp Zenodo 59 người là dataset 194 người.

### 7. DASP: A Framework for Driving the Adoption of Software Security Practices

Enrique Larios-Vargas và cộng sự (2023), IEEE Transactions on Software Engineering. [DOI](https://doi.org/10.1109/TSE.2023.3235684).

**Cách thực hiện:** Phỏng vấn 28 người, xây khung 33 yếu tố thuộc 7 nhóm dựa trên COM-B.

**Vấn đề cần chú ý:** Chưa bao gồm người phát triển nguồn mở; bản chép phỏng vấn không được chia sẻ. Khác biệt văn hóa và động lực nhóm còn cần nghiên cứu.

**Phần kế thừa:** Phân biệt thiếu năng lực, thiếu cơ hội và thiếu động lực khi thảo luận; không có bộ trọng số dự đoán sẵn.

### 8. Quantifying Developers’ Adoption of Security Tools

Jim Witschey và cộng sự (2015), ACM ESEC/FSE. [DOI](https://doi.org/10.1145/2786805.2786816).

**Cách thực hiện:** Khảo sát 14 công ty và 5 danh sách thư; hồi quy logistic và đánh giá chéo về sử dụng công cụ.

**Vấn đề cần chú ý:** Khảo sát hồi cứu, dữ liệu thiếu và khả năng đại diện; không suy ra nhân quả từ hồi quy.

**Phần kế thừa:** So sánh mô hình và công bố sai số. Đề tài dùng hồi quy cho CA score; không gọi cột có sẵn công cụ của OSF là nhãn sử dụng công cụ.

### 9. Sifu — a cybersecurity awareness platform with challenge assessment and intelligent coach

Tiago Espinha Gasiba; Ulrike Lechner; Maria Pinto-Albuquerque (2020), Cybersecurity. [DOI](https://doi.org/10.1186/s42400-020-00064-4).

**Cách thực hiện:** Nền tảng bài tập bảo mật trực tuyến có kiểm tra lời giải và gợi ý; đánh giá qua bốn sự kiện và ba khảo sát.

**Vấn đề cần chú ý:** Phản hồi chưa đồng đều; khảo sát cuối chỉ có 10 câu trả lời; còn cần nghiên cứu khả dụng và cải thiện bộ gợi ý.

**Phần kế thừa:** Kết quả phải đi kèm phản hồi dễ hiểu. Web hiện là công cụ phân tích khảo sát, chưa phải hệ thống chấm code như Sifu.

### 10. Factors influencing the adoption of secure software engineering practices in pre-adoption and post-adoption phases

Anže Mihelič; Tomaž Hovelj; Simon Vrhovec (2025), Scientific Reports. [DOI](https://doi.org/10.1038/s41598-025-27024-7).

**Cách thực hiện:** Khảo sát 463 người; CFA và CB-SEM, so sánh giai đoạn trước/sau áp dụng thực hành bảo mật.

**Vấn đề cần chú ý:** Tự khai, cắt ngang và chọn mẫu; chưa giải thích đầy đủ cơ chế khác nhau giữa hai giai đoạn.

**Phần kế thừa:** Phân nhóm theo biến thực sự có trong dữ liệu, kiểm tra thang đo. Dataset này chưa được nạp hay coi là kiểm thử độc lập trong ứng dụng.

## Dữ liệu và tiền xử lý

[Nguồn OSF](https://osf.io/tfxp9/), [bài Ryan 2025](https://doi.org/10.1109/ICSE-SEIP66354.2025.00054). Dữ liệu đầu vào 1100 phản hồi, 66 cột. SHA-256: f140cb8b56ca599742b79d4c084fbf5f903311599bde146fbb80f3101d4e7c85.

Bộ lọc: Phản hồi đầu vào: 1100 → Thường xuyên viết code: 1048 → Qua câu hỏi lập trình: 993 → Qua kiểm tra chú ý: 962 → Làm việc trong tổ chức: 863. Quy tắc giữ ngoại lệ kiểm tra chú ý của tác giả được công khai; phân tích độ nhạy bỏ ngoại lệ được báo cáo riêng. Không đưa tên, email hoặc thời điểm đã xóa vào phân tích. Dùng dữ liệu ordinal đúng các mức của tác giả; mức ngoài danh mục không được tự coi là câu trả lời hợp lệ.

CA score là tổng 12 câu trả lời True. Theo cách gốc, giá trị khác True không cộng điểm. Điểm này đo số hoạt động được xác nhận, không đo tỷ lệ an toàn của phần mềm. Có 711 phản hồi chứa ít nhất một câu CA không phải True/False nên cần đọc điểm cùng chất lượng dữ liệu.

## Phương pháp phân tích

Thống kê số mẫu, phân bố điểm, số câu thiếu/ngoài mức và các nhóm người trả lời. Tính Spearman với xử lý hạng đồng bằng hạng trung bình; khoảng tin cậy bootstrap 500 lượt; kiểm định hoán vị 999 lượt và hiệu chỉnh Holm cho bảy so sánh. Tương quan chỉ được diễn giải là liên hệ trong khảo sát.

Sáu biến dự đoán: kiến thức tự đánh giá, mức quan tâm, hỗ trợ để viết code an toàn, mức nhóm ưu tiên bảo mật, tần suất trao đổi bảo mật và có đào tạo bảo mật/quyền riêng tư. Chỉ giữ 775 phản hồi đủ sáu biến. Không dùng câu hỏi cấu thành CA score làm biến đầu vào để tránh lấy trực tiếp thành phần nhãn dự đoán nhãn.

Baseline là trung bình tập huấn luyện; Ridge là hồi quy tuyến tính có phạt; Poisson là hồi quy cho biến đếm có phạt. Lambda cố định bằng 1. Mỗi seed chia năm fold, dùng cùng fold cho mọi phương pháp; chuẩn hóa chỉ học từ tập huấn luyện. Ba seed là các lượt đánh giá trên cùng khảo sát, không phải dữ liệu độc lập. Dự đoán giới hạn trong 0–12; Poisson vẫn là mô hình xấp xỉ cho thang đếm bị chặn trên.

## Kết quả

Sau lọc còn 863 người. CA trung bình 5.9954, trung vị 6, khoảng 0–12. Có 539 người đủ 12 biến văn hóa đã mã hóa; đây là tập con dùng để kiểm tra khả năng sử dụng, chưa phải đã tái lập phân tích nhân tố.

| Phương pháp | MAE | RMSE | Poisson deviance |
|---|---:|---:|---:|
| Trung bình tập huấn luyện | 2,3919 | 2,9016 | 1,5473 |
| Ridge | 1,8871 | 2,3739 | 1,0784 |
| Poisson | 1,9015 | 2,3898 | 1,0924 |

Các giá trị là kết quả ba seed × năm fold của lần chạy được lưu trong results. Ridge sai ít hơn baseline trong thiết kế này; chưa chứng minh ưu thế ở quần thể hoặc khảo sát khác. MAE có đơn vị hoạt động CA. Không chuyển thành phần trăm chính xác.

Tương quan kiến thức–CA khoảng 0,312, ưu tiên bảo mật của nhóm–CA khoảng 0,495, hỗ trợ–CA khoảng 0,464. Số mẫu thay đổi theo biến; xem CSV và khoảng tin cậy trong giao diện. Chưa được diễn giải là tác động nhân quả.

## Ứng dụng web và kiểm chứng

Web có tám trang; hai trang bổ sung trình bày dữ liệu mới và kiểm chứng kết quả. Sáu trang chính: tổng quan; dữ liệu và chất lượng; các yếu tố liên quan; so sánh phương pháp; nghiên cứu nền; phương pháp và giới hạn. Có nhập Excel/CSV và xuất JSON/CSV. Chạy localhost, không đưa dữ liệu lên dịch vụ ngoài.

18 kiểm thử toán học và dữ liệu đã đạt. Kiểm tra HTTP đã xác minh đọc kết quả, danh sách 10 bài, tài nguyên giao diện, nhập OSF, nhập khảo sát phụ, từ chối cấu trúc sai và yêu cầu khác origin. Kiểm tra trình duyệt đã xác minh các trang, thay đổi nhóm và không ghi nhận lỗi JavaScript tại lần kiểm tra. Đây chưa phải kiểm thử tải hoặc đánh giá người dùng.

## Hai nguồn độc lập được bổ sung

Ngoài OSF, đã tải dữ liệu Mobile ICSME 2024 và Abertay/Figshare. Xem [phân tích chi tiết](Hai_dataset_bo_sung.md) để đọc câu hỏi, biến dự đoán, nguồn xuất bản và giới hạn. Hai nguồn này không có cùng CA score; các thử nghiệm được thực hiện riêng theo đầu ra của từng khảo sát.

### Thực hành bảo mật ứng dụng di động

[Nguồn dữ liệu](https://zenodo.org/records/13348080) — [Bài xuất bản](https://doi.org/10.1109/ICSME58944.2024.00081). 137 người, 137 đủ biến.

Đầu ra: Số trong 3 biện pháp Q12 được chọn (0–3); chỉ số do đề tài xác định, không phải CA score tác giả OSF.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7431 | 0.8403 |
| ridge | 0.6419 | 0.7860 |
| knn | 0.7017 | 0.8945 |

Cả ba phương pháp sử dụng cùng cách chia trong bộ này (ba seed × năm fold); chuẩn hóa học từ tập huấn luyện. Đây là phần thực nghiệm đề tài, không phải mô hình dự đoán do tác giả bộ dữ liệu cung cấp.

Đã tính lại sáu bảng tần suất trong gói tác giả và khớp mọi số đếm.

### Nhận thức bảo mật và thực hành kiểm tra đầu vào web

[Nguồn dữ liệu](https://doi.org/10.6084/m9.figshare.24579100) — [Bài xuất bản](https://doi.org/10.1109/SPW54247.2022.9833858). 34 người, 32 đủ biến.

Đầu ra: Q2: tần suất phát triển kiểm tra đầu vào, mã hóa Never=0 … Frequently=3; không phải điểm đúng/sai.

| Phương pháp | MAE | RMSE |
|---|---:|---:|
| mean | 0.7316 | 0.9084 |
| ridge | 0.6388 | 0.7812 |
| knn | 0.6458 | 0.8125 |

Cả ba phương pháp sử dụng cùng cách chia trong bộ này (ba seed × năm fold); chuẩn hóa học từ tập huấn luyện. Đây là phần thực nghiệm đề tài, không phải mô hình dự đoán do tác giả bộ dữ liệu cung cấp.

Mẫu chỉ 34 người, 32 đủ biến; đánh giá chéo chỉ mang tính thăm dò.

Không xếp hạng trực tiếp MAE giữa ba nguồn vì khác khái niệm và đơn vị đầu ra. Chưa có bằng chứng chuyển mô hình CA giữa các bộ.

## Hạn chế hiện tại của đề tài

Chỉ có một bộ tương thích với bài toán CA. Khảo sát thử nghiệm Zenodo 59 người có câu hỏi khác và chỉ được mô tả riêng. Đã có ba nguồn khảo sát độc lập, nhưng chưa có ba dataset cùng biến đích CA để đánh giá chuyển mô hình. Chưa có dữ liệu phỏng vấn đầy đủ để tái mã hóa nghiên cứu Assal, chưa xác nhận đầy đủ thang đo ba thành phần của mô hình đó.

Dữ liệu tự khai, cắt ngang và khả năng chọn mẫu làm giới hạn suy luận. Complete-case có thể gây thiên lệch. Mã hóa ordinal thành số tạo giả định về khoảng cách trong hồi quy. Điểm CA có thể thấp vì người trả lời không biết hoạt động của tổ chức. Không có nhãn lỗ hổng thực tế hoặc đo hiệu quả can thiệp. Chưa chốt quyền công khai lại dữ liệu thô OSF.

## Công việc tiếp theo

Tiếp tục kiểm tra thang đo và quyền sử dụng dữ liệu; đối chiếu từng câu hỏi trước khi chọn bài toán chung cho các nguồn. Nếu không có cùng biến đích, phân tích riêng và nêu giới hạn thay vì gộp bừa. Khi đủ dữ liệu, đánh giá ngoài bộ huấn luyện, so sánh sai số và độ ổn định theo nhóm. Hoàn thiện tài liệu nộp từ các kết quả thật và để sinh viên đọc, giải thích từng lựa chọn.

Đề tài có thể hỗ trợ tổ chức nhìn ra khoảng trống đào tạo, trao đổi hoặc nguồn lực cần xem xét. Chưa có bằng chứng rằng sử dụng dashboard sẽ giảm lỗ hổng hay làm người lập trình thay đổi hành vi; muốn kết luận điều đó cần nghiên cứu can thiệp phù hợp.
