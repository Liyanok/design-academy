import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('shared learning components gallery has truthful isolated states in both themes',async({page})=>{
 await page.setViewportSize({width:320,height:850})
 await page.goto('/#/components')
 const states=page.getByRole('region',{name:'מצבי פעילות'})
 for(const label of ['מצב לא ידוע','מתוכנן — לא זמין','נדרשת בדיקת גרסה','טרם תועדה השלמה','בתהליך','הושלם בדיווח עצמי'])await expect(states.getByText(label,{exact:true})).toBeVisible()
 const progress=page.getByRole('region',{name:'התקדמות',exact:true})
 await expect(progress.locator('progress')).toHaveCount(3)
 await expect(progress.getByText('אין מידע זמין על ההתקדמות המקומית.')).toBeVisible()
 await expect(progress.getByText('אין פעילויות ליבה זמינות.')).toBeVisible()
 const notices=page.getByRole('region',{name:'הודעות מערכת'})
 await expect(notices.getByRole('alert')).toHaveCount(0)
 for(const dark of [false,true]){
  if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
  expect(a.violations.map(v=>v.id)).toEqual([])
 }
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBeNull()
 await page.getByRole('link',{name:'פתיחת השיעור לדוגמה'}).click()
 await expect(page.getByRole('heading',{level:1})).toHaveText('שיעור לדוגמה')
})
