import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const base='http://localhost:5173/recovery.html?mode=mock',dir=await mkdtemp(join(tmpdir(),'academy-recovery-'));
let ctx;const rows=new Map(),ops=new Map();let sends=0,loseAck=false;
async function open(){ctx=await chromium.launchPersistentContext(dir,{headless:true});await ctx.route('**/__recovery_mock__',async route=>{const x=route.request().postDataJSON();const reply=body=>route.fulfill({json:body});if(x.action==='login'){if(!['a@example.com','b@example.com'].includes(x.email)||x.password!=='fixture-only')return route.fulfill({status:403});return reply({actor:x.email[0].toUpperCase()})}if(x.action==='read')return reply(rows.get(x.actor)||[]);if(x.action!=='save')return route.fulfill({status:400});sends++;const c=x.command,old=rows.get(x.actor)||[];if(ops.has(c.operationId))return reply('duplicate');if((old.find(r=>r.activity===c.activity)?.revision||0)!==c.baseRevision)return route.fulfill({status:409});rows.set(x.actor,[...old.filter(r=>r.activity!==c.activity),{activity:c.activity,state:c.state,revision:c.baseRevision+1,version:1}]);ops.set(c.operationId,c);if(loseAck){loseAck=false;return route.abort('failed')}return reply('saved')});return ctx.newPage()}
const state=p=>p.evaluate(()=>window.__recoveryState());
async function wait(p,test){await p.waitForFunction(test);return state(p)}
async function login(p,account,trusted=true){await p.goto(base);await p.locator('#email').fill(account+'@example.com');await p.locator('#password').fill('fixture-only');if(trusted)await p.locator('#trusted').check();await p.locator('#login button').click();await wait(p,()=>window.__recoveryState().ready&&!window.__recoveryState().busy)}
async function click(p,id){await p.locator('#'+id).click();await wait(p,()=>!window.__recoveryState().busy)}
try{
 let p=await open();await login(p,'a');await click(p,'reload');
 await ctx.setOffline(true);await wait(p,()=>!window.__recoveryState().online);await click(p,'l2');assert.equal((await state(p)).pending,1);assert.equal(sends,0);console.log('PASS BR01 offline queue without network writes');
 await click(p,'logout');assert.equal((await state(p)).ready,true);assert.match(await p.locator('#status').innerText(),/לסנכרן/);
 await ctx.close();ctx=null;p=await open();await login(p,'b');assert.equal((await state(p)).pending,0);await click(p,'reload');assert.deepEqual((await state(p)).rows,[]);await click(p,'logout');console.log('PASS BR02 actual browser restart and B isolated');
 await login(p,'a');assert.equal((await state(p)).pending,1);await click(p,'retry');assert.equal((await state(p)).pending,0);assert.equal((await state(p)).rows.find(r=>r.activity==='L2').revision,1);assert.equal(sends,1);console.log('PASS BR03 A restored and synchronized once');
 const second=await ctx.newPage();await second.goto(base);await second.locator('#email').fill('a@example.com');await second.locator('#password').fill('fixture-only');await second.locator('#trusted').check();await second.locator('#login button').click();await second.waitForFunction(()=>document.querySelector('#status').textContent.includes('בלשונית אחרת'));assert.equal((await state(second)).ready,false);await second.close();console.log('PASS BR04 same-profile concurrent tab guarded');
 loseAck=true;await click(p,'l1');assert.equal((await state(p)).pending,1);assert.equal(rows.get('A').find(r=>r.activity==='L1').revision,1);await ctx.close();ctx=null;p=await open();await login(p,'a');assert.equal((await state(p)).pending,1);await click(p,'retry');assert.equal((await state(p)).pending,0);assert.equal((await state(p)).rows.find(r=>r.activity==='L1').revision,1);assert.equal(ops.size,2);assert.equal(sends,3);console.log('PASS BR05 lost response and idempotent replay after browser restart');
 await click(p,'logout');await login(p,'b',false);await click(p,'reload');await ctx.setOffline(true);await wait(p,()=>!window.__recoveryState().online);await click(p,'l2');assert.equal((await state(p)).pending,1);assert.equal(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('academy-poc-pending-v1:')).length),0);console.log('PASS BR06 shared-device mode does not persist');
}finally{if(ctx)await ctx.close();await rm(dir,{recursive:true,force:true})}
