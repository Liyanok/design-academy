// Run only on the local machine against the named synthetic sandbox, after owner approval.
// Never print credentials, user IDs, tokens, response bodies, or endpoint URLs.
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const stage=process.argv[2];
if(!['preflight','authorized'].includes(stage))throw Error('Choose preflight or authorized');
const pass=process.env.POC_TEST_PASSWORD;
if(typeof pass!=='string'||pass.length<16)throw Error('Set a locally generated test-only POC_TEST_PASSWORD, at least 16 chars');
const prefix=process.env.POC_TEST_PREFIX;
if(!/^[a-z0-9-]{8,32}$/.test(prefix||''))throw Error('Set a unique synthetic POC_TEST_PREFIX');
const email=k=>prefix+'-'+k+'@example.com';
const base='http://localhost:5173';
const browser=await chromium.launch({headless:true});
let checks=0;
function passCheck(label){checks++;console.log('PASS '+label)}
async function profile(){const context=await browser.newContext();const page=await context.newPage();await page.goto(base);await page.locator('#email').waitFor({state:'visible'});return {context,page}}
async function login(p,k,signup=false){await p.locator('#email').fill(email(k));await p.locator('#password').fill(pass);await (signup?p.locator('#signup'):p.locator('#login button[type=submit]')).click();await p.locator('#learning').waitFor({state:'visible'});await p.waitForFunction(()=>!document.querySelector('#logout').disabled)}
async function expectStatus(p,part){await p.waitForFunction(s=>document.querySelector('#status').textContent.includes(s),part)}
async function lesson(p,n,state){await p.locator('#lessons li').nth(n).getByRole('button',{name:state}).click();await p.waitForFunction(()=>!document.querySelector('#reload').disabled)}
async function readProgress(p){await p.locator('#reload').click();await expectStatus(p,'הנתונים נטענו')}
try{
 const A=await profile(),B=await profile();
 await login(A.page,'a',stage==='preflight');await login(B.page,'b',stage==='preflight');
 if(stage==='preflight'){
  for(const [k,p] of [['A',A.page],['B',B.page]]){
   await expectStatus(p,'אין הרשאה');assert.equal(await p.locator('#lessons button').first().isDisabled(),true);passCheck(k+' unassigned: progress denied and write controls disabled');
  }
  console.log('STOP: administrator must map both synthetic identities before authorized stage');
 }else{
  for(const p of [A.page,B.page])await expectStatus(p,'הנתונים נטענו');
  assert.match(await A.page.locator('#summary').innerText(),/0 מתוך 2/);
  assert.match(await B.page.locator('#summary').innerText(),/0 מתוך 2/);
  await lesson(A.page,0,'סיום שיעור');await expectStatus(A.page,'השמירה אושרה בענן');passCheck('A confirmed save');
  const A2=await profile();await login(A2.page,'a');await expectStatus(A2.page,'הנתונים נטענו');
  assert.match(await A2.page.locator('#summary').innerText(),/1 מתוך 2/);passCheck('same identity, separate browser context reads saved progress');
  await readProgress(B.page);assert.match(await B.page.locator('#summary').innerText(),/0 מתוך 2/);passCheck('B own progress remains separate');
  await A2.page.locator('#toggle').click();await A2.page.locator('#lessons li').nth(1).getByRole('button',{name:'סיום שיעור'}).click();await expectStatus(A2.page,'ממתין לסנכרון');assert.equal(await A2.page.locator('#logout').isDisabled(),true);passCheck('simulated offline pending and signout guard');
  await A2.page.locator('#toggle').click();await A2.page.locator('#retry').click();await expectStatus(A2.page,'הפעולות אושרו');
  await readProgress(A.page);assert.match(await A.page.locator('#summary').innerText(),/2 מתוך 2/);passCheck('replay and other context reread');
  console.log('LIMIT: UI isolation only, not direct hostile HTTP authorization; actual network outage, durable refresh, concurrency, mentor/revocation, export still pending');
 }
 console.log('Checks passed: '+checks);
}catch{
 console.error('Hosted check stopped. Inspect local browser and redacted status; do not share raw errors or secrets.');
 process.exitCode=1;
}finally{await browser.close()}
