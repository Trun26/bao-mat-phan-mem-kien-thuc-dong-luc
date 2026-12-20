# Đã có ba nguồn phỏng vấn liên quan bảo mật để áp dụng cùng khung

Nguồn mới: [Falazi và cộng sự, Zenodo 8252990](https://zenodo.org/records/8252990), phiên bản của DOI 8252989. Giữ Assal DOI 10.1093/cybsec/tyaf005 làm bài gốc. Giấy phép nguồn mới CC BY-NC 4.0; phân tích học thuật phi thương mại. Không chạy mã Java/Angular trong ZIP.

## Tệp mới đã kiểm tra

ZIP bạn tải khớp MD5 75d797bc791e8684ff787a471f00b13d. Có **9 bản chép văn bản** theo P1–P9 và **9 tài liệu trả lời chuẩn**. P2 có thêm một PDF khác phiên bản, không tính thành người thứ mười. P9 có bản dịch do nguồn cung cấp; chưa xác nhận quy trình dịch. Chương trình đối chiếu từng tệp văn bản với đúng mục trong ZIP, kiểm tra 21 checksum và neo trang của chín ví dụ.

Bộ câu hỏi có 24 câu, tập trung công sức, độ phức tạp, độ bất định, tính mới và ý định dùng công cụ sau xem hướng dẫn. Một số bản trả lời bỏ số 19 và dịch số câu sau đó lên tới 25; không ghép nội dung chỉ bằng số câu. Bản trả lời do tác giả chuẩn bị có thể có ghi chú người phỏng vấn, không đồng nhất với lời nói nguyên văn.

## Cùng một khung trên ba nghiên cứu

| Nghiên cứu | Dữ liệu đọc được | Ví dụ đã mã hóa dự thảo | Phạm vi |
|---|---:|---:|---|
| [Review code và bảo mật](https://zenodo.org/records/6969369) | 6 mã người trong phần dùng được | 6 | Readable full interview texts; four other PDFs have extraction limitations |
| [Thư viện nguồn mở](https://zenodo.org/records/20576332) | 21 mã người trong phần dùng được | 6 | 296 security-question response cells; not all original transcript PDFs obtained |
| [Tuân thủ bảo mật IaC](https://zenodo.org/records/8252990) | 9 mã người trong phần dùng được | 9 | Nine transcript texts and nine canonical author-prepared answer documents; mixed industry roles |

Cả ba dùng đúng một tệp mô hình và cùng hàm frameworkEvidenceStates trong lib/framework_rules.mjs. Có 21 ví dụ được chọn; TESEPS không được dùng để lấp vị trí bộ bảo mật thứ ba. Mã người được giữ theo namespace nguồn, không nối P1 của nghiên cứu này với P1 của nghiên cứu khác.

**Đây là áp dụng cùng bộ mã vào ba nguồn liên quan bảo mật, chưa phải kiểm chứng đầy đủ mọi quan hệ của Assal.** Dữ liệu mới không hỏi trực tiếp quá trình nội tâm hóa bảo mật, không đo vòng phản hồi theo thời gian. Không suy ra tính tự chủ chỉ từ câu “sẽ dùng công cụ”. Không lấy số ví dụ gán nhãn thành tỷ lệ toàn bộ người tham gia.

## Chín ví dụ có neo nguồn của IaC

| Mã / trang tài liệu trả lời | Diễn giải | Năng lực | Gắn kết | Tự chủ |
|---|---|---|---|---|
| IAC-E01 · P1 · tr. 2 | P1 chưa biết xử lý một số quy tắc tuân thủ cho dịch vụ đám mây. Đây là thiếu hiểu biết về nhiệm vụ được nêu, không phải điểm năng lực đo khách quan. | Có bằng chứng rào cản | Chưa xác lập | Chưa xác lập |
| IAC-E02 · P2 · tr. 3 | P2 đề xuất cộng đồng xây dựng plugin. Đề xuất có thư viện dùng chung chưa chứng minh cảm giác gắn kết đã trải nghiệm. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| IAC-E03 · P3 · tr. 4 | P3 cân nhắc dùng công cụ nếu đủ trưởng thành. Chấp nhận công cụ có điều kiện không đồng nghĩa tự nguyện nội tâm hóa giá trị bảo mật. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| IAC-E04 · P4 · tr. 3 | P4 nói nhóm biết mục tiêu bảo mật nhưng chưa biết cách triển khai hướng dẫn thành thay đổi kỹ thuật. | Có bằng chứng rào cản | Chưa xác lập | Chưa xác lập |
| IAC-E05 · P5 · tr. 2 | P5 đã hỏi người khác để tìm hiểu các thành phần Docker. Có trao đổi thông tin về kiến trúc, chưa đủ suy ra tăng cảm nhận năng lực hay gắn kết về bảo mật. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| IAC-E06 · P6 · tr. 3 | P6 không biết cách tổ chức xử lý vi phạm. Vì việc này có thể ngoài vai trò của người trả lời, không suy ra người đó thiếu năng lực bảo mật. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| IAC-E07 · P7 · tr. 4 | P7 hình dung chuyên gia bảo mật và người viết mã cùng làm quy tắc. Đây là cách phối hợp được đề xuất, chưa phải thay đổi gắn kết đã quan sát. | Chưa xác lập | Chưa xác lập | Chưa xác lập |
| IAC-E08 · P8 · tr. 3 | P8 mô tả có thể hỏi người đã làm hệ thống và được họ giải thích. Bằng chứng về hỗ trợ trong công việc kiến trúc; chưa chứng minh quan hệ dẫn tới tự chủ bảo mật. | Chưa xác lập | Có bằng chứng hỗ trợ | Chưa xác lập |
| IAC-E09 · P9 · tr. 2 | P9 kỳ vọng công cụ giúp nâng nhận thức. Không biến kỳ vọng sau xem video thành mức nhận thức đã tăng hoặc hành vi bảo mật đã thay đổi. | Chưa xác lập | Chưa xác lập | Chưa xác lập |

Các nhãn do trợ lý đề xuất và vẫn là dự thảo. Chưa có rà soát độc lập hoặc nhãn chuẩn tác giả cho Assal, không có accuracy/kappa tạo ra. “Chưa xác lập” chỉ nói đoạn được chọn chưa đủ chứng cứ; không phải người tham gia không có nhu cầu đó. Ví dụ về hỏi đồng nghiệp thuộc bối cảnh kiến trúc/tuân thủ, không tự chứng minh tăng gắn kết dẫn tới tự chủ bảo mật.

## Kết luận dùng trong báo cáo

“Em đã tìm thêm dữ liệu phỏng vấn công khai về tuân thủ trong triển khai phần mềm. Hiện em áp dụng cùng khung Assal trên ba nghiên cứu liên quan bảo mật, có kiểm tra nguồn và neo bằng chứng. Việc áp dụng cho thấy dữ liệu có thể đối chiếu khó khăn về kiến thức và hỗ trợ trong công việc, nhưng chưa đủ xác nhận toàn bộ quan hệ, đặc biệt tính tự chủ và các vòng phản hồi. Đây là kết quả về phạm vi áp dụng và giới hạn dữ liệu, không phải ba lần xác nhận toàn bộ mô hình.”

## Chạy và mở kết quả

Trong H:\DT039_BaoMat_QuocTrung_20261214: chạy npm.cmd run iac rồi npm.cmd start. Trang Dữ liệu kiểm chứng Assal có phần Ba nghiên cứu liên quan bảo mật. Kết quả: results/iac_checks.json và results/three_security_studies.csv. Nguồn: sources/iac/manifest.json và interviews.zip. Không có Python; chưa tạo Word/PPT.
