import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();
 const errors=[];page.on('pageerror',()=>errors.push('pageerror'));
 await page.goto('http://localhost:5173');
 await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('אין חיבור'));
 assert.equal(await page.locator('#auth').isVisible(),false);
 assert.equal(await page.locator('#learning').isVisible(),false);
 assert.equal(errors.length,0);
 console.log('PASS: missing config fails closed in Chromium');
}finally{await browser.close()}
