export class Fault extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const platforms = ['wordpress', 'shopify', 'other'];
export const tasks = ['layout-repair', 'checkout-diagnostic', 'pagespeed', 'security', 'other'];
const str = (max, extra = {}) => ({ type: 'string', minLength: 1, maxLength: max, ...extra });
export const schemas = {
  estimate: { type: 'object', additionalProperties: false, required: ['requestId','platform','task','description','complexity'], properties: {
    requestId: str(80, {pattern:'^[a-zA-Z0-9_-]{8,80}$'}), platform: {type:'string',enum:platforms}, task: {type:'string',enum:tasks},
    complexity: {type:'string',enum:['single-issue','unknown','multi-system']}, description: str(3000),
    specialistAgreed: {type:'boolean'}, conversation: {type:'array',maxItems:8,items:{type:'object',additionalProperties:false,required:['role','text'],properties:{role:{type:'string',enum:['user']},text:str(1000)}}}
  }},
  availability: {type:'object',additionalProperties:false,required:['estimateId'],properties:{estimateId:str(80)}},
  book_meeting: {type:'object',additionalProperties:false,required:['requestId','estimateId','slotId','prospect','consent'],properties:{
    requestId:str(80,{pattern:'^[a-zA-Z0-9_-]{8,80}$'}),estimateId:str(80),slotId:str(80),consent:{type:'boolean',const:true},
    prospect:{type:'object',additionalProperties:false,required:['name','email'],properties:{name:str(180),email:str(320,{pattern:'^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'})}}
  }},
  request_work: {type:'object',additionalProperties:false,required:['requestId','estimateId','prospect','consent'],properties:{
    requestId:str(80,{pattern:'^[a-zA-Z0-9_-]{8,80}$'}),estimateId:str(80),consent:{type:'boolean',const:true},
    prospect:{type:'object',additionalProperties:false,required:['name','email'],properties:{name:str(180),email:str(320,{pattern:'^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'})}}
  }}
};
export function validate(value, schema) {
  const bad = () => { throw new Fault(422, 'Invalid input: see operation schema'); };
  if (schema.type === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) bad();
    if (Object.keys(value).some(k => !Object.hasOwn(schema.properties,k))) bad();
    if (schema.required.some(k => !Object.hasOwn(value,k))) bad();
    for (const [k,v] of Object.entries(value)) validate(v,schema.properties[k]);
  } else if (schema.type === 'array') {
    if (!Array.isArray(value) || value.length > schema.maxItems) bad();
    for (const item of value) validate(item,schema.items);
  } else if (schema.type === 'string') {
    if (typeof value !== 'string' || (schema.minLength && value.trim().length < schema.minLength) || value.length > (schema.maxLength ?? 100) || /[\u0000-\u0008]/.test(value)) bad();
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) bad();
  } else if (typeof value !== schema.type) bad();
  if (schema.enum && !schema.enum.includes(value)) bad();
  if (Object.hasOwn(schema,'const') && value !== schema.const) bad();
}
export const tools = Object.entries(schemas).map(([name,inputSchema]) => ({ name, inputSchema,
  description: ({estimate:'Immediate nonbinding estimate. Local simulated AI and synthetic evidence only; no guaranteed final price.',availability:'List synthetic free meeting slots for this estimate only. No real calendar availability.',book_meeting:'Reserve synthetic video meeting and save synthetic intake. No real event or notification.',request_work:'Record a synthetic request pending Gary’s availability and confirmation. No guaranteed start.'})[name],
  annotations: { readOnlyHint:name==='availability', destructiveHint:false, idempotentHint:true, openWorldHint:false }
}));
