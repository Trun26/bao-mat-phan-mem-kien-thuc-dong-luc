import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),file=p=>new URL(p,root);
let app=await fs.readFile(file('public/app.js'),'utf8');
if(!app.includes('function sourceLabels'))app+=`\nfunction sourceLabels(){const paper=!location.hash||location.hash==='#paper';document.querySelector('.page-head .eyebrow').textContent=paper?'NGHIÊN CỨU PHỎNG VẤN VÀ MÔ HÌNH KHÁI NIỆM':'MỞ RỘNG ĐỊNH LƯỢNG TỪ KHẢO SÁT';const a=document.querySelector('footer a');a.href=paper?'https://doi.org/10.1093/cybsec/tyaf005':'https://osf.io/tfxp9/';a.textContent=paper?'Bài Assal gốc':'Nguồn khảo sát OSF';document.querySelector('.brand').href='#paper';}\nwindow.addEventListener('hashchange',sourceLabels);sourceLabels();\n`;
await fs.writeFile(file('public/app.js'),app);
let readme=await fs.readFile(file('README.md'),'utf8');
const prefix=`# Bắt đầu từ bài Assal gốc

**Mục tiêu:** tái dựng bài Software security in practice: knowledge and motivation, DOI 10.1093/cybsec/tyaf005, theo cấu trúc nghiên cứu trong video giảng viên. Không đổi đề tài.

Mở web tại http://127.0.0.1:3039/#paper. Trang này là phần chính: mô hình gốc, hình ở trang 13, tính lại bảng công khai và minh họa truy vết bằng chứng. Các trang OSF/Mobile/Abertay là phần mở rộng định lượng; không gọi chúng là kết quả tái lập Assal.

Chạy phần bài gốc: npm.cmd run paper. Chạy tất cả: npm.cmd run analyze:all. Kiểm thử: npm.cmd test (23 kiểm thử tại lần cập nhật này). Khởi động: npm.cmd start.

Đọc trước **docs/De_cuong_theo_video.md** để xem từng phần theo yêu cầu thầy và giới hạn nguồn chưa thể giải quyết bằng code. Chưa có transcript đầy đủ hoặc checkpoint ML gốc; không tuyên bố đã hoàn thành phần SOTA/chuyển mô hình trên ba bộ.

---

`;
if(!readme.startsWith('# Bắt đầu từ bài Assal'))await fs.writeFile(file('README.md'),prefix+readme);
const tasks=JSON.parse(await fs.readFile(file('.vscode/tasks.json'),'utf8'));if(!tasks.tasks.some(t=>t.label==='Chạy tái dựng bài Assal')){tasks.tasks.unshift({label:'Chạy tái dựng bài Assal',type:'shell',command:'npm.cmd run paper',problemMatcher:[]});await fs.writeFile(file('.vscode/tasks.json'),JSON.stringify(tasks,null,2));}
console.log('Assal is now the primary route; extensions are labeled separately.');

