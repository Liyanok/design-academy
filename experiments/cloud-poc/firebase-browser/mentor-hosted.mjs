// Local synthetic sandbox only. No account creation, role writes or credentials in this runner.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {access} from 'node:fs/promises';
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD,mentorPassword=process.env.POC_MENTOR_PASSWORD,signal=process.env.POC_REVOKE_SIGNAL;
if(process.env.POC_MENTOR_HOSTED!=='confirmed'||!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16||typeof mentorPassword!=='string'||mentorPassword.length<16||!signal)throw Error('Confirm synthetic mentor scope and protected local credentials');
const exists=async p=>{try{await access(p);return true}catch(e){if(e.code==='ENOENT')return false;throw e}};
if(await exists(signal))throw Error('Use new private local revoke signal path');
const browser=await chromium.launch();let step='start';
const pass=label=>console.log(JSON.stringify({step:label,result:'pass'}));
async function profile(){const ctx=await browser.newContext();const p=await ctx.newPage();await p.goto('http://localhost:5173/authorized.html');return p}
async function call(p,fn,...args){const r=await p.evaluate(async({fn,args})=>{try{const m=await import('/authorized.mjs');return {ok:true,value:await m[fn](...args)}}catch(e){try{const {diagnostic}=await import('/diagnostic.mjs');return {ok:false,...diagnostic(e)}}catch{return {ok:false,category:'OTHER',code:null}}}},{fn,args});if(!r.ok){const e=Error(r.category);e.code=r.code;throw e}return r.value}
const denied=async(p,fn,...args)=>assert.rejects(()=>call(p,fn,...args),e=>e.message==='DENIED'&&e.code==='permission-denied');
const norm=rows=>rows.map(({activity,version,state,revision})=>({activity,version,state,revision})).sort((a,b)=>a.activity.localeCompare(b.activity));
try{
 const a=await profile(),b=await profile(),m=await profile();
 step='login';const A=await call(a,'login',prefix+'-a@example.com',password),B=await call(b,'login',prefix+'-b@example.com',password),M=await call(m,'login',prefix+'-m@example.com',mentorPassword);assert.equal(new Set([A,B,M]).size,3);
 step='baseline';const source=norm(await call(a,'read',A));assert.deepEqual(source,[{activity:'L1',version:1,state:'completed',revision:5},{activity:'L2',version:1,state:'in_progress',revision:2}]);assert.deepEqual(await call(b,'read',B),[]);
 step='mentor-read-scope';assert.deepEqual(norm(await call(m,'read',A)),source);await denied(m,'read',B);await denied(m,'get',B,'L1');pass(step);
 step='mentor-no-write-or-self-grant';const command={activity:'L1',state:'in_progress',baseRevision:5,operationId:'mentor-probe-never-save'};await denied(m,'bypass',A,command,'batch');await denied(m,'bypass',B,command,'role');await denied(m,'readMember',M);await denied(m,'readOperation',A,'positive-1');pass(step);
 step='wait-for-admin-revocation';console.log('READY_FOR_ADMIN_REVOCATION: set only the synthetic mentor member active=false in the sandbox, verify readback, then create the agreed empty local signal file. Keep this browser session open.');
 const until=Date.now()+240000;while(!await exists(signal)){if(Date.now()>until)throw Error('REVOCATION_SIGNAL_TIMEOUT');await new Promise(r=>setTimeout(r,500))}
 step='revoked-same-session';await denied(m,'read',A);await denied(m,'get',A,'L1');await denied(m,'bypass',A,command,'batch');assert.deepEqual(norm(await call(a,'read',A)),source);assert.deepEqual(await call(b,'read',B),[]);pass(step);
 console.log('PASS hosted mentor scope and same-session membership revocation; no successful mentor writes');
}catch(e){console.error(JSON.stringify({step,result:'STOP',category:['DENIED','OTHER','AUTH','AUTH_SIGNIN','AUTH_SESSION','REVOCATION_SIGNAL_TIMEOUT'].includes(e.message)?e.message:'ASSERTION_OR_RUNNER',code:e.code==='permission-denied'?e.code:null}));process.exitCode=1}finally{await browser.close()}
