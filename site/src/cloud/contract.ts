// Isolated synthetic integration: deliberately no production data or role inference.
export const fixtures=[{id:'DEMO-M01-U01-L01',contentVersion:1,remoteKey:'L1'},{id:'DEMO-M01-U01-A01',contentVersion:1,remoteKey:'L2'}] as const
export type ActivityId=typeof fixtures[number]['id']
export type ActivityState='in_progress'|'completed'
export type CloudRow={id:ActivityId;contentVersion:1;state:ActivityState;revision:number;updatedAt:number}
export type CloudCommand={actor:string;id:ActivityId;contentVersion:1;state:ActivityState;baseRevision:number;operationId:string}
export type CloudPort={signIn(email:string,password:string):Promise<string>;signOut():Promise<void>;identity():string|null;read(actor:string):Promise<CloudRow[]>;save(command:CloudCommand):Promise<'saved'|'duplicate'>}
export const fixtureFor=(id:ActivityId)=>{const f=fixtures.find(x=>x.id===id);if(!f)throw Error('INVALID_RESPONSE');return f}
export function validateRows(input:CloudRow[]):CloudRow[]{
 if(!Array.isArray(input)||input.length>fixtures.length||input.some(r=>!r||!fixtures.some(f=>f.id===r.id&&f.contentVersion===r.contentVersion)||!['in_progress','completed'].includes(r.state)||!Number.isSafeInteger(r.revision)||r.revision<1||!Number.isFinite(r.updatedAt)||r.updatedAt<=0)||new Set(input.map(r=>r.id)).size!==input.length)throw Error('INVALID_RESPONSE')
 return input.map(r=>({id:r.id,contentVersion:1,state:r.state,revision:r.revision,updatedAt:r.updatedAt}))
}
export function nextActivity(rows:CloudRow[]):ActivityId|null{
 const active=rows.filter(r=>r.state==='in_progress').sort((a,b)=>b.updatedAt-a.updatedAt)[0]
 return active?.id??fixtures.find(f=>!rows.some(r=>r.id===f.id&&r.state==='completed'))?.id??null
}
