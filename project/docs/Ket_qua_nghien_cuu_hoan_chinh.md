# Đối chiếu khung tiếp nhận bảo mật của Assal trên ba nguồn phản hồi công khai

Đào Quốc Trung · MSSV 1150080121 · 15/12/2026.

## 1. Bài toán và mục tiêu

Bài [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005) tìm hiểu cách người phát triển học bảo mật và lý do họ thực hiện hoặc chưa thực hiện bảo mật. Tác giả phân tích 13 cuộc phỏng vấn bằng Grounded Theory. Kết quả là các cách học, mã động lực và khung giải thích quá trình tiếp nhận bảo mật.

Đề tài giữ nguyên bài Assal, dựng lại phần công khai rồi áp dụng một đặc tả mã hóa thống nhất vào ba nghiên cứu có phản hồi liên quan bảo mật. Mục tiêu là xác định dữ liệu cung cấp được bằng chứng cho thành phần/cơ chế nào và kết luận phụ thuộc cách diễn giải đến mức nào. Đây là nghiên cứu thứ cấp; không đổi thành bài toán URL độc hại, không tạo phản hồi mới, không giả vờ có trọng số ML của Assal.

Hai câu hỏi của phần thực hiện:

1. Trong các phản hồi công khai, có bằng chứng tương thích với năng lực, gắn kết, tự chủ và những cơ chế mà Assal đề xuất không?
2. Kết quả thay đổi ra sao khi chỉ giữ tự thuật bảo mật trực tiếp, bỏ đại diện yếu và bỏ lần lượt một mã người trong nguồn?

## 2. Mô hình được kế thừa

- **Cảm nhận năng lực (competence):** hiểu biết, khả năng và sự tự tin liên quan xử lý bảo mật. Kiến thức tự thuật không phải bài kiểm tra kỹ năng hay điểm nhu cầu tâm lý đã xác nhận.
- **Sự gắn kết (relatedness):** cảm thấy được hỗ trợ và coi bảo mật là mục tiêu chung. Có đồng nghiệp hoặc công cụ không tự chứng minh cảm giác thuộc về; hỗ trợ công việc là bằng chứng cơ chế có giới hạn.
- **Tính tự chủ (autonomy):** tự nguyện coi trọng/thực hiện bảo mật vì giá trị, trách nhiệm hay sự thích thú. Không đồng nhất thích công cụ, thích giao diện hoặc chỉ thực hiện một thao tác với tự chủ.

Assal mô tả các vòng học/nhận thức–coi trọng bảo mật và hợp tác/gắn kết–cam kết bảo mật. Phần thực hiện đối chiếu bốn quan hệ C→A, R→A, A→C và A→R. Với A→C và A→R, lời kể tìm hiểu/hợp tác thêm mới là minh họa bước hoạt động; không chứng minh điểm năng lực/gắn kết đã tăng.

Bộ mã v2 do trợ lý hỗ trợ đặc tả cho dữ liệu thứ cấp, giữ ba thành phần gốc và thêm mã về hoạt động học/ngữ cảnh. Đây không phải mã hoặc nhãn chuẩn do tác giả phát hành. Bộ mã, định nghĩa và điều kiện không suy diễn nằm trong data/full_review/model.json. Bộ mã được chỉnh trong lúc đọc, không đăng ký trước và không được tối ưu bằng kết quả dự đoán.

## 3. Phần đã dựng lại từ bài gốc

Đã biểu diễn/đối chiếu bốn bảng công bố. Bảng 1 có 13 người, tổng kinh nghiệm 122 năm, trung vị 8; trung bình tính từ các dòng là 9,384615 so với mô tả 9,35, chênh khoảng 0,034615 năm. Giữ nguyên sai khác, chưa kết luận nguyên nhân.

Bảng 2 có 12 hoạt động học và các đặc điểm được trình bày lại. Bảng B1 cho số mã người phân biệt theo kiểu học 7/10/11; các nhóm có người trùng nên không cộng thành cỡ mẫu. P11 lặp trong một hoạt động được giữ ở bản chép và chỉ bỏ trùng đúng phép đếm cặp. Bảng C1 có 21 mã, không phải 21 người và không cung cấp tần suất để tự tạo tỷ lệ người theo mã.

Đây là dựng lại vật liệu công bố, không tái thực hiện toàn bộ mã hóa phỏng vấn gốc. Transcript gốc đầy đủ và checkpoint ML không có trong những vật liệu thu được.

## 4. Dữ liệu và phạm vi đưa vào

