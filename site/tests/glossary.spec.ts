import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {validateGlossary,filterGlossary} from '../src/content/glossary'
import {KEY_V2} from '../src/progress/storage-v2'
import AxeBuilder from '@axe-core/playwright'
const raw=JSON.parse(readFileSync(new URL('../content-fixtures/glossary.json',import.meta.url),'utf8'))
const lessons=['DEMO-M01-U01-L01']
test('glossary validates stable IDs and links; supports mixed Hebrew English and known aliases',()=>{
 const terms=validateGlossary(raw,lessons)
 expect(filterGlossary(terms,'זַמִּינוּת AVAILABLE','')).toHaveLength(1)
 expect(filterGlossary(terms,'CATALOGUE','')).toHaveLength(1)
 expect(filterGlossary(terms,'unknown','')).toHaveLength(0)
 expect(filterGlossary(terms,'','unknown')).toHaveLength(0)
 for(const mutate of [(x:any)=>x.terms[1].id=x.terms[0].id,(x:any)=>x.terms[0].lessonIds=['MISSING'],(x:any)=>x.terms[0].privateNotes='private']){
  const copy=structuredClone(raw);mutate(copy);expect(()=>validateGlossary(copy,lessons)).toThrow()
 }
})
test('library independent of progress, search and deep link',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/library')
 const search=page.getByRole('searchbox',{name:'חיפוש מונח בעברית או באנגלית'})
 await expect(page.getByRole('status')).toHaveText('3 מושגים נמצאו')
 await search.fill('availability')
 await expect(page.getByRole('status')).toHaveText('1 מושגים נמצאו')
 await search.fill('unknown')
 await expect(page.getByRole('status')).toContainText('לא נמצאו מושגים')
 await page.getByRole('button',{name:'ניקוי חיפוש'}).click()
 await expect(search).toBeFocused()
 await expect(page.getByRole('status')).toHaveText('3 מושגים נמצאו')
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(result.violations.map(v=>v.id)).toEqual([])
 await page.goto('/#/library/demo-term-availability')
 await expect(page.getByRole('heading',{name:'זמינות — Availability'})).toBeVisible()
})
test('contextual reference returns focus and reading scroll without writing progress',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/path/demo/lesson')
 const link=page.getByRole('link',{name:'זמינות — Availability במילון'})
 await link.scrollIntoViewIfNeeded()
 const y=await page.evaluate(()=>window.scrollY)
 await link.click()
 await expect(page.getByRole('heading',{name:'זמינות — Availability'})).toBeVisible()
 await page.getByRole('link',{name:'חזרה לשיעור לדוגמה'}).click()
 await expect(link).toBeFocused()
 expect(Math.abs((await page.evaluate(()=>window.scrollY))-y)).toBeLessThanOrEqual(5)
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
})
