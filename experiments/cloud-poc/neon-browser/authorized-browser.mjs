import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
if(process.env.POC_AUTHORIZED!=='confirmed')throw Error('Confirm exact test-only membership first');
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Set local synthetic credentials');
const browser=await chromium.launch();let checks=0;
const pass=label=>{checks++;console.log('PASS '+label)};
async function profile(){const c=await browser.newContext();const p=await c.newPage();await p.goto('http://localhost:5173/authorized.html');return p}
async function call(p,fn,...args){const r=await p.evaluate(async({fn,args})=>{try{const m=await import('/authorized.mjs');return {ok:true,value:await m[fn](...args)}}catch(e){return {ok:false,code:['DENIED','CONFLICT','OP_REUSE'].includes(e?.message)?e.message:'OTHER'}}},{fn,args});if(!r.ok)throw Error(r.code);return r.value}
const cmd=(x={})=>({activity:'L1',state:'completed',baseRevision:0,operationId:'positive-1',...x});
try{
const a=await profile(),b=await profile(),a2=await profile(),guest=await profile();
const A=await call(a,'login',prefix+'-a@example.com',password),B=await call(b,'login',prefix+'-b@example.com',password);assert.notEqual(A,B);assert.equal(await call(a2,'login',prefix+'-a@example.com',password),A);
assert.deepEqual(await call(a,'read',A),[]);assert.deepEqual(await call(b,'read',B),[]);pass('fresh authorized identities; no existing progress');
assert.equal(await call(a,'save',cmd()),'saved');assert.deepEqual(await call(a2,'read',A),[{activity:'L1',state:'completed',version:1,revision:1}]);pass('same user across independent browser contexts');
assert.deepEqual(await call(b,'read',B),[]);await assert.rejects(()=>call(b,'read',A),/^Error: DENIED$/);pass('B direct cross-account RPC read denied');
assert.equal(await call(guest,'guestProbe','read_progress',{target:A}),'DENIED');assert.equal(await call(guest,'guestProbe','save_progress',{a:'L1',v:1,s:'completed',rev:1,op:'guest-attempt'}),'DENIED');pass('guest HTTP read and save denied');
assert.equal(await call(a2,'save',cmd()),'duplicate');await assert.rejects(()=>call(a2,'save',cmd({state:'in_progress'})),/^Error: OP_REUSE$/);await assert.rejects(()=>call(a2,'save',cmd({operationId:'stale'})),/^Error: CONFLICT$/);pass('idempotent replay and stale/reused operation rejected');
const results=await Promise.all([call(a,'save',cmd({state:'in_progress',baseRevision:1,operationId:'independent-a'})),call(a2,'save',cmd({activity:'L2',operationId:'independent-b'}))]);assert.deepEqual(results,['saved','saved']);assert.deepEqual((await call(a,'read',A)).map(x=>[x.activity,x.revision]),[['L1',2],['L2',1]]);pass('concurrent independent updates retained');
const race=await Promise.allSettled([call(a,'save',cmd({baseRevision:2,operationId:'race-a'})),call(a2,'save',cmd({baseRevision:2,operationId:'race-b',state:'in_progress'}))]);assert.equal(race.filter(x=>x.status==='fulfilled'&&x.value==='saved').length,1);assert.equal(race.filter(x=>x.status==='rejected'&&x.reason.message==='CONFLICT').length,1);assert.equal((await call(a2,'read',A)).find(r=>r.activity==='L1').revision,3);assert.deepEqual(await call(b,'read',B),[]);pass('same activity race produces one save and explicit conflict');
await call(a,'logout');assert.equal(await call(a,'guestProbe','read_progress',{target:A}),'DENIED');pass('guest after logout denied HTTP read (not token revocation test)');
console.log('Checks passed: '+checks);
}catch{console.error('Authorized test stopped; inspect locally; do not share credentials, IDs or raw responses.');process.exitCode=1}finally{await browser.close()}
