import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import {validateFormative,checkAnswer} from '../src/content/formative'
import {KEY_V2} from '../src/progress/storage-v2'
const raw=JSON.parse(readFileSync(new URL('../content-fixtures/formative.json',import.meta.url),'utf8'))
const lesson={id:'DEMO-M01-U01-L01',version:1}
test('formative fixture validates content version, choices and duplicate IDs',()=>{
 const valid=validateFormative(raw,lesson)
 expect(checkAnswer(valid.check,'')).toBe('unanswered')
 expect(checkAnswer(valid.check,'a')).toBe('retry')
 expect(checkAnswer(valid.check,'b')).toBe('correct')
 expect(()=>validateFormative(raw,{...lesson,version:2})).toThrow()
 for(const mutate of [(x:any)=>x.check.correctId='absent',(x:any)=>x.check.options[1].id=x.check.options[0].id,(x:any)=>x.recall[1].id=x.recall[0].id,(x:any)=>x.check.privateKey='not allowed']){
  const copy=structuredClone(raw);mutate(copy);expect(()=>validateFormative(copy,lesson)).toThrow()
 }
})
test('formative check retries and recall reveal do not change progress',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.goto('/#/path/demo/lesson')
 const check=page.getByRole('region',{name:'בדיקת הבנה לדוגמה'})
 await expect(check.getByRole('button',{name:'בדיקת תשובה'})).toBeDisabled()
 await check.getByRole('radio',{name:'צבע הכותרת'}).click()
 await check.getByRole('button',{name:'בדיקת תשובה'}).click()
 await expect(check.getByRole('status')).toContainText('אפשר לנסות שוב')
 await check.getByRole('button',{name:'ניסיון נוסף'}).click()
 await expect(check.getByRole('button',{name:'בדיקת תשובה'})).toBeDisabled()
 await check.getByRole('radio',{name:'זמינות הספר להשאלה'}).click()
 await check.getByRole('button',{name:'בדיקת תשובה'}).click()
 await expect(check.getByRole('status')).toContainText('תשובה נכונה')
 const cards=page.getByRole('region',{name:'כרטיסיות חזרה לדוגמה'})
 await expect(cards.getByText(raw.recall[0].answer)).toHaveCount(0)
 await cards.getByRole('button',{name:'חשיפת תשובה'}).click()
 await expect(cards.getByText(raw.recall[0].answer)).toBeVisible()
 await cards.getByRole('button',{name:'הכרטיסייה הבאה'}).click()
 await expect(cards.getByText(raw.recall[1].answer)).toHaveCount(0)
 await expect(cards.getByRole('heading',{name:raw.recall[1].prompt})).toBeFocused()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([])
})
