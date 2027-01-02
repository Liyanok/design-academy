import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {validateBlockPages} from '../src/content/learning-blocks'
import AxeBuilder from '@axe-core/playwright'
const raw=JSON.parse(readFileSync(new URL('../content-fixtures/learning-blocks.json',import.meta.url),'utf8'))
const entries=JSON.parse(readFileSync(new URL('../content-fixtures/demo.json',import.meta.url),'utf8')).entries
test('structured block contract rejects unknown assets, stale versions and unsafe links',()=>{
 expect(validateBlockPages(raw,entries,['demo-library'])).toHaveLength(2)
 for(const mutate of [(x:any)=>x.pages[0].entryVersion=99,(x:any)=>x.pages[0].blocks[2].assetId='remote',(x:any)=>x.pages[0].blocks[2].description='',(x:any)=>x.pages[0].blocks[0].answerKey='private',(x:any)=>x.pages[0].blocks.push({id:'DEMO-B-99',kind:'resources',items:[{title:'unsafe',url:'javascript:alert(1)',language:'en',purpose:'test'}]})]){
  const copy=structuredClone(raw);mutate(copy);expect(()=>validateBlockPages(copy,entries,['demo-library'])).toThrow()
 }
})
test('illustration failure preserves description and offers retry; comparison reflows',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/path/demo/lesson')
 const figure=page.locator('.learning-blocks figure')
 await expect(figure.getByRole('img',{name:'כרטיס ספר דמיוני'})).toBeVisible()
 await expect(figure.locator('figcaption')).toHaveText('איור דמיוני — כרטיס ספר')
 await figure.locator('img').evaluate(el=>el.dispatchEvent(new Event('error')))
 await expect(figure.getByText('לא ניתן לטעון את ההמחשה.')).toBeVisible()
 await expect(figure.getByText(/אפשר להבין את הדוגמה גם בלי התמונה/)).toBeVisible()
 await figure.getByRole('button',{name:'ניסיון טעינה נוסף'}).click()
 await expect.poll(()=>figure.locator('img').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true)
 await expect(page.getByRole('heading',{name:'השוואת דוגמאות'})).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 const a=await new AxeBuilder({page}).include('.learning-blocks').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(a.violations.map(v=>v.id)).toEqual([])
 await page.goto('/#/path/demo/task')
 await expect(page.getByRole('heading',{name:'קריטריונים לתרגיל הדוגמה'})).toBeVisible()
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBeNull()
})
