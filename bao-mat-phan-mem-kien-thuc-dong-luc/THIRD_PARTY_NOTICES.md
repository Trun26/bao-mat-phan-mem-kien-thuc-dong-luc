# Nguồn tài nguyên và giấy phép

Mã nguồn triển khai thuộc project của sinh viên Đào Quốc Trung. Các tài nguyên bên ngoài sau giữ tên tác giả, nguồn và điều kiện sử dụng gốc. Đây là bản dùng cho học tập, không cấp lại một giấy phép chung cho các tác phẩm bên ngoài.

| Tài nguyên | Tác giả / nguồn | Giấy phép và cách dùng |
| --- | --- | --- |
| Bài Assal; hình, bảng và các trích đoạn | Hala Assal, Srivathsan G Morkonda, Muhammad Zaid Arif, Sonia Chiasson. [DOI](https://doi.org/10.1093/cybsec/tyaf005), [PDF tác giả](https://perl.sce.carleton.ca/assets/pdfs/Assal2025JCyberSec.pdf). | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Lưu PDF, ảnh trích, bảng chép lại và mã hóa diễn giải có ghi nguồn; các phép tính mới do project thực hiện. |
| Code review | Larissa Braz, Alberto Bacchelli. [Bài báo](https://doi.org/10.1145/3540250.3549135), [dataset](https://doi.org/10.5281/zenodo.6969369). | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Trích xuất văn bản từ các PDF; giữ trang và mã nguồn. |
| Dependencies | Anna Makarudze, Blekinge Institute of Technology. [Dataset](https://doi.org/10.5281/zenodo.20576332). | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), xác nhận tại mục Rights của Zenodo ngày 20/12/2026. Copyright BTH vẫn được giữ. Một số manifest lịch sử trong project ghi thận trọng rằng chưa thấy giấy phép mở; thông tin mới này bổ sung cho bản ghi lịch sử, không đổi checksum hay lời trả lời gốc. |
| IaC | [Source Code and Interviews with Industry Experts Regarding Compliance Management of IaC-Based Deployments During Runtime](https://doi.org/10.5281/zenodo.8252990). Tên tác giả đầy đủ trong metadata nguồn. | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Dùng phi thương mại; giữ nguồn, phân biệt transcript và bản trả lời tổng hợp. |
| Psychological safety | Beatriz Silva de Santana. [Dataset](https://doi.org/10.5281/zenodo.18483236). | CC BY 4.0; chỉ là nguồn bối cảnh trong phần phụ, không thêm vào ba nguồn bảo mật chính. |
| Russo 2024 và Russo confirmatory | [DOI 10.5281/zenodo.10778925](https://doi.org/10.5281/zenodo.10778925), [DOI 10.5281/zenodo.7298506](https://doi.org/10.5281/zenodo.7298506). | CC BY 4.0. Với 7298506, xác nhận thêm bằng rightsList của DataCite ngày 20/12/2026; thông tin manifest lịch sử thận trọng được giữ. Các tệp trích chỉ giữ biến số đã nêu trong manifest. |
| Game-based learning | [Dataset](https://doi.org/10.5281/zenodo.17405933). | CC BY 4.0 được ghi trong README của gói gốc. |
| Mobile security survey | [Dataset 13348080](https://doi.org/10.5281/zenodo.13348080). | Giữ LICENSE.txt và README.md gốc trong data/external/mobile2024/package/Artifacts/. |

Hình chụp giao diện của project, sơ đồ quy trình và biểu đồ C/R/A trong assets/report được tạo từ chương trình và số liệu đã nêu; ảnh và bảng lấy từ bài báo giữ công trạng Assal và cộng sự. File nguồn tạo biểu đồ và bảng số được lưu cạnh hình. Các trường hợp chưa rõ giấy phép nằm trong docs/OPTIONAL_INPUTS.md và không được công khai dữ liệu dòng.

Các thư viện npm có giấy phép riêng trong gói tương ứng; package-lock.json khóa phiên bản để cài lại bằng npm ci.

Chứng cứ giấy phép mới nhất: [source_licenses_verified.json](docs/source_licenses_verified.json). Các manifest Framework, Full Review và Russo confirmatory đã cập nhật giấy phép theo metadata chính thức; các checksum và dữ liệu phản hồi gốc không đổi. [publication_audit.json](docs/publication_audit.json) xác nhận không track các đầu vào phụ chưa rõ giấy phép.
