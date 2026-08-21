import { mkdir,readFile,rename,writeFile } from 'node:fs/promises'; import { dirname } from 'node:path';
export async function readJson<T>(path:string,fallback:T):Promise<T>{try{return JSON.parse(await readFile(path,'utf8')) as T}catch{return fallback}}
export async function atomicJson(path:string,value:unknown){await mkdir(dirname(path),{recursive:true});const temp=`${path}.tmp`;await writeFile(temp,JSON.stringify(value,null,2)+'\n');JSON.parse(await readFile(temp,'utf8'));await rename(temp,path)}
