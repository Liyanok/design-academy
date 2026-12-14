import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {mkdirSync} from 'node:fs'
const tokens={
 light:{background:'#F7F6FA',foreground:'#242137',primary:'#6241A4','primary-foreground':'#FFFFFF',border:'#D8D2E1',input:'#81788E',muted:'#F0EDF4','muted-foreground':'#5E586E'},
 dark:{background:'#15131D',foreground:'#F0EBF8',primary:'#C5AFF5','primary-foreground':'#24163D',border:'#494258',input:'#8C80A4',muted:'#2B2738','muted-foreground':'#C1B8CF'}
}
test('DESIGN-02 candidate semantic roles and control geometry in both themes',async({page})=>{
 await page.goto('/#/components')
 for(const mode of ['light','dark'] as const){
  if(mode==='dark')await page.getByRole('button',{name:'מצב כהה'}).click()
  await expect(page.getByRole('button',{name:'מצב כהה'})).toHaveAttribute('aria-pressed',String(mode==='dark'))
  await expect.poll(()=>page.locator('html').evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(el).getPropertyValue('--'+k).trim().toUpperCase().replace(/^#([0-9A-F])([0-9A-F])([0-9A-F])$/,'#$1$1$2$2$3$3')])),Object.keys(tokens[mode]))).toEqual(tokens[mode])
  const button=page.getByRole('button',{name:'פעולת דוגמה'})
  expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  for(const tone of ['success','warning','info','error'])await expect(page.locator('#tokens').locator('..').locator('[data-tone="'+tone+'"]')).toBeVisible()
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
  expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
 }
})
test('review screenshots and actual app reflow across representative routes and themes',async({page},testInfo)=>{
 const dir=testInfo.outputPath('design-review');mkdirSync(dir,{recursive:true})
 await page.goto('/#/')
 for(const mode of ['light','dark']){
  if(mode==='dark')await page.getByRole('button',{name:'מצב כהה'}).click()
  for(const width of [320,768,1440]){
   await page.setViewportSize({width,height:900})
   for(const [name,path] of [['home','/'],['path','/path'],['planned-unit','/path/outline/m01-u02'],['lesson','/path/demo/lesson'],['task','/path/demo/task'],['progress','/progress'],['library','/library']]){
    await page.goto('/#'+path)
    if(path.startsWith('/path/demo'))await expect(page.locator('.learning-prose')).toBeVisible()
    await page.evaluate(()=>document.fonts.ready)
    // Theme state is session-memory only; hash navigation preserves it.
    await expect(page.getByRole('button',{name:'מצב כהה'})).toHaveAttribute('aria-pressed',String(mode==='dark'))
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),mode+' '+width+' '+name).toBeLessThanOrEqual(width)
    await page.screenshot({path:dir+'/'+name+'-'+mode+'-'+width+'.png',fullPage:true,animations:'disabled'})
    await page.screenshot({path:dir+'/'+name+'-'+mode+'-'+width+'-viewport.png',fullPage:false,animations:'disabled'})
   }
  }
 }
})
