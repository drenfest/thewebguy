import http from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { openStore } from './store.mjs';
import { Fault, tools } from './contracts.mjs';
import { rpc } from './rpc.mjs';
export const DEMO_AUTH='Bearer local-synthetic-only'; // Public demo marker, never a production credential.
export async function startServer({port=Number(process.env.INTAKE_PORT||4318),dbPath=process.env.INTAKE_DB||'runtime/intake.sqlite',store=openStore(dbPath)}={}) {
  let minute=0,count=0;
  const server=http.createServer(async(req,res)=>{
    const send=(status,data,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'self'"});res.end(type==='application/json'?JSON.stringify(data):data);};
    try {
      const address=server.address();const host=`127.0.0.1:${address.port}`;
      if(req.headers.host!==host || (req.headers.origin && req.headers.origin!==`http://${host}`))throw new Fault(403,'Loopback origin required');
      const current=Math.floor(Date.now()/60000);if(current!==minute){minute=current;count=0;}if(++count>300)throw new Fault(429,'Local transport limit reached');
      const path=req.url;
      if(req.method==='GET'&&['/','/chat','/chat.js','/chat.css','/capabilities.json'].includes(path)) {
        if(path==='/capabilities.json')return send(200,{name:'TheWebGuy private intake sandbox',synthetic:true,estimate:'POST /api/estimate',mcp:'/mcp',operations:tools,authentication:'Public local demo marker only; production disabled'});
        const file=path.endsWith('.js')?'chat.js':path.endsWith('.css')?'chat.css':'index.html';
        return send(200,readFileSync(new URL(`../web/${file}`,import.meta.url),'utf8'),file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');
      }
      if(req.headers.authorization!==DEMO_AUTH)throw new Fault(401,'Local demo authorization required');
      if(req.method!=='POST'){res.setHeader('Allow','POST');return send(405,{error:'Method not allowed'});}
      if(req.headers['content-type']?.split(';')[0]!=='application/json')throw new Fault(415,'JSON required');
      if(path!=='/mcp'&&!/^\/api\/(estimate|availability|book_meeting|request_work)$/.test(path))throw new Fault(404,'Unknown operation');
      const chunks=[];let bytes=0;
      for await(const chunk of req){bytes+=chunk.length;if(bytes>16384)throw new Fault(413,'Request too large');chunks.push(chunk);}
      let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new Fault(400,'Invalid JSON');}
      if(path==='/mcp') {
        if(!req.headers.accept?.includes('application/json')||!req.headers.accept?.includes('text/event-stream'))throw new Fault(406,'MCP requires JSON and event-stream Accept types');
        const result=rpc(body,store);if(result===null){res.writeHead(202);return res.end();}return send(200,result);
      }
      return send(200,store.call(path.slice(5),body));
    }catch(e){send(e.status||500,{error:e.status?e.message:'Local operation failed'});}
  });
  server.requestTimeout=10000;server.headersTimeout=10000;server.maxHeadersCount=30;
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});
  return {server,store,url:`http://127.0.0.1:${server.address().port}`,close:()=>new Promise(resolve=>{server.close(()=>{store.close();resolve();});server.closeAllConnections();})};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const app=await startServer();console.error(`Synthetic-only intake sandbox: ${app.url}/chat`);
  for(const signal of ['SIGINT','SIGTERM'])process.on(signal,async()=>{await app.close();process.exit(0);});
}
