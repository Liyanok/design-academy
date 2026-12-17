import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const unit='/path/entry/m01-u02'
const pages=[unit,unit+'-l01',unit+'-l02',unit+'-l03',unit+'/practice',unit+'-a03',unit+'-a04',unit+'-a05',unit+'/assessment',unit+'/summary',unit+'/glossary']
for(const width of [320,768,1440])for(const dark of [false,true]){
 test('all candidate routes, '+width+'px '+(dark?'dark':'light'),async({page})=>{
  await page.setViewportSize({width,height:900})
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('./#'+unit)
  await expect(page.getByRole('heading',{level:1})).toHaveText('התחלת היחידה')
  if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
  for(const path of pages){
   await page.evaluate(path=>location.hash=path,path)
   await expect(page.locator('nav#pilot-nav a[aria-current=page]')).toHaveAttribute('href','#'+path)
   await expect(page.locator('article')).toBeVisible()
   const widthOk=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)
   expect(widthOk,path).toBe(true)
   const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
   expect(results.violations.map(({id,nodes})=>({id,nodes:nodes.map(n=>n.target)})),path).toEqual([])
   if(/-a0[345]$/.test(path)){
    await page.locator('article details').evaluateAll(ds=>ds.forEach(d=>(d as HTMLDetailsElement).open=true))
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' expanded').toBe(true)
    const expanded=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    expect(expanded.violations.map(({id,nodes})=>({id,nodes:nodes.map(n=>n.target)})),path+' expanded').toEqual([])
   }
  }
  expect(errors).toEqual([])
 })
}
test('free navigation, real illustrations, examples and self-check without submission',async({page})=>{
 await page.goto('./#'+unit+'-a05')
 await expect(page.getByRole('heading',{level:1})).toContainText('יישום בתרחיש חדש')
 const example=page.locator('details').filter({hasText:'דוגמה חלקית — לאחר ניסיון עצמאי'})
 await expect(example).not.toHaveAttribute('open','')
 await example.locator('summary').focus();await page.keyboard.press('Enter')
 await expect(example).toHaveAttribute('open','')
 await page.keyboard.press('Space');await expect(example).not.toHaveAttribute('open','')
 await page.getByText('צ׳קליסט לבדיקה עצמית',{exact:true}).click()
 await expect(page.getByRole('checkbox')).toHaveCount(4)
 await page.getByRole('checkbox').first().check()
 await expect(page.locator('form')).toHaveCount(0)
 await page.getByRole('navigation',{name:'פעילויות ביחידה'}).getByRole('link',{name:/שיעור 1/}).click()
 await expect(page.locator('figure')).toHaveCount(1)
 const mockButton=page.locator('figure .pilot-btn').first()
 await expect(mockButton).toHaveCSS('background-color','rgb(23, 89, 164)')
 await page.getByRole('button',{name:'מצב כהה'}).click()
 await expect(mockButton).toHaveCSS('background-color','rgb(23, 89, 164)')
 await page.getByRole('button',{name:'מצב כהה'}).click()
 await page.getByText('פתח את ההמחשה החזותית').click()
 await expect(page.locator('#v01')).toBeFocused()
 await page.getByRole('navigation',{name:'פעילויות ביחידה'}).getByRole('link',{name:/שיעור 3/}).click()
 await expect(page.locator('figure')).toHaveCount(3)
 await page.getByRole('navigation',{name:'פעילויות ביחידה'}).getByRole('link',{name:'מילון מושגים'}).click()
 await expect(page.locator('tbody tr')).toHaveCount(17)
 await page.goto('./#'+unit+'-a06');await expect(page.getByRole('heading',{level:1})).toHaveText('עמוד לא נמצא')
 await page.goto('./#'+unit+'-a01');await expect(page.getByRole('heading',{level:1})).toHaveText('עמוד לא נמצא')
})

