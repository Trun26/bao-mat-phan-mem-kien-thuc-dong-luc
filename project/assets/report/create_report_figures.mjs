import fs from 'node:fs';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
// Optional illustration builder. The application does not require this package.
// Install @napi-rs/canvas separately only if regenerating the supplied PNG files.
const require=createRequire(import.meta.url);
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.registerFromPath('C:/Windows/Fonts/times.ttf','Report Times');
GlobalFonts.registerFromPath('C:/Windows/Fonts/timesbd.ttf','Report Times Bold');
const base=fileURLToPath(new URL('./',import.meta.url));
const chartData=JSON.parse(fs.readFileSync(base+'cra_chart_data.json','utf8').replace(/^\uFEFF/,''));
const width=484,scale=4;
function canvas(height){let c=createCanvas(width*scale,height*scale),g=c.getContext('2d');g.scale(scale,scale);g.fillStyle='white';g.fillRect(0,0,width,height);g.fillStyle='black';g.strokeStyle='black';return {c,g};}
function text(g,t,x,y,{bold=false,size=13,align='left'}={}){g.font=`${size}px "${bold?'Report Times Bold':'Report Times'}"`;g.textAlign=align;g.fillStyle='black';g.fillText(t,x,y);}
function arrow(g,x1,y1,x2,y2){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.moveTo(x2-4,y2-3);g.lineTo(x2,y2);g.lineTo(x2-4,y2+3);g.stroke();}
{
 const {c,g}=canvas(104);g.lineWidth=.75;
 const steps=[['Khảo sát','10 bài báo','có DOI'],['Khoảng trống','và kế thừa','khung Assal'],['Chọn','3 nguồn','phản hồi'],['Chuẩn hóa','văn bản','trang/ô'],['Đối chiếu','C–R–A','lưu đoạn neo'],['Tổng hợp','và tra cứu','trên web']];
 const widths=[68,88,68,68,72,68],gap=10;let x=1;
 steps.forEach((a,i)=>{const bw=widths[i];g.strokeRect(x+.5,8,bw,82);text(g,String(i+1),x+bw/2,27,{bold:true,align:'center'});a.forEach((line,j)=>text(g,line,x+bw/2,45+j*16,{bold:j===0,align:'center'}));if(i<5)arrow(g,x+bw+1.5,49,x+bw+gap-1.5,49);x+=bw+gap;});
 fs.writeFileSync(base+'research_process.png',c.toBuffer('image/png'));
}
{
 const {c,g}=canvas(150);
 const studies=[['codereview','Review code',6,[3,2,4]],['dependencies','Thư viện nguồn mở',21,[7,11,9]],['iac','Tuân thủ IaC',9,[0,0,0]]];
 const components=['competence','relatedness','autonomy'],letters=['C','R','A'];
 for(let s=0;s<3;s++){
  const [key,label,n,expected]=studies[s],x=4+s*163;
  text(g,label,x+75,13,{bold:true,align:'center'});text(g,`n = ${n}`,x+75,28,{align:'center'});
  const start=x+20,plotWidth=88;
  for(let j=0;j<3;j++){
   const d=chartData.rows.find(r=>r.study===key&&r.component===components[j]);
   if(!d||d.n!==n||d.support!==expected[j])throw Error('Source data mismatch');
   const y=42+j*20; text(g,letters[j],x+3,y+9,{bold:true});
   const barWidth=d.support/12*plotWidth;g.fillStyle='#656565';if(barWidth>0)g.fillRect(start,y,barWidth,11);
   text(g,`${d.support}/${n}`,start+barWidth+4,y+10);
  }
  g.strokeStyle='#555';g.lineWidth=.5;g.beginPath();g.moveTo(start,98);g.lineTo(start+plotWidth,98);g.stroke();
  [0,6,12].forEach(v=>{let tx=start+v/12*plotWidth;g.beginPath();g.moveTo(tx,98);g.lineTo(tx,101);g.stroke();text(g,String(v),tx,114,{size:11,align:'center'});});
 }
 text(g,'C: cảm nhận năng lực; R: sự gắn kết; A: tính tự chủ.',1,132);
 text(g,'Giá trị: số mã có hỗ trợ / tổng mã nguồn; không phải điểm nhu cầu.',1,148,{size:12});
 fs.writeFileSync(base+'cra_support_chart.png',c.toBuffer('image/png'));
}
console.log(JSON.stringify({process:'research_process.png',chart:'cra_support_chart.png',source:chartData.source,scenario:chartData.scenario,scale,chartRows:chartData.rows.length}));