| Nguồn | Phần đưa vào | Đơn vị rà soát | Quyết định quan trọng |
|---|---|---:|---|
| [Braz & Bacchelli, review code](https://zenodo.org/records/6969369) · bài DOI 10.1145/3540250.3549135 | Sáu bản transcript CR5–CR10 đọc được | 114 trang | Bốn PDF CR1–CR4 lỗi mã hóa font, giữ tệp nhưng loại khỏi mã hóa văn bản |
| [Makarudze, thư viện nguồn mở](https://zenodo.org/records/20576332) | Mọi ô trả lời không trống của Q8–Q24, 21 mã R | 296 ô | 61 ô thiếu không chuyển thành câu trả lời âm; bảng phân tích do tác giả chuẩn bị không giả là transcript nguyên văn |
| [Falazi và cộng sự, tuân thủ IaC](https://zenodo.org/records/8252990) | Chín tài liệu trả lời chuẩn P1–P9 | 38 trang | Dùng toàn bộ biểu diễn đã chọn; không gọi là đã mã hóa hết transcript thô. Bản P2 trùng không tạo thêm người, P9 là bản dịch của nguồn |

Tổng cộng **448 đơn vị đã được đọc và ghi quyết định**. 100% bao phủ chỉ áp dụng cho phạm vi trên, không phải toàn bộ mọi vật liệu gốc của ba nghiên cứu. Ba đơn vị là trang/cell khác độ dài, không so tổng lượt mã như tỷ lệ phổ biến. Mã R1/P1 giữa nguồn không được nối; 36 mã trong các nguồn không phải 36 danh tính được xác minh độc lập. Nguồn được chọn vì phản hồi truy cập được, không phải mẫu tổng quan tài liệu có tính đại diện.

Nguồn review code CC BY 4.0; IaC CC BY-NC 4.0. Tệp thư viện mang copyright BTH, không tự suy ra giấy phép phân phối mở. Manifest và nguồn giữ tại sources/full_review/manifest.json; chương trình chỉ phục vụ trên localhost.

## 5. Phương pháp thực hiện

1. Đối chiếu tệp nguồn bằng checksum; khớp từng trang/ô với văn bản được mã hóa. Với transcript review code, bỏ số dòng lề và tiêu đề kỹ thuật để đọc; vẫn giữ nguyên tệp nguồn. Các giá trị số độc lập của IaC được giữ, không biến mức đồng ý công cụ thành điểm nhu cầu.
2. Đọc liên tục 29 lô, bao trọn 448 đơn vị. Phân biệt lời người tham gia với người phỏng vấn, mã lề và ghi chú của tác giả. Mỗi đơn vị có trạng thái đã rà soát, kể cả không có mã được gán.
3. Ghi **247 bản ghi bằng chứng**: mã, đoạn neo, loại phát biểu, diễn giải và nguồn. Một đơn vị có thể có nhiều mã, nên 247 không phải 247 người hay 247 quan sát độc lập.
4. Áp dụng cùng bộ mã v2 và cùng hàm frameworkEvidenceStates cho ba corpus. Không dùng bộ lọc từ khóa để tự suy ra nhu cầu. Chương trình tổng hợp quyết định diễn giải đã lưu, không tự chẩn đoán tâm lý.
5. So sánh hai phạm vi trên **cùng 448 đơn vị và cùng mẫu nguồn**. Phạm vi rộng giữ mọi bằng chứng có phân loại. Phạm vi chặt chỉ giữ self_report và loại task_ease_proxy/task_ability_proxy; giả định, ý định có điều kiện, đề xuất, kiến trúc gián tiếp và mô tả tổ chức không được tự đổi thành trải nghiệm cá nhân đã xảy ra.
6. Bỏ lần lượt một mã người trong từng nguồn và tính lại. Lặp tính ba lần với cùng mã hóa, so hash. Đây là kiểm tra độ nhạy và tính xác định của chương trình, không phải ba thí nghiệm độc lập hoặc độ đồng thuận giữa người mã hóa.

**Người mã hóa:** một trợ lý, có diễn giải khám phá; chưa có người mã hóa độc lập. Không gắn nhãn chuẩn tác giả, không báo kappa hay accuracy. Kiểm tra neo tồn tại không xác nhận diễn giải ngữ nghĩa đúng. Đây là giới hạn phương pháp của kết quả đã thực hiện.

## 6. Kết quả ba thành phần

Bảng dùng phạm vi chặt. Đơn vị đếm là mã người trong từng nguồn có ít nhất một bằng chứng được mã hóa, **không phải điểm nhu cầu hoặc tỷ lệ trong cộng đồng lập trình viên**. Có hỗ trợ và có rào cản có thể cùng một mã; cột Có cả hai ghi phần trùng đó.

| Nguồn | Thành phần | Mã người trong nguồn | Có hỗ trợ | Có rào cản | Có cả hai | Chưa xác lập |
|---|---|---:|---:|---:|---:|---:|
| Review code và bảo mật | Cảm nhận năng lực | 6 | 3 | 6 | 3 | 0 |
| Review code và bảo mật | Sự gắn kết | 6 | 2 | 0 | 0 | 4 |
| Review code và bảo mật | Tính tự chủ | 6 | 4 | 0 | 0 | 2 |
| Thư viện nguồn mở | Cảm nhận năng lực | 21 | 7 | 10 | 3 | 7 |
| Thư viện nguồn mở | Sự gắn kết | 21 | 11 | 1 | 1 | 10 |
| Thư viện nguồn mở | Tính tự chủ | 21 | 9 | 0 | 0 | 12 |
| Tuân thủ bảo mật IaC | Cảm nhận năng lực | 9 | 0 | 2 | 0 | 7 |
| Tuân thủ bảo mật IaC | Sự gắn kết | 9 | 0 | 0 | 0 | 9 |
| Tuân thủ bảo mật IaC | Tính tự chủ | 9 | 0 | 0 | 0 | 9 |

Review code có người biết xử lý một số lỗi đơn giản nhưng đồng thời thừa nhận không đủ chuyên môn với lỗi phức tạp; không ép hai phát biểu thành một mức năng lực duy nhất. Bằng chứng giá trị bảo vệ người dùng/cách làm tốt và mục tiêu nhóm xuất hiện khi đọc rộng hơn sáu ví dụ ban đầu.

Nguồn thư viện có cả hỗ trợ từ cộng đồng, giá trị trách nhiệm/an toàn và khó khăn cập nhật. Nhiều đoạn chỉ nói công cụ, quy trình hoặc chưa quen một thuật ngữ, nên không tự gán thành năng lực tâm lý.

IaC có rào cản hiểu cách triển khai tuân thủ nhưng đa số câu hỏi nhằm đánh giá công cụ sau hướng dẫn. Khi loại sở thích công cụ, kiến trúc chung và đại diện yếu, lượt mã hóa này không tìm được bằng chứng gắn kết/tự chủ bảo mật trực tiếp. **Đó là một kết quả của phép đối chiếu đã thực hiện**, không phải một ô bị bỏ chạy; cũng không có nghĩa người tham gia không có các nhu cầu đó.

## 7. Kết quả bốn quan hệ

Đã đối chiếu đủ **12 cặp nguồn–quan hệ**. Câu chuyện được gán mã là cách diễn giải tự thuật, không phải hệ số của mô hình huấn luyện. Đồng xuất hiện C/R/A trong một trang/ô không chứng minh hướng tác động.

| Nguồn | Quan hệ | Đơn vị có câu chuyện được đánh dấu | Đơn vị đồng xuất hiện thành phần | Kết quả |
|---|---|---:|---:|---|
| Review code và bảo mật | Cảm nhận năng lực → Tính tự chủ | 0 | 2 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Review code và bảo mật | Sự gắn kết → Tính tự chủ | 0 | 1 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Review code và bảo mật | Tính tự chủ → Cảm nhận năng lực | 0 | 2 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Review code và bảo mật | Tính tự chủ → Sự gắn kết | 0 | 1 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Thư viện nguồn mở | Cảm nhận năng lực → Tính tự chủ | 4 | 5 | Có minh họa cơ chế |
| Thư viện nguồn mở | Sự gắn kết → Tính tự chủ | 0 | 1 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Thư viện nguồn mở | Tính tự chủ → Cảm nhận năng lực | 2 | 5 | Có minh họa cơ chế |
| Thư viện nguồn mở | Tính tự chủ → Sự gắn kết | 0 | 1 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Tuân thủ bảo mật IaC | Cảm nhận năng lực → Tính tự chủ | 0 | 0 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Tuân thủ bảo mật IaC | Sự gắn kết → Tính tự chủ | 0 | 0 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Tuân thủ bảo mật IaC | Tính tự chủ → Cảm nhận năng lực | 0 | 0 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |
| Tuân thủ bảo mật IaC | Tính tự chủ → Sự gắn kết | 0 | 0 | Chưa tìm được minh họa trực tiếp trong lần mã hóa |

Ví dụ R19 kể hiểu biết về tấn công tăng và vì quan tâm cả máy cá nhân nên thận trọng, tìm hiểu phiên bản trước khi cài. R4 kể thay đổi cách hiểu rủi ro rồi đọc kỹ phụ thuộc hơn. Các ví dụ tương thích một phần cơ chế hiểu biết–coi trọng–tìm hiểu tiếp của Assal. Chưa có đo lường trước/sau, đối chứng hoặc rà soát độc lập để xác nhận tác động và vòng phản hồi.

Chưa tìm được minh họa trực tiếp R→A trong lượt mã hóa này không phải kết luận bác bỏ quan hệ. Các bộ câu hỏi không được thiết kế đồng nhất để kiểm tra khung Assal, nên khả năng khơi gợi bằng chứng khác nhau.

## 8. Độ nhạy, ngoại lệ và lỗi diễn giải cần tránh

Tệp kết quả có hai phạm vi và khoảng số mã còn bằng chứng khi bỏ từng mã người. Việc loại ý định/kiến trúc/đại diện nhiệm vụ làm thay đổi một số số đếm; không báo kết quả thuận lợi nhất như kết quả duy nhất. Không gộp các nguồn để làm lớn cỡ mẫu, không chia ngẫu nhiên trang của cùng người thành mẫu kiểm thử độc lập.

Giữ cả trường hợp không thuận: R6 nói thích vá lỗi nhưng cũng cho rằng mã mở ít bị tấn công; sự thích thú không bảo đảm mọi niềm tin nguy cơ đúng. R10 quan tâm bảo mật nhưng góp ý bị từ chối và thiếu người review. R11 kể có lúc bỏ cảnh báo vì bận/không còn quan tâm dự án. Một số người biết rủi ro nhưng không có quyền sửa hoặc không thể đổi thư viện do deadline/tương thích. Đây là điều kiện giới hạn cách áp dụng khung, không phải lý do xóa câu trả lời hoặc giả một tác động tích cực.

Không có nhãn độc lập và phép đo hành vi khách quan để tính accuracy, không tạo hệ số tác động nhân quả từ số đoạn được gán mã. Các thí nghiệm định lượng OSF/Russo/GBL vẫn là phần bổ trợ riêng; không đổi tên chúng thành checkpoint hoặc kết quả tái lập Assal.

## 9. Kết luận và đóng góp của đề tài

Đã dựng vật liệu công khai của bài gốc, hoàn tất một lượt rà soát/mã hóa đơn trên toàn bộ phạm vi văn bản đưa vào của ba nghiên cứu, đối chiếu bốn quan hệ, kiểm tra độ nhạy và xây web truy nguồn/xuất bảng. Đóng góp triển khai là một quy trình minh bạch từ văn bản đến kết quả; đóng góp phân tích là chỉ ra phần nào có bằng chứng tương thích và phần nào không quan sát được từ dữ liệu thứ cấp.

Kết quả không phải ba lần xác nhận toàn bộ mô hình, không tái tạo Grounded Theory từ transcript gốc, và chưa có đánh giá nhân quả. Không có checkpoint ML của Assal để chạy nguyên xi; tiêu chí ML/SOTA trong ví dụ video không được giả hoàn thành bằng đổi tên bộ mã. Mức chấp nhận cách triển khai định tính theo yêu cầu học phần do giảng viên đánh giá; chương trình không tự cấp xác nhận đạt học phần.

## 10. Giới hạn và hướng mở rộng có căn cứ

Các giới hạn chính: một lượt mã hóa có trợ lý hỗ trợ; mất bốn transcript do trích xuất; dùng biểu diễn câu trả lời do tác giả chuẩn bị ở hai nguồn; nguồn/câu hỏi/độ dài khác nhau; chỉ tự thuật; chưa kiểm tra độc lập bản dịch; chưa có chuỗi đo đủ nhu cầu–hành vi theo thời gian.

Hướng mở rộng phù hợp là kiểm tra mã hóa với một người đọc độc lập, lấy thêm nguồn phỏng vấn có câu hỏi trực tiếp về ba thành phần hoặc dữ liệu theo thời gian được cấp quyền, rồi so sánh lại bằng cùng quy tắc. Nếu dùng Kaggle hoặc bộ số khác, phải kiểm tra câu hỏi, từ điển biến và đầu ra trước: dataset lỗ hổng mã nguồn hoặc nhận diện URL không tự kiểm chứng động lực người phát triển. Không giả rằng một nguồn sẽ có đủ cột chỉ vì tên có security.

Những hướng này là phát triển thêm hoặc cải thiện độ tin cậy của kết quả đã làm, không được ghi như đã thu thập hay chạy xong.

## 11. Tệp và lệnh tái chạy

    npm.cmd run paper
    npm.cmd run research
    npm.cmd run verify
    npm.cmd start

Kết quả chính: results/full_corpus_review.json. Các bảng xuất: full_corpus_coverage.csv, full_corpus_decisions.csv, full_corpus_evidence.csv, full_corpus_components.csv, full_corpus_relations.csv trong results. Dữ liệu mã hóa: data/full_review. Hàm tổng hợp: lib/full_corpus.mjs và lib/framework_rules.mjs.

Web: http://127.0.0.1:3039/#corpus-review. Báo cáo nói/demo: docs/Huong_dan_demo.md. Mười bài và khoảng trống/kế thừa: results/literature_verified.csv. Chưa tạo Word hoặc PowerPoint mới theo yêu cầu sinh viên.
