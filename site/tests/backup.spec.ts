import {KEY_V2} from '../src/progress/storage-v2'
import {test,expect} from '@playwright/test'
import {createBackup,parseBackup,compareBackup} from '../src/progress/backup'
import {emptyProgress,setActivity} from '../src/progress/model'
import {KEY,loadProgress,restoreProgress} from '../src/progress/storage'
const record={id:'DEMO-M01-U01-L01',contentVersion:1,state:'completed' as const}
const data=setActivity(emptyProgress(),record)
const backup=createBackup(data,new Date('2026-12-09T00:00:00Z'))
test('backup format validates version, scope, size and preview counts',()=>{
 expect(parseBackup(JSON.stringify(backup))).toEqual(backup)
 expect(compareBackup(data,emptyProgress()).removed).toBe(1)
 expect(()=>parseBackup(JSON.stringify({...backup,manifestVersion:'future'}))).toThrow()
 expect(()=>parseBackup(JSON.stringify({...backup,progress:{...data,scope:'real'}}))).toThrow()
 expect(()=>parseBackup('x'.repeat(150001))).toThrow()
})
test('explicit restore rejects stale data and keeps previous value on storage failure',()=>{
 let raw='broken';const port={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}}
 const previous=loadProgress(port)
 expect(previous.status).toBe('corrupt')
 expect(()=>restoreProgress({...port,setItem:()=>{throw Error('quota')}},previous,data)).toThrow()
 expect(raw).toBe('broken')
 raw='other';expect(()=>restoreProgress(port,previous,data)).toThrow()
 expect(raw).toBe('other')
 expect(restoreProgress(port,loadProgress(port),data).status).toBe('ready')
})
test('backup preview cancel, confirm, reload and export',async({page})=>{
 await page.goto('/#/progress')
 const file=page.getByLabel('בחירת קובץ גיבוי')
 const payload={name:'demo.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))}
 await file.setInputFiles(payload)
 await expect(page.getByRole('heading',{name:'תצוגה מקדימה לפני החלפה'})).toBeVisible()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 await page.getByRole('button',{name:'ביטול',exact:true}).click()
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBeNull()
 await file.setInputFiles(payload)
 await page.getByRole('button',{name:'אישור החלפת התקדמות'}).click()
 await expect(page.getByRole('status')).toHaveText('הגיבוי שוחזר בהצלחה.')
 await page.reload()
 await expect(page.getByText('1 מתוך 2 פעילויות דוגמה')).toBeVisible()
 const event=page.waitForEvent('download')
 await page.getByRole('button',{name:'הורדת גיבוי'}).click()
 const download=await event
 expect(download.suggestedFilename()).toBe('design-academy-demo-backup.json')
 await file.setInputFiles({name:'broken.json',mimeType:'application/json',buffer:Buffer.from('broken')})
 await expect(page.getByRole('alert')).toContainText('הקובץ אינו תקין')
 await expect(page.getByText('1 מתוך 2 פעילויות דוגמה')).toBeVisible()
})
test('explicit recovery of corrupt local record',async({page})=>{
 await page.goto('/#/progress')
 await page.evaluate(k=>localStorage.setItem(k,'broken'),KEY_V2)
 await page.reload()
 await expect(page.getByRole('button',{name:'שמירת עותק של נתונים פגומים'})).toBeVisible()
 await page.getByLabel('בחירת קובץ גיבוי').setInputFiles({name:'demo.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))})
 expect(await page.evaluate(k=>localStorage.getItem(k),KEY_V2)).toBe('broken')
 await page.getByRole('button',{name:'אישור החלפת התקדמות'}).click()
 await expect(page.getByText('1 מתוך 2 פעילויות דוגמה')).toBeVisible()
})
