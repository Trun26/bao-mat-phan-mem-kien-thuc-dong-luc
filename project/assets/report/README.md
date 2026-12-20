# Hình minh họa trong báo cáo

Bảy hình dùng trong báo cáo và chú thích: [manifest.json](manifest.json). Hình 3.1 và 3.2 trích từ PDF gốc của Assal; PNG lưu toàn trang, còn vùng hiển thị trong Word được ghi ở thuộc tính `word_crop`. Hình 4.1, 4.2 và 4.4 là ảnh giao diện phần mềm đang chạy; thông tin lần chụp mới của Hình 4.2 nằm trong [capture-4-2.json](capture-4-2.json). Hình 3.3 và 4.3 là sơ đồ và biểu đồ của project. Dữ liệu biểu đồ: cra_chart_data.json và results/full_corpus_components.csv. Quyền sử dụng: [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

Các PNG đã có sẵn để đọc và đối chiếu. Builder tùy chọn create_report_figures.mjs dùng @napi-rs/canvas và font Times New Roman được cài tại C:/Windows/Fonts; nó không phải điều kiện chạy ứng dụng. Đường dẫn source trong cra_chart_data.json ghi vị trí tệp tại lần tạo hình ban đầu; bản dữ liệu tương ứng của repository là results/full_corpus_components.csv và có checksum như trong metadata.
