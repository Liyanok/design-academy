// Deliberately not part of public CI. Existing synthetic Firebase pair only.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(process.env.POC_RECOVERY_HOSTED!=='confirmed'||!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Confirm approved Firebase synthetic run and local credentials');
const base='http://localhost:5173/recovery.html?mode=hosted',profile=await mkdtemp(join(tmpdir(),'academy-firebase-recovery-'));
let ctx,step='open';const expected=[{activity:'L1',state:'completed',version:1,revision:5},{activity:'L2',state:'completed',version:1,revision:1}];
const normalize=rows=>rows.map(({activity,state,version,revision})=>({activity,state,version,revision})).sort((a,b)=>a.activity.localeCompare(b.activity));
const state=p=>p.evaluate(()=>window.__recoveryState());
async function open(){ctx=await chromium.launchPersistentContext(profile,{headless:true});return ctx.newPage()}
async function wait(p,test){await p.waitForFunction(test,undefined,{timeout:30000});return state(p)}
async function login(p,account,trusted=true){await p.goto(base);await p.locator('#email').fill(prefix+'-'+account+'@example.com');await p.locator('#password').fill(password);if(trusted)await p.locator('#trusted').check();await p.locator('#login button').click();await wait(p,()=>window.__recoveryState().ready&&!window.__recoveryState().busy)}
async function click(p,id){await p.locator('#'+id).click();await wait(p,()=>!window.__recoveryState().busy)}
function pass(label){console.log(JSON.stringify({step:label,result:'pass'}))}
try{
 let p=await open();step='baseline-A';await login(p,'a');await click(p,'reload');assert.deepEqual(normalize((await state(p)).rows),expected);assert.equal((await state(p)).pending,0);await click(p,'logout');
 step='baseline-B';await login(p,'b',false);await click(p,'reload');assert.deepEqual((await state(p)).rows,[]);await click(p,'logout');pass('exact-baseline');
 step='offline-queue';await login(p,'a');await click(p,'reload');await ctx.setOffline(true);await wait(p,()=>!window.__recoveryState().online);await click(p,'l2');assert.equal((await state(p)).pending,1);assert.deepEqual(normalize((await state(p)).rows),expected);await click(p,'logout');assert.equal((await state(p)).ready,true);pass(step);
 step='browser-restart';await ctx.close();ctx=null;p=await open();await login(p,'b',false);assert.equal((await state(p)).pending,0);await click(p,'reload');assert.deepEqual((await state(p)).rows,[]);await click(p,'logout');await login(p,'a');assert.equal((await state(p)).pending,1);pass(step);
 step='reconnect-replay';await click(p,'retry');assert.equal((await state(p)).pending,0);const final=normalize((await state(p)).rows);assert.deepEqual(final,[expected[0],{activity:'L2',state:'in_progress',version:1,revision:2}]);pass(step);
 step='fresh-browser-read';await ctx.close();ctx=null;p=await open();await login(p,'a');await click(p,'reload');assert.deepEqual(normalize((await state(p)).rows),final);assert.equal((await state(p)).pending,0);await click(p,'logout');await login(p,'b',false);await click(p,'reload');assert.deepEqual((await state(p)).rows,[]);pass(step);
 console.log('PASS hosted recovery: one logical save, exact revision increment, pending cleared, independent reread, B isolated');
}catch{console.error(JSON.stringify({step,result:'STOP',note:'Inspect locally; no raw identifiers or credentials; do not retry after mutation.'}));process.exitCode=1}finally{if(ctx)await ctx.close();await rm(profile,{recursive:true,force:true})}
