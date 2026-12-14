// Thin MCP stdio transport forwards to the SAME running estimator/intake backend.
// Never opens an independent CRM or loads job history. stdout is JSON-RPC only.
import { createInterface } from 'node:readline';
import { DEMO_AUTH } from './server.mjs';
const base=new URL(process.env.INTAKE_ORIGIN||'http://127.0.0.1:4318');
if(base.protocol!=='http:'||base.hostname!=='127.0.0.1'||base.username||base.password||base.pathname!=='/')throw Error('Local loopback backend required');
const lines=createInterface({input:process.stdin,crlfDelay:Infinity});
for await(const line of lines){
  let id=null;
  try {
    if(Buffer.byteLength(line)>16384)throw Error('Request too large');
    const body=JSON.parse(line);id=body?.id??null;
    const response=await fetch(new URL('/mcp',base),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream',Authorization:DEMO_AUTH},body:JSON.stringify(body),signal:AbortSignal.timeout(5000)});
    if(response.status===202)continue;
    if(!response.ok)throw Error('Backend rejected request');
    process.stdout.write(JSON.stringify(await response.json())+'\n');
  }catch{process.stdout.write(JSON.stringify({jsonrpc:'2.0',id,error:{code:-32603,message:'Local backend unavailable or invalid request'}})+'\n');}
}
