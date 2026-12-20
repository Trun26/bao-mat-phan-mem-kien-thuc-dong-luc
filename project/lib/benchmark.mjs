import {fitModel,mean,metrics,rng,shuffle,quantile} from './stats.mjs';
const clamp=(x,max)=>Math.max(0,Math.min(max,x));
export function knn(train,{k=5}={}){
 const p=train[0].x.length,center=Array.from({length:p},(_,j)=>mean(train.map(r=>r.x[j]))),scale=center.map((v,j)=>Math.sqrt(mean(train.map(r=>(r.x[j]-v)**2)))||1);
 return rows=>rows.map(x=>mean(train.map((r,i)=>({i,d:r.x.reduce((s,v,j)=>s+((v-x[j])/scale[j])**2,0),y:r.y})).sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,k).map(r=>r.y)));
}
// Bootstrap individuals after averaging their OOF losses across seeds.
// This is conditional uncertainty for this evaluation, not a population guarantee.
export function pairedCI(losses,{seed=2026,repeats=1000}={}){
 const random=rng(seed),b=[];
 for(let t=0;t<repeats;t++){let s=0;for(let i=0;i<losses.length;i++)s+=losses[Math.floor(random()*losses.length)];b.push(s/losses.length);}
 return {difference:mean(losses),low:quantile(b,.025),high:quantile(b,.975),repeats,unit:'participant-averaged OOF absolute-loss difference, method minus baseline'};
}
export function benchmark(data,max,features,{seeds=[42,2026,2027],folds=5}={}){
 if(data.length<20||data.some(r=>r.x.length!==features.length||r.x.some(x=>!Number.isFinite(x))||!Number.isFinite(r.y)))throw new Error('Dữ liệu benchmark không hợp lệ.');
 const names=['mean','ridge','knn'],runs=[],oof=[],importance=features.map(()=>[]),byPerson=data.map(()=>Object.fromEntries(names.map(n=>[n,[]])));
 for(const seed of seeds){const order=shuffle(data.map((_,i)=>i),rng(seed)),rands=rng(seed+700);
  for(let fold=0;fold<folds;fold++){
   const train=order.filter((_,i)=>i%folds!==fold).map(i=>data[i]),ids=order.filter((_,i)=>i%folds===fold),test=ids.map(i=>data[i]),X=test.map(r=>r.x),y=test.map(r=>r.y);
   const models={mean:fitModel(train.map(r=>r.x),train.map(r=>r.y),'mean'),ridge:fitModel(train.map(r=>r.x),train.map(r=>r.y),'ridge')};
   const predict={mean:models.mean.predict,ridge:models.ridge.predict,knn:knn(train)};
   for(const model of names){const p=predict[model](X).map(v=>clamp(v,max));for(let i=0;i<ids.length;i++){byPerson[ids[i]][model].push(Math.abs(y[i]-p[i]));oof.push({seed,fold,position:ids[i],model,actual:y[i],prediction:p[i],error:Math.abs(y[i]-p[i])});}}
   const base=metrics(y,predict.ridge(X).map(v=>clamp(v,max))).mae;
   for(let j=0;j<features.length;j++){for(let rep=0;rep<10;rep++){const values=shuffle(X.map(r=>r[j]),rands),changed=X.map((r,i)=>r.map((v,k)=>k===j?values[i]:v));importance[j].push({n:test.length,delta:metrics(y,predict.ridge(changed).map(v=>clamp(v,max))).mae-base});}}
  }
  for(const model of names){const p=oof.filter(r=>r.seed===seed&&r.model===model),m=metrics(p.map(r=>r.actual),p.map(r=>r.prediction));runs.push({seed,model,n:m.n,mae:m.mae,rmse:m.rmse});}
 }
 const summary=names.map(model=>({model,mae:mean(runs.filter(r=>r.model===model).map(r=>r.mae)),rmse:mean(runs.filter(r=>r.model===model).map(r=>r.rmse))}));
 const paired=['ridge','knn'].map(model=>({model,...pairedCI(byPerson.map(p=>mean(p[model])-mean(p.mean)))}));
 const permutations=features.map((feature,j)=>({feature,maeIncrease:importance[j].reduce((s,r)=>s+r.n*r.delta,0)/importance[j].reduce((s,r)=>s+r.n,0)}));
 return {n:data.length,max,seeds,folds,summary,runs,paired,permutationImportance:permutations,hardest:oof.filter(r=>r.model==='ridge').sort((a,b)=>b.error-a.error).slice(0,10).map(({position,...r})=>r),method:'Within-source evaluation, identical folds and samples for mean/Ridge/kNN; train-only scaling. Ridge lambda=1, kNN k=5 fixed. OOF permutation importance is exploratory and not causal. Paired bootstrap resamples participants after averaging loss over seeds; overlapping training sets and population selection are not modeled.'};
}
