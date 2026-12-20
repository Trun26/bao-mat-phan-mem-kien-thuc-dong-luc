import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url))),source=process.argv[2];if(!source)throw Error('Provide the folder containing your existing full project.');
const spec=JSON.parse(await fs.readFile(path.join(root,'sources/optional_inputs.json'),'utf8'));
const verified=[];for(const f of spec.files){const buf=await fs.readFile(path.join(path.resolve(source),f.path));if(createHash('sha256').update(buf).digest('hex')!==f.sha256)throw Error('Input checksum mismatch: '+f.path);verified.push([f,buf]);}
for(const[f,buf]of verified){const out=path.join(root,f.path);await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,buf);}console.log('Imported '+verified.length+' optional inputs locally; .gitignore prevents their publication.');
