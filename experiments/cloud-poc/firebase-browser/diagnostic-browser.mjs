// Run once against the existing synthetic pair, not against new or real users.
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const provider=process.argv[2];
if(!['firebase','neon'].includes(provider)||process.env.POC_DIAGNOSTIC!=='confirmed')throw Error('Confirm provider and diagnostic scope');
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Missing local synthetic credentials');
const browser=await chromium.launch();
const tag=randomUUID();
async function profile(){const c=await browser.newContext();const p=await c.newPage();await p.goto('http://localhost:5173/authorized.html');return p}
async function call(p,fn,...args){return p.evaluate(async({fn,args})=>{try{const m=await import('/authorized.mjs');return {ok:true,value:await m[fn](...args)}}catch(e){try{const {diagnostic}=await import('/diagnostic.mjs');return {ok:false,...diagnostic(e)}}catch{return {ok:false,category:'OTHER',code:null}}}},{fn,args})}
async function success(p,fn,...args){const r=await call(p,fn,...args);if(!r.ok)throw Error(r.category);return r.value}
const safeRows=rows=>rows.map(x=>({activity:x.activity,state:x.state,revision:x.revision,version:x.version})).sort((a,b)=>a.activity.localeCompare(b.activity));
const send=(p,activity,state,baseRevision,label)=>call(p,'save',{activity,state,baseRevision,operationId:tag+'-'+label});
function safeResult(x){if(x.status==='rejected')return {ok:false,category:'TRANSPORT_OR_RUNNER',code:null};const r=x.value;return r.ok?{ok:true,status:['saved','duplicate'].includes(r.value)?r.value:'UNEXPECTED'}:{ok:false,category:r.category,code:r.code}}
async function pair(label,promises){const results=(await Promise.allSettled(promises)).map(safeResult);console.log(JSON.stringify({label,results}));return results}
try{
 const a=await profile(),a2=await profile(),b=await profile();
 const A=await success(a,'login',prefix+'-a@example.com',password),A2=await success(a2,'login',prefix+'-a@example.com',password),B=await success(b,'login',prefix+'-b@example.com',password);
 assert.equal(A,A2);assert.notEqual(A,B);
 const before=safeRows(await success(a,'read',A)),before2=safeRows(await success(a2,'read',A));
 assert.deepEqual(before,before2);assert.deepEqual(await success(b,'read',B),[]);
 const expected=provider==='firebase'?[{activity:'L1',state:'in_progress',revision:3,version:1},{activity:'L2',state:'completed',revision:1,version:1}]:[{activity:'L1',state:'in_progress',revision:2,version:1}];
 assert.deepEqual(before,expected);console.log(JSON.stringify({label:'before',rows:before}));
 let rev=before[0].revision;
 if(provider==='neon'){
  const independent=await pair('independent',[send(a,'L1','completed',rev,'i1'),send(a2,'L2','completed',0,'i2')]);
  const after=safeRows(await success(a,'read',A));console.log(JSON.stringify({label:'after-independent',rows:after}));
  assert.deepEqual(await success(b,'read',B),[]);
  if(independent.some(x=>!x.ok||x.status!=='saved')||after.length!==2||after.find(x=>x.activity==='L1')?.revision!==rev+1||after.find(x=>x.activity==='L2')?.revision!==1){console.log('STOP: independent writes not verified');process.exitCode=1;throw Error('STOP')}
  rev++;
 }
 const race=await pair('same-activity',[send(a,'L1','completed',rev,'r1'),send(a2,'L1','in_progress',rev,'r2')]);
 const final=safeRows(await success(a2,'read',A));console.log(JSON.stringify({label:'after-race',rows:final}));
 assert.deepEqual(await success(b,'read',B),[]);
 assert.equal(race.filter(x=>x.ok&&x.status==='saved').length,1);
 assert.equal(race.filter(x=>!x.ok&&x.category==='CONFLICT').length,1);
 assert.equal(final.find(x=>x.activity==='L1')?.revision,rev+1);
 console.log('PASS explicit conflict and one revision increment');
}catch{console.error('Diagnostic stopped: inspect only sanitized output; no automatic retry or reset.');process.exitCode=1}finally{await browser.close()}
