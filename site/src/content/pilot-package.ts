import {pilotSlots,pilotTotals} from './pilot-plan'
// Candidate integration contract; not a publish decision or runtime import.
// The approved source bytes and approval registry must be supplied independently.
type ApprovalRecord={id:string;version:number;sha256:string;decisionRef:string}
type PublicBlock={id:string;version:number;status:'published';kind:'unit'|'lesson'|'practice'|'orientation'|'summary';title:string;objectives:string[];markdown:string;sha256:string}
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)
const fields=(x:unknown,ks:string[]):x is Record<string,unknown>=>obj(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k))
const str=(x:unknown):x is string=>typeof x==='string'&&!!x.trim()
const hash=(x:unknown):x is string=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)
const version=(x:unknown):x is number=>typeof x==='number'&&Number.isSafeInteger(x)&&x>0
const slots=pilotSlots.filter(s=>s.delivery==='learner')
const requiredIds=['M01-U02',...slots.map(s=>s.id)]
const expectedKind=(id:string):PublicBlock['kind']=>id==='M01-U02'?'unit':id.endsWith('-A02')?'orientation':id.endsWith('-A09')?'summary':id.includes('-L')?'lesson':'practice'
export async function contentHash(text:string):Promise<string>{
 const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
 return Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('')
}
export function blockBytes(b:Omit<PublicBlock,'sha256'>){return JSON.stringify([b.id,b.version,b.status,b.kind,b.title,b.objectives,b.markdown])}
export async function validatePilotPackage(raw:unknown,approvalInput:unknown){
 if(!fields(raw,['schemaVersion','blocks','externalSlots'])||raw.schemaVersion!==1||!Array.isArray(raw.blocks)||raw.blocks.length!==requiredIds.length||!Array.isArray(raw.externalSlots))throw Error('Invalid pilot package')
 const external=pilotSlots.filter(s=>s.delivery==='external').map(s=>s.id)
 if(raw.externalSlots.length!==external.length||raw.externalSlots.some((id,i)=>id!==external[i]))throw Error('External activity metadata mismatch')
 if(!Array.isArray(approvalInput)||approvalInput.length!==requiredIds.length)throw Error('Exact approvals required')
 const approvals=new Map<string,ApprovalRecord>()
 for(const a of approvalInput){
  if(!fields(a,['id','version','sha256','decisionRef'])||!str(a.id)||!requiredIds.includes(a.id)||approvals.has(a.id)||!version(a.version)||!hash(a.sha256)||!str(a.decisionRef))throw Error('Invalid approval record')
  approvals.set(a.id,a as ApprovalRecord)
 }
 const blocks=new Map<string,PublicBlock>()
 for(const b of raw.blocks){
  if(!fields(b,['id','version','status','kind','title','objectives','markdown','sha256'])||!str(b.id)||!requiredIds.includes(b.id)||blocks.has(b.id)||!version(b.version)||b.status!=='published'||b.kind!==expectedKind(b.id)||!str(b.title)||!Array.isArray(b.objectives)||!b.objectives.every(str)||!str(b.markdown)||!hash(b.sha256))throw Error('Invalid public block')
  const block=b as PublicBlock
  const approval=approvals.get(block.id)
  if(approval?.version!==block.version||approval.sha256!==block.sha256||await contentHash(blockBytes(block))!==block.sha256)throw Error('Content differs from approved record')
  blocks.set(block.id,block)
 }
 // Public-only lesson/practice entry candidates. Orientation and summary remain
 // typed supporting blocks rather than invented extra lesson IDs.
 return {unit:blocks.get('M01-U02')!,activities:slots.map(s=>({slot:s,block:blocks.get(s.id)!})),externalSlots:external,totals:pilotTotals(pilotSlots)}
}
// No source file reads, private prompts, assessment keys, automatic approval,
// asset bundling or production entry. This checks exact bytes of the supplied
// canonical block representation, not rights, semantic accuracy or safety.
