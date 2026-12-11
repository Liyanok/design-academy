import {test,expect} from '@playwright/test'
import {validateCatalog} from '../src/content/contract'
import {readFileSync} from 'node:fs'
const fixture=JSON.parse(readFileSync(new URL('../content-fixtures/demo.json',import.meta.url),'utf8'))
test('content contract rejects draft, unknown fields, duplicate ID and missing parent',()=>{
 expect(validateCatalog(fixture,'fixture').entries).toHaveLength(4)
 expect(()=>validateCatalog(fixture,'release')).toThrow()
 for(const mutate of [
 (x:any)=>x.entries[1].status='draft',
 (x:any)=>x.entries[1].answerKey='private',
 (x:any)=>x.entries[1].id=x.entries[0].id,
 (x:any)=>x.entries[1].parent='MISSING',
 (x:any)=>x.entries[1].version=0,
 ]){const copy=structuredClone(fixture);mutate(copy);expect(()=>validateCatalog(copy,'fixture')).toThrow()}
})
test('fixture content renders from separate file',async({page})=>{
 await page.goto('/#/path/demo/lesson')
 await expect(page.getByText('הטקסט נטען מקובץ תוכן ולא מקוד המסך.')).toBeVisible()
 await expect(page.getByRole('listitem').filter({hasText:'בחירת ספר'})).toBeVisible()
})
