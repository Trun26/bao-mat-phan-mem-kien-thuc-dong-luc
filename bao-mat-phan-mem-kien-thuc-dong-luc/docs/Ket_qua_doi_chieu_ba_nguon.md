# Kết quả đối chiếu khung Assal trên ba nguồn bảo mật

Đào Quốc Trung · 15/12/2026 · bài gốc DOI [10.1093/cybsec/tyaf005](https://doi.org/10.1093/cybsec/tyaf005).

## Câu hỏi phân tích

Ba corpus phỏng vấn công khai có cung cấp bằng chứng phù hợp với các thành phần năng lực, gắn kết và tự chủ của Assal không? Kết luận thay đổi thế nào khi chỉ giữ trải nghiệm bảo mật hiện tại/quá khứ, thay vì cả đề xuất và tình huống giả định?

Đây là câu hỏi về **khả năng áp dụng khung**, không phải bài toán phân loại lỗ hổng. Hoàn thành phép phân tích không đòi kết quả phải ủng hộ mô hình. Tuy nhiên, kết quả này cũng không thay thế việc kiểm chứng đủ quan hệ của bài gốc trên ba bộ tương thích mà thầy yêu cầu.

## Dữ liệu và phần được dùng

| Nguồn | Phần đọc được | Phần đã gán mã |
|---|---|---|
| [Review code](https://zenodo.org/records/6969369) | 6 bản văn bản phỏng vấn dùng được; 4 PDF khác trích xuất hạn chế | 6 ví dụ chủ đích |
| [Thư viện nguồn mở](https://zenodo.org/records/20576332) | 296 ô trả lời câu hỏi bảo mật, từ 21 mã người | 6 ví dụ chủ đích |
| [Tuân thủ IaC](https://zenodo.org/records/8252990) | 9 transcript lưu được; đã đọc 9 tài liệu trả lời chuẩn do tác giả chuẩn bị | 9 ví dụ chủ đích |

**21 ví dụ, không phải toàn bộ nội dung ba corpus đã được mã hóa.** Mã người được đặt trong namespace nguồn. Ba nghiên cứu khác nhau không bảo đảm tuyệt đối không có người trùng giữa các mẫu ẩn danh; không ghép hàng giữa nghiên cứu. Nhãn do trợ lý đề xuất, chưa được một người mã hóa độc lập rà soát. Việc so khớp chuỗi/neo trang chỉ kiểm tra nguồn tồn tại, không xác nhận diễn giải là đúng.

## Cách xử lý

1. Kiểm tra checksum nguồn và neo trang/ô của ví dụ, giữ riêng nguyên văn và diễn giải.
2. Áp dụng cùng tệp mô hình và hàm frameworkEvidenceStates cho ba nguồn. Không thay đổi bộ mã để đạt kết quả thuận lợi.
3. Phân tích độ nhạy hậu kiểm: giữ các đoạn tự thuật về trải nghiệm bảo mật hiện tại/quá khứ; loại ý định giả định, hỗ trợ kiến trúc và tác dụng công cụ chỉ được kỳ vọng. Mỗi quyết định có lý do trong research_evidence_audit.csv.
4. Bỏ lần lượt một mã người đã chọn trong từng nguồn để nhận ra kết quả chỉ dựa vào một ví dụ. Đây không phải cross-validation mô hình dự đoán.
5. Tính ba lần cùng đầu vào, kiểm tra hash đầu ra trùng. Đây là tính lặp xác định, không phải ba thí nghiệm độc lập.

## Kết quả

Đơn vị đếm trong bảng là **ví dụ dự thảo được chọn**. Hai số cột năng lực lần lượt là bằng chứng hỗ trợ / rào cản; các cột khác chỉ đếm hỗ trợ. Không dùng làm tỷ lệ người trong cộng đồng.

| Phạm vi | Số đoạn | Năng lực: hỗ trợ / rào cản | Gắn kết: hỗ trợ | Tự chủ: hỗ trợ |
|---|---:|---:|---:|---:|
| selected_draft | 21 | 1 / 6 | 2 | 2 |
| strict_security_self_report | 11 | 1 / 6 | 1 | 1 |

Khó khăn về kiến thức bảo mật xuất hiện trong ví dụ của cả ba nguồn, kể cả khi loại phát biểu giả định và hỗ trợ kiến trúc. Bằng chứng gắn kết và tự chủ mỏng, nhạy với tiêu chí chọn đoạn; chưa đủ kiểm tra các quan hệ và vòng phản hồi của Assal. Đây là kết quả đánh giá khả năng áp dụng trên dữ liệu thứ cấp.

Khi dùng tiêu chí chặt hơn, ví dụ tự chủ của nguồn thư viện bị loại vì hành động là giả định; ví dụ hỗ trợ của IaC bị loại vì nói về giải thích kiến trúc. Chưa đủ chứng cứ trong một đoạn không đồng nghĩa người tham gia thiếu động lực hoặc mô hình sai. Bỏ một ví dụ duy nhất có thể làm mất một thành phần trong một nguồn; xem khoảng đếm trong JSON và research_leave_one_out.csv. Không có ước lượng hướng tác động hoặc vòng phản hồi từ các đoạn chọn lọc này.

## Kết luận có thể báo cáo

“Em đã dựng lại phần công khai của bài Assal và đối chiếu cùng một khung trên ba nguồn phản hồi bảo mật. Các ví dụ cho thấy rào cản kiến thức xuất hiện ở cả ba bối cảnh. Bằng chứng về gắn kết và tự chủ phụ thuộc cách chọn đoạn; khi dùng điều kiện chặt hơn, một số bằng chứng không còn được giữ. Dữ liệu thứ cấp hiện có chưa cho phép kiểm chứng đầy đủ các quan hệ của mô hình. Kết quả đề tài là phép đối chiếu có truy nguồn và phân tích giới hạn áp dụng, không phải xác nhận toàn bộ mô hình.”

## Kết quả tác giả, phần dựng lại và phần mở rộng

- **Tác giả Assal:** 13 cuộc phỏng vấn; Grounded Theory; phân loại cách học, mã động lực và khung tiếp nhận bảo mật. Không có checkpoint ML công khai.
- **Dựng lại phần công khai:** biểu diễn lại bốn bảng, các thành phần mô hình và phép tính từ bảng. Trung bình kinh nghiệm tính từ Bảng 1 là 9,384615 so với mô tả 9,35; chênh khoảng 0,034615 năm, chưa xác nhận nguyên nhân.
- **Đề tài bổ sung:** web tra nguồn, bộ mã thực thi, đối chiếu 21 ví dụ trong ba corpus, kiểm tra độ nhạy và bỏ từng mã người. Đây là phân tích thứ cấp do đề tài thực hiện; không phải tác giả chạy mô hình số.
- **Phân tích định lượng bổ trợ:** hai mẫu nhu cầu và các nguồn đào tạo được giữ riêng. Khác biến và đầu ra nên không tính chúng là ba lần kiểm chứng toàn bộ Assal.

## Lần tìm dữ liệu bổ sung

Đã kiểm tra thêm tổng quan CHI 2025 và các nghiên cứu gần chủ đề. Frank & Kohn ghi dữ liệu cung cấp theo yêu cầu; Dang Pham và cộng sự ghi không có quyền chia sẻ; nghiên cứu Assal 2019 chưa tìm được tệp phản hồi công khai trong phần đã kiểm tra. Không suy ra “không tồn tại dữ liệu ở đâu cả”. Danh sách, nguồn và lý do: sources/eligibility/search_closeout_20261215.json. Không liên hệ tác giả hay gửi thông tin của sinh viên.

## Chạy lại

Trong thư mục mã nguồn của đề tài: npm.cmd run research. Xem results/research_evaluation.json, research_evidence_audit.csv, research_sensitivity.csv và research_leave_one_out.csv. Chạy npm.cmd run verify để kiểm tra toàn bộ chương trình. Mở web bằng CHAY_WEB.cmd; trang Dữ liệu kiểm chứng Assal có phần Kết quả đối chiếu ba nguồn.

Chưa tạo Word/PPT. Giữ rõ các hạn chế khi dùng kết quả để chuẩn bị báo cáo.
