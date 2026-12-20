# Bảo mật phần mềm trong thực tế kiến thức và động lực

Đào Quốc Trung — MSSV 1150080121.
Môn **AN TOÀN BẢO MẬT HỆ THỐNG THÔNG TIN**.
Giảng viên hướng dẫn: **Phạm Trọng Huynh**.

Toàn bộ chương trình và tài nguyên được đặt trong **[project](project)** để trang chính gọn và dễ tìm. Các đường dẫn mã nguồn trong báo cáo được tính từ thư mục này.

| Cần xem | Mở tại đây |
| --- | --- |
| Hướng dẫn đầy đủ và phạm vi kết quả | [project/README.md](project/README.md) |
| Mã nguồn xử lý | [lib](project/lib), [scripts](project/scripts), [máy chủ](project/server.mjs) |
| Giao diện phần mềm | [public](project/public) |
| Dữ liệu và mô hình | [data](project/data), [nguồn và checksum](project/sources) |
| Kết quả chính | [bản tổng hợp](project/docs/Ket_qua_nghien_cuu_hoan_chinh.md), [các bảng CSV/JSON](project/results) |
| Hình trong báo cáo | [7 hình và chú thích](project/assets/report) |
| Nguồn và giấy phép | [ghi công tác giả](project/THIRD_PARTY_NOTICES.md), [metadata DOI đã xác minh](project/docs/source_licenses_verified.json) |

## Chạy phần mềm

Cài Node.js 24.x, tải repository và mở thư mục **project** bằng Visual Studio Code. Trong terminal của thư mục project, chạy:

```powershell
npm ci
npm run verify
npm start
```

Mở **http://127.0.0.1:3039/#corpus-review**. Trên Windows cũng có thể bấm **CHAY_WEB.cmd** ở trang gốc sau khi tải về và giải nén.

Phần chính đối chiếu khung Assal trên ba nguồn thứ cấp, gồm 448 đơn vị văn bản và 247 bản ghi bằng chứng. Đây là phân tích định tính được trợ lý hỗ trợ, chưa có người mã hóa độc lập; không nhận là kiểm chứng nhân quả hoặc chạy lại checkpoint học máy. Đầu vào phụ chưa rõ quyền phân phối lại được ghi riêng trong [hướng dẫn dữ liệu phụ](project/docs/OPTIONAL_INPUTS.md).
