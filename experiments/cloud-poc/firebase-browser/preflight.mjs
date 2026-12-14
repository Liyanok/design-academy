import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const stage=process.argv[2];if(!['smoke','hosted'].includes(stage))throw Error('Specify smoke or hosted');
const base='http://localhost:5173',prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(stage==='hosted'&&(!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16))throw Error('Use unique local synthetic prefix and password');
const browser=await chromium.launch({headless:true});let checks=0;
const check=label=>{checks++;console.log('PASS '+label)};
async function profile(){const context=await browser.newContext();const page=await context.newPage();await page.goto(base);return page}
async function expect(p,code){await p.waitForFunction(c=>document.querySelector('#status')?.dataset.code===c,code,{timeout:15000})}
async function probe(p,who){for(const type of ['read','write']){await p.locator('#'+type).click();await expect(p,type+'-denied');check(who+' '+type+' denied')}}
async function login(p,id,create){await p.locator('#email').fill(prefix+'-'+id+'@example.com');await p.locator('#password').fill(password);await p.locator(create?'#signup':'#signin').click();await expect(p,'signed-in')}
try{const A=await profile();if(stage==='smoke'){await expect(A,'no-config');assert.equal(await A.locator('#controls').isVisible(),false);check('empty config fails closed');}
else{await expect(A,'ready');await probe(A,'guest');await login(A,'a',true);check('A signup');await probe(A,'A');await A.locator('#signout').click();await expect(A,'signed-out');check('A logout');const B=await profile();await expect(B,'ready');await login(B,'b',true);check('B signup in isolated context');await probe(B,'B');const A2=await profile();await expect(A2,'ready');await login(A2,'a',false);check('A sign-in in new context');await probe(A2,'A2');console.log('STOP: no membership or rules changes in this stage');}console.log('Checks passed: '+checks)}catch{console.error('Preflight stopped; inspect locally. Do not export raw responses or credentials.');process.exitCode=1}finally{await browser.close()}
