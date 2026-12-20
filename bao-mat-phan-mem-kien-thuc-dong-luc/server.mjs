import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readDataset,describeOther} from './lib/data.mjs';
import {analyzeOSF} from './lib/analyze.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),port=Number(process.env.PORT||3039);
let current=null,aux=null;
async function load(){
 try{current=JSON.parse(await fs.readFile(path.join(root,'results/osf_analysis.json'),'utf8'));}catch{
  try{const d=await readDataset(await fs.readFile(path.join(root,'data/raw/DSQ_For_Analysis.xlsx')),'sample.xlsx');current=analyzeOSF(d);}catch(e){console.error('Chưa nạp được mẫu OSF:',e.message);}
 }
 try{aux=JSON.parse(await fs.readFile(path.join(root,'results/zenodo_profile.json'),'utf8'));}catch{}
}
await load();
const send=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const app=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  if(req.headers.origin&&!['http://127.0.0.1:'+port,'http://localhost:'+port].includes(req.headers.origin))return send(res,403,{error:'Chỉ nhận yêu cầu từ ứng dụng trên máy này.'});
  if(url.pathname==='/api/health')return send(res,200,{ok:true,ready:!!current});
  if(req.method==='GET'&&url.pathname==='/api/paper')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/assal_reconstruction.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/published-tables')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/assal_reconstruction.json'),'utf8')).publishedTables);
  if(req.method==='GET'&&url.pathname==='/api/readiness')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/research_readiness.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/framework')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/framework_corpora.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/source-eligibility')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/source_eligibility.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/gbl')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/gbl_checks.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/iac')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/iac_checks.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/full-corpus')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/full_corpus_review.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/research-evaluation')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/research_evaluation.json'),'utf8')));
  const researchExport={'/exports/research_evidence_audit.csv':'research_evidence_audit.csv','/exports/research_sensitivity.csv':'research_sensitivity.csv','/exports/research_leave_one_out.csv':'research_leave_one_out.csv','/exports/full_corpus_coverage.csv':'full_corpus_coverage.csv','/exports/full_corpus_decisions.csv':'full_corpus_decisions.csv','/exports/full_corpus_evidence.csv':'full_corpus_evidence.csv','/exports/full_corpus_components.csv':'full_corpus_components.csv','/exports/full_corpus_relations.csv':'full_corpus_relations.csv'}[url.pathname];
  if(req.method==='GET'&&researchExport){const b=await fs.readFile(path.join(root,'results',researchExport));res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="'+researchExport+'"','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});return res.end(b);}
  if(req.method==='GET'&&url.pathname==='/api/assal-data')return send(res,200,{
   checks:JSON.parse(await fs.readFile(path.join(root,'results/sdt_partial_checks.json'),'utf8')),
   screening:JSON.parse(await fs.readFile(path.join(root,'sources/sdt/dataset_screening.json'),'utf8')),
   search:JSON.parse(await fs.readFile(path.join(root,'sources/sdt/search_followup.json'),'utf8')),
   extension:JSON.parse(await fs.readFile(path.join(root,'results/assal_partial_benchmark.json'),'utf8')),
   training:JSON.parse(await fs.readFile(path.join(root,'results/training_checks.json'),'utf8')),
   codereview:JSON.parse(await fs.readFile(path.join(root,'results/codereview_checks.json'),'utf8')),
   framework:JSON.parse(await fs.readFile(path.join(root,'results/framework_corpora.json'),'utf8')),
   eligibility:JSON.parse(await fs.readFile(path.join(root,'results/source_eligibility.json'),'utf8')),
   gbl:JSON.parse(await fs.readFile(path.join(root,'results/gbl_checks.json'),'utf8')),
   iac:JSON.parse(await fs.readFile(path.join(root,'results/iac_checks.json'),'utf8')),
   evaluation:JSON.parse(await fs.readFile(path.join(root,'results/research_evaluation.json'),'utf8'))
  });
  if(req.method==='GET'&&['/paper/source.pdf','/paper/figure5.png'].includes(url.pathname)){
   const pdf=url.pathname.endsWith('.pdf');const b=await fs.readFile(path.join(root,'sources/assal',pdf?'Assal2025JCyberSec.pdf':'figure5-page.png'));
   res.writeHead(200,{'Content-Type':pdf?'application/pdf':'image/png','X-Content-Type-Options':'nosniff'});return res.end(b);
  }
  if(req.method==='GET'&&url.pathname==='/api/result')return current?send(res,200,current):send(res,404,{error:'Chưa có dữ liệu mẫu. Chạy npm run analyze hoặc nhập tệp OSF.'});
  if(req.method==='GET'&&url.pathname==='/api/aux')return send(res,200,aux||{error:'Chưa có kết quả khảo sát phụ.'});
  if(req.method==='GET'&&url.pathname==='/api/external')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/external_analysis.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/benchmark')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/benchmark_all.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/paper-check')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'results/paper_table7_comparison.json'),'utf8')));
  if(req.method==='GET'&&url.pathname==='/api/literature')return send(res,200,JSON.parse(await fs.readFile(path.join(root,'data/literature.json'),'utf8')));
  if(req.method==='POST'&&url.pathname==='/api/analyze'){
   let size=0;const chunks=[];for await(const c of req){size+=c.length;if(size>5*1024*1024)return send(res,413,{error:'Tệp tối đa 5 MB.'});chunks.push(c);}
   const name=decodeURIComponent(String(req.headers['x-file-name']||'data.csv'));
   const d=await readDataset(Buffer.concat(chunks),name);
   if(d.headers.includes('PersonalOpinion_knowledge'))return send(res,200,describeOther(d));
   const result=analyzeOSF(d);return send(res,200,result);
  }
  if(req.method!=='GET')return send(res,405,{error:'Phương thức không hỗ trợ.'});
  const file={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/assal-data.js':'assal-data.js','/codereview.js':'codereview.js','/framework.js':'framework.js','/source-eligibility.js':'source-eligibility.js','/gbl.js':'gbl.js','/iac.js':'iac.js','/research-evaluation.js':'research-evaluation.js','/full-corpus.js':'full-corpus.js','/style.css':'style.css'}[url.pathname];
  if(!file)return send(res,404,{error:'Không tìm thấy tài nguyên.'});
  const content=await fs.readFile(path.join(root,'public',file));
  res.writeHead(200,{'Content-Type':mime[path.extname(file)],'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});res.end(content);
 }catch(e){send(res,400,{error:e.message||'Không thể xử lý tệp.'});}
});
app.listen(port,'127.0.0.1',()=>console.log(`Mở ứng dụng: http://127.0.0.1:${port}`));
