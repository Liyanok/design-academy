import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import AxeBuilder from '@axe-core/playwright'
const hashes={
 'prototype-lockup-light.png':'b7b025405ca28c345c83fb971d2a0d9c21a7b288dac510cfd161673212408346',
 'prototype-lockup-dark.png':'e0c3831a215a81ab82edcf6f9421082c99ce6d7b3da6a38c7f2fa98c8be883db',
 'hero-frame.webp':'639d5ee0841ba5542e29b01c7049520ed31efab5810994c45892987326d1f4d1',
 'module-paper.webp':'d5690c41075f51e7269344b0a77a91f3d96c11d437e9c8e43cf63738a76e9886',
 'recognition-lens.webp':'a872090e366da247ee536a3b1ea6c4758f9934c94f4ce2cdcb90ca91d3b81a36'
}
test('DESIGN-03 display assets are byte-identical to original handoff',()=>{
 for(const [name,sha] of Object.entries(hashes))expect(createHash('sha256').update(readFileSync(new URL('../src/assets/brand/'+name,import.meta.url))).digest('hex')).toBe(sha)
})
test('brand assets decode, preserve accessible home link and reflow in both themes',async({page})=>{
 await page.goto('/#/')
 const brand=page.getByRole('link',{name:'Design Academy',exact:true})
 const image=brand.locator('img')
 let previous=''
 for(const mode of ['light','dark']){
  if(mode==='dark')await page.getByRole('button',{name:'מצב כהה'}).click()
  await expect.poll(()=>image.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===521&&el.naturalHeight===191)).toBe(true)
  const src=await image.getAttribute('src');expect(src).not.toBe(previous);previous=src!
  for(const width of [320,1440]){
   await page.setViewportSize({width,height:900})
   await expect(page.locator('.brand-art-hero img')).toHaveAttribute('alt','')
   await expect.poll(()=>page.locator('.brand-art-hero img').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true)
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
   expect(result.violations.map(v=>v.id)).toEqual([])
  }
 }
 await page.goto('/#/path/outline/m01-u02')
 await expect.poll(()=>page.locator('.brand-art-module img').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true)
 await page.goto('/#/path/demo/task')
 await expect(page.locator('.brand-art-recognition')).toHaveCount(0)
 await page.getByRole('button',{name:'סימון השלמת פעילות'}).click()
 await expect(page.locator('.brand-art-recognition')).toHaveCount(0)
 await page.getByRole('button',{name:'דיווח על תוצר דמיוני שהוכן'}).click()
 await expect.poll(()=>page.locator('.brand-art-recognition img').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true)
})
