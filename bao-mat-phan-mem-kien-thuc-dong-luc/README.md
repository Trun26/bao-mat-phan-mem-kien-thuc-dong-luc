# Bảo mật phần mềm trong thực tế kiến thức và động lực

Đồ án cá nhân môn **AN TOÀN BẢO MẬT HỆ THỐNG THÔNG TIN**.

- Sinh viên: Đào Quốc Trung — MSSV 1150080121.
- Giảng viên hướng dẫn: Phạm Trọng Huynh.
- Repository: https://github.com/Trun26/bao-mat-phan-mem-kien-thuc-dong-luc
- Bài báo gốc: Assal và cộng sự, [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Project thực hiện gì?

Dựng lại bốn bảng công khai của bài Assal và đối chiếu khung competence (cảm nhận năng lực), relatedness (sự gắn kết), autonomy (tính tự chủ) trên ba nguồn nghiên cứu thứ cấp liên quan bảo mật. Web trình bày kết quả, bằng chứng có vị trí nguồn và cho xuất các bảng CSV.

Bài Assal sử dụng phỏng vấn và Grounded Theory; mô hình là khung giải thích, không phải mô hình ML có checkpoint. Project chưa có bộ transcript đầy đủ của 13 người trong nghiên cứu gốc. Việc áp dụng ba nguồn thứ cấp là phân tích định tính khám phá, không phải xác nhận nhân quả hoặc đo độ chính xác ML.

## Mở trên Visual Studio Code và chạy

Cần **Node.js 24.x** và npm. Không cần Python hoặc Docker.

```powershell
git clone https://github.com/Trun26/bao-mat-phan-mem-kien-thuc-dong-luc.git
cd bao-mat-phan-mem-kien-thuc-dong-luc/bao-mat-phan-mem-kien-thuc-dong-luc
npm ci
npm run verify
npm start
```

Sau khi khởi động, dùng địa chỉ do chương trình in ra để xem giao diện và giữ terminal đang chạy. Ctrl+C hoặc đóng terminal sẽ dừng phần mềm. Trên Windows có thể nhấp đúp **CHAY_WEB.cmd** trong thư mục đã giải nén sau khi cài Node.js; lần dùng sau cần chạy tệp này lại.

## Chạy lại phần chính

| Lệnh | Nội dung |
| --- | --- |
| `npm run paper` | Tính lại các bảng công khai của Assal; giữ nguyên sai khác so với số đã công bố. |
| `npm run research` | Đọc toàn bộ 448 đơn vị văn bản trong phạm vi đã chọn của ba nguồn; đối chiếu bằng chứng và tổng hợp C/R/A. |
| `npm test` | 36 kiểm tra phần chính, quy tắc mã hóa, vị trí bằng chứng, phép tổng hợp và tính lặp lại. |
| `npm run verify` | Chạy paper, research, các kiểm tra phần chính; ghi results/submission_verification.json. |
| `npm start` | Mở phần mềm trên máy cá nhân. |

## Ba nguồn chính và kết quả

| Nguồn | Dữ liệu sử dụng | Nguồn công bố |
| --- | --- | --- |
| Bảo mật khi review code | Sáu bản phỏng vấn đọc được, 114 trang; bốn PDF còn lại không được đưa vào phân tích văn bản do lỗi trích xuất. | Braz & Bacchelli: [bài báo](https://doi.org/10.1145/3540250.3549135), [dataset](https://doi.org/10.5281/zenodo.6969369). |
| Thư viện nguồn mở | 296 ô trả lời Q8–Q24 thuộc 21 mã R; không tự ghép mã R với mã P trong bảng hồ sơ. | Anna Makarudze: [dataset](https://doi.org/10.5281/zenodo.20576332). |
| Tuân thủ triển khai IaC | Chín tài liệu trả lời tổng hợp do tác giả chuẩn bị, 38 trang; phân biệt với transcript thô. | [Dataset IaC](https://doi.org/10.5281/zenodo.8252990). |

Tổng phạm vi là **448 đơn vị văn bản**, **247 bản ghi bằng chứng**, 29 lượt đọc theo sổ mã hóa. Các mã người chỉ có ý nghĩa trong từng nguồn; không gộp thành mẫu huấn luyện. Ba lượt tính trên cùng dữ liệu chỉ kiểm tra tính lặp lại.

Kết quả chính: [bản tổng hợp](docs/Ket_qua_nghien_cuu_hoan_chinh.md), [bảng C/R/A](results/full_corpus_components.csv), [đánh giá quan hệ](results/full_corpus_relations.csv), [bằng chứng](results/full_corpus_evidence.csv), [sổ quyết định](results/full_corpus_decisions.csv). Các nhãn hiện do một trợ lý hỗ trợ mã hóa, chưa có người đánh giá độc lập hoặc nhãn chuẩn; không dùng các con số này để kết luận mô hình Assal đã được xác nhận đầy đủ.

## Các thư mục

| Thư mục | Nội dung |
| --- | --- |
| lib/, scripts/, tests/ | Mã nguồn phân tích và kiểm tra. |
| public/, server.mjs | Giao diện và máy chủ chạy trên localhost. |
| data/ | Bảng công khai, đặc tả mô hình, văn bản đã chuẩn hóa, sổ mã hóa. |
| sources/ | Tài nguyên gốc đã có quyền chia sẻ, DOI, nguồn tải và checksum. |
| results/ | Kết quả JSON/CSV để đối chiếu; các tệp lưu sẵn có ngày chạy trong nội dung. |
| assets/report/ | Bảy hình đã chèn trong báo cáo, sơ đồ và dữ liệu tạo biểu đồ. |
| docs/ | Bảng nghiên cứu liên quan, phương pháp, giới hạn, hướng dẫn demo và thông tin nguồn. |

## Các phân tích phụ từ giai đoạn khảo sát dữ liệu

Mã nguồn các phân tích OSF, động lực và khảo sát phụ vẫn được giữ để đối chiếu. Một số tệp phản hồi phụ chưa rõ quyền phân phối lại nên không đưa lên Public; danh sách, nguồn và cách khôi phục ở [docs/OPTIONAL_INPUTS.md](docs/OPTIONAL_INPUTS.md). Các tệp này không cần để chạy phần chính hoặc xem web; không thay bằng dữ liệu giả. Một số trang phụ của web dùng kết quả tổng hợp đã lưu từ lần phân tích trước.

`npm run verify:all` và `npm run test:all` chạy bộ kiểm tra rộng ban đầu và cần các đầu vào phụ. Bản đầy đủ tại máy sinh viên từng có 57 kiểm tra đạt; đó là số của bộ kiểm tra đầy đủ, không phải số kiểm tra mặc định của bản Public. Báo cáo kiểm tra mới ghi rõ phạm vi để tránh nhầm hai lần chạy.

## Ghi nguồn và điều kiện sử dụng

Đọc [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Tài liệu, dữ liệu và hình trích từ tác giả khác giữ giấy phép và công trạng gốc. IaC và bài Assal có điều kiện phi thương mại. Repository không đổi giấy phép các tài nguyên đó thành một giấy phép chung.
