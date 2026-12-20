import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8')),hash=b=>createHash('sha256').update(b).digest('hex');
const [full,verify,paper,papers,refs,selected,eligibility]=await Promise.all(['results/full_corpus_review.json','results/project_verification.json','results/assal_reconstruction.json','data/literature.json','sources/literature/verification.json','results/research_evaluation.json','results/source_eligibility.json'].map(read));
if(!full.analysis_completed||!full.repeated_calculations.identical||!verify.passed)throw Error('Delivery requires completed declared analysis and passing program checks');
const tests=Number(verify.tests.output.match(/\btests\s+(\d+)/)?.[1]);if(!Number.isInteger(tests))throw Error('Missing test count');
const norm=s=>String(s).replace(/<[^>]+>/g,'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''),bib=[];
for(const [i,p]of papers.entries()){const rec=refs.records.find(x=>x.doi.toLowerCase()===p.doi.toLowerCase());if(!rec?.verified)throw Error('Unverified bibliography DOI');const m=await read(rec.metadata_file);if(String(m.doi).toLowerCase()!==p.doi.toLowerCase()||norm(m.title+(m.subtitle?': '+m.subtitle:''))!==norm(p.title)||!['journal-article','proceedings-article'].includes(m.type))throw Error('Bibliography metadata mismatch');bib.push({number:i+1,...p,doi_url:'https://doi.org/'+p.doi,metadata_file:rec.metadata_file});}
const q=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const saveCsv=async(p,cols,rows)=>fs.writeFile(new URL(p,root),'\ufeff'+cols.join(',')+'\n'+rows.map(row=>cols.map(c=>q(row[c])).join(',')).join('\n')+'\n');
await saveCsv('results/literature_verified.csv',['number','title','authors','year','venue','doi_url','method','gap','inherit'],bib);
const requirements=[
 {requirement:'Bài gốc và mô hình',status:'Đã dựng phần công khai',detail:'Giữ Assal DOI 10.1093/cybsec/tyaf005; PDF, bốn bảng, ba thành phần và bốn quan hệ. Chưa tái mã hóa transcript gốc không có trong dữ liệu được cung cấp.',evidence:'results/assal_reconstruction.json'},
 {requirement:'Ít nhất 10 nghiên cứu liên quan',status:'Đã lập bảng và xác minh DOI',detail:'10 bài xuất bản, phương pháp, giới hạn và kế thừa; không dùng arXiv. Kiểm tra metadata không đồng nghĩa đã tái lập 10 nghiên cứu.',evidence:'results/literature_verified.csv'},
 {requirement:'Khoảng trống và mục tiêu',status:'Đã đặc tả trong nghiên cứu thứ cấp',detail:'Kiểm tra khả năng áp dụng khung vào phản hồi công khai, chỉ ra phần dữ liệu quan sát được và phần không thể suy ra.',evidence:'docs/Ket_qua_nghien_cuu_hoan_chinh.md'},
 {requirement:'Dữ liệu và xử lý',status:'Đã thực hiện cho toàn bộ phạm vi đưa vào',detail:'114 trang review code, 296 ô bảo mật, 38 trang IaC; nguồn, checksum, loại trừ và quyết định không gán mã đều được giữ.',evidence:'results/full_corpus_coverage.csv'},
 {requirement:'Cùng khung trên ba nguồn',status:'Đã hoàn tất lượt áp dụng định tính',detail:'448 đơn vị được rà soát, 247 ghi nhận có neo. Cùng một bộ mã v2; kết quả có cả không quan sát được thành phần ở nguồn IaC. Không đồng nghĩa ba lần xác nhận toàn mô hình.',evidence:'results/full_corpus_review.json'},
 {requirement:'Kiểm tra quan hệ mô hình',status:'Đã đối chiếu 12 cặp nguồn–quan hệ',detail:'Đánh dấu câu chuyện phù hợp và trường hợp chưa tìm được trong lần mã hóa. Không có hệ số tác động/kiểm chứng nhân quả được tạo ra.',evidence:'results/full_corpus_relations.csv'},
 {requirement:'Ổn định và phân tích lỗi/giới hạn',status:'Đã tính và công bố',detail:'Hai phạm vi bằng chứng trên cùng đơn vị, bỏ từng mã người và ba lần tính lặp. Có rào cản/ngoại lệ; không có người mã hóa độc lập.',evidence:'results/full_corpus_review.json'},
 {requirement:'Checkpoint ML và so sánh SOTA dự đoán',status:'Không có artifact ML trong bài Assal',detail:'Bài gốc là mô hình giải thích định tính. Không gọi bộ mã của đề tài là trọng số tác giả. Các baseline định lượng bổ trợ được giữ riêng, không thay thế kiểm chứng Assal.',evidence:'data/full_review/model.json'},
 {requirement:'Mã nguồn và bản chạy',status:'Đã kiểm tra kỹ thuật',detail:tests+' kiểm thử đạt; Node.js 24, thư viện khóa phiên bản, web chạy localhost, có CSV và dữ liệu truy nguồn.',evidence:'results/project_verification.json'},
 {requirement:'Word / PowerPoint',status:'Chưa tạo mới theo yêu cầu của sinh viên',detail:'Có bản kết quả Markdown và hướng dẫn báo cáo/demo để chuẩn bị nội dung sau.',evidence:'docs/Huong_dan_demo.md'}
 ];
await saveCsv('results/teacher_requirements.csv',['requirement','status','detail','evidence'],requirements);
const status={checked_on:'2026-12-15',base_paper:full.model.doi,technical_verification_passed:verify.passed,program_tests_passed:tests,declared_secondary_study_completed:full.analysis_completed,declared_included_units:448,reviewed_units:full.reviewed_units,source_anchored_evidence_records:full.evidence_records,three_corpus_framework_application_completed:full.coverage.every(s=>s.reviewed_units===s.included_units),relationship_assessments_completed:full.relationship_assessments_completed,causal_relationships_confirmed:0,teacher_acceptance_assessed:false,complete_teacher_requirements:false,completion_interpretation:'Declared secondary qualitative analysis is completed; this does not assert satisfaction of every literal ML/checkpoint requirement, teacher acceptance, original interview recoding or causal confirmation.',public_paper_tables_reconstructed:paper.publishedTables.published_table_inventory.length,related_doi_papers:bib.length,original_ml_checkpoint_available:false,original_full_transcripts_obtained:false,independent_human_coding_completed:false,source_compatibility_audit:{reviewed_sources:eligibility.source_records,full_scope_measured_validations:eligibility.completed_full_model_validations},selected_excerpt_evaluation:{calculation_completed:true,selected_draft_examples:selected.selected_excerpts,strict_examples:selected.scenarios[1].selected_excerpts,deprecated_as_main_result:true,replacement:'results/full_corpus_review.json'},primary_result:'results/full_corpus_review.json',report:'docs/Ket_qua_nghien_cuu_hoan_chinh.md'};
await fs.writeFile(new URL('results/research_readiness.json',root),JSON.stringify(status,null,2)+'\n');
const primary=full.scenarios.find(s=>s.id==='direct_security_self_reports'),names=Object.fromEntries(full.model.components.map(c=>[c.id,c.label_vi]));
const componentRows=primary.studies.flatMap(s=>full.model.components.map(c=>{const p=s.participant_states[c.id];return `| ${s.title} | ${c.label_vi} | ${s.scoped_participant_ids} | ${p.supporting_evidence+p.mixed_evidence} | ${p.barrier_evidence+p.mixed_evidence} | ${p.mixed_evidence} | ${p.not_established} |`;})).join('\n');
const relationRows=primary.studies.flatMap(s=>s.relations.map(l=>`| ${s.title} | ${names[l.from]} → ${names[l.to]} | ${l.marked_narrative_units} | ${l.cooccurring_component_units} | ${l.marked_narrative_units?'Có minh họa cơ chế':'Chưa tìm được minh họa trực tiếp trong lần mã hóa'} |`)).join('\n');
const report=`# Đối chiếu khung tiếp nhận bảo mật của Assal trên ba nguồn phản hồi công khai

Đào Quốc Trung · MSSV 1150080121 · 15/12/2026.

## 1. Bài toán và mục tiêu

Bài [Software security in practice: knowledge and motivation](https://doi.org/10.1093/cybsec/tyaf005) tìm hiểu cách người phát triển học bảo mật và lý do họ thực hiện hoặc chưa thực hiện bảo mật. Tác giả phân tích 13 cuộc phỏng vấn bằng Grounded Theory. Kết quả là các cách học, mã động lực và khung giải thích quá trình tiếp nhận bảo mật.

Đề tài giữ nguyên bài Assal, dựng lại phần công khai rồi áp dụng một đặc tả mã hóa thống nhất vào ba nghiên cứu có phản hồi liên quan bảo mật. Mục tiêu là xác định dữ liệu cung cấp được bằng chứng cho thành phần/cơ chế nào và kết luận phụ thuộc cách diễn giải đến mức nào. Đây là nghiên cứu thứ cấp; không đổi thành bài toán URL độc hại, không tạo phản hồi mới, không giả vờ có trọng số ML của Assal.

Hai câu hỏi của phần thực hiện:

1. Trong các phản hồi công khai, có bằng chứng tương thích với năng lực, gắn kết, tự chủ và những cơ chế mà Assal đề xuất không?
2. Kết quả thay đổi ra sao khi chỉ giữ tự thuật bảo mật trực tiếp, bỏ đại diện yếu và bỏ lần lượt một mã người trong nguồn?

## 2. Mô hình được kế thừa

- **Cảm nhận năng lực (competence):** hiểu biết, khả năng và sự tự tin liên quan xử lý bảo mật. Kiến thức tự thuật không phải bài kiểm tra kỹ năng hay điểm nhu cầu tâm lý đã xác nhận.
- **Sự gắn kết (relatedness):** cảm thấy được hỗ trợ và coi bảo mật là mục tiêu chung. Có đồng nghiệp hoặc công cụ không tự chứng minh cảm giác thuộc về; hỗ trợ công việc là bằng chứng cơ chế có giới hạn.
- **Tính tự chủ (autonomy):** tự nguyện coi trọng/thực hiện bảo mật vì giá trị, trách nhiệm hay sự thích thú. Không đồng nhất thích công cụ, thích giao diện hoặc chỉ thực hiện một thao tác với tự chủ.

Assal mô tả các vòng học/nhận thức–coi trọng bảo mật và hợp tác/gắn kết–cam kết bảo mật. Phần thực hiện đối chiếu bốn quan hệ C→A, R→A, A→C và A→R. Với A→C và A→R, lời kể tìm hiểu/hợp tác thêm mới là minh họa bước hoạt động; không chứng minh điểm năng lực/gắn kết đã tăng.

Bộ mã v2 do trợ lý hỗ trợ đặc tả cho dữ liệu thứ cấp, giữ ba thành phần gốc và thêm mã về hoạt động học/ngữ cảnh. Đây không phải mã hoặc nhãn chuẩn do tác giả phát hành. Bộ mã, định nghĩa và điều kiện không suy diễn nằm trong data/full_review/model.json. Bộ mã được chỉnh trong lúc đọc, không đăng ký trước và không được tối ưu bằng kết quả dự đoán.

## 3. Phần đã dựng lại từ bài gốc

Đã biểu diễn/đối chiếu bốn bảng công bố. Bảng 1 có 13 người, tổng kinh nghiệm 122 năm, trung vị 8; trung bình tính từ các dòng là 9,384615 so với mô tả 9,35, chênh khoảng 0,034615 năm. Giữ nguyên sai khác, chưa kết luận nguyên nhân.

Bảng 2 có 12 hoạt động học và các đặc điểm được trình bày lại. Bảng B1 cho số mã người phân biệt theo kiểu học 7/10/11; các nhóm có người trùng nên không cộng thành cỡ mẫu. P11 lặp trong một hoạt động được giữ ở bản chép và chỉ bỏ trùng đúng phép đếm cặp. Bảng C1 có 21 mã, không phải 21 người và không cung cấp tần suất để tự tạo tỷ lệ người theo mã.

Đây là dựng lại vật liệu công bố, không tái thực hiện toàn bộ mã hóa phỏng vấn gốc. Transcript gốc đầy đủ và checkpoint ML không có trong những vật liệu thu được.

## 4. Dữ liệu và phạm vi đưa vào

| Nguồn | Phần đưa vào | Đơn vị rà soát | Quyết định quan trọng |
|---|---|---:|---|
| [Braz & Bacchelli, review code](https://zenodo.org/records/6969369) · bài DOI 10.1145/3540250.3549135 | Sáu bản transcript CR5–CR10 đọc được | 114 trang | Bốn PDF CR1–CR4 lỗi mã hóa font, giữ tệp nhưng loại khỏi mã hóa văn bản |
| [Makarudze, thư viện nguồn mở](https://zenodo.org/records/20576332) | Mọi ô trả lời không trống của Q8–Q24, 21 mã R | 296 ô | 61 ô thiếu không chuyển thành câu trả lời âm; bảng phân tích do tác giả chuẩn bị không giả là transcript nguyên văn |
| [Falazi và cộng sự, tuân thủ IaC](https://zenodo.org/records/8252990) | Chín tài liệu trả lời chuẩn P1–P9 | 38 trang | Dùng toàn bộ biểu diễn đã chọn; không gọi là đã mã hóa hết transcript thô. Bản P2 trùng không tạo thêm người, P9 là bản dịch của nguồn |

Tổng cộng **448 đơn vị đã được đọc và ghi quyết định**. 100% bao phủ chỉ áp dụng cho phạm vi trên, không phải toàn bộ mọi vật liệu gốc của ba nghiên cứu. Ba đơn vị là trang/cell khác độ dài, không so tổng lượt mã như tỷ lệ phổ biến. Mã R1/P1 giữa nguồn không được nối; 36 mã trong các nguồn không phải 36 danh tính được xác minh độc lập. Nguồn được chọn vì phản hồi truy cập được, không phải mẫu tổng quan tài liệu có tính đại diện.

Nguồn review code CC BY 4.0; IaC CC BY-NC 4.0. Tệp thư viện mang copyright BTH, không tự suy ra giấy phép phân phối mở. Manifest và nguồn giữ tại sources/full_review/manifest.json; chương trình chỉ phục vụ trên localhost.

## 5. Phương pháp thực hiện

1. Đối chiếu tệp nguồn bằng checksum; khớp từng trang/ô với văn bản được mã hóa. Với transcript review code, bỏ số dòng lề và tiêu đề kỹ thuật để đọc; vẫn giữ nguyên tệp nguồn. Các giá trị số độc lập của IaC được giữ, không biến mức đồng ý công cụ thành điểm nhu cầu.
2. Đọc liên tục 29 lô, bao trọn 448 đơn vị. Phân biệt lời người tham gia với người phỏng vấn, mã lề và ghi chú của tác giả. Mỗi đơn vị có trạng thái đã rà soát, kể cả không có mã được gán.
3. Ghi **247 bản ghi bằng chứng**: mã, đoạn neo, loại phát biểu, diễn giải và nguồn. Một đơn vị có thể có nhiều mã, nên 247 không phải 247 người hay 247 quan sát độc lập.
4. Áp dụng cùng bộ mã v2 và cùng hàm frameworkEvidenceStates cho ba corpus. Không dùng bộ lọc từ khóa để tự suy ra nhu cầu. Chương trình tổng hợp quyết định diễn giải đã lưu, không tự chẩn đoán tâm lý.
5. So sánh hai phạm vi trên **cùng 448 đơn vị và cùng mẫu nguồn**. Phạm vi rộng giữ mọi bằng chứng có phân loại. Phạm vi chặt chỉ giữ self_report và loại task_ease_proxy/task_ability_proxy; giả định, ý định có điều kiện, đề xuất, kiến trúc gián tiếp và mô tả tổ chức không được tự đổi thành trải nghiệm cá nhân đã xảy ra.
6. Bỏ lần lượt một mã người trong từng nguồn và tính lại. Lặp tính ba lần với cùng mã hóa, so hash. Đây là kiểm tra độ nhạy và tính xác định của chương trình, không phải ba thí nghiệm độc lập hoặc độ đồng thuận giữa người mã hóa.

**Người mã hóa:** một trợ lý, có diễn giải khám phá; chưa có người mã hóa độc lập. Không gắn nhãn chuẩn tác giả, không báo kappa hay accuracy. Kiểm tra neo tồn tại không xác nhận diễn giải ngữ nghĩa đúng. Đây là giới hạn phương pháp của kết quả đã thực hiện.

## 6. Kết quả ba thành phần

Bảng dùng phạm vi chặt. Đơn vị đếm là mã người trong từng nguồn có ít nhất một bằng chứng được mã hóa, **không phải điểm nhu cầu hoặc tỷ lệ trong cộng đồng lập trình viên**. Có hỗ trợ và có rào cản có thể cùng một mã; cột Có cả hai ghi phần trùng đó.

| Nguồn | Thành phần | Mã người trong nguồn | Có hỗ trợ | Có rào cản | Có cả hai | Chưa xác lập |
|---|---|---:|---:|---:|---:|---:|
${componentRows}

Review code có người biết xử lý một số lỗi đơn giản nhưng đồng thời thừa nhận không đủ chuyên môn với lỗi phức tạp; không ép hai phát biểu thành một mức năng lực duy nhất. Bằng chứng giá trị bảo vệ người dùng/cách làm tốt và mục tiêu nhóm xuất hiện khi đọc rộng hơn sáu ví dụ ban đầu.

Nguồn thư viện có cả hỗ trợ từ cộng đồng, giá trị trách nhiệm/an toàn và khó khăn cập nhật. Nhiều đoạn chỉ nói công cụ, quy trình hoặc chưa quen một thuật ngữ, nên không tự gán thành năng lực tâm lý.

IaC có rào cản hiểu cách triển khai tuân thủ nhưng đa số câu hỏi nhằm đánh giá công cụ sau hướng dẫn. Khi loại sở thích công cụ, kiến trúc chung và đại diện yếu, lượt mã hóa này không tìm được bằng chứng gắn kết/tự chủ bảo mật trực tiếp. **Đó là một kết quả của phép đối chiếu đã thực hiện**, không phải một ô bị bỏ chạy; cũng không có nghĩa người tham gia không có các nhu cầu đó.

## 7. Kết quả bốn quan hệ

Đã đối chiếu đủ **12 cặp nguồn–quan hệ**. Câu chuyện được gán mã là cách diễn giải tự thuật, không phải hệ số của mô hình huấn luyện. Đồng xuất hiện C/R/A trong một trang/ô không chứng minh hướng tác động.

| Nguồn | Quan hệ | Đơn vị có câu chuyện được đánh dấu | Đơn vị đồng xuất hiện thành phần | Kết quả |
|---|---|---:|---:|---|
${relationRows}

Ví dụ R19 kể hiểu biết về tấn công tăng và vì quan tâm cả máy cá nhân nên thận trọng, tìm hiểu phiên bản trước khi cài. R4 kể thay đổi cách hiểu rủi ro rồi đọc kỹ phụ thuộc hơn. Các ví dụ tương thích một phần cơ chế hiểu biết–coi trọng–tìm hiểu tiếp của Assal. Chưa có đo lường trước/sau, đối chứng hoặc rà soát độc lập để xác nhận tác động và vòng phản hồi.

Chưa tìm được minh họa trực tiếp R→A trong lượt mã hóa này không phải kết luận bác bỏ quan hệ. Các bộ câu hỏi không được thiết kế đồng nhất để kiểm tra khung Assal, nên khả năng khơi gợi bằng chứng khác nhau.

## 8. Độ nhạy, ngoại lệ và lỗi diễn giải cần tránh

Tệp kết quả có hai phạm vi và khoảng số mã còn bằng chứng khi bỏ từng mã người. Việc loại ý định/kiến trúc/đại diện nhiệm vụ làm thay đổi một số số đếm; không báo kết quả thuận lợi nhất như kết quả duy nhất. Không gộp các nguồn để làm lớn cỡ mẫu, không chia ngẫu nhiên trang của cùng người thành mẫu kiểm thử độc lập.

Giữ cả trường hợp không thuận: R6 nói thích vá lỗi nhưng cũng cho rằng mã mở ít bị tấn công; sự thích thú không bảo đảm mọi niềm tin nguy cơ đúng. R10 quan tâm bảo mật nhưng góp ý bị từ chối và thiếu người review. R11 kể có lúc bỏ cảnh báo vì bận/không còn quan tâm dự án. Một số người biết rủi ro nhưng không có quyền sửa hoặc không thể đổi thư viện do deadline/tương thích. Đây là điều kiện giới hạn cách áp dụng khung, không phải lý do xóa câu trả lời hoặc giả một tác động tích cực.

Không có nhãn độc lập và phép đo hành vi khách quan để tính accuracy, không tạo hệ số tác động nhân quả từ số đoạn được gán mã. Các thí nghiệm định lượng OSF/Russo/GBL vẫn là phần bổ trợ riêng; không đổi tên chúng thành checkpoint hoặc kết quả tái lập Assal.

## 9. Kết luận và đóng góp của đề tài

Đã dựng vật liệu công khai của bài gốc, hoàn tất một lượt rà soát/mã hóa đơn trên toàn bộ phạm vi văn bản đưa vào của ba nghiên cứu, đối chiếu bốn quan hệ, kiểm tra độ nhạy và xây web truy nguồn/xuất bảng. Đóng góp triển khai là một quy trình minh bạch từ văn bản đến kết quả; đóng góp phân tích là chỉ ra phần nào có bằng chứng tương thích và phần nào không quan sát được từ dữ liệu thứ cấp.

Kết quả không phải ba lần xác nhận toàn bộ mô hình, không tái tạo Grounded Theory từ transcript gốc, và chưa có đánh giá nhân quả. Không có checkpoint ML của Assal để chạy nguyên xi; tiêu chí ML/SOTA trong ví dụ video không được giả hoàn thành bằng đổi tên bộ mã. Mức chấp nhận cách triển khai định tính theo yêu cầu học phần do giảng viên đánh giá; chương trình không tự cấp xác nhận đạt học phần.

## 10. Giới hạn và hướng mở rộng có căn cứ

Các giới hạn chính: một lượt mã hóa có trợ lý hỗ trợ; mất bốn transcript do trích xuất; dùng biểu diễn câu trả lời do tác giả chuẩn bị ở hai nguồn; nguồn/câu hỏi/độ dài khác nhau; chỉ tự thuật; chưa kiểm tra độc lập bản dịch; chưa có chuỗi đo đủ nhu cầu–hành vi theo thời gian.

Hướng mở rộng phù hợp là kiểm tra mã hóa với một người đọc độc lập, lấy thêm nguồn phỏng vấn có câu hỏi trực tiếp về ba thành phần hoặc dữ liệu theo thời gian được cấp quyền, rồi so sánh lại bằng cùng quy tắc. Nếu dùng Kaggle hoặc bộ số khác, phải kiểm tra câu hỏi, từ điển biến và đầu ra trước: dataset lỗ hổng mã nguồn hoặc nhận diện URL không tự kiểm chứng động lực người phát triển. Không giả rằng một nguồn sẽ có đủ cột chỉ vì tên có security.

Những hướng này là phát triển thêm hoặc cải thiện độ tin cậy của kết quả đã làm, không được ghi như đã thu thập hay chạy xong.

## 11. Tệp và lệnh tái chạy

    npm.cmd run paper
    npm.cmd run research
    npm.cmd run verify
    npm.cmd start

Kết quả chính: results/full_corpus_review.json. Các bảng xuất: full_corpus_coverage.csv, full_corpus_decisions.csv, full_corpus_evidence.csv, full_corpus_components.csv, full_corpus_relations.csv trong results. Dữ liệu mã hóa: data/full_review. Hàm tổng hợp: lib/full_corpus.mjs và lib/framework_rules.mjs.

Web: http://127.0.0.1:3039/#corpus-review. Báo cáo nói/demo: docs/Huong_dan_demo.md. Mười bài và khoảng trống/kế thừa: results/literature_verified.csv. Chưa tạo Word hoặc PowerPoint mới theo yêu cầu sinh viên.
`;
await fs.writeFile(new URL('docs/Ket_qua_nghien_cuu_hoan_chinh.md',root),report);
const guide=`# Bắt đầu ở đây · Đào Quốc Trung

## Mở bản hiện tại

Mở thư mục H:\\DT039_BaoMat_QuocTrung_20261214 bằng VS Code. Chạy npm.cmd start hoặc bấm CHAY_WEB.cmd. Vào http://127.0.0.1:3039/#corpus-review.

Nếu server cũ còn chạy, Ctrl+C ở đúng terminal đó rồi mở lại. Chương trình dùng Node.js 24, không cần Python hoặc Docker.

## Kết quả chính đã thực hiện

- Dựng lại bốn bảng/mô hình công khai của bài Assal; giữ sai khác phép tính có căn cứ.
- Mười bài liên quan có DOI, phương pháp, khoảng trống và kế thừa.
- Đã đọc và ghi quyết định đủ 448 đơn vị trong phạm vi chọn: 114 trang review code, 296 ô thư viện, 38 trang IaC.
- Có 247 ghi nhận bằng chứng, cùng bộ mã cho ba nguồn, 12 đối chiếu nguồn–quan hệ.
- Hai phạm vi bằng chứng trên cùng đơn vị, bỏ từng mã người, ba lần tính lặp và ${tests} kiểm thử chương trình đạt.
- Web có sổ mã hóa, văn bản nguồn, bộ mã và xuất CSV.

Đọc [bản kết quả nghiên cứu](docs/Ket_qua_nghien_cuu_hoan_chinh.md) và [cách báo cáo/demo](docs/Huong_dan_demo.md). Những tệp này thay cho kết quả 21 ví dụ trước đây. Kết quả 21 đoạn vẫn lưu để truy lịch sử, không còn là phần phân tích chính.

## Chạy lại

    npm.cmd run research
    npm.cmd run verify

Xem results/full_corpus_review.json và các file full_corpus_*.csv. Không cần chạy hết pipeline khi báo cáo.

## Cách hiểu trạng thái

Lượt phân tích định tính thứ cấp trong phạm vi đã công bố **đã hoàn tất**. Các giới hạn về nguồn, người mã hóa và nhân quả là hạn chế của kết quả; không phải bỏ trống các đơn vị đã đưa vào.

Giữ rõ phạm vi: không gọi 100% đơn vị chọn là toàn bộ transcript của mọi nguồn, không gọi nhãn có trợ lý hỗ trợ là nhãn chuẩn, không gọi ba lần tính là ba thí nghiệm. Không có checkpoint ML gốc Assal; chưa có căn cứ xác nhận toàn bộ mô hình nhân quả hoặc tự kết luận thầy đã chấp nhận mọi tiêu chí. Xem docs/Tinh_trang_yeu_cau.md.

Chưa tạo Word/PPT mới. Các phân tích định lượng cũ được giữ ở mục Dữ liệu bổ trợ và không thay thế bài Assal.
`;
await fs.writeFile(new URL('BAT_DAU_O_DAY.md',root),guide);
await fs.writeFile(new URL('README.md',root),'# Đề tài Assal · Đào Quốc Trung\n\nĐọc [BAT_DAU_O_DAY.md](BAT_DAU_O_DAY.md). Bản chính hiện tại dùng toàn bộ 448 đơn vị văn bản trong phạm vi đưa vào, thay cho 21 ví dụ chọn ban đầu.\n\nChạy phân tích: npm.cmd run research. Kiểm tra: npm.cmd run verify. Mở web: npm.cmd start → http://127.0.0.1:3039/#corpus-review.\n\n[Kết quả nghiên cứu và giới hạn](docs/Ket_qua_nghien_cuu_hoan_chinh.md) · [Hướng dẫn demo](docs/Huong_dan_demo.md).\n\nMột lượt mã hóa có trợ lý hỗ trợ; không có nhãn chuẩn hoặc người mã hóa độc lập. Không tạo kết quả nhân quả, checkpoint ML hoặc xác nhận đáp ứng mọi tiêu chí học phần. Chưa tạo Word/PPT mới.\n');
const demo=`# Báo cáo và demo

## Lời báo cáo khoảng 5 phút

“Đề tài của em dựa trên bài Assal về kiến thức và động lực bảo mật của người phát triển phần mềm. Tác giả phỏng vấn 13 người, phân tích Grounded Theory và đưa ra khung giải thích gồm cảm nhận năng lực, sự gắn kết và tính tự chủ. Ý chính là công cụ và tài liệu chưa đủ; cách học, hỗ trợ trong nhóm và lý do cá nhân coi trọng bảo mật cũng cần được xem xét.

Em dựng lại phần bảng và mô hình được công bố. Sau đó em đối chiếu cùng ba thành phần trên ba nguồn phản hồi về review code, thư viện nguồn mở và tuân thủ IaC. Toàn bộ phần đưa vào gồm 448 trang/ô đã được rà soát; có 247 ghi nhận bằng chứng. Đơn vị và phần bị loại được công bố rõ, không nói đây là toàn bộ transcript gốc của mọi nghiên cứu.

Kết quả có các ví dụ vừa biết xử lý lỗi đơn giản vừa gặp khó với lỗi phức tạp; có lý do bảo vệ người dùng và hỗ trợ trong nhóm. Nguồn IaC chủ yếu hỏi đánh giá công cụ, nên ở phạm vi chặt không tìm được bằng chứng tự chủ bảo mật trực tiếp. Đây là kết quả giới hạn dữ liệu, không phải em để một bộ chưa chạy.

Em cũng đối chiếu bốn quan hệ trên từng nguồn và giữ những câu chuyện phù hợp cơ chế, nhưng không suy ra quan hệ nhân quả từ số đoạn. Khi chỉ giữ tự thuật bảo mật trực tiếp hoặc bỏ một mã người, một số số đếm thay đổi. Chương trình cho xem rõ nguồn và cách tính thay vì chỉ đưa kết luận.

Phần em xây dựng là bộ dữ liệu đối chiếu có truy nguồn, quy tắc chung, phân tích độ nhạy và web xuất bảng. Việc mã hóa có trợ lý hỗ trợ, chưa có người mã hóa độc lập. Đây là nghiên cứu định tính thứ cấp, không phải checkpoint ML hoặc kết quả accuracy của bài Assal.”

## Demo 3–5 phút

1. Chạy npm.cmd start; mở http://127.0.0.1:3039/#paper. Chỉ PDF, ba thành phần và một bảng công bố.
2. Chọn **Kết quả ba nguồn**. Chỉ 448 đơn vị, ba nguồn và phần loại trừ; giải thích 100% là phạm vi đưa vào.
3. Xem bảng ba thành phần ở phạm vi chặt; chỉ dòng IaC không có bằng chứng tự chủ và giải thích câu hỏi công cụ khác động lực.
4. Trong sổ mã hóa chọn DEP-R19-Q11: xem văn bản, mã và diễn giải. Đây là câu chuyện kiến thức tăng → thận trọng/tìm hiểu thêm, chưa phải hệ số nhân quả.
5. Đổi sang phạm vi rộng để thấy ảnh hưởng việc giữ đề xuất/ý định/đại diện yếu. Mở độ nhạy bỏ mã người.
6. Bấm CSV ba thành phần hoặc CSV 448 quyết định. Khi cần chạy tại chỗ: npm.cmd run research. Kết quả chính ở results/full_corpus_review.json.

## Khi được hỏi model và code

Model gốc là khung tiếp nhận bảo mật C/R/A từ Hình 5, không phải mạng ML có trọng số. Mở data/full_review/model.json để chỉ bộ mã v2 của đề tài và phần ghi rõ kế thừa. Mở lib/full_corpus.mjs để chỉ khớp nguồn, quyết định mã hóa và tổng hợp; lib/framework_rules.mjs là quy tắc trạng thái dùng chung.

Nếu hỏi có giống toàn bộ bài gốc không: “Em dựng lại phần công khai và áp dụng khung vào dữ liệu thứ cấp, không tái tạo transcript phỏng vấn chưa công bố. Phần đó được ghi rõ trong giới hạn.” Nếu hỏi accuracy: “Phân tích định tính này không có nhãn chuẩn để báo accuracy. Em báo nguồn, phạm vi và độ nhạy, không tạo một tỷ lệ chính xác.”
`;
await fs.writeFile(new URL('docs/Huong_dan_demo.md',root),demo);
await fs.writeFile(new URL('docs/Tinh_trang_yeu_cau.md',root),'# Yêu cầu và bằng chứng\n\nLượt phân tích định tính thứ cấp đã hoàn tất trong phạm vi nguồn công bố. Không tự xác nhận giảng viên đã chấp nhận cách vận dụng yêu cầu mô hình/checkpoint cho một bài định tính.\n\n| Yêu cầu | Thực hiện | Bằng chứng và giới hạn |\n|---|---|---|\n'+requirements.map(x=>`| ${x.requirement} | ${x.status} | ${x.detail} (${x.evidence}) |`).join('\n')+'\n');
await fs.writeFile(new URL('docs/Bo_ket_qua_va_minh_chung_bao_cao.md',root),'# Bộ kết quả hiện tại\n\nBản chính: [Kết quả nghiên cứu](Ket_qua_nghien_cuu_hoan_chinh.md).\n\n[Cách báo cáo và demo](Huong_dan_demo.md) · [Đối chiếu yêu cầu](Tinh_trang_yeu_cau.md).\n\nBản 21 ví dụ được thay bằng lượt rà soát 448 đơn vị trong phạm vi đã định nghĩa. Xem sources/full_review/manifest.json cho phần không được đưa vào.\n');
await fs.writeFile(new URL('MO_DAU_TIEN.txt',root),'DAO QUOC TRUNG - KET QUA RA SOAT TOAN BO PHAM VI 15/12/2026\r\n\r\nDOC BAT_DAU_O_DAY.md\r\nMO WEB: CHAY_WEB.cmd\r\nDIA CHI: http://127.0.0.1:3039/#corpus-review\r\nCHAY PHAN TICH: npm.cmd run research\r\nKIEM TRA: KIEM_TRA_TOAN_BO.cmd\r\n\r\n448 don vi da ra soat, 247 ghi nhan, 3 corpus, 12 doi chieu quan he.\r\n'+tests+' kiem thu chuong trinh dat.\r\nMa hoa don co tro ly ho tro, khong phai nhan chuan hay xac nhan nhan qua.\r\nChua tao Word/PPT moi. Khong dung Python.\r\n');
const base=fileURLToPath(root),files=[];async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(['node_modules','.git','.vscode'].includes(e.name))continue;const p=path.join(dir,e.name),rel=path.relative(base,p).replaceAll('\\','/');if(e.isDirectory())await walk(p);else if(!/\.(?:docx|pptx)$/i.test(e.name)&&!rel.startsWith('docs/Bao_cao_Quoc_Trung.')&&!['results/delivery_manifest.json','scripts/build_document.mjs'].includes(rel)){const b=await fs.readFile(p);files.push({path:rel,bytes:b.length,sha256:hash(b)});}}}await walk(base);
await fs.writeFile(new URL('results/delivery_manifest.json',root),JSON.stringify({checked_on:'2026-12-15',base_paper:full.model.doi,technical_verification_passed:true,declared_secondary_study_completed:full.analysis_completed,complete_teacher_requirements:false,teacher_acceptance_assessed:false,bibliography_verified:bib.length,requirements,primary_result:'results/full_corpus_review.json',files:files.sort((a,b)=>a.path.localeCompare(b.path)),scope:'Source/code/results handoff. Completion concerns the declared single-assistant secondary analysis. It does not certify causal model confirmation, original private-data replication or all literal ML requirements.'},null,2)+'\n');
console.log(JSON.stringify({declared_secondary_study_completed:true,reviewed_units:448,evidence_records:247,study_corpora:3,relation_assessments:12,program_tests:tests,bibliography_verified:bib.length,teacher_acceptance_assessed:false}));
