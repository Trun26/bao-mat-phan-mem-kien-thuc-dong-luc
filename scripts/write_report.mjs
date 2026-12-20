import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const r=JSON.parse(await fs.readFile(new URL('results/osf_analysis.json',root),'utf8'));
const papers=JSON.parse(await fs.readFile(new URL('data/literature.json',root),'utf8'));
const external=JSON.parse(await fs.readFile(new URL('results/external_analysis.json',root),'utf8'));
const f=x=>Number(x).toFixed(4);
const text=`# Phân tích kiến thức, hỗ trợ tổ chức và thực hành bảo mật của lập trình viên

Đào Quốc Trung — MSSV 1150080121. Bản tổng hợp kết quả thực hiện, chưa phải bản nộp đã hoàn thiện toàn bộ yêu cầu.

## Vấn đề và mục tiêu

Kiến thức bảo mật không tự động trở thành thực hành. Đề tài xem xét các yếu tố cá nhân và điều kiện trong tổ chức bằng khảo sát có thật, đồng thời xây dựng web để người xem kiểm tra nguồn dữ liệu, chất lượng câu trả lời và kết quả phân tích.

Mục tiêu cụ thể: kiểm tra và xử lý khảo sát theo quy tắc công bố; mô tả mức thực hành được xác nhận; đo liên hệ với kiến thức, quan tâm, hỗ trợ và đào tạo; so sánh baseline với hai phương pháp hồi quy trên cùng cách chia dữ liệu; công khai giới hạn của kết quả.

## Quan hệ với bài báo gốc

Mô hình khái niệm của Assal giải thích năng lực, gắn kết và tự chủ trong việc tiếp nhận bảo mật. Bộ OSF hiện dùng thuộc nghiên cứu Ryan, không phải dữ liệu phỏng vấn của Assal. Các biến OSF chỉ phản ánh một số khía cạnh liên quan; chưa đủ thang đo để kiểm chứng toàn bộ mô hình Assal. Đề tài không có trọng số hay độ chính xác của một mô hình học máy do Assal cung cấp để chạy lại.

Phần kế thừa trực tiếp về xử lý dữ liệu nằm ở nghiên cứu Ryan và mã công khai đi kèm. Phần hồi quy đánh giá chéo là mở rộng của đề tài. Cần giữ phân biệt này khi báo cáo.

## Tổng quan nghiên cứu

${papers.map((p,i)=>`### ${i+1}. ${p.title}\n\n${p.authors} (${p.year}), ${p.venue}. [DOI](https://doi.org/${p.doi}).\n\n**Cách thực hiện:** ${p.method}\n\n**Vấn đề cần chú ý:** ${p.gap}\n\n**Phần kế thừa:** ${p.inherit}`).join('\n\n')}

## Dữ liệu và tiền xử lý

