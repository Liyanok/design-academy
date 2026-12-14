export function createProgressController(api,makeId){
 let actor=null,rows=[],queue=[],busy=false,online=true,loaded=false;
 const fail=code=>{throw Error(code)};
 const copy=v=>JSON.parse(JSON.stringify(v));
 function snapshot(){return copy({actor,rows,queue,busy,online,loaded})}
 function exclusive(fn){if(busy)fail("BUSY");busy=true;return Promise.resolve().then(fn).finally(()=>{busy=false})}
 function switchIdentity(uid){if(busy||queue.length)fail("PENDING");actor=uid;rows=[];loaded=false}
 async function reload(){return exclusive(async()=>{if(!actor||!online)fail("UNAVAILABLE");const result=await api.read(actor);if(!Array.isArray(result)||result.some(r=>!["L1","L2"].includes(r.activity)||r.version!==1||!["in_progress","completed"].includes(r.state)||!Number.isSafeInteger(r.revision)||r.revision<1)||new Set(result.map(r=>r.activity)).size!==result.length)fail("INVALID_RESPONSE");rows=copy(result);loaded=true;return snapshot()})}
 async function flush(){return exclusive(async()=>{if(!actor||!online)fail("OFFLINE");while(queue.length){const c=queue[0];if(c.actor!==actor)fail("IDENTITY");const result=await api.save(c);if(!["saved","duplicate"].includes(result?.status)||result.revision!==c.rev+1)fail("INVALID_RESPONSE");queue.shift();if(result.status==="saved"){rows=rows.filter(r=>r.activity!==c.a);rows.push({activity:c.a,version:1,state:c.s,revision:result.revision,updatedAt:result.updatedAt})}else{loaded=false;break}}return snapshot()})}
 async function change(activity,state){if(busy||!actor||!loaded||!["L1","L2"].includes(activity)||!["in_progress","completed"].includes(state)||queue.some(c=>c.a===activity))fail("UNAVAILABLE");const rev=rows.find(r=>r.activity===activity)?.revision||0;queue.push({actor,a:activity,v:1,s:state,rev,op:makeId()});return online?flush():snapshot()}
 return {snapshot,switchIdentity,reload,flush,change,setOnline:v=>{online=v}};
}
