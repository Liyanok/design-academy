import {fixtureFor,validateRows} from './contract'
import type {ActivityId,ActivityState,CloudCommand,CloudPort,CloudRow} from './contract'
type Problem='AUTH'|'DENIED'|'IDENTITY'|'OFFLINE'|'CONFLICT'|'OP_REUSE'|'NETWORK'|'INVALID_RESPONSE'|'PENDING'
export type CloudState={actor:string|null;rows:CloudRow[]|null;pending:CloudCommand|null;busy:boolean;online:boolean;problem:Problem|null;message:'guest'|'loaded'|'confirmed'|'pending'|'discarded'|'unknown'}
function errorCode(error:unknown):Problem{
 const x=error as {message?:string;code?:string}
 if(x?.code==='permission-denied'||x?.code==='unauthenticated')return 'DENIED'
 if(x?.code?.startsWith('auth/'))return 'AUTH'
 const known=['AUTH','DENIED','IDENTITY','OFFLINE','CONFLICT','OP_REUSE','NETWORK','INVALID_RESPONSE','PENDING'] as const
 return known.find(v=>v===x?.message)??'NETWORK'
}
export function createCloudSession(port:CloudPort,makeId:()=>string=()=>crypto.randomUUID()){
 let state:CloudState={actor:null,rows:null,pending:null,busy:false,online:true,problem:null,message:'guest'}
 const listeners=new Set<()=>void>()
 function set(p:Partial<CloudState>){state={...state,...p};for(const fn of listeners)fn()}
 function check(actor:string){if(state.actor!==actor||port.identity()!==actor)throw Error('IDENTITY')}
 async function run(fn:()=>Promise<void>){if(state.busy)return;set({busy:true,problem:null});try{await fn()}catch(e){const problem=errorCode(e);if(problem==='IDENTITY'||problem==='DENIED')set({rows:null,problem,message:'unknown'});else set({problem,message:state.pending?'pending':'unknown'})}finally{set({busy:false})}}
 async function load(actor:string){check(actor);if(!state.online)throw Error('OFFLINE');const rows=validateRows(await port.read(actor));check(actor);set({rows,message:state.pending?'pending':'loaded'})}
 async function flush(actor:string){const c=state.pending;if(!c)return;check(actor);if(c.actor!==actor)throw Error('IDENTITY');if(!state.online)throw Error('OFFLINE');const result=await port.save(c);check(actor);if(result!=='saved'&&result!=='duplicate')throw Error('INVALID_RESPONSE');const rows=validateRows(await port.read(actor));check(actor);const current=rows.find(r=>r.id===c.id);if(!current||current.revision<c.baseRevision+1||(current.revision===c.baseRevision+1&&current.state!==c.state))throw Error('INVALID_RESPONSE');set({rows,pending:null,message:'confirmed'})}
 return {snapshot:()=>state,subscribe(fn:()=>void){listeners.add(fn);return ()=>{listeners.delete(fn)}},
 setOnline(online:boolean){set({online})},
 async signIn(email:string,password:string){await run(async()=>{if(state.actor||state.pending)throw Error('PENDING');if(!state.online)throw Error('OFFLINE');const actor=await port.signIn(email,password);if(!actor||port.identity()!==actor)throw Error('IDENTITY');set({actor,rows:null,message:'unknown'});await load(actor)})},
 async signOut(){await run(async()=>{if(state.pending)throw Error('PENDING');await port.signOut();set({actor:null,rows:null,pending:null,message:'guest'})})},
 async reload(){await run(async()=>{if(!state.actor)throw Error('IDENTITY');await load(state.actor)})},
 async change(id:ActivityId,value:ActivityState){await run(async()=>{if(!state.actor||!state.rows||state.pending)throw Error('PENDING');const actor=state.actor;check(actor);const f=fixtureFor(id);const old=state.rows.find(r=>r.id===id);if(old?.state===value)return;set({pending:{actor,id,contentVersion:f.contentVersion,state:value,baseRevision:old?.revision??0,operationId:makeId()},message:'pending'});if(state.online)await flush(actor)})},
 async retry(){await run(async()=>{if(!state.actor)throw Error('IDENTITY');await flush(state.actor)})},
 discard(confirmed:boolean){if(!confirmed||state.busy||!state.pending)return;set({pending:null,rows:null,problem:null,message:'discarded'})}
 }
}
