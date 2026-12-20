import fs from 'node:fs/promises';
import {analyzeAssalExtension} from '../lib/assal_extension.mjs';
const root=new URL('../',import.meta.url),r=await analyzeAssalExtension();
await fs.writeFile(new URL('results/assal_partial_benchmark.json',root),JSON.stringify(r,null,2)+'\n');
const lines=['cohort,n,model,mean_mae,mean_rmse,mean_r2,mae_min,mae_max'];
for(const c of r.cohorts){for(const m of c.summary)lines.push([c.id,c.n,m.model,m.mae,m.rmse,m.r2,m.mae_min,m.mae_max].join(','));console.log(c.label+': '+c.n+' người đủ ba thang; MAE cùng thang [0,1]');console.table(c.summary);}
await fs.writeFile(new URL('results/assal_partial_benchmark.csv',root),lines.join('\n')+'\n');
console.log('Phần mở rộng định lượng do đề tài định nghĩa, không phải hồi quy do Assal công bố.');
console.log('Chưa kiểm chứng toàn bộ Assal trên 3 bộ dữ liệu bảo mật. Keller không đủ biến để chạy cùng phương trình.');
const fmt=(x,d=4)=>x===null?'—':Number(x).toFixed(d).replace('.',','),labels={mean:'Trung bình tập huấn luyện',competence:'Chỉ năng lực',relatedness:'Chỉ gắn kết',competence_relatedness:'Năng lực + gắn kết'};
const md=`# Đối chiếu từng phần khung Assal trên dữ liệu công khai

Cập nhật 14/12/2026. Bài gốc vẫn là [Assal và cộng sự, Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Phạm vi

Assal đưa ra khung khái niệm từ phỏng vấn, không công bố hồi quy này, trọng số học máy hay checkpoint. Phương trình dự đoán điểm tự chủ từ năng lực và gắn kết là **phần mở rộng định lượng của đề tài**. Không coi nó là tái lập toàn bộ phân tích định tính hoặc toàn bộ mô hình gốc.

Hai bộ dưới đủ ba thang nhu cầu để chạy cùng thiết lập riêng trong từng bộ. Chúng không có đầy đủ các biến tiếp nhận bảo mật, hoạt động học, phối hợp và thực hành bảo mật. Điểm tự chủ tâm lý không đồng nhất với động lực tự chủ thực hành bảo mật.

## Dữ liệu thực sự sử dụng

| Bộ | Đầu vào | Sau lọc chất lượng | Đủ cả ba thang | Thang gốc | Nguồn |
|---|---:|---:|---:|---|---|
${r.cohorts.map(c=>`| ${c.label} | ${c.raw_n} | ${c.screened_n} | ${c.n} | ${c.range.join('–')} | https://doi.org/${c.source_doi} |`).join('\n')}

Russo 2024 chỉ dùng đợt 1 làm phép so sánh chính. Sáu đợt trên cùng người không phải sáu bộ độc lập. Russo 2023 chỉ dùng mẫu xác nhận và hoạt động viết mã; bỏ mẫu khám phá 192 người vì trùng nguồn trước. α tự chủ khoảng 0,526 và năng lực khoảng 0,619 trong mẫu viết mã: cần lưu ý sai số đo và thiên lệch mẫu đủ dữ liệu. Hai bộ chưa được xác nhận bất biến đo lường.

Keller có 268 đầu vào và 228 qua bộ lọc đầu, chưa phải mẫu cuối 218 của tác giả. Bộ này thiếu các thang nhu cầu năng lực/gắn kết nên không chạy cùng phương trình. Không điền hay ghép người khác nhau giữa nguồn.

## Thiết lập và kết quả

Bốn thiết lập cùng người và cùng fold: baseline trung bình, Ridge chỉ năng lực, Ridge chỉ gắn kết, Ridge cả hai. λ = 1 cố định, intercept không phạt; chuẩn hóa đặc trưng chỉ từ tập huấn luyện. Điểm quy về [0,1] từ hai đầu lý thuyết. Đổi đơn vị không chứng minh hai thang tương đương.

Ba seed 42, 2026, 2027 × năm fold. Mỗi người làm mẫu kiểm thử đúng một lần trong mỗi seed. Bảng là trung bình metric ngoài mẫu qua seed; không dùng fit toàn bộ dữ liệu để báo cáo kiểm thử.

| Bộ | Thiết lập | MAE | RMSE | R² ngoài mẫu |
|---|---|---:|---:|---:|
${r.cohorts.flatMap(c=>c.summary.map(m=>`| ${c.label} | ${labels[m.model]} | ${fmt(m.mae)} | ${fmt(m.rmse)} | ${fmt(m.r2)} |`)).join('\n')}

MAE/RMSE là sai số trên thang [0,1], không phải accuracy hay tỷ lệ phát hiện bảo mật. Không xếp hạng chất lượng con người hoặc độ tương đương thang đo bằng sai số giữa hai bộ.

## So với baseline

| Bộ | ΔMAE (cả hai − baseline) | Bootstrap 95% |
|---|---:|---|
${r.cohorts.map(c=>{const p=c.comparisons.find(p=>p.model==='competence_relatedness'&&p.reference==='mean');return `| ${c.label} | ${fmt(p.difference)} | [${fmt(p.low)}; ${fmt(p.high)}] |`;}).join('\n')}

Bootstrap 2.000 lượt theo người, sau khi trung bình sai số từng người qua seed. Δ âm: sai số thấp hơn baseline. Khoảng có điều kiện trên mẫu và thiết lập hiện có, không xử lý toàn bộ bất định từ chọn mẫu hay các tập huấn luyện chồng lấn. Ba seed không phải ba nghiên cứu.

Trong hai mẫu đã kiểm tra, cả hai biến giúp dự đoán điểm tự chủ tốt hơn baseline theo metric trên. Kết quả không chứng minh nhân quả, vòng phản hồi hay cải thiện thực hành bảo mật. Chưa phải so sánh SOTA hoặc chuyển nguyên mô hình giữa hai thang khác nhau.

## Chạy lại và kiểm tra

- npm.cmd run sdt: chấm lại thang, phân tích từng phần và so sánh dự đoán, không cần mạng.
- npm.cmd run assal-check: chỉ chạy lại so sánh dự đoán.
- npm.cmd test: kiểm tra tính toán và quy tắc chia mẫu.
- npm.cmd start: mở http://127.0.0.1:3039/#assal-data.
- results/assal_partial_benchmark.json: metric, từng seed, bootstrap, lỗi lớn và fit cuối.
- results/assal_partial_benchmark.csv: bảng so sánh.
- lib/assal_extension.mjs: mã chấm điểm, lọc mẫu, fit và đánh giá.
- sources/sdt/manifest.json: SHA-256 dữ liệu và định nghĩa câu hỏi.

deployment_fit chỉ là fit toàn bộ mẫu để lưu thông số phần mở rộng; không phải checkpoint của Assal và không phải metric kiểm thử.

## Phần chưa đáp ứng

Hiện có **0/3 bộ đủ kiểm chứng toàn bộ Assal trong ngữ cảnh bảo mật**. Hai mẫu nhu cầu cộng với Keller không tạo thành ba lần kiểm chứng. Chưa có transcript đầy đủ hoặc ba mẫu độc lập đo tương thích trên cùng người. Ưu tiên nguồn thứ cấp công khai; sinh viên không có mẫu tuyển khảo sát. Không tạo phản hồi giả để lấp phần thiếu.
`;
await fs.writeFile(new URL('docs/Ket_qua_doi_chieu_Assal.md',root),md);
