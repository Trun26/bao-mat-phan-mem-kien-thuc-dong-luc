import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),r=JSON.parse(await fs.readFile(new URL('results/sdt_partial_checks.json',root),'utf8'));
const fmt=(n,d=3)=>n===null?'không xác định':Number(n).toFixed(d).replace('.',',');
const sources=[
 {id:'russo2024',paper_doi:'10.1145/3638244',dataset_url:'https://zenodo.org/records/10778925',raw_n:192,analysis_n:192,competence:'6 câu tâm lý chung',relatedness:'6 câu tâm lý chung',autonomy:'6 câu tâm lý chung',security_outcome:'Không',availability:'Đã tải và chấm điểm',eligibility:'Một phần; thiếu ngữ cảnh bảo mật'},
 {id:'russo2023_confirmatory',paper_doi:'10.1007/s10664-023-10293-z',dataset_url:'https://zenodo.org/records/7298506',raw_n:300,analysis_n:290,competence:'3 câu theo hoạt động',relatedness:'2 câu theo hoạt động',autonomy:'2 câu theo hoạt động',security_outcome:'Không',availability:'Đã tải và lọc theo mã tác giả',eligibility:'Một phần; thang đo thích nghi và thiếu ngữ cảnh bảo mật'},
 {id:'keller2026',paper_doi:'10.1016/j.cose.2026.104952',dataset_url:'https://osf.io/84xdr/',raw_n:268,analysis_n:228,competence:'Không có thang đo nhu cầu năng lực',relatedness:'Không có thang đo nhu cầu gắn kết',autonomy:'Đo điều chỉnh động lực; không đồng nhất với nhu cầu tự chủ',security_outcome:'Ý định tuân thủ tự khai; không phải hành vi quan sát',availability:'Đã tải; mới lọc chú ý và thời gian',eligibility:'Một phần; không đủ ba thành phần của Assal'},
 {id:'gangire2021',paper_doi:'10.1108/ICS-11-2020-0179',dataset_url:'https://ir.unisa.ac.za/handle/10500/27798',raw_n:263,analysis_n:0,competence:'Có trong nghiên cứu công bố',relatedness:'Có trong nghiên cứu công bố',autonomy:'Có trong nghiên cứu công bố',security_outcome:'Các câu hỏi hành vi bảo mật',availability:'Đã đọc luận văn 306 trang; chưa tìm được tệp câu trả lời từng người trong nguồn đã kiểm tra',eligibility:'Ứng viên cần xin dữ liệu; đối tượng nhân viên đại học, chưa phải lập trình viên'},
 {id:'karanassios2024',paper_doi:'10.1145/3679318.3685406',dataset_url:'https://doi.org/10.1145/3679318.3685406',raw_n:20,analysis_n:0,competence:'Bảng điểm SSD-SES và trích đoạn công bố',relatedness:'Không xác nhận được thang đo trực tiếp',autonomy:'WEIMS được nhắc trong phương pháp; không có đầy đủ dữ liệu từng người đã tải',security_outcome:'Phỏng vấn lập trình viên về bảo mật',availability:'Bài báo công khai; chưa lấy được transcript và dữ liệu từng câu hỏi',eligibility:'Nguồn gần đề tài; chưa đủ dữ liệu kiểm định'},
 {id:'ryan_osf',paper_doi:'10.1109/ICSE-SEIP66354.2025.00054',dataset_url:'https://osf.io/tfxp9/',raw_n:1100,analysis_n:863,competence:'Kiến thức tự đánh giá; không phải đầy đủ thang năng lực Assal',relatedness:'Hỗ trợ tổ chức; không đồng nhất với gắn kết',autonomy:'Không có thang đo trực tiếp',security_outcome:'Số hoạt động bảo mật CA tự khai',availability:'Có trong dự án trước',eligibility:'Phân tích bổ sung; chưa kiểm định đầy đủ mô hình Assal'},
 {id:'mobile2024',paper_doi:'10.1109/ICSME58944.2024.00081',dataset_url:'https://zenodo.org/records/13348080',raw_n:137,analysis_n:137,competence:'Không đủ',relatedness:'Không đủ',autonomy:'Không đủ',security_outcome:'Các biện pháp bảo mật ứng dụng di động',availability:'Có trong dự án trước',eligibility:'Không đủ bộ biến cần kiểm định Assal'},
 {id:'abertay2023',paper_doi:'10.1109/SPW54247.2022.9833858',dataset_url:'https://doi.org/10.6084/m9.figshare.24579100',raw_n:34,analysis_n:32,competence:'Không đủ',relatedness:'Không đủ',autonomy:'Không đủ',security_outcome:'Tần suất kiểm tra đầu vào',availability:'Có trong dự án trước',eligibility:'Không đủ bộ biến cần kiểm định Assal'}
];
await fs.writeFile(new URL('sources/sdt/dataset_screening.json',root),JSON.stringify({checked_on:r.checked_on,base_paper:r.original_paper,fully_eligible_downloaded:0,sources},null,2)+'\n');
const headers=Object.keys(sources[0]),quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
await fs.writeFile(new URL('results/assal_dataset_screening.csv',root),'\ufeff'+headers.join(',')+'\n'+sources.map(s=>headers.map(k=>quote(s[k])).join(',')).join('\n')+'\n');
const first=r.russo.waves[0],coding=r.russo_confirmatory.tasks.find(t=>t.task===1);
const scaleTable=s=>'| Thành phần | n đủ câu | Trung bình | Cronbach α |\n|---|---:|---:|---:|\n'+s.map(x=>`| ${x.construct} | ${x.complete_n} | ${fmt(x.complete_mean??x.mean)} | ${fmt(x.alpha)} |`).join('\n');
const assocTable=p=>'| Cặp biến | n | Spearman ρ | CI bootstrap 95% | p Holm |\n|---|---:|---:|---|---:|\n'+p.map(x=>`| ${x.a} – ${x.b} | ${x.n} | ${fmt(x.rho)} | [${fmt(x.ci[0])}; ${fmt(x.ci[1])}] | ${fmt(x.p_holm_within_wave??x.p_holm_within_task??x.p_holm,4)} |`).join('\n');
const md=`# Dữ liệu bổ sung để đối chiếu mô hình Assal

Ngày kiểm tra: 14/12/2026. Giữ bài gốc: [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005).

## Kết luận hiện tại

Đã tải và kiểm tra ba mẫu ứng viên. Hai mẫu có đủ ba thành phần tâm lý nhưng không có đầu ra bảo mật; mẫu còn lại đo động lực bảo mật và ý định tuân thủ nhưng thiếu các thang đo nhu cầu năng lực, gắn kết, tự chủ. Vì vậy **chưa đủ ba dataset phù hợp để kiểm chứng toàn bộ mô hình Assal**. Không gộp các câu trả lời của những người khác nhau để lấp các biến thiếu.

Bài Assal đề xuất mô hình khái niệm từ phỏng vấn. Các phép tính dưới đây là phần mở rộng định lượng của đề tài; không phải chạy lại mô hình có trọng số của Assal, không phải tái lập quan hệ nhân quả hay các vòng phản hồi.

## 1. Lập trình viên: nhu cầu tâm lý nói chung

Nguồn: [Zenodo 10778925](https://zenodo.org/records/10778925), bài [DOI 10.1145/3638244](https://doi.org/10.1145/3638244). Tệp gốc 192 dòng × 903 cột, trích 108 câu hỏi nhu cầu tâm lý qua sáu đợt. Không chuyển ID tuyển người, thời gian, dữ liệu sức khỏe tinh thần, thông tin nhân khẩu hay câu trả lời tự do vào bộ dùng trong dự án.

Mỗi thành phần gồm sáu câu thang 1–5; đảo các câu 2,4,6,8,10,12,14,16,18 bằng 6−x theo mã tác giả. Phân tích chính dùng đợt đầu và yêu cầu đủ sáu câu cho mỗi điểm. Kết quả:

${scaleTable(first.scales)}

${assocTable(first.pairs)}

Hai mối liên hệ năng lực–tự chủ và gắn kết–tự chủ dương trong mẫu. Chưa có căn cứ nói chúng tạo ra hành vi bảo mật. Các đợt 2–6 là quan sát lặp của cùng mẫu, chỉ mô tả độ nhạy; không tính thành các dataset độc lập. Kết quả đầy đủ nằm ở results/sdt_partial_checks.json.

## 2. Mẫu xác nhận về hoạt động phát triển phần mềm

Nguồn: [Zenodo 7298506](https://zenodo.org/records/7298506), bài [DOI 10.1007/s10664-023-10293-z](https://doi.org/10.1007/s10664-023-10293-z). Chỉ dùng tệp Confirmatory, không dùng tệp Exploratory 192 người vì có chồng lấn với nghiên cứu dọc ở mục 1.

Tệp gốc 300 người, còn ${r.russo_confirmatory.screened_n} sau lọc theo câu kiểm tra và thời gian ≥240 giây của tác giả. Kiểm tra ID tuyển người cục bộ không thấy trùng chính xác giữa hai mẫu; không đưa các ID này vào tệp trích. Kết quả kiểm tra trùng chỉ hỗ trợ đánh giá độc lập, không bảo đảm mọi khả năng trùng không được công bố đều bị loại.

Các câu hỏi nói về từng hoạt động. Chọn Coding làm phân tích chính; không gộp các hoạt động thành hàng độc lập vì một người có nhiều hoạt động. Có ${coding.three_scales_complete_n} người đủ cả ba điểm Coding; n theo từng thành phần/cặp biến được giữ riêng.

${scaleTable(coding.scales)}

${assocTable(coding.pairs)}

**Cần thận trọng về thang đo:** α tự chủ khoảng ${fmt(coding.scales.find(s=>s.construct==='autonomy').alpha)} và năng lực khoảng ${fmt(coding.scales.find(s=>s.construct==='competence').alpha)} trong phần Coding. Không coi các thang thích nghi này tự động tương đương với thang sáu câu của mục 1. Không có đầu ra bảo mật; chưa kiểm định toàn bộ Assal.

## 3. Động lực và ý định tuân thủ bảo mật

Nguồn: [OSF 84xdr](https://osf.io/84xdr/), bài [DOI 10.1016/j.cose.2026.104952](https://doi.org/10.1016/j.cose.2026.104952). Đã tải Motivational_Qualities.sav và mã R của tác giả. Có 268 phản hồi; còn ${r.keller.after_attention_and_duration_n} sau bước lọc bốn câu chú ý và thời gian >390 giây.

${scaleTable(r.keller.scales)}

${assocTable(r.keller.pairs)}

Đây là kiểm tra thăm dò trên mẫu sau lọc đầu tiên. Tác giả còn loại IRV và ngoại lệ đa biến để phân tích mẫu 218 người. Phần này chưa tái lập toàn bộ các bước đó, CFA, phân nhóm tiềm ẩn hay hệ số hồi quy của bài Keller.

Đối tượng là nhân viên văn phòng. Identified/intrinsic regulation là lý do thực hiện bảo mật, không phải thang đo trực tiếp competence/relatedness/autonomy của mô hình Assal. Ý định cũng không phải hành vi bảo mật quan sát được. Không dùng các cột động lực thay cho những cột nhu cầu còn thiếu.

## 4. Nguồn sát ba thành phần và bảo mật hơn nhưng còn thiếu tệp gốc

[Gangire, Da Veiga và Herselman, 2021](https://doi.org/10.1108/ICS-11-2020-0179) khảo sát 263 nhân viên đại học với các yếu tố competence, relatedness, autonomy và hành vi bảo mật. Đã tải và kiểm tra [luận văn 306 trang](https://ir.unisa.ac.za/handle/10500/27798), gồm bảng hỏi và các thống kê tổng hợp. Trong tài liệu và danh mục tệp đã kiểm tra chưa tìm thấy ma trận câu trả lời từng người tải được. Đây là ứng viên để xin dữ liệu, chưa được tính là dataset đã có. Đối tượng vẫn khác lập trình viên, nên ngay cả khi được cấp dữ liệu cũng cần nêu giới hạn chuyển bối cảnh.

[Karanassios và cộng sự, 2024](https://doi.org/10.1145/3679318.3685406) gần bối cảnh lập trình viên bảo mật hơn, nhưng chưa lấy được transcript và toàn bộ câu trả lời thang đo; các bảng/trích đoạn công bố không thay thế được dữ liệu đầy đủ.

## 5. Còn thiếu gì để kiểm chứng trên ba bộ đúng phạm vi?

Mỗi bộ cần có **cùng người trả lời** cung cấp các thang năng lực bảo mật, gắn kết trong nhóm, tính tự chủ/động lực tự nguyện, cơ hội học và hợp tác, cùng đầu ra thực hành bảo mật. Cần có bảng hỏi, quy tắc chấm điểm, thông tin tuyển mẫu và quyền sử dụng.

Ba bộ phải là ba mẫu được thu thập độc lập; không lấy ba seed, ba đợt của cùng người, hoặc ba nhóm được chia từ một CSV. Chỉ khảo sát cắt ngang cho phép đối chiếu quan hệ, chưa kiểm chứng hướng tác động hay vòng phản hồi. Muốn kiểm tra các phần đó cần dữ liệu dọc/can thiệp phù hợp.

Ưu tiên xin dữ liệu Assal kèm bộ mã hóa để tái dựng nghiên cứu định tính, đồng thời xin ma trận khảo sát Gangire và đánh giá câu hỏi gốc. Nếu chưa có dữ liệu tương thích, cần thu thập ba mẫu lập trình viên độc lập bằng cùng bộ câu hỏi được thử nghiệm/kiểm định; xác định cỡ mẫu bằng phân tích công suất cho mô hình dự kiến. Đây là dữ liệu chưa thu thập, không tạo bản CSV giả hoặc tự thêm nhãn cho đủ yêu cầu.

Không điền số liệu từ Kaggle chỉ vì có từ khóa cybersecurity. Chỉ chọn khi có câu hỏi gốc và ánh xạ được đúng các biến cần đo.

## Chạy lại phần đã làm

Trong thư mục dự án chạy:

\x60\x60\x60powershell
npm.cmd run sdt
npm.cmd test
\x60\x60\x60

Kết quả JSON: results/sdt_partial_checks.json. Bảng chấm điểm sáu đợt: results/russo_sdt_scales.csv. Bảng sàng lọc nguồn: results/assal_dataset_screening.csv. Manifest và quy tắc: sources/sdt/manifest.json. Các tệp *_items.csv chỉ giữ biến phân tích và kiểm tra chất lượng. Chương trình dùng JavaScript/Node.js, không dùng Python; không tạo Word.

Các tệp có checksum. Thay dữ liệu mà chưa kiểm tra nguồn và cập nhật manifest sẽ bị từ chối. Nguồn có thông tin giấy phép chưa rõ được giữ cục bộ cho học tập; chưa phát hành lại các tệp thô.
`;
await fs.writeFile(new URL('docs/Du_lieu_kiem_chung_Assal.md',root),md);
console.log('Đã ghi docs/Du_lieu_kiem_chung_Assal.md và bảng sàng lọc nguồn.');
