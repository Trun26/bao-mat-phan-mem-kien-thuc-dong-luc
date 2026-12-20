# Kết quả tìm thêm dữ liệu cho Assal

Ngày kiểm tra: 15/12/2026. Bài gốc: [Assal và cộng sự, DOI 10.1093/cybsec/tyaf005](https://doi.org/10.1093/cybsec/tyaf005).

## Kết luận hiện tại

Đã bổ sung hồ sơ sàng lọc, ma trận phần có/phần thiếu và kiểm tra tệp nguồn cho 13 nguồn ưu tiên. Chưa có đủ ba bộ để kiểm chứng toàn bộ mô hình Assal. Đây không phải kết luận rằng trên thế giới không tồn tại dữ liệu phù hợp: đây là tình trạng các nguồn đã kiểm tra và các tệp thực sự lấy được.

Chương trình đã có các phân tích chạy được. Không có phép biến đổi CSV hay thuật toán nào bổ sung hợp lệ câu trả lời mà nghiên cứu không thu thập. Không dùng số lượng tệp, số đợt đo, nhóm can thiệp hoặc ba lượt chạy để thay số nghiên cứu độc lập.

## Cần hiểu đúng loại dữ liệu

Assal dùng phỏng vấn và phân tích định tính. Để áp dụng cùng khung lên nghiên cứu khác, có thể dùng transcript hoặc phản hồi định tính đủ ngữ cảnh, mã hóa theo định nghĩa rõ ràng, lưu neo nguồn và cả bằng chứng trái chiều. Không bắt buộc phải biến ba nhu cầu tâm lý thành ba cột Likert.

Nếu dùng khảo sát để mở rộng định lượng, cần kiểm tra câu hỏi, cách tính điểm, bối cảnh và quan hệ giữa các biến. Cảm nhận năng lực khác điểm kiểm tra kiến thức; sự gắn kết khác hỗ trợ tổ chức nói chung; thỏa mãn nhu cầu tự chủ khác kiểu điều chỉnh động lực. Không gọi một phép hồi quy tự viết là mô hình số gốc Assal.

Mã hóa trích đoạn là bước áp dụng khung, chưa đủ xác nhận toàn bộ các quan hệ. Dữ liệu cắt ngang hoặc trích đoạn chọn lọc không chứng minh các vòng phản hồi theo thời gian. Tái mã hóa chính nghiên cứu gốc còn cần vật liệu của chính Assal; bộ bên ngoài không thay thế chúng.

## Nguồn mới đã kiểm tra

| Nguồn | Tệp/bằng chứng đã lấy được | Phần dùng được và phần còn thiếu |
|---|---|---|
| [Pande & Pant, học bảo mật qua trò chơi](https://doi.org/10.1177/00472395261452397) · [kho dữ liệu](https://zenodo.org/records/17405933) | Đã nhận ZIP bạn tải, khớp MD5; đã tính lại 1.071 dòng và đối chiếu Excel/CSV. | Có 8 câu trải nghiệm và điểm kiểm tra; thiếu gắn kết/tự chủ. Alpha 0,031129, mã người và nhóm gốc trống. Không có phép nối khảo sát–log. 11/12 chỉ số khớp bảng ZIP; Cohen_d khớp dạng hiệu chỉnh Hedges g, số liệu khác tóm tắt bài xuất bản. Xem docs/Du_lieu_GBL_da_tai.md. |
| [Reittinger và cộng sự, động lực bảo mật trong tổ chức](https://epub.uni-regensburg.de/79373/) · DOI 10.1108/ICS-02-2025-0046 | Đã tải PDF 18 trang, trích văn bản có neo trang và kiểm tra SHA-256. Bộ câu hỏi ở [GitHub](https://github.com/employee-motivation/questionnaire). | Bài dùng 18 cuộc phỏng vấn, phân tích năng lực/gắn kết/tự chủ cùng thưởng và nudges. Chưa có tập transcript; câu hỏi không phải câu trả lời. Đối tượng gồm quản lý/chuyên gia/nhân viên, chưa phải mẫu lập trình viên tương đương Assal. |
| [Luận án Alzahrani](https://theses.gla.ac.uk/75140/) · DOI 10.5525/gla.thesis.75140 | Hồ sơ luận án, không có dữ liệu được truy cập. | Hồ sơ ghi embargo đến 30/10/2027. Không lấy abstract hoặc bảng mô tả thay dữ liệu cá nhân. |
| [Benbenisty và cộng sự, khí hậu bảo mật](https://www.mdpi.com/2076-3417/16/8/3618) · DOI 10.3390/app16083618 | Đã kiểm tra bài và liên kết Zenodo 14190441. | Liên kết kho trả Page not found, DataCite trả 404 trong lần kiểm tra. Chưa lấy được tệp, chưa xác nhận đủ các thành phần. Không suy ra dữ liệu không tồn tại. |
| [Salin & Gkougkaras, đầu tư đào tạo bảo mật](https://www.mdpi.com/2674-113x/4/4/25) · DOI 10.3390/software4040025 | Bài báo và bảng hỏi/phương pháp công bố. | Data Availability ghi dữ liệu được cấp theo yêu cầu. Chưa có câu trả lời từng người. |

Gói luận án Ryan ở kho Cork đã tải được nhưng là nguồn LaTeX/Bib/hình của luận án; không phát hiện ma trận phản hồi hay tập transcript trong danh sách tệp đã kiểm tra. Không đếm luận án và khảo sát Ryan đang có thành hai mẫu độc lập.

## Những bộ hiện có vẫn dùng được

- **Review code và thư viện nguồn mở:** hai corpus liên quan bảo mật phần mềm; đã kiểm tra dữ liệu và ví dụ có neo nguồn. Nhãn Assal còn là dự thảo, chưa mã hóa đầy đủ hay có rà soát độc lập. Có thể tiếp tục phân tích định tính trong phạm vi thực tế này.
- **TESEPS:** bối cảnh an toàn tâm lý của nhóm phần mềm. Không đổi tên thành dữ liệu thực hành bảo mật để đủ ba bộ.
- **Hai mẫu Russo:** phân tích các nhu cầu của lập trình viên và thử nghiệm dự đoán từng phần. Thiếu tiếp nhận bảo mật; không thay thế ba kiểm chứng bảo mật.
- **Keller:** có dữ liệu động lực/đào tạo bảo mật; thiếu thang nhu cầu trực tiếp. Giữ từng nghiên cứu và từng loại đầu ra riêng.

Các đối chiếu đã tính và sai khác với bài gốc được giữ trong tài liệu kết quả trước đó; đợt tìm mới không tạo thêm kết quả thực nghiệm từ các nguồn chưa tải được.

## Cách kiểm tra trên máy

Mở terminal trong `H:\DT039_BaoMat_QuocTrung_20261214`:

```powershell
npm.cmd run sources:check
npm.cmd run verify
npm.cmd start
```

Trang `http://127.0.0.1:3039` → **Dữ liệu kiểm chứng Assal** có ma trận nguồn mới. Nếu server đang chạy từ trước, dừng đúng terminal đó bằng Ctrl+C rồi chạy lại để nạp mã mới.

- `results/source_eligibility.json`: hồ sơ, căn cứ nguồn và kết luận tương thích.
- `results/source_eligibility.csv`: bảng cột có thể mở bằng Excel.
- `sources/eligibility/registry.json`: cấu hình kiểm tra và SHA-256 tệp thực tế.
- `sources/eligibility/reittinger2025.pdf`: bài liên quan mới; là tài liệu tham khảo, không phải tập phỏng vấn.
- `results/research_readiness.json`: phân biệt phần chạy được và phần chưa đáp ứng yêu cầu nghiên cứu.

## Điều kiện để chốt ba kiểm chứng

1. Có ba nguồn độc lập, được phép dùng, chứa bằng chứng đủ cho cùng phạm vi phân tích đã công bố trước. Nếu khác đối tượng Assal phải ghi rõ là kiểm tra khả năng chuyển sang bối cảnh khác.
2. Với định tính: mã hóa corpus đủ ngữ cảnh, lưu trường hợp không phù hợp và rà soát quyết định mã hóa; không lấy vài câu trích đã chọn để tuyên bố bao phủ toàn bộ mô hình.
3. Với định lượng: kiểm tra thang đo, thiếu dữ liệu và tính tương đương, phân tích cùng đặc tả trên từng bộ; không bù biến bằng cách ghép người không liên quan.
4. Chỉ báo quan hệ, kết quả hay khả năng lặp lại có bằng chứng thực tế. Không công bố kiểm chứng nhân quả/vòng phản hồi nếu thiết kế không cho phép.

Bản nháp xin dữ liệu nằm trong `docs/Xin_du_lieu_mo_hinh_Assal.md`; chưa gửi tới ai. Việc chưa nhận được dữ liệu là giới hạn hiện tại, không được chuyển thành trạng thái hoàn thành bằng sửa nhãn trong phần mềm. Chưa tạo thêm Word hoặc PowerPoint.

## Gói IaC đã tải tiếp

Đã nhận repository - anonymized.zip, đúng MD5 của Zenodo 8252990. Có chín transcript được kiểm tra tệp và chín tài liệu trả lời chuẩn đã đọc. Nay có ba nghiên cứu liên quan bảo mật để đối chiếu cùng bộ mã; 21 ví dụ vẫn là nhãn dự thảo, chưa xác nhận toàn bộ mô hình. Xem Ba_nguon_bao_mat_ap_dung_Assal.md và results/three_security_studies.csv.
