import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('shared learning components preserve status and accessible feedback in both themes',async({page})=>{
 await page.setViewportSize({width:320,height:900})
 await page.goto('/#/path/demo/lesson')
 await page.getByRole('button',{name:'סימון השלמת פעילות'}).click()
 await page.goto('/#/path')
 await expect(page.locator('.learning-status[data-tone=success]')).toHaveText('הושלם בדיווח עצמי')
 await expect(page.getByRole('progressbar')).toHaveAttribute('value','1')
 for(const dark of [false,true]){
  if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
  expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 }
})
