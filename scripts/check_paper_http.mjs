import assert from 'node:assert/strict';
const base=process.env.BASE_URL||'http://127.0.0.1:3039';
const p=await fetch(base+'/api/paper').then(r=>r.json());assert.equal(p.manifest.doi,'10.1093/cybsec/tyaf005');assert.equal(p.tables.n,13);assert.equal(p.applications.length,9);
const pdf=await fetch(base+'/paper/source.pdf');assert.equal(pdf.headers.get('content-type'),'application/pdf');assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0,4).toString(),'%PDF');
const png=await fetch(base+'/paper/figure5.png');assert.equal(png.headers.get('content-type'),'image/png');assert.ok((await png.arrayBuffer()).byteLength>1000);
console.log('Original-paper API, public-table results, original PDF and figure image passed.');
