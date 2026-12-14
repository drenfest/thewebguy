// Mapping targets existing ClientOps records; this module has NO network/write adapter.
// No broad CRUD credential is accepted or exposed to the external caller.
export function intakeRecords({id,input,estimate,problem,kind,event,now}) {
  const lead = {id:`intake-${id}`,collection:'leads',data:{sourceKind:'thewebguy.app',source:'Private local intake fixture',buyer:input.prospect.name,title:problem.description.slice(0,120),status:'new',name:input.prospect.name,email:input.prospect.email,message:problem.description,consent:true,discoveredOn:now,metadata:{synthetic:true,estimateId:estimate.id,estimate,requestKind:kind,confirmation:'pending Gary availability and confirmation'}}};
  const conversation = {id:`intake-conversation-${estimate.id}`,collection:'conversations',data:{id:`intake-conversation-${estimate.id}`,buyer:input.prospect.name,title:lead.data.title,lead_id:lead.id,stage:kind==='meeting'?'interview':'pending_confirmation',next_step:kind==='meeting'?'Synthetic meeting only; configure provider before real booking':'Gary to confirm availability and scope',estimate_id:estimate.id,estimate,prospect:input.prospect,problem,synthetic:true,activity:[{type:'intake',at:now,text:problem.description},...(problem.conversation||[]).map(x=>({type:'user',at:now,text:x.text})),{type:kind,at:now,event:event??null}]}};
  return [lead,conversation];
}
