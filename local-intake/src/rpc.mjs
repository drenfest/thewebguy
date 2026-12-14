import { tools } from './contracts.mjs';
export function rpc(message,store,principal='local-demo') {
  if(!message || message.jsonrpc!=='2.0' || typeof message.method!=='string' || (message.id!==undefined && !['string','number'].includes(typeof message.id))) return {jsonrpc:'2.0',id:null,error:{code:-32600,message:'Invalid Request'}};
  const {id,method,params}=message;
  if(id===undefined) return method==='notifications/initialized'?null:{jsonrpc:'2.0',id:null,error:{code:-32600,message:'Unsupported notification'}};
  const reply=result=>({jsonrpc:'2.0',id,result});
  if(method==='initialize') {
    if(!['2025-11-25','2025-06-18','2025-03-26'].includes(params?.protocolVersion)) return reply({protocolVersion:'2025-11-25',capabilities:{tools:{}},serverInfo:{name:'thewebguy-local-intake',version:'0.1.0'},instructions:'Local synthetic sandbox only. Estimates are nonbinding; meetings do not book Gary.'});
    return reply({protocolVersion:params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'thewebguy-local-intake',version:'0.1.0'},instructions:'Local synthetic sandbox only. Estimates are nonbinding; meetings do not book Gary.'});
  }
  if(method==='ping')return reply({});
  if(method==='tools/list')return reply({tools});
  if(method==='tools/call') {
    try {const result=store.call(params?.name,params?.arguments,principal);return reply({content:[{type:'text',text:JSON.stringify(result)}],structuredContent:result,isError:false});}
    catch(e){return reply({content:[{type:'text',text:e.status?e.message:'Local operation failed'}],isError:true});}
  }
  return {jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found'}};
}
