import fs from'node:fs/promises';import path from'node:path';import{fileURLToPath}from'node:url';import{createHash}from'node:crypto';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8')),hash=b=>createHash('sha256').update(b).digest('hex');
const [status,verification,papers,refs,paper,gbl,framework,partial,iac]=await Promise.all(['results/research_readiness.json','results/project_verification.json','data/literature.json','sources/literature/verification.json','results/assal_reconstruction.json','results/gbl_checks.json','results/framework_corpora.json','results/assal_partial_benchmark.json','results/iac_checks.json'].map(read));
const testCount=Number(verification.tests?.output?.match(/\btests\s+(\d+)/)?.[1]);if(!Number.isInteger(testCount)||testCount<1)throw Error('Missing verified test count');
const norm=s=>String(s).replace(/<[^>]+>/g,'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
if(!verification.passed)throw Error('Project verification is not passing');
const bibliography=[];
for(const [i,p]of papers.entries()){
 const r=refs.records.find(x=>x.doi.toLowerCase()===p.doi.toLowerCase());if(!r?.verified||!r.metadata_file)throw Error('Unverified literature DOI: '+p.doi);
 const m=await read(r.metadata_file),title=m.title+(m.subtitle?': '+m.subtitle:'');
 if(String(m.doi).toLowerCase()!==p.doi.toLowerCase()||norm(title)!==norm(p.title)||!['journal-article','proceedings-article'].includes(m.type))throw Error('Literature metadata mismatch: '+p.doi);
 bibliography.push({...p,number:i+1,doi_url:'https://doi.org/'+p.doi,metadata_path:r.metadata_file,metadata_sha256:hash(await fs.readFile(new URL(r.metadata_file,root))),bibliographic_verification:'Crossref DOI, full title including subtitle, published article type checked. Method/gap/inheritance are analytical summaries, not reproduced results.'});
}
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"',cols=['number','title','authors','year','venue','doi_url','method','gap','inherit'];
await fs.writeFile(new URL('results/literature_verified.csv',root),'\ufeff'+cols.join(',')+'\n'+bibliography.map(p=>cols.map(k=>csv(p[k])).join(',')).join('\n')+'\n');
const requirements=[
 ['Bài gốc và mô hình','Đã biểu diễn phần công khai','Assal; ba thành phần và các quan hệ khái niệm; không có checkpoint ML gốc.','results/assal_reconstruction.json'],
 ['Ít nhất 10 bài có DOI','Đã kiểm tra nguồn và lập bảng','10/10 DOI, tên bài và loại bài khớp Crossref; có phương pháp, giới hạn và kế thừa. Không phải đã chạy lại 10 bài.','results/literature_verified.csv'],
 ['Dữ liệu, nguồn, cách lọc','Đã triển khai cho các nguồn đã có','Checksum, loại ô thiếu, điều kiện lọc và giới hạn nhóm mẫu được ghi riêng.','results/source_eligibility.json'],
 ['Dựng lại kết quả gốc','Hoàn thành phần bảng công khai','Bốn bảng được biểu diễn/đối chiếu; giữ sai khác trung bình và lượt P11. Chưa tái mã hóa transcript gốc.','results/assal_reconstruction.json'],
 ['So sánh công bằng trong từng mẫu','Đã chạy phần mở rộng','Cùng người/fold/seed; chuẩn hóa chỉ học từ train; MAE/RMSE, bootstrap. Đây là đặc tả do đề tài định nghĩa.','results/assal_partial_benchmark.json'],
 ['Cùng toàn bộ mô hình trên ít nhất 3 bộ','Đã đối chiếu ba nghiên cứu; chưa kiểm chứng đủ mô hình','Có ba corpus liên quan bảo mật và 21 ví dụ theo cùng bộ mã. Nhãn dự thảo, chưa đủ bằng chứng cho toàn bộ quan hệ và vòng phản hồi.','results/iac_checks.json'],
 ['Tái chạy mô hình ML/checkpoint gốc','Không có artifact tương ứng trong Assal','Assal là mô hình khái niệm từ nghiên cứu định tính. Mã triển khai của đề tài không phải trọng số tác giả.','data/assal/figure5_model.json'],
 ['Ổn định, lỗi và giới hạn','Đã phân tích trong phạm vi hiện có','Seed/fold, dữ liệu thiếu, sai khác bảng, alpha thấp và nhóm không nối được đều được giữ. Không kiểm chứng nhân quả.','results/gbl_checks.json'],
 ['Bản chạy và tái lập kỹ thuật','Đạt kiểm tra chương trình','Node.js 24; chạy được offline với thư viện đã kèm; '+testCount+' kiểm thử tại bản bàn giao.','results/project_verification.json'],
 ['Word / PowerPoint','Chưa tạo mới theo yêu cầu','Gói này gồm mã, dữ liệu tham chiếu, kết quả và hướng dẫn trình bày.','BAT_DAU_O_DAY.md']
].map(([requirement,status,detail,evidence])=>({requirement,status,detail,evidence}));
await fs.writeFile(new URL('results/teacher_requirements.csv',root),'\ufeffrequirement,status,detail,evidence\n'+requirements.map(r=>[r.requirement,r.status,r.detail,r.evidence].map(csv).join(',')).join('\n')+'\n');
await fs.writeFile(new URL('docs/Tinh_trang_yeu_cau.md',root),'# Đối chiếu yêu cầu và bằng chứng hiện có\n\nCập nhật 15/12/2026. Chương trình chạy được; chưa xác nhận hoàn thành toàn bộ tiêu chí nghiên cứu. Điểm bắt đầu: ../BAT_DAU_O_DAY.md.\n\n| Yêu cầu | Trạng thái | Nội dung và căn cứ |\n|---|---|---|\n'+requirements.map(r=>`| ${r.requirement} | ${r.status} | ${r.detail} (${r.evidence}) |`).join('\n')+'\n');
await fs.writeFile(new URL('docs/Huong_dan_demo.md',root),'# Demo bản bàn giao hiện tại\n\nMở BAT_DAU_O_DAY.md ở thư mục gốc, mục 5, để xem thứ tự trình bày 5–7 phút và các giới hạn cần nói rõ. Tệp đó được cập nhật cùng kết quả chạy; các con số không cần ghép từ các ghi chú cũ.\n\nTrong VS Code mở thư mục H:\\DT039_BaoMat_QuocTrung_20261214, chạy npm.cmd start, mở http://127.0.0.1:3039/#paper. Nếu server đang mở từ trước, Ctrl+C đúng terminal rồi khởi động lại.\n\nThứ tự: bài Assal và mô hình → bảng công bố → ma trận nguồn → dữ liệu GBL → phần mở rộng hai mẫu nhu cầu → kết luận và phần chưa kiểm chứng. Khi được hỏi code, mở lib/paper.mjs, lib/gbl.mjs hoặc lib/assal_extension.mjs đúng phần đang trình bày.\n\nChạy lại một phần: npm.cmd run paper hoặc npm.cmd run gbl. Kiểm tra toàn bộ: KIEM_TRA_TOAN_BO.cmd hoặc npm.cmd run verify. Không cần chạy tất cả trong lúc báo cáo.\n\nKhông gọi mô hình khái niệm là checkpoint ML; không gọi nhiều seed/lượt chạy là ba dataset; không gọi dự thảo gán nhãn là nhãn chuẩn tác giả. Kết quả chương trình không tự xác nhận đã đáp ứng tiêu chí ba bộ của thầy.\n');
const fmt=(n,d=6)=>Number(n).toFixed(d).replace('.',','),t=paper.tables;
const md=`# Bản bàn giao đề tài của Đào Quốc Trung

MSSV: 1150080121. Ngày kiểm tra: 15/12/2026. Bài gốc: [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005), Assal và cộng sự.

**Bản chương trình và các kết quả bên dưới đã được đóng gói để chạy. Chưa đủ bằng chứng để xác nhận hoàn thành toàn bộ yêu cầu kiểm chứng trên ba bộ dữ liệu.** Tài liệu này là điểm bắt đầu duy nhất, thay cho việc đọc các cập nhật rời rạc trước đây.

## 1. Mở và chạy

Mở thư mục này bằng VS Code. Trong terminal chạy:

\`\`\`powershell
npm.cmd start
\`\`\`

Mở http://127.0.0.1:3039/#paper. Có thể nhấp đúp CHAY_WEB.cmd. Khi cần kiểm tra mọi phép phân tích: nhấp KIEM_TRA_TOAN_BO.cmd hoặc chạy npm.cmd run verify. Nếu web đang chạy bản cũ, Ctrl+C đúng terminal đó, chạy lại và Ctrl+F5 trong trình duyệt. Không cần quyền quản trị.

Node.js 24 là môi trường đã kiểm tra. Gói bàn giao có node_modules cho máy hiện tại; trên máy khác có thể chạy npm.cmd ci với package-lock.json. Không sử dụng Python.

## 2. Câu hỏi và phần kế thừa

Bài gốc hỏi người phát triển học bảo mật như thế nào và điều gì thúc đẩy/cản trở họ thực hành bảo mật. Tác giả phỏng vấn 13 người, dùng Grounded Theory và đề xuất mô hình tiếp nhận bảo mật: hoạt động học và phối hợp liên hệ với cảm nhận năng lực, sự gắn kết và tính tự chủ. Các mũi tên là quan hệ khái niệm, không phải trọng số đã huấn luyện.

Đề tài giữ bài Assal, thực hiện hai việc: (1) tái biểu diễn mô hình, bảng công khai và truy vết bằng chứng; (2) đánh giá mức tái lập và phân tích dữ liệu thứ cấp thực sự có. Phần hồi quy và phân tích học bảo mật là mở rộng có giới hạn, không đổi tên thành mô hình của tác giả.

Mười bài nền đã được kiểm tra DOI, tên đầy đủ và loại bài trên Crossref. Bảng phương pháp–giới hạn–kế thừa: results/literature_verified.csv. Đây không phải tuyên bố vượt SOTA hoặc tái chạy cả mười công trình.

## 3. Kết quả thực tế

| Phần | Kết quả đã có | Cách hiểu |
|---|---|---|
| Bảng 1 của Assal | ${t.n} người, tổng kinh nghiệm ${t.experience.sum}, trung vị ${t.experience.median}, trung bình ${fmt(t.experience.mean)} | Mô tả bài ghi 9,35; chênh ${fmt(t.meanDifference)} năm. Chưa rõ nguyên nhân. |
| Bảng 2, B1 và C1 | 12 hoạt động học; Formal/Semi-formal/Informal có 7/10/11 người; 21 mã động lực | Giữ P11 lặp trong nguồn; số người giữa nhóm có giao nhau. C1 không cho tần suất người theo mã. |
| Khung trên ba nguồn phỏng vấn liên quan bảo mật | ${iac.three_study_application.studies.reduce((n,s)=>n+s.cases.length,0)} ví dụ có neo nguồn; đã có thêm ${iac.original_transcripts_verified} transcript IaC | Review code, thư viện nguồn mở và IaC dùng cùng bộ mã. Nhãn dự thảo, chưa mã hóa đầy đủ/rà soát độc lập; không xác nhận toàn bộ quan hệ. TESEPS được giữ riêng là bối cảnh. |
| Dự đoán từng phần | Hai mẫu đủ thang ${partial.cohorts.map(c=>c.n).join('/')} người, cùng fold/seed cho các cách | Đầu ra là điểm tự chủ trong bối cảnh nhu cầu, không phải hành vi bảo mật hoặc accuracy. |
| Học bảo mật qua trò chơi | ${gbl.data_quality.response_rows} dòng, GBL/CONTROL ${gbl.groups.map(g=>g.n).join('/')}; trung bình ${gbl.groups.map(g=>fmt(g.mean)).join('/')} trên 10 | ${gbl.archive_reconciliation.matched}/${gbl.archive_reconciliation.checked} chỉ số khớp bảng ZIP; khác số ở tóm tắt bài xuất bản. Alpha ${fmt(gbl.motivation.alpha)} rất thấp. |
| Tái lập kỹ thuật | ${verification.runs.length} bước phân tích và ${testCount} kiểm thử đã đạt | Là kiểm tra chương trình, không chứng minh toàn bộ mô hình hoặc đủ ba bộ. |

GBL thiếu câu đo gắn kết/tự chủ. Mã người và nhóm gốc trống; chỉ dùng cột nhóm đã xử lý, không nối log bằng thứ tự hay timestamp, không xác nhận người độc nhất hoặc tác động nhân quả. Chỉ số mang nhãn Cohen_d trong ZIP khớp công thức hiệu chỉnh Hedges g; chương trình giữ cả số nguồn và d chưa hiệu chỉnh. Chi tiết ở docs/Du_lieu_GBL_da_tai.md.

Hai mẫu nhu cầu có MAE khi dùng cả năng lực và gắn kết thấp hơn baseline trong từng mẫu, nhưng không đo đầy đủ nội tâm hóa bảo mật. Không ghép các người khác nhau giữa các nghiên cứu để bù cột thiếu. Không xem nhiều seed, lần chạy, thời điểm hoặc nhóm can thiệp là dataset độc lập.

## 4. Đối chiếu yêu cầu thầy

| Yêu cầu | Trạng thái | Căn cứ và giới hạn |
|---|---|---|
${requirements.map(r=>`| ${r.requirement} | ${r.status} | ${r.detail} |`).join('\n')}

Không xác nhận “đủ mô hình trên ba bộ” khi dữ liệu chưa cho phép. Có thể hoàn thành một báo cáo về tái dựng phần công khai và giới hạn tái lập, nhưng việc này không tự thay thế tiêu chí ba bộ mà thầy yêu cầu.

## 5. Demo trong khoảng 5–7 phút

1. **Bài gốc Assal:** chỉ hai câu hỏi nghiên cứu, Hình 5 trên PDF gốc và ba thành phần; giải thích mô hình khái niệm. Không mở phần RPZ cũ.
2. **Bảng công bố:** chỉ Bảng 1 và B1, giải thích một sai khác có căn cứ. Bảng 2/C1 có thể mở khi thầy hỏi.
3. **Dữ liệu kiểm chứng Assal:** mở bảng ba nghiên cứu liên quan bảo mật, chỉ đúng nguồn IaC và một ví dụ có neo trang/ô. Nêu rõ 21 ví dụ dự thảo chưa phải kiểm chứng toàn bộ mô hình; ma trận nguồn ghi phần đo được và phần thiếu.
4. **Dữ liệu GBL:** chỉ hai nhóm, alpha thấp và bảng đối chiếu. Đây là minh chứng chương trình kiểm tra dữ liệu thay vì ép kết quả khớp.
5. **Phần mở rộng hai mẫu nhu cầu:** chỉ baseline so với năng lực + gắn kết; cùng fold, không rò rỉ chuẩn hóa. Không nói đây là accuracy bảo mật.
6. Kết thúc bằng trạng thái yêu cầu và các giới hạn dưới đây. Không cần chạy toàn bộ verify trong khi trình bày; các kết quả đã lưu. Nếu cần chạy mã ngắn: npm.cmd run paper hoặc npm.cmd run gbl.

Lời giới thiệu có thể dùng: “Em dựng lại phần công khai của bài Assal về kiến thức và động lực bảo mật. Em biểu diễn mô hình, kiểm tra bảng và đối chiếu dữ liệu công khai. Các thử nghiệm mở rộng được ghi riêng; em không khẳng định đã tái lập toàn bộ phỏng vấn hay xác nhận tất cả quan hệ của mô hình.”

## 6. Hạn chế của chính đề tài

- Chưa có transcript gốc để tái mã hóa độc lập quá trình Grounded Theory của Assal.
- Dữ liệu thứ cấp khác đối tượng, câu hỏi và đơn vị đo; chưa đủ ba nguồn cho cùng toàn bộ phạm vi phân tích.
- Mã hóa ví dụ có hỗ trợ của trợ lý, chưa có rà soát độc lập. Không báo độ đồng thuận hay accuracy tự tạo.
- Một số thang ngắn có độ tin cậy thấp; GBL có alpha rất thấp và không đủ thành phần cần thiết.
- Cắt ngang, tự khai và trích đoạn chọn lọc không chứng minh quan hệ nhân quả/vòng phản hồi.
- Có sai khác giữa bảng, gói dữ liệu và bản xuất bản; nguyên nhân chưa được tác giả xác nhận.
- Mã người/nhóm thiếu ở một số nguồn khiến không xác minh được liên kết và tính độc lập của người trả lời.

Để thực hiện đúng phần còn thiếu, cần dữ liệu phù hợp được cấp quyền và một đặc tả phân tích nhất quán. Với định tính có thể dùng phỏng vấn đủ ngữ cảnh; không bắt buộc tạo khảo sát số. Các bản nháp xin dữ liệu đã có, chưa gửi tới ai. Không thay bài gốc hoặc bịa phản hồi để chốt yêu cầu.

## 7. Mở file nào khi thầy hỏi

- Mô hình bài gốc: sources/assal/Assal2025JCyberSec.pdf, data/assal/figure5_model.json, lib/paper.mjs.
- Bảng của bài: results/assal_reconstruction.json và lib/published_tables.mjs.
- Mười bài nền: results/literature_verified.csv; nguồn metadata: sources/literature.
- So sánh định lượng từng phần: lib/assal_extension.mjs, results/assal_partial_benchmark.json.
- Phỏng vấn thứ cấp: lib/framework_corpora.mjs, results/framework_corpora.json.
- Ba nghiên cứu bảo mật: lib/iac.mjs, lib/framework_rules.mjs, results/iac_checks.json, results/three_security_studies.csv; xem docs/Ba_nguon_bao_mat_ap_dung_Assal.md.
- GBL: lib/gbl.mjs, results/gbl_checks.json; nguồn ZIP giữ nguyên và kiểm tra checksum.
- Toàn bộ kiểm tra: results/project_verification.json, results/research_readiness.json, results/delivery_manifest.json.

Gói này chưa tạo Word hoặc PowerPoint mới. Các file Word/PPT cũ không nằm trong gói bàn giao. Không có Python. Những phần chưa đáp ứng được ghi rõ để tránh trình bày quá mức kết quả đã làm.
`;
await fs.writeFile(new URL('BAT_DAU_O_DAY.md',root),md);
await fs.writeFile(new URL('MO_DAU_TIEN.txt',root),'DU AN DAO QUOC TRUNG - BAN BAN GIAO 15/12/2026\r\n\r\nDOC TRUOC: BAT_DAU_O_DAY.md\r\n\r\nMO WEB: nhap doi CHAY_WEB.cmd hoac npm.cmd start\r\nDIA CHI: http://127.0.0.1:3039/#paper\r\nKIEM TRA: KIEM_TRA_TOAN_BO.cmd hoac npm.cmd run verify\r\nGBL: npm.cmd run gbl\r\nBA NGHIEN CUU BAO MAT: npm.cmd run iac\r\n\r\n'+testCount+' kiem thu chuong trinh da dat. Ba corpus bao mat da doi chieu khung; chua kiem chung toan bo mo hinh.\r\nKhong dung Python. Chua tao Word/PPT moi.\r\nXem results/teacher_requirements.csv de biet tung yeu cau.\r\n');
const base=fileURLToPath(root),files=[];
async function walk(folder){for(const ent of await fs.readdir(folder,{withFileTypes:true})){if(['node_modules','.git','.vscode'].includes(ent.name))continue;const p=path.join(folder,ent.name),rel=path.relative(base,p).replaceAll('\\','/');if(ent.isDirectory())await walk(p);else if(!/\.(?:docx|pptx)$/i.test(ent.name)&&!rel.startsWith('docs/Bao_cao_Quoc_Trung.')&&!['results/delivery_manifest.json','scripts/build_document.mjs'].includes(rel)){const b=await fs.readFile(p);files.push({path:rel,bytes:b.length,sha256:hash(b)});}}}
await walk(base);files.sort((a,b)=>a.path.localeCompare(b.path));
await fs.writeFile(new URL('results/delivery_manifest.json',root),JSON.stringify({checked_on:'2026-12-15',base_paper:status.base_paper,technical_verification_passed:verification.passed,complete_teacher_requirements:status.complete_teacher_requirements,full_model_validations:status.independent_full_assal_security_validations,bibliography_verified:bibliography.length,requirements,files,scope:'Portable code/data/results handoff with disclosed research gaps; not confirmation that unmet academic requirements have been completed. Dependencies, original old Word/PPT documents and the manifest itself are excluded from the source-file hash inventory.'},null,2)+'\n');
console.log(JSON.stringify({bibliography_verified:bibliography.length,source_files_hashed:files.length,technical_verification_passed:verification.passed,complete_teacher_requirements:status.complete_teacher_requirements}));
