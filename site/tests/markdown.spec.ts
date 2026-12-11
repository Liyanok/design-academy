import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('Markdown renders semantic elements and rejects unsafe content',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/path/demo/lesson')
 const prose=page.locator('.learning-prose')
 await expect(prose.locator('strong')).toHaveText('הדגשה לדוגמה')
 await expect(prose.getByRole('table')).toBeVisible()
 await expect(prose.getByRole('link',{name:'מסלול פנימי'})).toHaveAttribute('href','#/path')
 await expect(prose.getByRole('link',{name:'קישור פסול'})).toHaveCount(0)
 await expect(prose.getByRole('img',{name:'דוגמת כרטיס ספר'})).toBeVisible()
 await expect(prose.getByRole('img')).toHaveCount(1)
 await expect(prose.getByText('המחשה לא זמינה — תמונה מרוחקת')).toBeVisible()
 await expect(prose.locator('script,iframe,[onclick]')).toHaveCount(0)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 const result=await new AxeBuilder({page}).include('.learning-prose').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
})