[Nguồn OSF](https://osf.io/tfxp9/), [bài Ryan 2025](https://doi.org/10.1109/ICSE-SEIP66354.2025.00054). Dữ liệu đầu vào ${r.summary.raw} phản hồi, ${r.summary.columns} cột. SHA-256: ${r.sha256}.

Bộ lọc: ${r.stages.map(s=>s.name+': '+s.n).join(' → ')}. Quy tắc giữ ngoại lệ kiểm tra chú ý của tác giả được công khai; phân tích độ nhạy bỏ ngoại lệ được báo cáo riêng. Không đưa tên, email hoặc thời điểm đã xóa vào phân tích. Dùng dữ liệu ordinal đúng các mức của tác giả; mức ngoài danh mục không được tự coi là câu trả lời hợp lệ.

CA score là tổng 12 câu trả lời True. Theo cách gốc, giá trị khác True không cộng điểm. Điểm này đo số hoạt động được xác nhận, không đo tỷ lệ an toàn của phần mềm. Có ${r.summary.rowsWithUnknownCA} phản hồi chứa ít nhất một câu CA không phải True/False nên cần đọc điểm cùng chất lượng dữ liệu.

## Phương pháp phân tích

Thống kê số mẫu, phân bố điểm, số câu thiếu/ngoài mức và các nhóm người trả lời. Tính Spearman với xử lý hạng đồng bằng hạng trung bình; khoảng tin cậy bootstrap 500 lượt; kiểm định hoán vị 999 lượt và hiệu chỉnh Holm cho bảy so sánh. Tương quan chỉ được diễn giải là liên hệ trong khảo sát.

Sáu biến dự đoán: kiến thức tự đánh giá, mức quan tâm, hỗ trợ để viết code an toàn, mức nhóm ưu tiên bảo mật, tần suất trao đổi bảo mật và có đào tạo bảo mật/quyền riêng tư. Chỉ giữ ${r.summary.modelComplete} phản hồi đủ sáu biến. Không dùng câu hỏi cấu thành CA score làm biến đầu vào để tránh lấy trực tiếp thành phần nhãn dự đoán nhãn.

Baseline là trung bình tập huấn luyện; Ridge là hồi quy tuyến tính có phạt; Poisson là hồi quy cho biến đếm có phạt. Lambda cố định bằng 1. Mỗi seed chia năm fold, dùng cùng fold cho mọi phương pháp; chuẩn hóa chỉ học từ tập huấn luyện. Ba seed là các lượt đánh giá trên cùng khảo sát, không phải dữ liệu độc lập. Dự đoán giới hạn trong 0–12; Poisson vẫn là mô hình xấp xỉ cho thang đếm bị chặn trên.

## Kết quả

Sau lọc còn ${r.summary.n} người. CA trung bình ${f(r.summary.meanCA)}, trung vị ${r.summary.medianCA}, khoảng ${r.summary.minCA}–${r.summary.maxCA}. Có ${r.summary.cultureComplete} người đủ 12 biến văn hóa đã mã hóa; đây là tập con dùng để kiểm tra khả năng sử dụng, chưa phải đã tái lập phân tích nhân tố.

| Phương pháp | MAE | RMSE | Poisson deviance |
|---|---:|---:|---:|
| Trung bình tập huấn luyện | 2,3919 | 2,9016 | 1,5473 |
| Ridge | 1,8871 | 2,3739 | 1,0784 |
| Poisson | 1,9015 | 2,3898 | 1,0924 |

Các giá trị là kết quả ba seed × năm fold của lần chạy được lưu trong results. Ridge sai ít hơn baseline trong thiết kế này; chưa chứng minh ưu thế ở quần thể hoặc khảo sát khác. MAE có đơn vị hoạt động CA. Không chuyển thành phần trăm chính xác.

Tương quan kiến thức–CA khoảng 0,312, ưu tiên bảo mật của nhóm–CA khoảng 0,495, hỗ trợ–CA khoảng 0,464. Số mẫu thay đổi theo biến; xem CSV và khoảng tin cậy trong giao diện. Chưa được diễn giải là tác động nhân quả.

## Ứng dụng web và kiểm chứng

Web có tám trang; hai trang bổ sung trình bày dữ liệu mới và kiểm chứng kết quả. Sáu trang chính: tổng quan; dữ liệu và chất lượng; các yếu tố liên quan; so sánh phương pháp; nghiên cứu nền; phương pháp và giới hạn. Có nhập Excel/CSV và xuất JSON/CSV. Chạy localhost, không đưa dữ liệu lên dịch vụ ngoài.

18 kiểm thử toán học và dữ liệu đã đạt. Kiểm tra HTTP đã xác minh đọc kết quả, danh sách 10 bài, tài nguyên giao diện, nhập OSF, nhập khảo sát phụ, từ chối cấu trúc sai và yêu cầu khác origin. Kiểm tra trình duyệt đã xác minh các trang, thay đổi nhóm và không ghi nhận lỗi JavaScript tại lần kiểm tra. Đây chưa phải kiểm thử tải hoặc đánh giá người dùng.

## Hai nguồn độc lập được bổ sung

Ngoài OSF, đã tải dữ liệu Mobile ICSME 2024 và Abertay/Figshare. Xem [phân tích chi tiết](Hai_dataset_bo_sung.md) để đọc câu hỏi, biến dự đoán, nguồn xuất bản và giới hạn. Hai nguồn này không có cùng CA score; các thử nghiệm được thực hiện riêng theo đầu ra của từng khảo sát.

${external.datasets.map(d=>`### ${d.title}\n\n[Nguồn dữ liệu](${d.source}) — [Bài xuất bản](https://doi.org/${d.doi}). ${d.rows} người, ${d.models.n} đủ biến.\n\nĐầu ra: ${d.target}\n\n| Phương pháp | MAE | RMSE |\n|---|---:|---:|\n${d.models.summary.map(m=>`| ${m.model} | ${f(m.mae)} | ${f(m.rmse)} |`).join('\n')}\n\nCả ba phương pháp sử dụng cùng cách chia trong bộ này (ba seed × năm fold); chuẩn hóa học từ tập huấn luyện. Đây là phần thực nghiệm đề tài, không phải mô hình dự đoán do tác giả bộ dữ liệu cung cấp.\n\n${d.tables?'Đã tính lại sáu bảng tần suất trong gói tác giả và khớp mọi số đếm.':'Mẫu chỉ 34 người, 32 đủ biến; đánh giá chéo chỉ mang tính thăm dò.'}`).join('\n\n')}

Không xếp hạng trực tiếp MAE giữa ba nguồn vì khác khái niệm và đơn vị đầu ra. Chưa có bằng chứng chuyển mô hình CA giữa các bộ.

## Hạn chế hiện tại của đề tài

Chỉ có một bộ tương thích với bài toán CA. Khảo sát thử nghiệm Zenodo 59 người có câu hỏi khác và chỉ được mô tả riêng. Đã có ba nguồn khảo sát độc lập, nhưng chưa có ba dataset cùng biến đích CA để đánh giá chuyển mô hình. Chưa có dữ liệu phỏng vấn đầy đủ để tái mã hóa nghiên cứu Assal, chưa xác nhận đầy đủ thang đo ba thành phần của mô hình đó.

Dữ liệu tự khai, cắt ngang và khả năng chọn mẫu làm giới hạn suy luận. Complete-case có thể gây thiên lệch. Mã hóa ordinal thành số tạo giả định về khoảng cách trong hồi quy. Điểm CA có thể thấp vì người trả lời không biết hoạt động của tổ chức. Không có nhãn lỗ hổng thực tế hoặc đo hiệu quả can thiệp. Chưa chốt quyền công khai lại dữ liệu thô OSF.

## Công việc tiếp theo

Tiếp tục kiểm tra thang đo và quyền sử dụng dữ liệu; đối chiếu từng câu hỏi trước khi chọn bài toán chung cho các nguồn. Nếu không có cùng biến đích, phân tích riêng và nêu giới hạn thay vì gộp bừa. Khi đủ dữ liệu, đánh giá ngoài bộ huấn luyện, so sánh sai số và độ ổn định theo nhóm. Hoàn thiện tài liệu nộp từ các kết quả thật và để sinh viên đọc, giải thích từng lựa chọn.

Đề tài có thể hỗ trợ tổ chức nhìn ra khoảng trống đào tạo, trao đổi hoặc nguồn lực cần xem xét. Chưa có bằng chứng rằng sử dụng dashboard sẽ giảm lỗ hổng hay làm người lập trình thay đổi hành vi; muốn kết luận điều đó cần nghiên cứu can thiệp phù hợp.
`;
await fs.writeFile(new URL('docs/Bao_cao_ket_qua.md',root),text,'utf8');
console.log('Wrote docs/Bao_cao_ket_qua.md');

