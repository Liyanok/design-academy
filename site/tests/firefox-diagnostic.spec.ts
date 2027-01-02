import {createRequire} from 'node:module'
import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
// Diagnostic evidence only. Does not replace or relax the full matrix.
test('Firefox diagnostic: isolate course page regions and plain functional navigation',async({browser,browserName,baseURL},info)=>{
 test.skip(browserName!=='firefox','Firefox-specific diagnosis')
 test.setTimeout(180000)
 const results=[]
 for(const selector of ['.academy-header','.course-context','.academy-main','.academy-breadcrumb','.lesson-content','.learning-prose','.lesson-next']){
  const context=await browser.newContext({baseURL,viewport:{width:1440,height:900}})
  const page=await context.newPage()
  try{
   await page.goto('/#/path/demo')
   await expect(page.locator('.learning-prose')).toBeVisible()
   await page.evaluate(()=>document.fonts.ready)
   const a=await new AxeBuilder({page}).include(selector).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).setLegacyMode(true).analyze()
   results.push({selector,status:'scan completed',violations:a.violations.map(v=>v.id)})
  }catch(e){results.push({selector,status:'scan failed',error:String(e).slice(0,300)})}
  finally{await context.close().catch(()=>{})}
 }
 // Compare the shared main region under independent WCAG rule families.
 // Do not turn these diagnostic results into a pass for the full scanner.
 for(const rule of ['color-contrast','landmark-one-main','region','heading-order','link-name','aria-valid-attr-value']){
  const context=await browser.newContext({baseURL,viewport:{width:1440,height:900}})
  const page=await context.newPage()
  try{
   await page.goto('/#/path/demo')
   await expect(page.locator('.learning-prose')).toBeVisible()
   await page.evaluate(()=>document.fonts.ready)
   const result=await new AxeBuilder({page}).withRules([rule]).setLegacyMode(true).analyze()
   results.push({selector:'rule:'+rule,status:'scan completed',violations:result.violations.map(v=>v.id)})
  }catch(e){results.push({selector:'rule:'+rule,status:'scan failed',error:String(e).slice(0,300)})}
  finally{await context.close().catch(()=>{})}
 }
 // Enumerate the locked axe rule registry; bisect crashing groups without changing
 // the production accessibility gate. Every probe uses a fresh document.
 const require=createRequire(import.meta.url)
 const axe=require('axe-core') as {getRules:(tags:string[])=>{ruleId:string}[]}
 const ids=[...new Set(axe.getRules(['wcag2a','wcag2aa','wcag21a','wcag21aa']).map(r=>r.ruleId))].sort()
 const probes:{rules:string[];status:string;error?:string;violations?:string[]}[]=[]
 async function probe(rules:string[],depth=0):Promise<void>{
  if(!rules.length||probes.length>=22)return
  const context=await browser.newContext({baseURL,viewport:{width:1440,height:900}})
  const page=await context.newPage()
  let failed=false
  try{
   await page.goto('/#/path/demo')
   await expect(page.locator('.learning-prose')).toBeVisible()
   await page.evaluate(()=>document.fonts.ready)
   const result=await new AxeBuilder({page}).withRules(rules).setLegacyMode(true).analyze()
   probes.push({rules,status:'scan completed',violations:result.violations.map(v=>v.id)})
  }catch(e){failed=true;probes.push({rules,status:'scan failed',error:String(e).slice(0,300)})}
  finally{await context.close().catch(()=>{})}
  if(failed&&rules.length>1&&depth<8){
   const split=Math.ceil(rules.length/2)
   await probe(rules.slice(0,split),depth+1)
   await probe(rules.slice(split),depth+1)
  }
 }
 await probe(ids)
 console.log('FIREFOX_RULE_BISECTION '+JSON.stringify({ruleCount:ids.length,probes}))
 await info.attach('firefox-rule-bisection',{body:JSON.stringify({ruleCount:ids.length,probes},null,2),contentType:'application/json'})
 console.log('FIREFOX_DIAGNOSTIC '+JSON.stringify(results))
 await info.attach('firefox-diagnostic',{body:JSON.stringify(results,null,2),contentType:'application/json'})
 const context=await browser.newContext({baseURL})
 try{const page=await context.newPage();await page.goto('/#/path/demo/lesson');await expect(page.locator('.learning-prose')).toBeVisible();await page.getByRole('button',{name:'סימון התחלת פעילות'}).click();await page.getByRole('link',{name:'לתרגיל לדוגמה',exact:true}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('תרגיל לדוגמה');await expect(page.locator('.learning-prose')).toBeVisible()}finally{await context.close()}
})
