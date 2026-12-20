import fs from 'node:fs/promises';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),sha=b=>createHash('sha256').update(b).digest('hex'),norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
export function validatePublishedTables(catalog,activities,text){
 if(catalog.doi!=='10.1093/cybsec/tyaf005')throw new Error('Wrong source paper.');
 const rows=catalog.taxonomy.rows,ids=new Set(rows.map(r=>r.activity_id));
 if(rows.length!==12||ids.size!==12||activities.length!==12||activities.some(a=>!ids.has(a.activity_id)))throw new Error('Published taxonomy and B1 activities do not match.');
 for(const row of rows){const a=activities.find(a=>a.activity_id===row.activity_id);if(a.learning_type!==row.learning_type||a.initiator!==row.initiator||!['E','B'].includes(row.learning_goal)||!['high','variable'].includes(row.source_expertise)||typeof row.within_sdlc!=='boolean'||typeof row.external_source!=='boolean')throw new Error('Invalid taxonomy transcription.');}
 const codes=catalog.motivations.rows;if(codes.length!==21||new Set(codes.map(c=>c.id)).size!==21)throw new Error('Invalid published C1 codes.');
 for(const c of codes){if(c.participant_frequency!==null)throw new Error('C1 does not publish participant frequency; do not invent counts.');const start=text.indexOf(`=== PAGE ${c.pdf_page} ===`),end=text.indexOf('=== PAGE ',start+12),page=text.slice(start,end<0?undefined:end);if(start<0||!norm(page).includes(norm(c.source_label)))throw new Error('Published code missing from cited page: '+c.id);}
 return {...catalog,source_anchors_checked:true,published_table_inventory:[{table:'1',page:5,content:'Thông tin 13 người tham gia'},{table:'2',page:7,content:'Phân loại 12 hoạt động học và các đặc điểm'},{table:'B1',page:18,content:'Mã người đề cập từng hoạt động học'},{table:'C1',page:'18–19',content:'21 mã động lực và thiếu động lực'}]};
}
export async function loadPublishedTables(activities){
 const [b,mb,pdf,text]=await Promise.all(['data/assal/published_tables.json','sources/assal/published_tables_manifest.json','sources/assal/Assal2025JCyberSec.pdf','sources/assal/paper_extracted.txt'].map(p=>fs.readFile(new URL(p,root))));
 const m=JSON.parse(mb);if(sha(b)!==m.sha256||sha(pdf)!==m.source_pdf_sha256)throw new Error('Published-table source checksum mismatch.');
 return validatePublishedTables(JSON.parse(b),activities,text.toString('utf8'));
}
