import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
// Regression for Playwright #43967 / Mozilla #2090055.
test('ARIA label reflection and axe coexist with named role locators',async({page})=>{
 await page.goto('/#/')
 await page.setContent('<html lang="en"><head><title>ARIA regression</title></head><body><main><h1>Example</h1><section aria-labelledby="t"><h2 id="t">Synthetic region</h2><button aria-labelledby="b"><span id="b">Save example</span></button></section></main></body></html>')
 await page.evaluate(()=>document.querySelector('section')!.ariaLabelledByElements?.length)
 await expect(page.getByRole('region',{name:'Synthetic region'})).toBeVisible()
 const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
 expect(a.violations.map(v=>v.id)).toEqual([])
 await expect(page.getByRole('button',{name:'Save example'})).toBeVisible()
})
