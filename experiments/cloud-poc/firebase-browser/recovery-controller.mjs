// Synthetic POC only. Browser persistence requires explicit trusted-device opt-in.
const copy=x=>JSON.parse(JSON.stringify(x));
const validActivity=a=>['L1','L2'].includes(a);
const validState=s=>['in_progress','completed'].includes(s);
const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(id);
const validRevision=r=>Number.isSafeInteger(r)&&r>=0&&r<2147483647;
const fail=code=>{throw Error(code)};
function validCommand(c,actor){return c&&c.actor===actor&&validActivity(c.activity)&&validState(c.state)&&validRevision(c.baseRevision)&&validId(c.operationId)}
function validateRows(rows){if(!Array.isArray(rows)||rows.length>2||rows.some(r=>!r||!validActivity(r.activity)||r.version!==1||!validState(r.state)||!validRevision(r.revision)||r.revision===0)||new Set(rows.map(r=>r.activity)).size!==rows.length)fail('INVALID_RESPONSE');return copy(rows)}
export function createRecoveryController({api,storage,makeId,trusted=false}){
 let actor=null,rows=[],queue=[],busy=false,online=true,loaded=false,problem=null;
 const key=u=>'academy-poc-pending-v1:'+encodeURIComponent(u);
 const snapshot=()=>copy({actor,rows,queue,busy,online,loaded,problem,trusted});
 function persist(next){if(trusted){try{if(next.length)storage.setItem(key(actor),JSON.stringify({version:1,owner:actor,queue:next}));else storage.removeItem(key(actor))}catch{problem='LOCAL_STORAGE_FAILED';fail(problem)}}queue=copy(next)}
 function switchIdentity(uid){if(busy||queue.length)fail('PENDING');if(uid!==null&&(typeof uid!=='string'||!uid||uid.length>128))fail('IDENTITY');let restored=[];if(uid&&trusted){let raw;try{raw=storage.getItem(key(uid))}catch{fail('LOCAL_STORAGE_FAILED')}if(raw!==null){let data;try{data=JSON.parse(raw)}catch{fail('LOCAL_DATA_INVALID')}if(!data||data.version!==1||data.owner!==uid||!Array.isArray(data.queue)||data.queue.length>2||data.queue.some(c=>!validCommand(c,uid))||new Set(data.queue.map(c=>c.activity)).size!==data.queue.length||new Set(data.queue.map(c=>c.operationId)).size!==data.queue.length)fail('LOCAL_DATA_INVALID');restored=data.queue}}
 actor=uid;rows=[];queue=copy(restored);loaded=false;problem=null;return snapshot()}
 async function exclusive(fn){if(busy)fail('BUSY');busy=true;problem=null;try{return await fn()}catch(e){problem=['CONFLICT','OP_REUSE','DENIED','IDENTITY','OFFLINE','INVALID_RESPONSE','LOCAL_STORAGE_FAILED','UNAVAILABLE'].includes(e?.message)?e.message:'NETWORK_OR_SERVICE';throw e}finally{busy=false}}
 async function reload(){return exclusive(async()=>{if(!actor||!online)fail('OFFLINE');rows=validateRows(await api.read(actor));loaded=true})}
 async function flush(){return exclusive(async()=>{if(!actor||!online)fail('OFFLINE');while(queue.length){const c=queue[0];if(c.actor!==actor)fail('IDENTITY');const result=await api.save(c);if(!['saved','duplicate'].includes(result))fail('INVALID_RESPONSE'); // Read the authoritative state even on duplicate/ambiguous commit.
 const fresh=validateRows(await api.read(actor));const current=fresh.find(r=>r.activity===c.activity);if(!current||current.revision<c.baseRevision+1||(current.revision===c.baseRevision+1&&current.state!==c.state))fail('INVALID_RESPONSE');persist(queue.slice(1));rows=fresh;loaded=true}})}
 async function change(activity,state){if(busy||!actor||!loaded||!validActivity(activity)||!validState(state)||queue.some(c=>c.activity===activity))fail('UNAVAILABLE');const c={actor,activity,state,baseRevision:rows.find(r=>r.activity===activity)?.revision||0,operationId:makeId()};if(!validCommand(c,actor))fail('INVALID_RESPONSE');persist([...queue,c]);if(online)await flush()}
 // Explicit user decision only; never discard automatically after a conflict.
 function discardPending(operationId){if(busy||!actor||!queue.some(c=>c.operationId===operationId))fail('UNAVAILABLE');persist(queue.filter(c=>c.operationId!==operationId));rows=[];loaded=false;problem=null}
 return {snapshot,switchIdentity,reload,flush,change,discardPending,setOnline:v=>{online=!!v}};
}
