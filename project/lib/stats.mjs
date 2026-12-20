export const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
export function quantile(a,q){if(!a.length)return null;const s=[...a].sort((a,b)=>a-b),p=(s.length-1)*q,i=Math.floor(p);return s[i]+(s[Math.ceil(p)]-s[i])*(p-i);}
export function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export function shuffle(a,random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function ranks(a){
 const s=a.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v),r=Array(a.length);
 for(let i=0;i<s.length;){let j=i+1;while(j<s.length&&s[j].v===s[i].v)j++;const rank=(i+1+j)/2;for(let k=i;k<j;k++)r[s[k].i]=rank;i=j;}return r;
}
export function pearson(a,b){if(a.length!==b.length||a.length<3)return null;const ma=mean(a),mb=mean(b);let ab=0,aa=0,bb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;ab+=x*y;aa+=x*x;bb+=y*y;}return aa&&bb?ab/Math.sqrt(aa*bb):null;}
export const spearman=(a,b)=>pearson(ranks(a),ranks(b));
export function association(pairs,{seed=2026,permutations=999,bootstraps=500}={}){
 const a=pairs.map(p=>p[0]),b=pairs.map(p=>p[1]),rho=spearman(a,b),n=a.length;
 if(rho===null||n<10)return {n,rho,p:null,ci:[null,null]};
 const random=rng(seed),ra=ranks(a),rb=ranks(b);let hits=0;
 for(let i=0;i<permutations;i++){const x=pearson(ra,shuffle(rb,random));if(Math.abs(x)>=Math.abs(rho)-1e-12)hits++;}
 const boots=[];for(let j=0;j<bootstraps;j++){const x=[],y=[];for(let k=0;k<n;k++){const i=Math.floor(random()*n);x.push(a[i]);y.push(b[i]);}const r=spearman(x,y);if(r!==null)boots.push(r);}
 return {n,rho,p:(hits+1)/(permutations+1),ci:[quantile(boots,.025),quantile(boots,.975)],permutations,bootstraps};
}
export function holm(values){const sorted=values.map((v,i)=>({v,i})).filter(x=>x.v!==null).sort((a,b)=>a.v-b.v),out=values.map(()=>null);let max=0;sorted.forEach((x,k)=>{max=Math.max(max,(sorted.length-k)*x.v);out[x.i]=Math.min(1,max);});return out;}
export function solve(A,b){
 const m=A.map((r,i)=>[...r,b[i]]),n=b.length;
 for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(m[j][i])>Math.abs(m[p][i]))p=j;
  if(Math.abs(m[p][i])<1e-12)throw new Error('Ma trận suy biến.');[m[i],m[p]]=[m[p],m[i]];const q=m[i][i];for(let j=i;j<=n;j++)m[i][j]/=q;
  for(let k=0;k<n;k++)if(k!==i){const f=m[k][i];for(let j=i;j<=n;j++)m[k][j]-=f*m[i][j];}
 }return m.map(r=>r[n]);
}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function fitModel(X,y,type,{lambda=1}={}){
 if(!X.length||X.length!==y.length)throw new Error('Không đủ dữ liệu huấn luyện.');
 if(type==='mean')return {type,value:mean(y),predict:rows=>rows.map(()=>mean(y))};
 const p=X[0].length,center=Array.from({length:p},(_,j)=>mean(X.map(r=>r[j]))),scale=center.map((v,j)=>Math.sqrt(mean(X.map(r=>(r[j]-v)**2)))||1);
 const transform=r=>[1,...r.map((v,j)=>(v-center[j])/scale[j])],Z=X.map(transform),d=p+1;
 let w=Array(d).fill(0);w[0]=type==='poisson'?Math.log(Math.max(mean(y),.01)):mean(y);let converged=false;
 if(type==='ridge'){
  const A=Array.from({length:d},()=>Array(d).fill(0)),b=Array(d).fill(0);
  for(let i=0;i<Z.length;i++)for(let j=0;j<d;j++){b[j]+=Z[i][j]*y[i];for(let k=0;k<d;k++)A[j][k]+=Z[i][j]*Z[i][k];}
  for(let j=1;j<d;j++)A[j][j]+=lambda;w=solve(A,b);converged=true;
 }else if(type==='poisson'){
  const objective=v=>Z.reduce((s,r,i)=>{const eta=clamp(dot(r,v),-15,15);return s+Math.exp(eta)-y[i]*eta;},0)+lambda/2*v.slice(1).reduce((s,x)=>s+x*x,0);
  for(let iter=0;iter<60;iter++){
   const H=Array.from({length:d},()=>Array(d).fill(0)),g=Array(d).fill(0);
   for(let i=0;i<Z.length;i++){const mu=Math.exp(clamp(dot(Z[i],w),-15,15));for(let j=0;j<d;j++){g[j]+=Z[i][j]*(mu-y[i]);for(let k=0;k<d;k++)H[j][k]+=mu*Z[i][j]*Z[i][k];}}
   for(let j=0;j<d;j++){H[j][j]+=j?lambda:1e-8;if(j)g[j]+=lambda*w[j];}
   const step=solve(H,g),old=objective(w);let rate=1,next;
   while(rate>1e-7){next=w.map((v,j)=>v-rate*step[j]);if(objective(next)<=old+1e-9)break;rate/=2;}
   if(rate<=1e-7)break;w=next;if(Math.max(...step.map(x=>Math.abs(x*rate)))<1e-7){converged=true;break;}
  }
 }else throw new Error('Mô hình chưa được hỗ trợ.');
 return {type,center,scale,weights:w,converged,predict:rows=>rows.map(r=>clamp(type==='poisson'?Math.exp(clamp(dot(transform(r),w),-15,15)):dot(transform(r),w),0,12))};
}
export function metrics(y,pred){
 const err=y.map((v,i)=>v-pred[i]);return {n:y.length,mae:mean(err.map(Math.abs)),rmse:Math.sqrt(mean(err.map(v=>v*v))),poissonDeviance:mean(y.map((v,i)=>{const mu=Math.max(pred[i],1e-8);return 2*(v===0?mu:v*Math.log(v/mu)-(v-mu));}))};
}
export function repeatedCV(data,{seeds=[42,2026,2027],folds=5,lambda=1}={}){
 const names=['mean','ridge','poisson'],runs=[],predictions=[],failures=[];
 for(const seed of seeds){const order=shuffle(data.map((_,i)=>i),rng(seed));const results=Object.fromEntries(names.map(n=>[n,[]]));
  for(let fold=0;fold<folds;fold++){
   const testIds=order.filter((_,i)=>i%folds===fold),trainIds=order.filter((_,i)=>i%folds!==fold),train=trainIds.map(i=>data[i]),test=testIds.map(i=>data[i]);
   for(const name of names){const model=fitModel(train.map(r=>r.x),train.map(r=>r.y),name,{lambda});if(model.converged===false)failures.push({seed,fold,model:name});const p=model.predict(test.map(r=>r.x));
    test.forEach((r,i)=>{const v={seed,fold,model:name,actual:r.y,prediction:p[i]};results[name].push(v);predictions.push(v);});
   }
  }
  for(const model of names)runs.push({seed,model,...metrics(results[model].map(r=>r.actual),results[model].map(r=>r.prediction))});
 }
 const summary=names.map(model=>({model,runs:runs.filter(r=>r.model===model).length,mae:mean(runs.filter(r=>r.model===model).map(r=>r.mae)),rmse:mean(runs.filter(r=>r.model===model).map(r=>r.rmse)),poissonDeviance:mean(runs.filter(r=>r.model===model).map(r=>r.poissonDeviance))}));
 const hardest=predictions.filter(p=>p.model==='poisson').map(p=>({...p,error:Math.abs(p.prediction-p.actual)})).sort((a,b)=>b.error-a.error).slice(0,10);
 return {seeds,folds,lambda,runs,summary,hardest,fitWarnings:failures,method:'Complete cases for six predeclared features. Same folds for all models. Scaling fitted only on each training fold. No hyperparameter search. Predictions bounded to 0–12. Repeated folds are not independent datasets.',featureScaling:'train-only',n:data.length};
}
