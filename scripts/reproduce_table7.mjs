import fs from 'node:fs/promises';
import {readDataset,prepareOSF,ordinal,caScore,LABELS} from '../lib/data.mjs';
import {spearman} from '../lib/stats.mjs';
const root=new URL('../',import.meta.url),file=n=>new URL(n,root);
const rows=prepareOSF(await readDataset(await fs.readFile(file('data/raw/DSQ_For_Analysis.xlsx')),'data.xlsx')).rows;
const I='SecurityDevInterest_13',K='SecurityDevKnowledge_12',E='SecurityDevEnjoy_15',C='CA',O='OrgSize_20',D='OrgNumDevs_21',T='AloneOrTeam_19';
// Published rounded coefficients, Table VII p.8 of the paper (PDF page 9
// includes repository cover). Author R scripts use Spearman pairwise cases.
const expected=[[I,K,.46],[I,E,.44],[K,E,.25],[C,I,.20],[C,K,.31],[C,E,.11],[O,I,.03],[O,K,.08],[O,E,-.03],[O,C,.28],[D,I,.03],[D,K,.09],[D,E,.01],[D,C,.32],[T,I,.02],[T,K,.12],[T,E,.01],[T,C,.29]];
const get=(r,f)=>f===C?caScore(r):ordinal(f,r[f]);
const result=expected.map(([a,b,published])=>{
 const pairs=rows.map(r=>[get(r,a),get(r,b)]).filter(p=>p.every(x=>x!==null));const calculated=spearman(pairs.map(p=>p[0]),pairs.map(p=>p[1]));
 return {a,b,labelA:LABELS[a]||'CA score',labelB:LABELS[b]||'CA score',n:pairs.length,published,calculated,difference:calculated-published,roundingMatch:Math.abs(calculated-published)<.005+1e-12};
});
const out={source:'https://cora.ucc.ie/server/api/core/bitstreams/f7cbcb4f-e1bd-4383-80af-f6e811604ec1/content',doi:'10.1109/ICSE-SEIP66354.2025.00054',table:'VII',paperPage:8,pdfPageIncludingCover:9,method:'Spearman coefficients only; pairwise valid rows; comparison at 2 decimals. Significance tests and factor analysis are not claimed reproduced.',comparisons:result,matches:result.filter(r=>r.roundingMatch).length,total:result.length};
await fs.writeFile(file('results/paper_table7_comparison.json'),JSON.stringify(out,null,2));
let md=`# Đối chiếu trực tiếp Bảng VII của Ryan và cộng sự\n\n[Nguồn bài báo](https://doi.org/${out.doi}), trang 8 của bài; trang 9 khi tính bìa kho lưu trữ trong PDF. So sánh các hệ số Spearman được in với hai chữ số thập phân. Không chỉnh dữ liệu hoặc hệ số để ép khớp.\n\n**Khớp theo độ làm tròn: ${out.matches}/${out.total} cặp.** Đây là tái tính hệ số tương quan, chưa phải tái lập mô hình Assal hay kiểm định nhân quả.\n\n| Cặp biến | n | Bài báo | Tính lại | Chênh lệch | Khớp làm tròn |\n|---|---:|---:|---:|---:|---|\n${result.map(r=>`| ${r.labelA} / ${r.labelB} | ${r.n} | ${r.published.toFixed(2)} | ${r.calculated.toFixed(6)} | ${r.difference.toFixed(6)} | ${r.roundingMatch?'Có':'Không'} |`).join('\n')}\n\nPhần p-value/bôi đậm trong Bảng VII chưa được coi đã tái lập bằng phép hoán vị ở dashboard: chúng là hai cách kiểm định khác nhau. Bảng VIII và phân tích nhân tố Environment/Empowerment chưa được tái lập trong bản này.\n`;
await fs.writeFile(file('docs/Doi_chieu_bang_bai_bao.md'),md);console.log(JSON.stringify({matches:out.matches,total:out.total,failures:result.filter(r=>!r.roundingMatch)}));
