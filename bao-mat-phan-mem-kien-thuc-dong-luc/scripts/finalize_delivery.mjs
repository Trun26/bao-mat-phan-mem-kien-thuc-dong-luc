import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),file=n=>new URL(n,root);
let app=await fs.readFile(file('public/app.js'),'utf8');
app=app.replace("$('breadcrumb').textContent=titles[tab][0];","document.querySelector('.source-tag').textContent=tab==='external'?'Nguồn: Zenodo · Abertay/Figshare':'Nguồn khảo sát: OSF · ICSE-SEIP 2025';document.querySelector('.actions').hidden=tab==='external';$('breadcrumb').textContent=titles[tab][0];");
await fs.writeFile(file('public/app.js'),app);
const ext=JSON.parse(await fs.readFile(file('results/external_analysis.json'),'utf8'));
let doc='# Hai dataset bổ sung và kết quả kiểm thử\n\nNgày cập nhật: 14/12/2026. Xem kết quả trực tiếp trên web tại mục Hai bộ khảo sát bổ sung.\n\n';
doc+='Đã có ba nguồn khảo sát độc lập theo ba nhóm tác giả: OSF/Ryan; Mobile/Peruma; Abertay/Ünlü. Các bộ cùng chủ đề thực hành/nhận thức bảo mật lập trình viên nhưng khác câu hỏi và đầu ra. Do đó đây là ba phân tích trong từng nguồn, không phải huấn luyện trên một bộ rồi chứng minh chuyển sang hai bộ còn lại. Nếu tiêu chí học phần đòi hỏi cùng biến đích trên ba bộ, phần đó vẫn chưa đáp ứng.\n\n';
for(const d of ext.datasets){doc+=`## ${d.title}\n\n[Nguồn dữ liệu](${d.source}) · [Bài xuất bản](https://doi.org/${d.doi}).\n\n${d.rows} phản hồi, ${d.columns} cột; ${d.models.n} phản hồi đủ biến. SHA-256: ${d.sha256}.\n\n**Đầu ra:** ${d.target}\n\n**Biến đầu vào:** ${d.features.join('; ')}.\n\n**Cách thử:** ba seed 42, 2026, 2027 × năm fold; baseline trung bình, Ridge lambda=1, kNN k=5. Các phương pháp dùng cùng fold; chuẩn hóa học riêng trong tập huấn luyện. Kết quả bổ sung này là thử nghiệm của đề tài, không phải kết quả dự đoán trong bài gốc.\n\n| Phương pháp | MAE | RMSE |\n|---|---:|---:|\n${d.models.summary.map(m=>`| ${m.model} | ${m.mae.toFixed(4)} | ${m.rmse.toFixed(4)} |`).join('\n')}\n\n`;
 if(d.tables)doc+=`**Đối chiếu tác giả:** tính lại Q8, Q11, Q12, Q13, Q14, Q15; cả sáu bảng khớp từng số đếm. Q11–Q15 là nguồn cho các bảng 2–5 trong bài theo README gói tác giả. Đây là khớp số đếm lựa chọn, không phải tỷ lệ người trả lời. Q12 có 227 lượt chọn, trong đó 115 lượt chọn tuân thủ secure coding. Đếm 115/227 = 50,66% theo bảng gốc; nếu mô tả theo số người phải dùng 115/137 = 83,94% và ghi rõ mẫu số.\n\n`;
 doc+='**Giới hạn:**\n\n'+d.limitations.map(x=>'- '+x).join('\n')+'\n\n**Giấy phép:** '+d.license+'\n\n';
}
doc+='## Vì sao không dùng nguồn Lancaster?\n\nNguồn Lancaster có DOI thật nhưng máy chủ chặn tải tự động ở thời điểm kiểm tra. Không vượt cơ chế chặn; đã thay bằng dữ liệu Abertay từ Figshare tải được cùng bảng hỏi.\n\n## Cách chạy lại\n\n```powershell\nnpm.cmd run analyze:external\nnpm.cmd test\nnpm.cmd start\n```\n\nMở http://127.0.0.1:3039/#external. Mã phân tích trong lib/external.mjs. Không chạy Python; gói tác giả có mã Python nhưng bản bàn giao chỉ cần dữ liệu và các bảng kết quả để đối chiếu.\n';
await fs.writeFile(file('docs/Hai_dataset_bo_sung.md'),doc);
let readme=await fs.readFile(file('README.md'),'utf8');
readme=readme.replace('npm.cmd run analyze\n','npm.cmd run analyze:all\n');
readme+='\n## Cập nhật hai nguồn mới — 14/12/2026\n\nĐã tải và phân tích Mobile ICSME 2024 (137 người) cùng Abertay (34 người, 32 đủ biến). Xem `docs/Hai_dataset_bo_sung.md` để đọc ánh xạ, số liệu, nguồn và giới hạn mới nhất. Trang web có mục thứ bảy: Hai bộ khảo sát bổ sung. Các ghi chú về thiếu dataset tương thích ở trên nói về cùng biến CA, không có nghĩa là chưa tải thêm nguồn.\n\nChạy riêng hai bộ: `npm.cmd run analyze:external`; chạy toàn bộ: `npm.cmd run analyze:all`. Toàn bộ 15 kiểm thử đã đạt ở thời điểm bàn giao.\n';
await fs.writeFile(file('README.md'),readme);
for(const name of ['docs/Tinh_trang_yeu_cau.md','docs/Bao_cao_ket_qua.md','docs/Huong_dan_demo.md']){
 let t=await fs.readFile(file(name),'utf8');t='> Cập nhật mới nhất: đã bổ sung Mobile 137 người và Abertay 34 người. Đọc [Hai dataset bổ sung](Hai_dataset_bo_sung.md) cùng tài liệu này. Ba nguồn được phân tích riêng vì khác đầu ra; chưa có bằng chứng chuyển mô hình CA giữa ba nguồn.\n\n'+t;await fs.writeFile(file(name),t);
}
const sources=[['data/raw/DSQ_For_Analysis.xlsx','https://osf.io/download/rn4xz/'],['data/external/mobile2024/package/Artifacts/SurveyResponse.csv','https://zenodo.org/records/13348080/files/Artifacts.zip?download=1'],['data/external/attack2023/Survey_Questions_and_Responses.xlsx','https://ndownloader.figshare.com/files/43173700']];
const manifest=[];for(const [path,url] of sources){const b=await fs.readFile(file(path));manifest.push({path,url,bytes:b.length,sha256:createHash('sha256').update(b).digest('hex')});}
await fs.writeFile(file('data/source_manifest.json'),JSON.stringify({checked:'2026-12-14',sources:manifest},null,2));
console.log('Updated delivery documentation and source manifest.');
