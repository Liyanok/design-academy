import type {CloudPort,CloudRow,CloudCommand} from './contract'
export function createMockPort():CloudPort{
 let actor:string|null=null
 const data=new Map<string,CloudRow[]>(),operations=new Map<string,CloudCommand>()
 const check=(a:string)=>{if(actor!==a)throw Error('DENIED')}
 return {identity:()=>actor,async signIn(email,password){if(!['a@example.com','b@example.com'].includes(email)||password!=='fixture-only')throw Error('AUTH');actor=email[0];return actor},async signOut(){actor=null},async read(a){check(a);return structuredClone(data.get(a)??[])},async save(c){check(c.actor);const previous=operations.get(c.actor+':'+c.operationId);if(previous){if(JSON.stringify(previous)!==JSON.stringify(c))throw Error('OP_REUSE');return 'duplicate'}const rows=data.get(c.actor)??[];if((rows.find(r=>r.id===c.id)?.revision??0)!==c.baseRevision)throw Error('CONFLICT');data.set(c.actor,[...rows.filter(r=>r.id!==c.id),{id:c.id,contentVersion:1,state:c.state,revision:c.baseRevision+1,updatedAt:Date.now()}]);operations.set(c.actor+':'+c.operationId,c);return 'saved'}}
}
