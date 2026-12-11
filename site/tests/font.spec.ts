import {test,expect} from '@playwright/test'
test('local pinned Hebrew font loads and license is served',async({page,request})=>{
 const failed:string[]=[]
 page.on('requestfailed',r=>{if(r.resourceType()==='font')failed.push(r.url())})
 await page.goto('/#/')
 const result=await page.evaluate(async()=>{
  const faces=await document.fonts.load('400 16px "Noto Sans Hebrew Variable"','למידה')
  return {loaded:faces.length>0&&faces.every(f=>f.status==='loaded'),family:getComputedStyle(document.body).fontFamily}
 })
 expect(result.loaded).toBe(true)
 expect(result.family).toContain('Noto Sans Hebrew Variable')
 expect(failed).toEqual([])
 const license=await request.get('/licenses/noto-sans-hebrew.txt')
 expect(license.ok()).toBe(true)
 expect(await license.text()).toContain('SIL OPEN FONT LICENSE')
})
