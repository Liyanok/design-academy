// CLOUD-21: synthetic accounts A/B only. No public CI execution or actual learner data.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {randomUUID} from 'node:crypto';
import {exportProgress,parseExport,previewRestore,confirmPreview} from './portability.mjs';
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(process.env.POC_FINAL_HOSTED!=='confirmed'||!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Confirm synthetic final checkpoint and existing local credentials');
const browser=await chromium.launch();let step='start';
const norm=rows=>rows.map(({activity,version,state,revision})=>({activity,version,state,revision})).sort((a,b)=>a.activity.localeCompare(b.activity));
const expectedA=[{activity:'L1',version:1,state:'completed',revision:5},{activity:'L2',version:1,state:'in_progress',revision:2}];
const scope='synthetic-cloud-poc';
function pass(label,details={}){console.log(JSON.stringify({step:label,result:'pass',...details}))}
async function profile(){const context=await browser.newContext();const page=await context.newPage();await page.goto('http://localhost:5173/authorized.html');return page}
async function call(p,fn,...args){const r=await p.evaluate(async({fn,args})=>{try{const m=await import('/authorized.mjs');return {ok:true,value:await m[fn](...args)}}catch(e){try{const {diagnostic}=await import('/diagnostic.mjs');return {ok:false,...diagnostic(e)}}catch{return {ok:false,category:'OTHER',code:null}}}},{fn,args});if(!r.ok){const e=Error(r.category);e.code=r.code;throw e}return r.value}
try{
 step='baseline';const a=await profile(),b=await profile();
 const A=await call(a,'login',prefix+'-a@example.com',password),B=await call(b,'login',prefix+'-b@example.com',password);assert.notEqual(A,B);
 assert.deepEqual(norm(await call(a,'read',A)),expectedA);assert.deepEqual(await call(b,'read',B),[]);pass(step);
 step='refresh-and-invalid-token';const session=await call(a,'sessionCheck');assert.equal(session.sameIdentity,true);assert.equal(session.validStatus,200);assert.ok([401,403].includes(session.alteredStatus));assert.deepEqual(norm(await call(a,'read',A)),expectedA);pass(step,session);
 step='server-read-samples';const ms=[];for(let i=0;i<5;i++){const started=performance.now();assert.deepEqual(norm(await call(a,'read',A)),expectedA);ms.push(Math.round(performance.now()-started))}const sorted=[...ms].sort((x,y)=>x-y);pass(step,{samplesMs:ms,medianMs:sorted[2],scope:'warm sequential server reads; includes browser bridge, not SLA'});
 step='private-export';const exportedA=exportProgress(A,await call(a,'read',A),scope);assert.deepEqual(parseExport(exportedA,A,scope),expectedA);assert.throws(()=>parseExport(exportedA,B,scope));assert.throws(()=>parseExport(exportedA,A,'real'));pass(step,{rows:2,foreignOwnerRejected:true});
 step='restore-synthetic-B-fixture';// Independent fictional fixture owned by B, never A's exported record.
 const synthetic=[{activity:'L1',version:1,state:'in_progress',revision:3}];
 const raw=exportProgress(B,synthetic,scope);const params={raw,actor:B,targetScope:scope,current:await call(b,'read',B),importId:'final-'+randomUUID()};
 assert.deepEqual(params.current,[]);
 const plan=previewRestore(params);assert.equal(plan.commands.length,1);assert.throws(()=>confirmPreview(plan,B,[],false));
 const commands=confirmPreview(plan,B,await call(b,'read',B),true);assert.equal(commands.length,1);
 const started=performance.now();assert.equal(await call(b,'save',commands[0]),'saved');const savedMs=Math.round(performance.now()-started);
 const B2=await profile();assert.equal(await call(B2,'login',prefix+'-b@example.com',password),B);
 const after=await call(B2,'read',B);assert.deepEqual(after,[{...synthetic[0],revision:1}]);pass(step,{logicalWrites:1,saveMs:savedMs,sourceRevision:3,restoredRevision:1});
 step='idempotent-restore';assert.equal(previewRestore({...params,current:after}).commands.length,0);assert.equal(await call(B2,'save',commands[0]),'duplicate');assert.deepEqual(await call(B2,'read',B),after);assert.deepEqual(norm(await call(a,'read',A)),expectedA);pass(step);
 console.log('PASS CLOUD-21 scoped hosted final checks');
}catch(e){console.error(JSON.stringify({step,result:'STOP',category:['DENIED','OTHER','AUTH','IDENTITY','NETWORK','CONFLICT','OP_REUSE','RESPONSE','NO_IDENTITY'].includes(e?.message)?e.message:'ASSERTION_OR_RUNNER',code:['permission-denied','unavailable','aborted','unauthenticated'].includes(e?.code)?e.code:null}));process.exitCode=1}finally{await browser.close()}
