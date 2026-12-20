# Đầu vào phụ không phân phối lại

Ba nguồn chính của nghiên cứu Assal đã có trong repository. Những tệp sau chỉ phục vụ các phân tích phụ; giấy phép chia sẻ lại chưa được xác nhận trong metadata đã kiểm tra.

| Tệp | Nguồn |
| --- | --- |
| data/raw/DSQ_For_Analysis.xlsx | https://osf.io/download/rn4xz/ |
| data/raw/zenodo_pilot.csv | See docs/Bao_cao_ket_qua.md for the auxiliary pilot source |
| data/external/attack2023/Survey_Questions_and_Responses.xlsx | https://doi.org/10.6084/m9.figshare.24579100.v1 |
| data/sdt/keller2026_items.csv | https://osf.io/84xdr/ |
| data/training/motivation_items.csv | https://osf.io/kwbyr/ |
| data/training/sjt_items.csv | https://osf.io/kwbyr/ |
| sources/eligibility/reittinger2025.pdf | See sources/eligibility/registry.json |
| sources/eligibility/reittinger2025.txt | See sources/eligibility/registry.json |

Danh sách checksum để nhận đúng tệp: [sources/optional_inputs.json](../sources/optional_inputs.json). Lưu kết quả tổng hợp không đồng nghĩa đã đưa dữ liệu dòng của các khảo sát này lên GitHub.

Nếu đã có bản project đầy đủ trên máy, có thể nhập các đầu vào đúng checksum vào bản clone cục bộ:

```powershell
npm run inputs:local -- "H:\DT039_BaoMat_QuocTrung_20261214"
npm run test:all
npm run verify:all
```

Lệnh chỉ sao chép đúng danh sách đầu vào và kiểm tra checksum, không tải hoặc đưa chúng lên GitHub. Các đường dẫn này đã được .gitignore loại trừ. Người tải repo mới từ đầu cần lấy tài nguyên tại nguồn, kiểm tra điều kiện sử dụng và tạo đúng các bảng số theo đặc tả trong sources/sdt/manifest.json, sources/training/manifest.json và data/source_manifest.json trước khi chạy bộ phụ. Không dùng bộ phụ để xác nhận đầy đủ mô hình Assal.

Hai script tác giả của nghiên cứu đào tạo (`sources/training/Effectiveness_SJT_R.R`, `sources/training/Effectiveness_SJT_SPSS.sps`) cũng thuộc danh sách nhập cục bộ từ nguồn OSF kwbyr. Chưa xác nhận giấy phép tái phân phối của các script này.
