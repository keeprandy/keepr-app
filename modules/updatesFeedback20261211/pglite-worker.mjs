// Test-only synchronous bridge. Never imported by the application or server.
import {parentPort,workerData} from 'node:worker_threads';
const {PGlite}=await import(workerData.packageUrl);
const db=new PGlite();
parentPort.on('message',async({sql,buffer,close})=>{
  const status=new Int32Array(buffer,0,2),bytes=new Uint8Array(buffer,8);
  try{
    if(close){await db.close();status[1]=0;Atomics.store(status,0,1);Atomics.notify(status,0);return;}
    const results=await db.exec(sql);
    const output=results.flatMap(result=>result.rows||[]).map(row=>Object.values(row).map(value=>value===null?'':typeof value==='object'?JSON.stringify(value):String(value)).join('|')).join('\n');
    const encoded=new TextEncoder().encode(JSON.stringify({output}));bytes.set(encoded);status[1]=encoded.length;Atomics.store(status,0,1);
  }catch(error){
    try{await db.exec('rollback');}catch{}
    const encoded=new TextEncoder().encode(JSON.stringify({error:`${error.code}: ${error.message}`,code:error.code}));bytes.set(encoded);status[1]=encoded.length;Atomics.store(status,0,2);
  }
  Atomics.notify(status,0);
});
