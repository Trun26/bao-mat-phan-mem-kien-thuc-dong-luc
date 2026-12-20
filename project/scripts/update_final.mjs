import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),f=n=>new URL(n,root);
let p=JSON.parse(await fs.readFile(f('package.json'),'utf8'));p.scripts.benchmark='node scripts/benchmark_all.mjs';p.scripts['paper-check']='node scripts/reproduce_table7.mjs';p.scripts['analyze:all']='node scripts/analyze.mjs && node scripts/analyze_external.mjs && node scripts/benchmark_all.mjs && node scripts/reproduce_table7.mjs && node scripts/write_report.mjs';await fs.writeFile(f('package.json'),JSON.stringify(p,null,2)+'\n');
let html=await fs.readFile(f('public/index.html'),'utf8');
if(!html.includes('id="verification"')){html=html.replace('</nav>','<a href="#verification" data-tab="verification">Kiểm chứng kết quả</a></nav>');html=html.replace('<footer>','<section id="verification" class="tab-panel" hidden><div id="verificationResults"></div></section><footer>');await fs.writeFile(f('public/index.html'),html);}
let app=await fs.readFile(f('public/app.js'),'utf8');
if(!app.includes('loadVerification')){
 app=app.replace('function navigate(){',"titles.verification=['Kiểm chứng kết quả','Đối chiếu bài báo và độ ổn định thực nghiệm','Phân biệt kết quả tái tính từ nghiên cứu với thử nghiệm mở rộng của đề tài.'];\nfunction navigate(){");
 app+=`\nasync function loadVerification(){try{const rs=await Promise.all([fetch('/api/paper-check'),fetch('/api/benchmark')]);if(rs.some(r=>!r.ok))throw new Error('Chạy npm run analyze:all để tạo đủ kết quả.');const [paper,b]=await Promise.all(rs.map(r=>r.json()));$('verificationResults').innerHTML='<article class="panel"><h2>Bảng VII của Ryan: '+paper.matches+'/'+paper.total+' cặp khớp làm tròn</h2><p>Chỉ đối chiếu hệ số Spearman. Không coi p-value hoán vị ở dashboard là tái lập p-value của tác giả.</p>'+table(['Cặp biến','n','Bài báo','Tính lại','Δ'],paper.comparisons.map(r=>[esc(r.labelA)+' / '+esc(r.labelB),r.n,num(r.published,2),num(r.calculated,6),num(r.difference,6)]))+'</article>'+b.datasets.map(d=>'<article class="panel"><h2>'+esc(d.title)+'</h2><p>'+esc(d.target)+' · '+d.n+' phản hồi đủ biến.</p>'+table(['Thuật toán','MAE','RMSE'],d.summary.map(r=>[esc(r.model),num(r.mae,4),num(r.rmse,4)]))+'<h3>Chênh lệch MAE so với baseline</h3>'+table(['Thuật toán','ΔMAE','Khoảng bootstrap 95%'],d.paired.map(r=>[esc(r.model),num(r.difference,4),'['+num(r.low,4)+'; '+num(r.high,4)+']']))+'<p class="caption">Bootstrap theo người sau khi trung bình sai số qua seed; chỉ phản ánh độ bất định có điều kiện. Không xếp hạng MAE giữa các thang đo khác nhau.</p><h3>Đảo biến trong tập kiểm thử của Ridge</h3>'+table(['Biến','MAE tăng'],d.permutationImportance.map(r=>[esc(r.feature),num(r.maeIncrease,4)]))+'<p class="caption">Kiểm tra độ nhạy dự đoán; không phải giải thích nhân quả hay đánh giá giá trị của con người.</p></article>').join('');}catch(e){$('verificationResults').textContent=e.message;}}\nloadVerification();\n`;
 app=app.replace("tab==='external'?'Nguồn: Zenodo · Abertay/Figshare'","['external','verification'].includes(tab)?'Nguồn: OSF · Zenodo · Abertay/Figshare'");
 app=app.replace("hidden=tab==='external'","hidden=['external','verification'].includes(tab)");await fs.writeFile(f('public/app.js'),app);
}
const checklist=`# Đối chiếu yêu cầu trong video — bản cập nhật 14/12/2026

Yêu cầu được đối chiếu từ video do sinh viên cung cấp. Bản chép tự động dùng để định vị; không coi các ví dụ “bảy mô hình” hoặc thước đo phân loại trong bài demo của giảng viên là kết quả bắt buộc phải tự tạo cho mọi đề tài.

| Nội dung | Bằng chứng hiện có | Mức đáp ứng |
|---|---|---|
| Ít nhất 10 bài có DOI, không arXiv | data/literature.json và metadata DOI | Có danh sách, phương pháp, giới hạn, kế thừa; sinh viên cần đọc để bảo vệ |
| Khoảng trống và mục tiêu | Báo cáo nêu thiếu kiểm chứng thực hành từ tự khai, thiếu thang đo chung | Đã mô tả, không tuyên bố mới với toàn ngành |
| Mô hình/kiến trúc triển khai | Đọc tệp → kiểm tra → mã hóa → chia fold → fit train → đánh giá test → web | Có pipeline; chưa phải mô hình mới vượt SOTA |
| Nguồn và tiền xử lý dữ liệu thật | Manifest SHA-256, câu hỏi nguồn, quy tắc riêng từng bộ | Có |
| Ít nhất ba tập dữ liệu | OSF 1.100 đầu vào/863 sau lọc; Mobile 137; Abertay 34 | Có ba nguồn, nhưng khác đầu ra |
| So sánh công bằng thuật toán | Mean, Ridge, kNN cùng fold/mẫu trong từng bộ; ba seed × năm fold | Có, xem benchmark_all.json |
| Đối chiếu kết quả công bố | 18/18 hệ số Bảng VII Ryan khớp làm tròn; sáu bảng Mobile khớp số đếm | Có cho phạm vi này |
| Baseline/SOTA của các bài liên quan | Chưa có các mô hình công bố được tái lập trên cùng bài toán CA | Chưa đạt; không đổi tên baseline tự viết thành SOTA |
| Khả năng chuyển mô hình sang dữ liệu khác | Các thang đo chưa xác nhận tương đương | Chưa đạt nếu yêu cầu cùng bài toán/biến đích trên cả ba bộ |
| Lỗi và độ ổn định | OOF errors, bootstrap cặp, độ nhạy khi đảo biến | Có; mẫu nhỏ và tự khai vẫn giới hạn kết luận |
| Ma trận nhầm lẫn/ROC | Bài toán hiện là hồi quy, không có nhãn phân loại chuẩn | Không tạo nhãn tùy tiện; dùng MAE/RMSE và phân tích lỗi |
| Báo cáo, hướng dẫn, demo | docs, kết quả CSV/JSON, web tám trang | Có bản nội dung; chưa xác nhận mẫu nộp cuối của giảng viên |

## Những điểm phải nói đúng khi báo cáo

Ba nguồn độc lập không có nghĩa là ba tập đo cùng CA score. Cùng thuật toán đã được đánh giá riêng, nhưng chưa có mô hình huấn luyện trên OSF rồi chuyển nguyên sang Mobile/Abertay. Mô hình Assal là khung khái niệm, không phải checkpoint ML. Không có dữ liệu phỏng vấn đầy đủ để tái lập toàn bộ nghiên cứu đó.

Để đáp ứng trọn phần so sánh cùng bài toán của giảng viên, cần một biến đích/thang đo chung hợp lệ và baseline công bố có thiết lập đủ để tái lập. Đây là vấn đề thiết kế nghiên cứu còn thiếu, không thể giải quyết bằng đổi tên cột hoặc sinh dữ liệu giả. Bản hiện tại phải trình bày như nghiên cứu thăm dò và tái tính kết quả công bố, chưa tuyên bố hoàn thành mọi yêu cầu SOTA.
`;
await fs.writeFile(f('docs/Tinh_trang_yeu_cau.md'),checklist);
console.log('Updated UI, commands and requirement audit.');
