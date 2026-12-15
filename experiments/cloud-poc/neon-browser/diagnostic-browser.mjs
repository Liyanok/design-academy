// Run once against the existing synthetic pair, not against new or real users.
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const provider=process.argv[2];
if(!['firebase','neon'].includes(provider)||process.env.POC_DIAGNOSTIC!=='confirmed')throw Error('Confirm provider and diagnostic scope');
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Missing local synthetic credentials');
const browser=await chromium.launch();
let stage='start';
const step=label=>{stage=label;console.log(JSON.stringify({step:label}))};
const tag=randomUUID();
async function profile(){const c=await browser.newContext();const p=await c.newPage();await p.goto('http://localhost:5173/authorized.html');return p}
async function call(p,fn,...args){return p.evaluate(async({fn,args})=>{try{const m=await import('/authorized.mjs');return {ok:true,value:await m[fn](...args)}}catch(e){try{const {diagnostic}=await import('/diagnostic.mjs');return {ok:false,...diagnostic(e)}}catch{return {ok:false,category:'OTHER',code:null}}}},{fn,args})}
async function success(p,fn,...args){const r=await call(p,fn,...args);if(!r.ok){console.log(JSON.stringify({step:stage,outcome:'failed',category:r.category,code:r.code}));throw Error('STEP_FAILED')}return r.value}
const safeRows=rows=>rows.map(x=>({activity:x.activity,state:x.state,revision:x.revision,version:x.version})).sort((a,b)=>a.activity.localeCompare(b.activity));
const send=(p,activity,state,baseRevision,label)=>call(p,'save',{activity,state,baseRevision,operationId:tag+'-'+label});
function safeResult(x){if(x.status==='rejected')return {ok:false,category:'TRANSPORT_OR_RUNNER',code:null};const r=x.value;return r.ok?{ok:true,status:['saved','duplicate'].includes(r.value)?r.value:'UNEXPECTED'}:{ok:false,category:r.category,code:r.code,...(r.evidence==='server_revision_advanced'?{evidence:r.evidence}:{})}}
async function pair(label,promises){const results=(await Promise.allSettled(promises)).map(safeResult);console.log(JSON.stringify({label,results}));return results}
try{
 step('open-local-browser');const a=await profile(),a2=await profile(),b=await profile();
 step('login-A');const A=await success(a,'login',prefix+'-a@example.com',password);
 step('login-A2');const A2=await success(a2,'login',prefix+'-a@example.com',password);
 step('login-B');const B=await success(b,'login',prefix+'-b@example.com',password);
 step('identity-match');assert.equal(A,A2);assert.notEqual(A,B);
 for(const [label,p,actor] of [['A',a,A],['A2',a2,A2],['B',b,B]]){step('identity-probe-'+label);const probe=await success(p,'identityProbe',actor);console.log(JSON.stringify({step:stage,probe}));assert.deepEqual(probe,{hasIdentity:true,matchesExpected:true,activeLearner:true})}
 step('read-A');const before=safeRows(await success(a,'read',A));
 step('read-A2');const before2=safeRows(await success(a2,'read',A));
 step('read-B');const beforeB=safeRows(await success(b,'read',B));
 step('baseline-match');assert.deepEqual(before,before2);assert.deepEqual(beforeB,[]);
 const expected=provider==='firebase'?[{activity:'L1',state:'completed',revision:4,version:1},{activity:'L2',state:'completed',revision:1,version:1}]:[{activity:'L1',state:'in_progress',revision:2,version:1}];
 assert.deepEqual(before,expected);console.log(JSON.stringify({label:'before',rows:before}));
 if(process.env.POC_READ_ONLY==='confirmed'){console.log('PASS read-only baseline; zero saves');process.exitCode=0;}else{
 let rev=before[0].revision;
 if(provider==='neon'){
  step('independent-writes');const independent=await pair('independent',[send(a,'L1','completed',rev,'i1'),send(a2,'L2','completed',0,'i2')]);
  const after=safeRows(await success(a,'read',A));console.log(JSON.stringify({label:'after-independent',rows:after}));
  assert.deepEqual(await success(b,'read',B),[]);
  if(independent.some(x=>!x.ok||x.status!=='saved')||after.length!==2||after.find(x=>x.activity==='L1')?.revision!==rev+1||after.find(x=>x.activity==='L2')?.revision!==1){console.log('STOP: independent writes not verified');process.exitCode=1;throw Error('STOP')}
  rev++;
 }
 step('same-activity-writes');const race=await pair('same-activity',[send(a,'L1','completed',rev,'r1'),send(a2,'L1','in_progress',rev,'r2')]);
 const final=safeRows(await success(a2,'read',A));console.log(JSON.stringify({label:'after-race',rows:final}));
 assert.deepEqual(await success(b,'read',B),[]);
 assert.equal(race.filter(x=>x.ok&&x.status==='saved').length,1);
 assert.equal(race.filter(x=>!x.ok&&x.category==='CONFLICT').length,1);
 assert.equal(final.find(x=>x.activity==='L1')?.revision,rev+1);
 const winner=race.findIndex(x=>x.ok&&x.status==='saved');assert.equal(final.find(x=>x.activity==='L1')?.state,winner===0?'completed':'in_progress');
 console.log('PASS explicit conflict and one revision increment');}
}catch{console.error(JSON.stringify({step:stage,outcome:'STOP',note:'No automatic retry or reset; inspect sanitized step and result only.'}));process.exitCode=1}finally{await browser.close()}
