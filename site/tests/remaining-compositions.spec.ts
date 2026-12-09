import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('task separates content, completion and external evidence; progress separates learning and backup',async({page})=>{
 await page.goto('/#/path/demo/task')
 const content=page.getByRole('region',{name:'תוכן הפעילות'})
 const completion=page.getByRole('region',{name:'התקדמות בדוגמה'})
 const evidence=page.getByRole('region',{name:'משוב והישגים בדוגמה'})
 await expect(content).toBeVisible()
 await expect(completion).toBeVisible()
 await expect(evidence.getByRole('group',{name:'דיווח משוב חיצוני'})).toBeVisible()
 await expect(evidence.getByRole('button',{name:'דיווח: התקבל משוב'})).toBeDisabled()
 await completion.getByRole('button',{name:'סימון השלמת פעילות'}).click()
 await evidence.getByRole('button',{name:'דיווח: התקבל משוב'}).click()
 await page.goto('/#/progress')
 const order=await page.getByRole('main').locator('section[aria-labelledby]').evaluateAll(els=>els.map(e=>e.getAttribute('aria-labelledby')))
 expect(order.indexOf('journey-title')).toBeLessThan(order.indexOf('demo-evidence-title'))
 expect(order.indexOf('demo-evidence-title')).toBeLessThan(order.indexOf('progress-storage-title'))
 expect(order.indexOf('progress-storage-title')).toBeLessThan(order.indexOf('backup-heading'))
 await expect(page.getByRole('region',{name:'משוב והישגים בדוגמה'}).getByText('התקבל משוב',{exact:true})).toBeVisible()
 await expect(page.getByRole('button',{name:'הורדת גיבוי'})).toBeEnabled()
})
test('glossary and progress compositions reflow and retain semantic controls in both themes',async({page})=>{
 await page.goto('/#/library')
 for(const dark of [false,true]){
  if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
  for(const width of [320,1440]){
   await page.setViewportSize({width,height:900})
   await page.goto('/#/library')
   const search=page.getByRole('searchbox',{name:'חיפוש מונח בעברית או באנגלית'})
   await search.fill('unknown')
   await expect(page.getByRole('status')).toContainText('לא נמצאו מושגים')
   await page.getByRole('button',{name:'ניקוי חיפוש'}).click()
   await expect(search).toBeFocused()
   await expect(page.getByRole('status')).toHaveText('3 מושגים נמצאו')
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
   await page.goto('/#/progress')
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
   expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
  }
 }
})
