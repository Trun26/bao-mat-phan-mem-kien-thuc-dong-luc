import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const [r,status,verify,delivery]=await Promise.all(['results/research_evaluation.json','results/research_readiness.json','results/project_verification.json','results/delivery_manifest.json'].map(read));
if(!verify.passed||!r.repeats.all_identical||r.distinct_security_study_corpora!==3)throw Error('Research delivery requires passing verified results');
const testCount=Number(verify.tests.output.match(/\btests\s+(\d+)/)?.[1]);
status.selected_excerpt_evaluation={calculation_completed:true,studies:r.distinct_security_study_corpora,selected_draft_examples:r.selected_excerpts,strict_examples:r.scenarios[1].selected_excerpts,repeat_computation_identical:r.repeats.all_identical,independent_coding_completed:false,all_relations_confirmed:false,results:'results/research_evaluation.json',report:'docs/Ket_qua_doi_chieu_ba_nguon.md'};
await fs.writeFile(new URL('results/research_readiness.json',root),JSON.stringify(status,null,2)+'\n');
const md=`# Bắt đầu ở đây · Đào Quốc Trung

MSSV 1150080121 · Bài gốc: [Assal và cộng sự, Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Mở chương trình

1. VS Code → File → Open Folder → H:\\DT039_BaoMat_QuocTrung_20261214.
2. Terminal → New Terminal, chạy npm.cmd start. Hoặc bấm đôi CHAY_WEB.cmd trong thư mục.
3. Mở http://127.0.0.1:3039/#paper. Trang **Dữ liệu kiểm chứng Assal** có kết quả đối chiếu ba nguồn ở đầu trang.

Nếu đã có server cũ chạy, Ctrl+C ở đúng terminal của server rồi chạy lại để nạp mã mới. Không cần Docker hoặc Python cho project này. Node.js 24 và thư viện đã được khóa phiên bản; gói ZIP có sẵn node_modules để chạy trên máy Windows có Node phù hợp.

## Phần đã làm và nơi xem

| Nội dung | Kết quả và tệp |
|---|---|
| Bài gốc và mô hình | PDF gốc, các thành phần năng lực/gắn kết/tự chủ và bộ mã thực thi; trang Bài gốc Assal |
| Bảng công bố | Bốn bảng được biểu diễn/đối chiếu; results/assal_reconstruction.json |
| Nghiên cứu liên quan | 10 bài xuất bản có DOI, phương pháp, hạn chế và hướng kế thừa; results/literature_verified.csv |
| Ba corpus bảo mật | Review code, thư viện nguồn mở và IaC; nguồn, checksum và neo bằng chứng |
| Phân tích đối chiếu | ${r.selected_excerpts} ví dụ dự thảo; còn ${r.scenarios[1].selected_excerpts} khi chỉ giữ trải nghiệm bảo mật trực tiếp; results/research_evaluation.json |
| Độ nhạy | So sánh hai phạm vi, bỏ lần lượt một mã người trong từng nguồn; results/research_sensitivity.csv và research_leave_one_out.csv |
| Truy nguồn | Mã ví dụ, nguồn trang/ô, đoạn neo, diễn giải, nhãn và lý do giữ/loại; results/research_evidence_audit.csv |
| Chạy lặp | Ba lần cùng đầu vào khớp hash; đây là kiểm tra tính lặp xác định |
| Chương trình | ${testCount} kiểm thử đạt; results/project_verification.json |

**Kết luận chính:** ${r.interpretation.conclusion_vi}

21 đoạn được chọn có chủ đích; chưa mã hóa toàn bộ ba corpus. Nhãn có trợ lý hỗ trợ và chưa có người mã hóa độc lập rà soát. Số đoạn không phải tỷ lệ người, độ chính xác hay kết quả huấn luyện ML.

## Chạy lại kết quả

    npm.cmd run paper
    npm.cmd run research

Kiểm tra toàn bộ: npm.cmd run verify hoặc KIEM_TRA_TOAN_BO.cmd. Các kết quả được lưu ở results; khi demo không cần chạy lại toàn bộ pipeline.

## Đọc bản kết quả để chuẩn bị báo cáo

Mở **docs/Ket_qua_doi_chieu_ba_nguon.md**. Tệp này phân biệt kết quả tác giả, phần dựng lại từ bảng công bố và phân tích thứ cấp của đề tài. Hướng dẫn nói/demo: **docs/Huong_dan_demo.md**.

Thứ tự trình bày: bài gốc và câu hỏi nghiên cứu → mô hình ba thành phần → phần bảng đã dựng lại → ba nguồn thật → kết quả đối chiếu và độ nhạy → giới hạn, phần chưa kiểm chứng. Khi hỏi code, mở lib/research_evaluation.mjs và lib/framework_rules.mjs.

## Phạm vi chưa hoàn thành

- Chưa có transcript gốc Assal để tái mã hóa toàn bộ nghiên cứu Grounded Theory.
- Ba nguồn có thể đối chiếu từng thành phần, nhưng chưa đủ dữ liệu tương thích để kiểm chứng toàn bộ quan hệ/nội tâm hóa bảo mật trên cả ba.
- Chưa có mã hóa độc lập; không báo kappa hoặc accuracy tự tạo.
- Assal không công bố checkpoint ML; mã Node.js là triển khai đối chiếu của đề tài.

Đã hoàn thành phép tính trong phạm vi phân tích 21 đoạn; **chưa thể gọi là hoàn thành toàn bộ yêu cầu nghiên cứu của thầy**. Đây là giới hạn bằng chứng, không phải một lỗi chạy lệnh. Không cần mọi kết quả phải ủng hộ mô hình mới được báo cáo, nhưng cũng không đổi tên phân tích từng phần thành xác nhận toàn mô hình.

Lần tìm bổ sung và lý do các nguồn khác chưa dùng được: sources/eligibility/search_closeout_20261215.json. Không kết luận rằng dữ liệu phù hợp không tồn tại ở bất kỳ đâu. Không gửi email tới tác giả.

Các trang OSF, Mobile, Abertay, hai mẫu nhu cầu và GBL là phân tích bổ trợ, không dùng để lấp ba kiểm chứng Assal. Không cần trình bày hết khi báo cáo đề tài gốc. Chưa tạo Word/PPT mới.
`;
await fs.writeFile(new URL('BAT_DAU_O_DAY.md',root),md);
await fs.writeFile(new URL('MO_DAU_TIEN.txt',root),'DAO QUOC TRUNG - BAN CAP NHAT 15/12/2026\r\n\r\nDOC: BAT_DAU_O_DAY.md\r\nMO: CHAY_WEB.cmd\r\nWEB: http://127.0.0.1:3039/#assal-data\r\nCHAY LAI PHAN TICH: npm.cmd run research\r\nKIEM TRA TOAN BO: KIEM_TRA_TOAN_BO.cmd\r\n\r\n'+testCount+' kiem thu chuong trinh dat.\r\nBa corpus bao mat, 21 vi du du thao, 11 giu lai trong pham vi chat.\r\nChua kiem chung toan bo moi quan he Assal tren ba bo.\r\nChua tao Word/PPT. Khong dung Python.\r\n');
const demo=`# Cách báo cáo và demo

## Lời trình bày khoảng 5 phút

“Đề tài của em dựa trên bài Assal về cách lập trình viên học và chủ động thực hiện bảo mật. Tác giả phỏng vấn 13 người, phân tích Grounded Theory và đề xuất khung gồm cảm nhận năng lực, sự gắn kết và tính tự chủ. Đây là khung giải thích, không phải mô hình ML có trọng số tải về.

Em dựng lại phần công khai gồm các bảng và cấu trúc khung. Từ Bảng 1, em tính được trung bình kinh nghiệm 9,384615 năm; mô tả bài ghi 9,35. Em giữ sai khác khoảng 0,034615 năm để đối chiếu, chưa kết luận nguyên nhân.

Để xem khung có áp dụng được ngoài bài gốc hay không, em dùng ba nguồn phản hồi công khai về review code, thư viện nguồn mở và tuân thủ IaC. Em đối chiếu 21 ví dụ có neo trang hoặc ô theo cùng một bộ mã. Đây là các đoạn chọn có chủ đích, chưa phải toàn bộ phỏng vấn đã mã hóa.

Kết quả cho thấy rào cản kiến thức xuất hiện trong ví dụ ở cả ba bối cảnh. Khi loại ý định giả định và hỗ trợ chỉ về kiến trúc, còn 11 đoạn. Bằng chứng gắn kết và tự chủ giảm; một số kết quả mất khi bỏ một mã người. Vì vậy dữ liệu hiện có hỗ trợ đối chiếu từng phần, chưa đủ kiểm chứng toàn bộ các quan hệ của mô hình.

Phần em xây dựng là chương trình kiểm tra nguồn, áp dụng bộ mã thống nhất, đối chiếu các phạm vi và xuất kết quả. Nhãn vẫn là dự thảo có trợ lý hỗ trợ, chưa có người mã hóa độc lập. Em không báo accuracy hoặc kết quả nhân quả.”

## Thao tác demo ngắn

1. Chạy npm.cmd start, mở http://127.0.0.1:3039/#paper. Chỉ PDF và mô hình ba thành phần.
2. Mở Dữ liệu kiểm chứng Assal. Chỉ bảng Kết quả đối chiếu ba nguồn: 21 đoạn ban đầu và 11 đoạn dưới tiêu chí chặt.
3. Mở Tra từng đoạn, chọn DEP-E05 hoặc IAC-E08. Chỉ nguồn ô/trang, nhãn ban đầu và lý do loại ở phân tích độ nhạy.
4. Mở Độ nhạy khi bỏ một mã người; giải thích khoảng 0–1 cho thấy phụ thuộc một ví dụ.
5. Bấm CSV so sánh để xuất bảng. Nếu cần chạy code tại chỗ, chạy npm.cmd run research; mở results/research_sensitivity.csv.

Không cần chạy nhiều bộ bổ trợ khi demo. File code chính: lib/research_evaluation.mjs; quy tắc chung: lib/framework_rules.mjs. Toàn bộ kiểm thử: npm.cmd run verify. Đọc kết luận và giới hạn trong docs/Ket_qua_doi_chieu_ba_nguon.md.
`;
await fs.writeFile(new URL('docs/Huong_dan_demo.md',root),demo);
await fs.writeFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),'# Bộ kết quả hiện tại\n\nBắt đầu: ../BAT_DAU_O_DAY.md.\n\nKết quả hợp nhất, số liệu và giới hạn: [Kết quả đối chiếu ba nguồn](Ket_qua_doi_chieu_ba_nguon.md).\n\nCách trình bày: [Hướng dẫn demo](Huong_dan_demo.md).\n\nCác ghi chú cũ ở tài liệu khác có thể phản ánh mốc trước khi có nguồn IaC; không cộng các mốc thành thêm dataset hoặc thí nghiệm.\n');
delivery.requirements.find(x=>x.requirement==='Ổn định, lỗi và giới hạn').detail='Đã tính hai phạm vi bằng chứng, bỏ lần lượt một mã người và lặp tính ba lần. Có nhật ký giữ/loại. Không phải nhãn độc lập, prevalence hay kiểm chứng nhân quả.';
delivery.requirements.find(x=>x.requirement==='Ổn định, lỗi và giới hạn').evidence='results/research_evaluation.json';
const q=x=>'"'+String(x??'').replaceAll('"','""')+'"';
await fs.writeFile(new URL('results/teacher_requirements.csv',root),'\ufeffrequirement,status,detail,evidence\n'+delivery.requirements.map(x=>[x.requirement,x.status,x.detail,x.evidence].map(q).join(',')).join('\n')+'\n');
await fs.writeFile(new URL('docs/Tinh_trang_yeu_cau.md',root),'# Yêu cầu và phần đã làm\n\n| Yêu cầu | Trạng thái | Bằng chứng và giới hạn |\n|---|---|---|\n'+delivery.requirements.map(x=>`| ${x.requirement} | ${x.status} | ${x.detail} (${x.evidence}) |`).join('\n')+'\n\nĐã hoàn thành phép tính đối chiếu 21 đoạn trong ba nguồn. Đây chưa phải hoàn tất kiểm chứng toàn mô hình hoặc tất cả yêu cầu của thầy.\n');
delivery.selected_excerpt_evaluation=status.selected_excerpt_evaluation;
const base=fileURLToPath(root),files=[];
async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(['node_modules','.git','.vscode'].includes(e.name))continue;const p=path.join(dir,e.name),rel=path.relative(base,p).replaceAll('\\','/');if(e.isDirectory())await walk(p);else if(!/\.(?:docx|pptx)$/i.test(e.name)&&!rel.startsWith('docs/Bao_cao_Quoc_Trung.')&&!['results/delivery_manifest.json','scripts/build_document.mjs'].includes(rel)){const b=await fs.readFile(p);files.push({path:rel,bytes:b.length,sha256:createHash('sha256').update(b).digest('hex')});}}}
await walk(base);delivery.files=files.sort((a,b)=>a.path.localeCompare(b.path));await fs.writeFile(new URL('results/delivery_manifest.json',root),JSON.stringify(delivery,null,2)+'\n');
console.log(JSON.stringify({selected_excerpt_calculation_completed:true,technical_tests:testCount,hashed_files:files.length,complete_teacher_requirements:false}));
