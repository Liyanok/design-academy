import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('home layout stacks on mobile and aligns orientation and next action on desktop',async({page})=>{
 await page.goto('/#/')
 const orientation=page.getByRole('region',{name:'לומדים עיצוב מוצר, צעד אחר צעד'})
 const next=page.locator('.journey-next')
 for(const width of [320,1440]){
  await page.setViewportSize({width,height:900})
  const a=await orientation.boundingBox(),b=await next.boundingBox()
  expect(a).not.toBeNull();expect(b).not.toBeNull()
  if(width===320)expect(b!.y).toBeGreaterThan(a!.y+a!.height-1)
  else expect(Math.abs(b!.y-a!.y)).toBeLessThan(2)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 }
})
test('lesson objectives, reading, formative practice, explicit completion and next navigation follow reading order',async({page})=>{
 await page.goto('/#/path/demo/lesson')
 const main=page.getByRole('main')
 const order=await main.evaluate(el=>Array.from(el.querySelectorAll('h2,nav[aria-label="המשך ביחידה"]')).map(n=>n.textContent??''))
 const objectives=order.indexOf('מטרות הדוגמה'),check=order.indexOf('בדיקת הבנה לדוגמה'),recall=order.indexOf('כרטיסיות חזרה לדוגמה'),completion=order.indexOf('התקדמות בדוגמה')
 expect(objectives).toBeGreaterThanOrEqual(0)
 expect(check).toBeGreaterThan(objectives);expect(recall).toBeGreaterThan(check);expect(completion).toBeGreaterThan(recall)
 await expect(main.locator('article.lesson-article')).toBeVisible()
 await expect(main.getByRole('button',{name:'סימון השלמת פעילות'})).toBeEnabled()
 await expect(main.getByRole('navigation',{name:'המשך ביחידה'}).getByRole('link',{name:'לתרגיל לדוגמה'})).toBeVisible()
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
})
