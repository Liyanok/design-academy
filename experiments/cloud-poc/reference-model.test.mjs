import {createModel,createClient} from "./reference-model.mjs";
function runTests(createModel,createClient){
 const tests=[];const equal=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("ASSERT_EQUAL")};const rejects=(fn,code)=>{let caught=false;try{fn()}catch(e){caught=true;equal(e.message,code)}if(!caught)throw Error("EXPECTED_REJECTION")};
 const cmd=(over={})=>({owner:"A",activity:"L1",version:1,state:"in_progress",baseRevision:0,operationId:"op1",...over});
 function t(id,fn){try{fn();tests.push({id,status:"passed"})}catch(e){tests.push({id,status:"failed",message:e.message})}}
 t("M01 initial save and second client",()=>{const m=createModel();const a=createClient(m,"A"),b=createClient(m,"A");equal(a.send(cmd()).status,"confirmed");equal(b.read().records[0].revision,1);equal(b.read().resume.activity,"L1")});
 t("M02 independent writes",()=>{const m=createModel();m.save("A",cmd());m.save("A",cmd({activity:"L2",operationId:"op2"}));equal(m.get("A","A").records.length,2)});
 t("M03 conflicting revision",()=>{const m=createModel();m.save("A",cmd());rejects(()=>m.save("A",cmd({state:"completed",operationId:"op2"})),"CONFLICT");equal(m.get("A","A").records[0].state,"in_progress")});
 t("M04 duplicate retry",()=>{const m=createModel();m.save("A",cmd());equal(m.save("A",cmd()).duplicate,true);equal(m.get("A","A").records[0].revision,1);rejects(()=>m.save("A",cmd({state:"completed"})),"OP_REUSE")});
 t("M05 cross-user and guest denial",()=>{const m=createModel();m.save("A",cmd());for(const actor of [null,"B","U"]){rejects(()=>m.get(actor,"A"),"DENIED");rejects(()=>m.save(actor,cmd()),"DENIED")}equal(m.get("B","B").records.length,0)});
 t("M06 scoped mentor and revoke",()=>{const m=createModel();m.save("A",cmd());equal(m.get("M","A").records.length,1);rejects(()=>m.get("M","B"),"DENIED");rejects(()=>m.save("M",cmd()),"DENIED");m.revokeSynthetic("M");rejects(()=>m.get("M","A"),"DENIED")});
 t("M07 offline pending and replay",()=>{const m=createModel(),a=createClient(m,"A");a.setOnline(false);equal(a.send(cmd()).status,"pending");equal(m.get("A","A").records.length,0);a.setOnline(true);equal(a.flush().status,"confirmed");equal(a.pending(),0);equal(m.get("A","A").records.length,1)});
 t("M08 account switch with pending",()=>{const m=createModel(),a=createClient(m,"A");a.setOnline(false);a.send(cmd());rejects(()=>a.switchAccount("B"),"PENDING");a.setOnline(true);a.flush();a.switchAccount("B");equal(a.read().records.length,0);rejects(()=>a.send(cmd()),"DENIED")});
 t("M09 invalid version and injected fields",()=>{const m=createModel();rejects(()=>m.save("A",cmd({version:2})),"INVALID");rejects(()=>m.save("A",cmd({role:"admin"})),"INVALID");rejects(()=>m.save("A",cmd({verifiedScore:100})),"INVALID");equal(m.get("A","A").records.length,0)});
 t("M10 conflict retains queued operation",()=>{const m=createModel(),a=createClient(m,"A");a.setOnline(false);a.send(cmd());m.save("A",cmd({operationId:"op2",state:"completed"}));a.setOnline(true);rejects(()=>a.flush(),"CONFLICT");equal(a.pending(),1);equal(m.get("A","A").records[0].state,"completed")});
 t("M11 old retry cannot move resume",()=>{const m=createModel();m.save("A",cmd());m.save("A",cmd({activity:"L2",operationId:"op2"}));m.save("A",cmd());equal(m.get("A","A").resume.activity,"L2")});
 return tests;
}
const results=runTests(createModel,createClient);
console.log(JSON.stringify(results,null,2));
if(results.some(t=>t.status!=="passed"))process.exitCode=1;
