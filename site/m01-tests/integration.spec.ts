import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {execFileSync} from 'node:child_process'
const projected=JSON.parse(execFileSync('python',['scripts/project-m01.py'],{encoding:'utf8',maxBuffer:4*1024*1024})).pages as {unit:string;slot:string;body:string}[]
const units=['m01-u01','m01-u02','m01-u03','m01-u04']
const r=(u:string,s='start')=>'#/path/entry/'+u+(s==='start'?'':'/'+s)
const routes=['#/path',...units.flatMap(u=>['start','l01','l02','l03','practice',...(u==='m01-u02'?['assessment','summary']:[]),'glossary',...(u==='m01-u03'?['comparison']:[])].map(s=>r(u,s)))]
test('all 28 routes cold load, exact links and figures resolve, no runtime failures',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',req=>errors.push(req.url()));page.on('response',res=>{if(res.status()>=400)errors.push(res.url())})
 for(const route of routes){
  await page.goto(route);await page.reload();await expect(page.locator('h1')).toBeVisible()
  await expect(page.getByText('לא ניתן לטעון את תוכן הקריאה')).toHaveCount(0)
  if(route!=='#/path'){
   await expect(page.locator('article')).toBeVisible()
   const expected=projected.find(p=>r(p.unit.toLowerCase(),p.slot)===route)!
   const parity=await page.locator('article').evaluate((article,body)=>{
    const doc=new DOMParser().parseFromString('<main>'+body+'</main>','text/html').querySelector('main')!
    const normalize=(s:string|null)=>s?.replace(/\s+/g,'').trim()
    const external=(node:Element)=>Array.from(node.querySelectorAll('a[href^="https://"]')).map(a=>a.getAttribute('href')).sort()
    return {text:normalize(article.textContent)===normalize(doc.textContent),links:JSON.stringify(external(article))===JSON.stringify(external(doc))}
   },expected.body)
   expect(parity,route).toEqual({text:true,links:true})
   for(const img of await page.locator('article img').all()){await img.evaluate((e:HTMLImageElement)=>e.decode());expect(await img.getAttribute('alt')).toBeTruthy()}
   const hrefs=await page.locator('article a[href]').evaluateAll(els=>els.map(a=>a.getAttribute('href')))
   for(const h of hrefs){expect(h?.startsWith('https://')||routes.includes(h!.split('?')[0]),h??'missing').toBeTruthy()}
  }
 }
 expect(errors).toEqual([])
})
test('RTL, reflow and selected accessibility scans, both themes',async({page})=>{
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:900})
  for(const u of units){
   for(const slot of ['l01','l02','l03','practice']){
    await page.goto(r(u,slot));await expect(page.locator('article')).toBeVisible()
    expect(await page.locator('html').getAttribute('dir')).toBe('rtl')
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),u+slot+width).toBeTruthy()
   }
  }
 }
 for(const u of units){
  await page.goto(r(u,'practice'))
  for(const dark of [false,true]){
   if((await page.locator('html').getAttribute('class'))?.includes('dark')===true ? !dark : dark)await page.getByRole('button',{name:'מצב כהה'}).click()
   await page.evaluate(()=>new Promise<void>(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))))
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
   expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),u+dark).toEqual([])
  }
 }
})
test('targeted corrected content, U03 fallback and comparison return, independent progress',async({page})=>{
 await page.goto(r('m01-u02','l01'))
 const article=page.locator('article')
 await expect(article.locator('#v01')).toBeVisible()
 expect(await article.locator('#v01').evaluate(el=>el.compareDocumentPosition([...el.parentElement!.querySelectorAll('p')].find(p=>p.textContent?.includes('מטרה אינה פעולה'))!)&Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy()
 await page.goto(r('m01-u04','practice'))
 await expect(article.getByText(/לחיצה על החץ פותחת/).first()).toBeVisible()
 await page.goto(r('m01-u03','l02'))
 await expect(article.getByText(/Text direction/)).toBeVisible()
 const fallback=article.locator('details').first()
 await expect(fallback).not.toHaveAttribute('open','')
 await fallback.locator('summary').focus();await page.keyboard.press('Enter');await expect(fallback).toHaveAttribute('open','')
 await article.getByRole('link',{name:'השווה בין שתי חלופות הריווח'}).click()
 await expect(page.locator('h1')).toContainText('למה שייך שם האולם')
 await page.getByRole('link',{name:'חזרה לשיעור השני'}).click()
 await expect(page.locator('h1')).toContainText('Shapes/Text/Frames')
 await page.getByRole('button',{name:'סמן כהושלם',exact:true}).click()
 await page.reload();await expect(page.getByRole('button',{name:'סומן כהושלם — בטל סימון'})).toBeVisible()
 await page.goto('#/path');await expect(page.getByText('1 מתוך 15 תחנות ליבה סומנו', {exact:false})).toBeVisible()
 await page.goto(r('m01-u03','l02'));await page.getByRole('button',{name:'סומן כהושלם — בטל סימון'}).click()
 await page.goto(r('m01-u01','practice'));await expect(article.locator('#a02')).toHaveCount(1);await page.goto(r('m01-u01','l02'));await article.locator('a[href*="anchor=a02"]').first().click();await expect(page).toHaveURL(/anchor=a02/);await expect(article.locator('#v03')).toBeVisible()
})
