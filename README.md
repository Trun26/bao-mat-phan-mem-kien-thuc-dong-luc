# Bảo mật phần mềm trong thực tế kiến thức và động lực

Đào Quốc Trung — MSSV 1150080121.
Môn **AN TOÀN BẢO MẬT HỆ THỐNG THÔNG TIN**.
Giảng viên hướng dẫn: **Phạm Trọng Huynh**.

Toàn bộ chương trình và tài nguyên được đặt trong **[bao-mat-phan-mem-kien-thuc-dong-luc](bao-mat-phan-mem-kien-thuc-dong-luc)** để trang chính gọn và dễ tìm. Các đường dẫn mã nguồn trong báo cáo được tính từ thư mục này.

| Cần xem | Mở tại đây |
| --- | --- |
| Hướng dẫn đầy đủ và phạm vi kết quả | [bao-mat-phan-mem-kien-thuc-dong-luc/README.md](bao-mat-phan-mem-kien-thuc-dong-luc/README.md) |
| Mã nguồn xử lý | [lib](bao-mat-phan-mem-kien-thuc-dong-luc/lib), [scripts](bao-mat-phan-mem-kien-thuc-dong-luc/scripts), [máy chủ](bao-mat-phan-mem-kien-thuc-dong-luc/server.mjs) |
| Giao diện phần mềm | [public](bao-mat-phan-mem-kien-thuc-dong-luc/public) |
| Dữ liệu và mô hình | [data](bao-mat-phan-mem-kien-thuc-dong-luc/data), [nguồn và checksum](bao-mat-phan-mem-kien-thuc-dong-luc/sources) |
| Kết quả chính | [bản tổng hợp](bao-mat-phan-mem-kien-thuc-dong-luc/docs/Ket_qua_nghien_cuu_hoan_chinh.md), [các bảng CSV/JSON](bao-mat-phan-mem-kien-thuc-dong-luc/results) |
| Hình trong báo cáo | [7 hình và chú thích](bao-mat-phan-mem-kien-thuc-dong-luc/assets/report) |
| Nguồn và giấy phép | [ghi công tác giả](bao-mat-phan-mem-kien-thuc-dong-luc/THIRD_PARTY_NOTICES.md), [metadata DOI đã xác minh](bao-mat-phan-mem-kien-thuc-dong-luc/docs/source_licenses_verified.json) |

## Chạy phần mềm trên máy cá nhân

Phần mềm chạy trên máy cá nhân. Để sử dụng, làm lần lượt các bước sau:

1. Cài Node.js 24.x.
2. Trên GitHub, chọn **Code → Download ZIP**, tải về và giải nén.
3. Trong thư mục đã giải nén, nhấp đúp **CHAY_WEB.cmd**. Lần đầu tệp chạy sẽ cài các thư viện cần thiết.
4. Giữ cửa sổ chạy mở và dùng địa chỉ do chương trình in ra để xem giao diện. Lần dùng sau cần chạy **CHAY_WEB.cmd** lại.

Để chạy bằng Visual Studio Code, mở thư mục mã nguồn **bao-mat-phan-mem-kien-thuc-dong-luc** bên trong thư mục đã giải nén. Trong terminal của thư mục có tệp `package.json`, chạy:

```powershell
npm ci
npm run verify
npm start
```

Lệnh `npm run verify` kiểm tra mã nguồn và kết quả. Lệnh `npm start` khởi động phần mềm; giữ terminal mở trong khi sử dụng.

Phần chính đối chiếu khung Assal trên ba nguồn thứ cấp, gồm 448 đơn vị văn bản và 247 bản ghi bằng chứng. Đây là phân tích định tính được trợ lý hỗ trợ, chưa có người mã hóa độc lập; không nhận là kiểm chứng nhân quả hoặc chạy lại checkpoint học máy. Đầu vào phụ chưa rõ quyền phân phối lại được ghi riêng trong [hướng dẫn dữ liệu phụ](bao-mat-phan-mem-kien-thuc-dong-luc/docs/OPTIONAL_INPUTS.md).
