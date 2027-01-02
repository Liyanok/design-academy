import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {validateOutline} from '../src/content/curriculum-outline'
const raw=JSON.parse(readFileSync(new URL('../content-fixtures/curriculum-outline.json',import.meta.url),'utf8'))
test('outline matches exact canonical syllabus blob and scope',()=>{
 const source=readFileSync(new URL('../../docs/curriculum-detail.md',import.meta.url))
 const blob=createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex')
 expect(blob).toBe(raw.source.blob)
 const o=validateOutline(raw)
 const text=source.toString('utf8')
 for(const m of o.modules){expect(text).toContain('## '+m.id+' — '+m.title+' ('+m.hours+' שעות)');for(const u of m.units){expect(text).toContain(u.id+' — '+u.title);for(const t of u.topics)expect(text).toContain(t.id+': '+t.title)}}
 for(const mutate of [(x:any)=>x.modules.pop(),(x:any)=>x.modules[0].units[0].prerequisites=['M01-U01'],(x:any)=>x.modules[0].units[0].body='draft', (x:any)=>x.modules[0].units[0].hours=99]){
  const copy=structuredClone(raw);mutate(copy);expect(()=>validateOutline(copy)).toThrow()
 }
})
test('actual curriculum route is separate from demo progress and accessible at 320px',async({page})=>{
 await page.setViewportSize({width:320,height:850})
 await page.goto('/#/path')
 const plan=page.getByRole('region',{name:'תוכנית ההכשרה',exact:true})
 await expect(plan.locator('details')).toHaveCount(9)
 await expect(plan.getByText('9 מודולים · 36 יחידות · 108 נושאים · 300 שעות משוערות')).toBeVisible()
 await plan.getByRole('link',{name:'מגרפיקה לחשיבה מוצרית (פיילוט)',exact:true}).click()
 await expect(page.getByRole('heading',{level:1})).toHaveText('מגרפיקה לחשיבה מוצרית (פיילוט)')
 await expect(page.getByText('היחידה עדיין בהכנה',{exact:true})).toBeVisible()
 await expect(page.getByRole('button',{name:'סימון השלמת פעילות'})).toHaveCount(0)
 await expect(page.getByText('משתמש, מטרה והקשר',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.getByRole('heading',{level:1})).toHaveText('מגרפיקה לחשיבה מוצרית (פיילוט)')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 expect(await page.evaluate(()=>localStorage.getItem('design-academy:demo:progress:v2'))).toBeNull()
})