test('projection matches exact learner sections, figures, practice screen data and sources',async({page})=>{
 await page.goto('./#'+unit)
 await expect(page.getByRole('heading',{level:1})).toHaveText('התחלת היחידה')
 const reference=await page.evaluate(async(sourcePath)=>{
  const response=await fetch(sourcePath)
  const doc=new DOMParser().parseFromString(await response.text(),'text/html')
  const parts=Array.from(doc.querySelectorAll('main > section'))
  const text=(n:Element)=>n.textContent?.replace(/\s+/g,' ').trim()
  return {sections:parts.flatMap(s=>Array.from(s.children)).filter(e=>e.localName!=='hr').map(text),figures:parts.flatMap(s=>Array.from(s.querySelectorAll('figure,.practice-visual'))).map(text),links:parts.flatMap(s=>Array.from(s.querySelectorAll('a[href^="https:"]'))).map(a=>a.getAttribute('href'))}
 },process.env.PILOT_STATIC_REVIEW?'./pilot-candidate.txt':'/__pilot_local_candidate')
 const received={sections:[] as (string|null)[],figures:[] as (string|null)[],links:[] as (string|null)[]}
 for(const path of pages){
  await page.evaluate(p=>location.hash=p,path)
  await expect(page.locator('nav#pilot-nav a[aria-current=page]')).toHaveAttribute('href','#'+path)
  const part=await page.evaluate(()=>{
   const article=document.querySelector('article')!
   const text=(n:Element)=>n.textContent?.replace(/\s+/g,' ').trim()??null
   return {sections:[text(document.querySelector('h1')!),...Array.from(article.children).filter(e=>!(e.localName==='details'&&e.querySelector('.pilot-checklist'))).map(text)],figures:Array.from(article.querySelectorAll('figure,.pilot-practice-visual')).map(text),links:Array.from(article.querySelectorAll('a[href^="https:"]')).map(a=>a.getAttribute('href'))}
  })
  received.sections.push(...part.sections);received.figures.push(...part.figures);received.links.push(...part.links)
 }
 expect(received.sections).toEqual(reference.sections)
 expect(received.figures).toEqual(reference.figures)
 expect(received.figures).toHaveLength(8)
 expect(received.links).toEqual(reference.links)
 expect(new Set(received.links).size).toBe(8)
})


test('keyboard entry and mobile navigation preserve focus and visible layout',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('./#'+unit)
 await expect(page.getByRole('heading',{level:1})).toHaveText('התחלת היחידה')
 await page.keyboard.press('Tab')
 await expect(page.getByRole('link',{name:'דילוג לתוכן'})).toBeFocused()
 await page.keyboard.press('Enter')
 await expect(page.getByRole('heading',{level:1})).toBeFocused()
 const menu=page.getByRole('button',{name:'פעילויות ביחידה'})
 await menu.click()
 await page.getByRole('navigation',{name:'פעילויות ביחידה'}).getByRole('link',{name:/שיעור 1/}).click()
 await expect(menu).toHaveAttribute('aria-expanded','false')
 await expect(page.getByRole('heading',{level:1})).toBeFocused()
 const spacing=await page.evaluate(()=>{
  const h=document.querySelector('h1')!.getBoundingClientRect()
  const p=document.querySelector('.pilot-review-label')!.getBoundingClientRect()
  return p.top-h.bottom
 })
 expect(spacing).toBeGreaterThanOrEqual(8)
 await page.goBack()
 await expect(page.getByRole('heading',{level:1})).toHaveText('התחלת היחידה')
})

test('next action has visible text and glossary/lesson tables preserve whole terms',async({page})=>{
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:900})
  await page.goto('./#'+unit+'-a03')
  await expect(page.locator('.pilot-next')).toBeVisible()
  for(const dark of [false,true]){
   if(dark)await page.getByRole('button',{name:'מצב כהה'}).click()
   const next=page.locator('.pilot-next')
   const contrast=await next.evaluate(el=>{
    const rgb=(s:string)=>s.match(/\d+/g)!.slice(0,3).map(Number)
    const lum=(s:string)=>rgb(s).map(x=>{const v=x/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)
    const c=getComputedStyle(el),a=lum(c.color),b=lum(c.backgroundColor)
    return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
   })
   expect(contrast).toBeGreaterThanOrEqual(4.5)
   await next.focus()
   await expect(next).toBeFocused()
   await page.keyboard.press('Enter')
   await expect(page.locator('article')).toHaveAttribute('data-pilot-page','a04')
   await page.evaluate(()=>history.back())
   await expect(page.locator('article')).toHaveAttribute('data-pilot-page','a03')
  }
  await page.evaluate(p=>location.hash=p,unit+'/glossary')
  const glossary=page.locator('.pilot-table-wrap')
  await expect(glossary.locator('tbody tr')).toHaveCount(17)
  expect(await glossary.locator('table').evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThanOrEqual(576)
  await expect(glossary.locator('td').last()).toHaveCSS('white-space','nowrap')
  if(width<1000){
   expect(await glossary.evaluate(el=>getComputedStyle(el,'::before').content)).toContain('גלילה לרוחב')
   await glossary.focus()
   await expect(glossary).toBeFocused()
   await page.keyboard.press('ArrowLeft')
   await expect.poll(()=>glossary.evaluate(el=>Math.abs(el.scrollLeft))).toBeGreaterThan(0)
  }
  await page.evaluate(p=>location.hash=p,unit+'-l01')
  await expect(page.locator('article')).toHaveAttribute('data-pilot-page','l01')
  expect(await page.locator('.pilot-table-wrap table').first().evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThanOrEqual(448)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
 }
})
