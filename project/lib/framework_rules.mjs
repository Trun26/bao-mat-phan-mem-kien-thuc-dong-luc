// Shared Assal operationalization. Evidence selection and source verification
// remain separate from these rules; an empty code list is an abstention.
export function frameworkEvidenceStates(model,codes){
 if(model.doi!=='10.1093/cybsec/tyaf005'||model.components.map(c=>c.id).join(',')!=='competence,relatedness,autonomy')throw Error('Wrong Assal framework');
 const known=new Set(model.codebook.map(c=>c.id));if(!Array.isArray(codes)||new Set(codes).size!==codes.length||codes.some(c=>!known.has(c)))throw Error('Unknown or duplicate evidence code');
 const details=Object.fromEntries(model.components.map(c=>{const support=c.support_codes.filter(k=>codes.includes(k)),barrier=c.barrier_codes.filter(k=>codes.includes(k));return[c.id,{status:support.length?(barrier.length?'mixed_evidence':'supporting_evidence'):(barrier.length?'barrier_evidence':'not_established'),support,barrier}];}));
 return{states:Object.fromEntries(Object.entries(details).map(([k,v])=>[k,v.status])),details};
}
