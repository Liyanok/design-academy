import {test,expect} from '@playwright/test'
test('local pinned Rubik font loads in Hebrew and Latin, required weights and italic; license is served',async({page,request})=>{
 const failed:string[]=[]
 const fonts:string[]=[]
 page.on('requestfailed',r=>{if(r.resourceType()==='font')failed.push(r.url())})
 page.on('request',r=>{if(r.resourceType()==='font')fonts.push(r.url())})
 await page.goto('/#/')
 const result=await page.evaluate(async()=>{
  const checks=await Promise.all([400,500,600,700].flatMap(weight=>['למידה','Design Academy'].map(async text=>{
   const faces=await document.fonts.load(weight+' 16px "Rubik Variable"',text)
   return faces.length>0&&faces.every(f=>f.status==='loaded'&&f.family.includes('Rubik Variable'))
  })))
  const italic=await Promise.all(['למידה','Design Academy'].map(async text=>{
   const faces=await document.fonts.load('italic 400 16px "Rubik Variable"',text)
   return faces.length>0&&faces.every(f=>f.status==='loaded'&&f.style==='italic')
  }))
  return {loaded:checks.every(Boolean)&&italic.every(Boolean),family:getComputedStyle(document.body).fontFamily}
 })
 expect(result.loaded).toBe(true)
 expect(result.family).toContain('Rubik Variable')
 expect(await page.locator('h1').evaluate(el=>getComputedStyle(el).fontFamily)).toContain('Rubik Variable')
 expect(fonts.some(url=>url.includes('rubik-hebrew-wght-normal'))).toBe(true)
 expect(fonts.some(url=>url.includes('rubik-latin-wght-normal'))).toBe(true)
 expect(fonts.every(url=>new URL(url).origin===new URL(page.url()).origin)).toBe(true)
 await page.goto('/#/path/demo/lesson')
 const prose=page.locator('.learning-prose')
 await expect(prose).toBeVisible()
 expect(await prose.evaluate(el=>getComputedStyle(el).fontFamily)).toContain('Rubik Variable')
 expect(failed).toEqual([])
 const license=await request.get('/licenses/rubik.txt')
 expect(license.ok()).toBe(true)
 expect(await license.text()).toContain('SIL OPEN FONT LICENSE')
})
