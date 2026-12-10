import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const routes=[['/','ראשי'],['/path','מסלול ההכשרה'],['/path/outline/m01-u02','מגרפיקה לחשיבה מוצרית (פיילוט)'],['/path/demo','סקירת יחידה'],['/path/demo/lesson','שיעור לדוגמה'],['/path/demo/task','תרגיל לדוגמה'],['/progress','ההתקדמות שלי'],['/library','ספריית ידע']]
// Fresh page/context per route prevents repeated axe injections into one long-lived document.
for(const dark of [false,true])for(const width of [320,1440]){
 test('route accessibility matrix: '+width+'px '+(dark?'dark':'light'),async({browser,browserName,baseURL})=>{
  test.setTimeout(120000)
  for(const [path,title] of routes){
   console.log('A11Y_CASE '+browserName+' '+width+' '+dark+' '+path)
   const context=await browser.newContext({viewport:{width,height:900},baseURL})
   const page=await context.newPage()
   const errors:string[]=[]
   page.on('pageerror',e=>errors.push(e.message))
   try{
    await page.goto('/#'+path)
    await expect(page.getByRole('heading',{level:1})).toHaveText(title)
    if(path.startsWith('/path/demo'))await expect(page.locator('.learning-prose')).toBeVisible()
    if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
    await page.evaluate(()=>document.fonts.ready)
    await expect(page.locator('html')).toHaveAttribute('dir','rtl')
    await expect(page.getByRole('button',{name:'מצב כהה'})).toHaveAttribute('aria-pressed',String(dark))
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+' '+width+' dark='+dark).toBeLessThanOrEqual(width+1)
    const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    expect(a.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),path+' '+width+' dark='+dark).toEqual([])
    expect(errors).toEqual([])
   }finally{await context.close()}
  }
 })
}
test('keyboard skip link, mobile disclosure and dialog cancellation',async({page})=>{
 await page.setViewportSize({width:320,height:850})
 await page.goto('/')
 await page.keyboard.press('Tab')
 const skip=page.getByRole('link',{name:'דילוג לתוכן'})
 await expect(skip).toBeFocused()
 await page.keyboard.press('Enter')
 await expect(page.getByRole('heading',{level:1})).toBeFocused()
 await page.goto('/#/path/demo/lesson')
 const local=page.getByRole('button',{name:'פעילויות ביחידה'})
 await local.focus();await page.keyboard.press('Enter')
 const nav=page.getByRole('navigation',{name:'פעילויות ביחידה'})
 await expect(nav).toBeVisible()
 await nav.getByRole('link',{name:'שיעור לדוגמה'}).focus()
 await page.keyboard.press('Escape')
 await expect(local).toBeFocused()
 await expect(nav).toBeHidden()
 await page.getByRole('button',{name:'סימון התחלת פעילות'}).click()
 await page.goto('/#/progress')
 const reset=page.getByRole('button',{name:'איפוס התקדמות',exact:true})
 const before=await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))
 await reset.focus();await page.keyboard.press('Enter')
 const dialog=page.getByRole('dialog')
 await expect(dialog).toBeVisible()
 await expect(dialog.getByRole('button',{name:'ביטול איפוס'})).toBeFocused()
 await page.keyboard.press('Escape')
 await expect(dialog).toHaveCount(0)
 await expect(reset).toBeFocused()
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBe(before)
})
test('200 percent text resize proxy and 640 CSS pixel zoom-equivalent reflow',async({page})=>{
 await page.setViewportSize({width:640,height:720})
 for(const [path,title] of routes){
  await page.goto('/#'+path)
  await expect(page.getByRole('heading',{level:1})).toHaveText(title)
  if(path.startsWith('/path/demo'))await expect(page.locator('.learning-prose')).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+' 640px').toBeLessThanOrEqual(641)
 }
 // CSS root text scaling checks relative typography, not native browser zoom.
 await page.addStyleTag({content:'html{font-size:200%!important}'})
 for(const [path,title] of routes){
  await page.goto('/#'+path)
  await expect(page.getByRole('heading',{level:1})).toHaveText(title)
  if(path.startsWith('/path/demo'))await expect(page.locator('.learning-prose')).toBeVisible()
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).fontSize)).toBe('32px')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+' 200% text').toBeLessThanOrEqual(641)
 }
})
