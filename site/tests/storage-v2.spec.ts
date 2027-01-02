import {test,expect} from '@playwright/test'
import {KEY as LEGACY_KEY} from '../src/progress/storage'
import {KEY_V2,loadV2,writeV2} from '../src/progress/storage-v2'
import {emptyProgress,setActivity} from '../src/progress/model'
import {migrateV1} from '../src/progress/model-v2'
import {createBackupV2} from '../src/progress/backup-v2'
const old=setActivity(emptyProgress(),{id:'DEMO-M01-U01-L01',contentVersion:1,state:'completed'})
const raw=JSON.stringify(old)
test('v2 storage migration preserves legacy bytes and detects stale legacy preview',()=>{
 const values=new Map([[LEGACY_KEY,raw]])
 const storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v)}}
 const prior=loadV2(storage)
 expect(prior.status).toBe('legacy')
 expect(()=>writeV2(storage,prior,migrateV1(old),'save')).toThrow()
 values.set(LEGACY_KEY,JSON.stringify(emptyProgress()))
 expect(()=>writeV2(storage,prior,migrateV1(old),'migrate')).toThrow()
 expect(values.has(KEY_V2)).toBe(false)
 values.set(LEGACY_KEY,raw)
 expect(()=>writeV2({...storage,setItem:()=>{throw Error('quota')}},prior,migrateV1(old),'migrate')).toThrow()
 expect(values.get(LEGACY_KEY)).toBe(raw)
 expect(writeV2(storage,prior,migrateV1(old),'migrate').status).toBe('ready')
 expect(values.get(LEGACY_KEY)).toBe(raw)
})
test('legacy progress requires explicit upgrade and remains untouched',async({page})=>{
 await page.goto('/#/progress')
 await page.evaluate(({k,raw})=>localStorage.setItem(k,raw),{k:LEGACY_KEY,raw})
 await page.reload()
 await expect(page.getByText('נמצאה התקדמות מגרסה קודמת.')).toBeVisible()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 await page.getByRole('button',{name:'אישור שדרוג ההתקדמות'}).click()
 await expect(page.getByText('1 מתוך 2 פעילויות דוגמה')).toBeVisible()
 await page.reload()
 expect(await page.evaluate(k=>localStorage.getItem(k),LEGACY_KEY)).toBe(raw)
 expect(JSON.parse((await page.evaluate(k=>localStorage.getItem(k),KEY_V2))!).formatVersion).toBe(2)
})
test('v2 backup replacement previews all evidence domains and preserves cancellation',async({page})=>{
 await page.goto('/#/progress')
 const full={...migrateV1(old),feedback:[{activityId:'DEMO-M01-U01-L01',contentVersion:1,state:'received' as const,source:'learner_reported' as const}]}
 await page.evaluate(({k,value})=>localStorage.setItem(k,value),{k:KEY_V2,value:JSON.stringify(full)})
 await page.reload()
 const file=page.getByLabel('בחירת קובץ גיבוי')
 await file.setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(createBackupV2(migrateV1(old))))})
 await expect(page.getByRole('heading',{name:'תצוגה מקדימה לפני החלפה'})).toBeVisible()
 await expect(page.getByRole('row').filter({hasText:'משוב'})).toContainText('1')
 await page.getByRole('button',{name:'ביטול',exact:true}).click()
 expect(JSON.parse((await page.evaluate(k=>localStorage.getItem(k),KEY_V2))!).feedback).toHaveLength(1)
})
