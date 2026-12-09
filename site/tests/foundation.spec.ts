import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('foundation RTL, keyboard, themes and reflow',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/')
 await expect(page.locator('html')).toHaveAttribute('dir','rtl')
 await expect(page.locator('html')).toHaveAttribute('lang','he')
 const action=page.getByRole('button',{name:'פעולת דוגמה'})
 await action.focus();await page.keyboard.press('Enter')
 await expect(page.getByRole('status')).toContainText('1')
 const theme=page.getByRole('button',{name:'מצב כהה'})
 for(const dark of [false,true,false]){
  if(dark!==await theme.getAttribute('aria-pressed').then(v=>v==='true'))await theme.click()
  await expect(theme).toHaveAttribute('aria-pressed',String(dark))
  expect(await page.locator('html').evaluate(el=>el.classList.contains('dark'))).toBe(dark)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
  expect(result.violations.map(v=>v.id)).toEqual([])
 }
})
