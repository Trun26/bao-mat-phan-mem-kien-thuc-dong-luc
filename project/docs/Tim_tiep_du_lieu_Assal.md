# Kết quả tìm tiếp dữ liệu cho bài Assal

Kiểm tra ngày 14/12/2026. Bài gốc vẫn là [Assal và cộng sự, 2025 — Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

**Kết quả tìm tiếp: chưa lấy được ba bộ có đủ dữ liệu tương thích để kiểm chứng toàn bộ mô hình.** Đã bổ sung so sánh dự đoán từng phần trên hai mẫu nhu cầu đã tải, xem [kết quả mới](Ket_qua_doi_chieu_Assal.md). Không đổi tên biến để làm như đã đủ và không thay bài gốc. Theo lựa chọn của sinh viên, ưu tiên nguồn thứ cấp công khai; không đặt yêu cầu tuyển người khảo sát.

## Nguồn mới có dữ liệu mở nhưng khác nghĩa của biến

[Yang, Singh và Johnston — Open Data](https://aisel.aisnet.org/trr/vol6/iss1/12/), DOI dữ liệu [10.17705/1atrr.00055](https://doi.org/10.17705/1atrr.00055), gắn với bài nghiên cứu DOI [10.17705/1atrr.00053](https://doi.org/10.17705/1atrr.00053).

Trang dữ liệu công bố ba tệp PMT_CLEAN (157 người), SDT_CLEAN (156), INTEGRATED_CLEAN (153). Đây là số được tác giả báo cáo, chưa phải số kiểm đếm từ tệp tải. Trang giới thiệu truy cập được; liên kết ZIP trả HTTP 403 kèm trang xác minh trình duyệt, nên chưa đọc được tệp gốc và chưa tính kết quả nào từ nguồn này.

Đối chiếu phương pháp và bảng hỏi ở [bài nghiên cứu, mục 3.2 và Phụ lục A, trang 16–17](https://fileserver-az.core.ac.uk/download/pdf/351022310.pdf) cho thấy:

| Biến | Nghĩa trong nguồn mới | Khác với Assal ở đâu? |
|---|---|---|
| Competence | Cảm nhận học về công cụ | Khác năng lực bảo mật khi viết mã |
| Autonomy | Lựa chọn cài công cụ | Khác quá trình tiếp nhận bảo mật |
| Relatedness | Gắn bó với dữ liệu cá nhân | **Khác gắn kết với đồng nghiệp** |
| Đầu ra | Ý định cài công cụ | Chưa phải thực hành bảo mật |

Do đó, dù tệp có các tên AUTO/COMP/REL, không được gán chúng thành đúng các biến Assal. Ba điều kiện thực nghiệm cũng không tự động tạo thành ba nghiên cứu tái lập độc lập. Phương pháp còn cho biết các nhóm nhận những bộ câu hỏi khác nhau, nên không giả định cả ba tệp đều có đủ biến.

Nguồn này có thể phục vụ một mở rộng về tiếp nhận công cụ bảo mật nếu nêu rõ phạm vi; hiện **không chọn làm dữ liệu kiểm chứng toàn bộ Assal**. Khác biệt nội dung câu hỏi là lý do chính, ngoài trở ngại tải tệp.

## Các nguồn gần nội dung nhưng chưa cung cấp dữ liệu cần thiết đã kiểm tra

| Nguồn | Điều đã kiểm tra | Phần vẫn thiếu |
|---|---|---|
| [Davis, Agrawal và Guo — DOI 10.1080/0960085X.2021.1927866](https://doi.org/10.1080/0960085X.2021.1927866) | Nghiên cứu cam kết và ý định bảo mật ở người dùng doanh nghiệp; dùng các biến năng lực CNTT, trao đổi với bộ phận IS và kiểm soát hành vi cảm nhận | Chưa lấy được dữ liệu từng người; các phép đo thay thế chưa được xác nhận tương đương ba thành phần Assal |
| [Kam và cộng sự — DOI 10.1016/j.cose.2020.101875](https://doi.org/10.1016/j.cose.2020.101875) | Có bối cảnh học bảo mật và các yếu tố năng lực, tự chủ, ý nghĩa nhiệm vụ, flow, động lực | Chưa xác nhận được phép đo gắn kết trong nhóm tương thích; chưa lấy được tệp câu trả lời từng người |
| [Krause và cộng sự — USENIX Security 2025](https://www.usenix.org/system/files/usenixsecurity25-krause.pdf) | 21 phỏng vấn lập trình viên về cập nhật mã mật mã; có [gói công cụ nghiên cứu](https://doi.org/10.6084/m9.figshare.25975120) | Tác giả nêu rõ không công bố transcript đầy đủ. Phiếu đồng ý, hướng dẫn phỏng vấn và codebook không thay thế câu trả lời của người tham gia |

Các nguồn này bổ sung căn cứ nghiên cứu; chưa được tính là dataset đầy đủ đã có trong dự án. Chưa tìm thấy tệp công khai qua những nguồn đã kiểm tra không có nghĩa là khẳng định dữ liệu không tồn tại ở bất cứ đâu.

## Dữ liệu nào mới đủ cho mục tiêu đang giữ?

Mục tiêu giữ nguyên: dựng lại nghiên cứu Assal và đối chiếu mô hình trên dữ liệu thật. Cần phân biệt ba mức:

1. **Tính lại số liệu công khai:** dùng các bảng đã công bố; phần này đã làm được nhưng không tái lập phỏng vấn đầy đủ.
2. **Đối chiếu một phần mô hình:** dữ liệu có câu hỏi tương thích cho từng thành phần và đầu ra trong cùng người trả lời. Chỉ kết luận trong phạm vi được đo; không gọi các cột trùng tên là tương đương.
3. **Kiểm chứng toàn bộ mô hình:** cần bằng chứng về học bảo mật, phối hợp/hỗ trợ trong nhóm, cảm nhận năng lực, sự gắn kết, động lực tự nguyện và thực hành bảo mật. Muốn kiểm tra các vòng phản hồi hoặc chiều tác động còn cần thông tin theo thời gian hay thiết kế phù hợp.

Phần định tính có thể dùng transcript độc lập được cấp quyền, áp dụng khung rõ ràng, kiểm tra các trường hợp trái với dự kiến và có rà soát mã hóa. Không tự biến trích dẫn chọn lọc của tác giả thành toàn bộ transcript hoặc nhãn chuẩn.

## Bước cần thực hiện để có phần dữ liệu còn thiếu

- **Ưu tiên xin nguồn gốc:** bản phỏng vấn đã khử định danh và bộ mã hóa từ nhóm Assal, nếu sự đồng ý của người tham gia cho phép. Xin dữ liệu giúp tái tính nghiên cứu gốc; nó vẫn chỉ là một mẫu, không tự đủ ba bộ.
- **Xin bộ Gangire:** tệp từng người × từng câu hỏi, bảng mã và điều kiện sử dụng. Sau khi nhận vẫn phải kiểm tra nội dung từng câu; cùng tên competence/relatedness/autonomy chưa đủ để chọn.
- **Với dữ liệu công khai:** chỉ chọn tệp từng người có câu hỏi và quyền sử dụng phù hợp. Hiện chưa tìm được đủ ba mẫu tương thích. Không thay transcript bằng bảng trung bình, chia một mẫu thành ba bộ hay tạo câu trả lời giả. Chưa gửi yêu cầu dữ liệu cho ai.

Đây là các điều kiện còn thiếu thật sự. Không có bước chạy thêm code nào có thể tạo ra các câu trả lời chưa thu thập hoặc thay thế quyền truy cập dữ liệu.

Bản nháp liên hệ tác giả đã chuẩn bị ở [Xin_du_lieu_mo_hinh_Assal.md](Xin_du_lieu_mo_hinh_Assal.md); **chưa gửi cho ai**. Nhật ký nguồn và quyết định ở `sources/sdt/search_followup.json`.

## Hai nguồn kiểm tra bổ sung

| Nguồn | Dữ liệu đã xác nhận | Quyết định |
|---|---|---|
| [Kam và cộng sự, That's interesting, DOI 10.1111/isj.12374](https://onlinelibrary.wiley.com/doi/10.1111/isj.12374) | Trang nhà xuất bản có Data Availability Statement: tác giả cung cấp dữ liệu theo yêu cầu hợp lý. Có bối cảnh năng lực, tự chủ, gắn kết và học bảo mật; chưa tải được phản hồi từng người | Nguồn gần hướng nghiên cứu; chưa được tính là bộ dữ liệu công khai đã có |
| [Alahmari và cộng sự, DOI 10.1007/s10257-022-00575-2](https://strathprints.strath.ac.uk/82763/) | Bản thảo ở kho trường, nghiên cứu can thiệp chia sẻ kiến thức bảo mật; công bố 128 người. Chưa thu được tệp từng người từ bản ghi đã kiểm tra | Kế thừa thiết kế can thiệp, chưa dùng như bộ thứ ba kiểm chứng Assal |

Không tìm thấy tệp công khai qua các bản ghi đã kiểm tra không có nghĩa là khẳng định dữ liệu không tồn tại ở nơi khác. Tình trạng này được giữ rõ trên trang Dữ liệu kiểm chứng Assal.

## Cập nhật: đã lấy thêm dữ liệu đào tạo bảo mật

Đã tải hai tệp OSF thuộc một nghiên cứu mới, 184 dòng mỗi tệp. SJT sau lọc còn 154 người (70/84), khớp mẫu công bố; 402 tổng điểm khớp tổng thành phần. Động lực có 184/127/91 người đủ thang qua ba đợt. Vẫn thiếu các thang nhu cầu để kiểm chứng toàn bộ Assal. Xem [dữ liệu mới](Du_lieu_dao_tao_bao_mat_moi.md). Chạy npm.cmd run training.
