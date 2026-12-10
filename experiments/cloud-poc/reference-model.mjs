// Synthetic in-memory reference model only. No provider or production authorization.
export function createModel(){
 const members=new Map([["A",{role:"learner",active:true}],["B",{role:"learner",active:true}],["M",{role:"mentor",active:true,assigned:["A"]}],["U",{role:"none",active:true}]]);
 const records=new Map(), operations=new Map(), resume=new Map();
 let sequence=0;
 const fail=(code)=>{throw Error(code)};
 const clone=v=>JSON.parse(JSON.stringify(v));
 function access(actor,target,write=false){
  const m=members.get(actor),t=members.get(target);
  if(!m?.active||!t?.active||t.role!=="learner"||!(m.role==="learner"&&actor===target||!write&&m.role==="mentor"&&m.assigned.includes(target)))fail("DENIED");
 }
 function get(actor,target){access(actor,target);return clone({records:[...records.values()].filter(r=>r.owner===target).sort((a,b)=>a.activity.localeCompare(b.activity)),resume:resume.get(target)||null});}
 function save(actor,cmd){
  access(actor,cmd.owner,true);
  const fields=["owner","activity","version","state","baseRevision","operationId"];
  if(Object.keys(cmd).length!==fields.length||fields.some(k=>!Object.hasOwn(cmd,k))||!["L1","L2"].includes(cmd.activity)||cmd.version!==1||!["in_progress","completed"].includes(cmd.state)||!Number.isSafeInteger(cmd.baseRevision)||cmd.baseRevision<0||typeof cmd.operationId!=="string"||!/^[a-zA-Z0-9_-]{1,64}$/.test(cmd.operationId))fail("INVALID");
  const key=cmd.owner+":"+cmd.activity,opkey=cmd.owner+":"+cmd.operationId,sig=JSON.stringify(fields.map(k=>cmd[k]));
  if(operations.has(opkey)){const prev=operations.get(opkey);if(prev.sig!==sig)fail("OP_REUSE");return clone({duplicate:true,record:prev.record});}
  const old=records.get(key);
  if((old?.revision||0)!==cmd.baseRevision)fail("CONFLICT");
  const record={owner:cmd.owner,activity:cmd.activity,version:cmd.version,state:cmd.state,revision:cmd.baseRevision+1,sequence:++sequence};
  records.set(key,record);operations.set(opkey,{sig,record});
  resume.set(cmd.owner,{activity:record.activity,sequence:record.sequence});
  return clone({duplicate:false,record});
 }
 function revokeSynthetic(actor){if(members.has(actor))members.get(actor).active=false}
 return {get,save,revokeSynthetic};
}
export function createClient(server,identity){
 let actor=identity,online=true,queue=[];
 const fail=code=>{throw Error(code)};
 function switchAccount(next){if(queue.length)fail("PENDING");actor=next}
 function send(cmd){if(!actor||cmd.owner!==actor)fail("DENIED");if(!online){queue.push(JSON.parse(JSON.stringify(cmd)));return {status:"pending"}};return {status:"confirmed",...server.save(actor,cmd)}}
 function flush(){if(!online)fail("OFFLINE");while(queue.length){server.save(actor,queue[0]);queue.shift()}return {status:"confirmed"}}
 return {read:()=>{if(!online)fail("OFFLINE");return server.get(actor,actor)},send,flush,switchAccount,setOnline:v=>{online=v},pending:()=>queue.length};
}
