import { DatabaseSync } from 'node:sqlite';
import { randomUUID, createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { estimate } from './estimator.mjs';
import { schemas, validate, Fault } from './contracts.mjs';
import { intakeRecords } from './clientops-adapter.mjs';
export function openStore(path='runtime/intake.sqlite', {clock=()=>Date.now(), maxRequests=120}={}) {
  if(path!==':memory:') mkdirSync(dirname(path),{recursive:true});
  const db=new DatabaseSync(path);
  db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL)');
  const initial=()=>{
    const day=new Date(clock()+86400000); day.setUTCHours(15,0,0,0);
    return {estimates:{},records:{},receipts:{},actions:{},events:{},limits:{},slots:[0,1,2].map(i=>({id:`fixture-slot-${i}`,start:new Date(+day+i*3600000).toISOString(),end:new Date(+day+i*3600000+1800000).toISOString(),booked:false}))};
  };
  db.prepare('INSERT OR IGNORE INTO state VALUES(1,?)').run(JSON.stringify(initial()));
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try {const state=JSON.parse(db.prepare('SELECT data FROM state WHERE id=1').get().data);const result=fn(state);db.prepare('UPDATE state SET data=? WHERE id=1').run(JSON.stringify(state));db.exec('COMMIT');return result;} catch(e){db.exec('ROLLBACK');throw e;}
  }
  const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
  function call(name,input,principal='local-demo') {
    if(!Object.hasOwn(schemas,name)) throw new Fault(404,'Unknown operation');
    validate(input,schemas[name]);
    // Per-operation validation precedes persistence. Cost is hard-zero; durable per-hour quota.
    const now=clock();
    transaction(s=>{const window=Math.floor(now/3600000); for(const k of Object.keys(s.limits)) if(!k.endsWith(`:${window}`)) delete s.limits[k]; const k=`${principal}:${window}`;s.limits[k]=(s.limits[k]||0)+1;if(s.limits[k]>maxRequests) throw new Fault(429,'Local request limit reached');});
    return transaction(s=>{
      const owns=id=>{const e=s.estimates[id];if(!e || e.owner!==principal) throw new Fault(404,'Estimate not found');if(e.expiresAt<now)throw new Fault(410,'Estimate expired; request a new estimate');return e;};
      if(name==='availability') {owns(input.estimateId);return {synthetic:true,provider:'fixture',slots:s.slots.filter(x=>!x.booked&&Date.parse(x.start)>now).map(({booked,...x})=>x),notice:'TEST availability only. No verified Gary calendar connection.'};}
      const key=`${principal}:${input.requestId}`,hash=digest({name,input});
      if(s.receipts[key]) {if(s.receipts[key].hash!==hash) throw new Fault(409,'Idempotency key reused with different input');return s.receipts[key].result;}
      if(Object.keys(s.receipts).length>=5000) throw new Fault(503,'Local fixture capacity reached');
      let result;
      if(name==='estimate') {
        const id=randomUUID();result={id,...estimate(input),expiresAt:new Date(now+86400000).toISOString()};
        s.estimates[id]={owner:principal,expiresAt:now+86400000,result,problem:input};
      } else {
        const e=owns(input.estimateId),actionKey=`${input.estimateId}:${name}`;
        // Semantic deduplication also prevents replay with a freshly generated requestId.
        if(s.actions[actionKey]) {const previous=s.actions[actionKey];if(previous.prospect!==digest(input.prospect)||previous.slotId!==(input.slotId??null)) throw new Fault(409,'This estimate already has this action with different details');result=previous.result;}
        else {
          let event;
          if(name==='book_meeting') {
            const slot=s.slots.find(x=>x.id===input.slotId);
            if(!slot||slot.booked||Date.parse(slot.start)<=now) throw new Fault(409,'Slot unavailable; refresh availability');
            slot.booked=true;event={id:randomUUID(),start:slot.start,end:slot.end,videoUrl:'https://video.example.invalid/synthetic-meeting',provider:'fixture',synthetic:true};s.events[event.id]=event;
          }
          const id=randomUUID();const records=intakeRecords({id,input,estimate:e.result,problem:e.problem,kind:event?'meeting':'immediate_work',event,now:new Date(now).toISOString()});
          // One lead per estimate, append conversation activity when taking both paths.
          const existingLead=Object.values(s.records).find(r=>r.collection==='leads'&&r.data.metadata.estimateId===input.estimateId);
          if(existingLead) {
            if(existingLead.data.name!==input.prospect.name || existingLead.data.email!==input.prospect.email) throw new Fault(409,'Prospect must match the existing estimate intake');
            records[0]=existingLead;
          }
          records[1].data.lead_id=records[0].id;
          const prior=s.records[records[1].id];
          if(prior) records[1].data.activity=[...prior.data.activity,records[1].data.activity.at(-1)];
          for(const record of records)s.records[record.id]=record;
          result={synthetic:true,status:event?'synthetic_meeting_reserved':'pending_gary_confirmation',leadId:records[0].id,conversationId:records[1].id,estimateId:input.estimateId,...(event?{event}:{}),notice:event?'TEST event and video URL only. No real appointment booked.':'Request recorded locally, pending Gary’s availability and confirmation. No guaranteed start or binding acceptance.'};
          s.actions[actionKey]={prospect:digest(input.prospect),slotId:input.slotId??null,result};
        }
      }
      s.receipts[key]={hash,result};return result;
    });
  }
  return {call,close:()=>db.close(),snapshot:()=>JSON.parse(db.prepare('SELECT data FROM state WHERE id=1').get().data)};
}
