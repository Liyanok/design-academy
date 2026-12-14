import {createProgressController} from './controller.mjs';
async function tests(factory){
 const out=[];let seq=0;
 const equal=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("assertion failed")};
 const reject=async(fn,code)=>{try{await fn()}catch(e){equal(e.message,code);return}throw Error("expected rejection")};
 async function t(id,fn){try{await fn();out.push({id,status:"passed"})}catch(e){out.push({id,status:"failed",message:e.message})}}
 function fixture(){const rows=new Map();const calls=[];let behavior="normal";const api={read:async u=>[...(rows.get(u)||[])],save:async c=>{calls.push(c);if(behavior==="failure")throw Error("NETWORK");if(behavior==="conflict")throw Error("CONFLICT");if(behavior==="duplicate")return {status:"duplicate",revision:c.rev+1};if(behavior==="bad")return {status:"saved",revision:99};let r=rows.get(c.actor)||[];r=r.filter(x=>x.activity!==c.a);r.push({activity:c.a,version:1,state:c.s,revision:c.rev+1});rows.set(c.actor,r);return {status:"saved",revision:c.rev+1}}};const x=factory(api,()=>`op${++seq}`);return {x,api,calls,set:v=>{behavior=v}}}
 await t("B01 initial save only after reload",async()=>{const {x}=fixture();x.switchIdentity("A");await reject(()=>x.change("L1","completed"),"UNAVAILABLE");await x.reload();await x.change("L1","completed");equal(x.snapshot().rows[0].revision,1)});
 await t("B02 offline pending not confirmed",async()=>{const {x,calls}=fixture();x.switchIdentity("A");await x.reload();x.setOnline(false);await x.change("L1","completed");equal([x.snapshot().rows.length,x.snapshot().queue.length,calls.length],[0,1,0]);x.setOnline(true);await x.flush();equal([x.snapshot().rows.length,x.snapshot().queue.length],[1,0])});
 await t("B03 retry same operation after network error",async()=>{const {x,calls,set}=fixture();x.switchIdentity("A");await x.reload();set("failure");await reject(()=>x.change("L1","completed"),"NETWORK");set("normal");await x.flush();equal(calls[0].op,calls[1].op)});
 await t("B04 conflict keeps pending and blocks switch",async()=>{const {x,set}=fixture();x.switchIdentity("A");await x.reload();set("conflict");await reject(()=>x.change("L1","completed"),"CONFLICT");equal(x.snapshot().queue.length,1);await reject(()=>x.switchIdentity("B"),"PENDING")});
 await t("B05 duplicate requires authoritative reread",async()=>{const {x,set}=fixture();x.switchIdentity("A");await x.reload();set("duplicate");await x.change("L1","completed");equal([x.snapshot().loaded,x.snapshot().rows.length,x.snapshot().queue.length],[false,0,0])});
 await t("B06 malformed response retains queue",async()=>{const {x,set}=fixture();x.switchIdentity("A");await x.reload();set("bad");await reject(()=>x.change("L1","completed"),"INVALID_RESPONSE");equal(x.snapshot().queue.length,1)});
 await t("B07 account switch clears previous rows",async()=>{const {x}=fixture();x.switchIdentity("A");await x.reload();await x.change("L1","completed");x.switchIdentity("B");equal([x.snapshot().loaded,x.snapshot().rows.length],[false,0]);await x.reload();equal(x.snapshot().rows.length,0)});
 return out
}
const results=await tests(createProgressController);console.log(JSON.stringify(results,null,2));if(results.some(x=>x.status!=='passed'))process.exitCode=1;
