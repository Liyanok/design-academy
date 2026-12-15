// Run only from the isolated site branch against the existing synthetic Spark sandbox.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const prefix=process.env.POC_TEST_PREFIX,password=process.env.POC_TEST_PASSWORD;
if(process.env.POC_SITE_HOSTED!=='confirmed'||!/^[a-z0-9-]{8,32}$/.test(prefix||'')||typeof password!=='string'||password.length<16)throw Error('Confirm authorized POC and existing protected credentials');
const base='http://localhost:5173/cloud-lab.html?mode=hosted',browser=await chromium.launch();let step='start';
const result=label=>console.log(JSON.stringify({step:label,result:'pass'}));
async function profile(){const context=await browser.newContext(),page=await context.newPage();await page.goto(base);await page.getByRole('heading',{name:'התקדמות בלמידה — ניסוי מבודד'}).waitFor();return page}
async function login(page,account){await page.getByLabel('כתובת דוא״ל של חשבון דמה').fill(prefix+'-'+account+'@example.com');await page.getByLabel('סיסמת ניסוי').fill(password);await page.getByRole('button',{name:'התחברות',exact:true}).click();await page.getByTestId('progress-summary').waitFor({timeout:30000})}
const summary=p=>p.getByTestId('progress-summary').innerText(),rev=(p,id)=>p.getByTestId('revision-'+id).innerText();
const lesson='DEMO-M01-U01-L01',practice='DEMO-M01-U01-A01';
try{
 step='guest-read';const a=await profile();assert.equal(await a.getByRole('button',{name:'סימון השלמת פעילות'}).isDisabled(),true);assert.equal(await a.getByTestId('progress-summary').count(),0);result(step);
 step='exact-baseline';await login(a,'a');assert.match(await summary(a),/1 מתוך 2/);assert.match(await rev(a,lesson),/5$/);assert.match(await rev(a,practice),/2$/);const b=await profile();await login(b,'b');assert.match(await summary(b),/0 מתוך 2/);assert.match(await rev(b,lesson),/1$/);assert.equal(await b.getByTestId('revision-'+practice).count(),0);result(step);
 step='save-actual-site-activity';await a.getByRole('button',{name:'פתיחת תרגיל לדוגמה'}).click();await a.getByRole('button',{name:'סימון השלמת פעילות'}).click();await a.waitForFunction(()=>document.querySelector('[data-testid="sync-status"]')?.textContent==='השמירה אומתה בשרת',undefined,{timeout:30000});assert.match(await summary(a),/2 מתוך 2/);assert.match(await rev(a,practice),/3$/);result(step);
 step='separate-browser-read';const a2=await profile();await login(a2,'a');assert.match(await summary(a2),/2 מתוך 2/);assert.match(await rev(a2,practice),/3$/);await b.getByRole('button',{name:'רענון מהשרת'}).click();await b.waitForFunction(()=>document.querySelector('[data-testid="sync-status"]')?.textContent==='הנתונים נטענו מהשרת');assert.match(await summary(b),/0 מתוך 2/);assert.equal(await b.getByTestId('revision-'+practice).count(),0);result(step);
 step='logout-clears';await a2.getByRole('button',{name:'התנתקות'}).click();await a2.getByRole('button',{name:'התחברות',exact:true}).waitFor();assert.equal(await a2.getByTestId('progress-summary').count(),0);assert.equal(await a2.getByTestId('revision-'+practice).count(),0);result(step);
 console.log('PASS isolated actual-site hosted check: one logical mutation; no private data in logs');
}catch{console.error(JSON.stringify({step,result:'STOP',note:'Inspect locally; no raw logs, credentials, IDs or automatic retry after mutation'}));process.exitCode=1}finally{await browser.close()}
